// Pure rules for a customer's private preview offer (shared by server and UI).
export type OfferState = "pending" | "active" | "expired" | "purchased";

export function getOfferState(
  row: { status: string; offer_expires_at: string | null; purchased_at: string | null },
  now: Date = new Date(),
): OfferState {
  if (row.purchased_at) return "purchased";
  if (!row.offer_expires_at) return "pending";
  return new Date(row.offer_expires_at).getTime() > now.getTime() ? "active" : "expired";
}

export function savings(regular: number, offer: number) {
  const amount = Math.max(0, regular - offer);
  const percent = regular > 0 ? Math.round((amount / regular) * 100) : 0;
  return { amount, percent };
}

export const PREVIEW_STATUSES = ["new", "in_progress", "ready", "purchased", "declined"] as const;
export const PRODUCTION_STATUSES = ["not_started", "onboarding", "revisions", "launched"] as const;

export const PREVIEW_INCLUSIONS = [
  "Up to 5 custom-designed pages (Home, Services, About, Service Area, Contact)",
  "Mobile-friendly, fast-loading design",
  "Click-to-call buttons and quote-request form",
  "Basic on-page SEO setup",
  "2 rounds of revisions after purchase",
  "Domain connection assistance and launch",
];
