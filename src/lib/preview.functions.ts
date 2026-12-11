import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createStripeClient, getStripeErrorMessage, type StripeEnv } from "@/lib/stripe.server";
import { getOfferState } from "@/lib/preview-offer";

const tokenSchema = z.string().regex(/^[a-f0-9]{48}$/);
const envSchema = z.enum(["sandbox", "live"]);

async function loadByToken(token: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("preview_requests")
    .select("id, business_name, contact_name, email, status, preview_url, regular_price_cad, offer_price_cad, offer_expires_at, purchased_at")
    .eq("access_token", token)
    .maybeSingle();
  return data;
}

// Public: the secret link token is the credential. Returns only what the customer's page shows.
export const getPreview = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ token: tokenSchema }).parse(d))
  .handler(async ({ data }) => {
    const row = await loadByToken(data.token);
    if (!row) return null;
    return {
      businessName: row.business_name,
      contactName: row.contact_name,
      previewUrl: row.status === "ready" || row.purchased_at ? row.preview_url : null,
      regularPrice: row.regular_price_cad,
      offerPrice: row.offer_price_cad,
      expiresAt: row.offer_expires_at,
      state: getOfferState(row),
    };
  });

export const createPreviewCheckout = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ token: tokenSchema, environment: envSchema, origin: z.string().url() }).parse(d),
  )
  .handler(async ({ data }) => {
    try {
      const row = await loadByToken(data.token);
      if (!row) return { error: "Preview not found." };
      const state = getOfferState(row);
      if (state !== "active") return { error: state === "purchased" ? "This website is already purchased." : "This offer is not available." };
      const origin = new URL(data.origin);
      if (origin.protocol !== "https:" && origin.hostname !== "localhost") return { error: "Invalid return address" };
      const stripe = createStripeClient(data.environment as StripeEnv);
      const existing = await stripe.customers.list({ email: row.email, limit: 1 });
      const customerId = existing.data[0]?.id ?? (await stripe.customers.create({ email: row.email, name: row.contact_name })).id;
      const name = `Website Design — ${row.business_name}`;
      const session = await stripe.checkout.sessions.create({
        line_items: [{
          price_data: {
            currency: "cad",
            unit_amount: row.offer_price_cad * 100,
            product_data: { name, tax_code: "txcd_20030000" },
            tax_behavior: "exclusive",
          },
          quantity: 1,
        }],
        mode: "payment",
        ui_mode: "embedded_page",
        automatic_tax: { enabled: true },
        customer: customerId,
        customer_update: { address: "auto" },
        return_url: `${origin.origin}/preview/${data.token}?session_id={CHECKOUT_SESSION_ID}`,
        payment_intent_data: { description: name },
        metadata: { previewId: row.id },
      });
      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

// Confirms a returning payment directly with Stripe (webhook also records it).
export const confirmPreviewPayment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ token: tokenSchema, sessionId: z.string().regex(/^cs_[a-zA-Z0-9_]+$/), environment: envSchema }).parse(d),
  )
  .handler(async ({ data }) => {
    try {
      const row = await loadByToken(data.token);
      if (!row) return { paid: false };
      const stripe = createStripeClient(data.environment as StripeEnv);
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      const paid = session.metadata?.["previewId"] === row.id && session.payment_status === "paid";
      if (paid && !row.purchased_at) {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await supabaseAdmin.from("preview_requests").update({
          purchased_at: new Date().toISOString(), status: "purchased", production_status: "onboarding", stripe_session_id: session.id,
        }).eq("id", row.id);
      }
      return { paid };
    } catch (error) {
      return { paid: false, error: getStripeErrorMessage(error) };
    }
  });

export const listPreviewRequests = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) return { isAdmin: false as const, rows: [] };
    const { data, error } = await context.supabase.from("preview_requests").select("*").order("created_at", { ascending: false }).limit(200);
    if (error) throw new Error(error.message);
    return { isAdmin: true as const, rows: data ?? [] };
  });

export const updatePreviewRequest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z.object({
      id: z.string().uuid(),
      status: z.string().max(30),
      production_status: z.string().max(30),
      preview_url: z.string().url().max(500).or(z.literal("")),
      regular_price_cad: z.number().int().min(1).max(100000),
      offer_price_cad: z.number().int().min(1).max(100000),
      growth_operator_interest: z.boolean(),
      admin_notes: z.string().max(2000),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const { id, preview_url, ...rest } = data;
    const { error } = await context.supabase.from("preview_requests").update({ ...rest, preview_url: preview_url || null }).eq("id", id);
    if (error) return { error: error.message };
    return { ok: true };
  });
