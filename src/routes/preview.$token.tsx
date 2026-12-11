import { ClientOnly, createFileRoute, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useState } from "react";
import { getPreview, confirmPreviewPayment } from "@/lib/preview.functions";
import { PREVIEW_INCLUSIONS, savings } from "@/lib/preview-offer";
import { getStripeEnvironment } from "@/lib/stripe";

const PreviewCheckout = lazy(() => import("@/components/cam/PreviewCheckout"));

const previewQuery = (token: string) => queryOptions({ queryKey: ["preview", token], queryFn: () => getPreview({ data: { token } }) });

export const Route = createFileRoute("/preview/$token")({
  validateSearch: (s: Record<string, unknown>): { session_id?: string } => (typeof s["session_id"] === "string" ? { session_id: s["session_id"] } : {}),
  loader: async ({ context, params }) => {
    if (!/^[a-f0-9]{48}$/.test(params.token)) throw notFound();
    const data = await context.queryClient.ensureQueryData(previewQuery(params.token));
    if (!data) throw notFound();
    return data;
  },
  head: () => ({ meta: [
    { title: "Your Website Preview | ClickAdMedia" },
    { name: "description", content: "Your private, personalized website preview." },
    { name: "robots", content: "noindex, nofollow, noarchive" },
    { property: "og:title", content: "Your Website Preview | ClickAdMedia" },
    { property: "og:description", content: "Your private, personalized website preview." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  errorComponent: () => <p className="p-16 text-center">We couldn't load this preview. Please refresh or contact support@jasonrszova.com.</p>,
  notFoundComponent: () => <p className="p-16 text-center">This preview link isn't valid. Please check the link in your email.</p>,
  component: PreviewPage,
});

function useCountdown(expiresAt: string | null) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!expiresAt || now === null) return null;
  const ms = Math.max(0, new Date(expiresAt).getTime() - now);
  return { h: Math.floor(ms / 3.6e6), m: Math.floor((ms % 3.6e6) / 6e4), s: Math.floor((ms % 6e4) / 1000), done: ms === 0 };
}

function PreviewPage() {
  const { token } = Route.useParams();
  const { session_id } = Route.useSearch();
  const { data } = useSuspenseQuery(previewQuery(token));
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [buying, setBuying] = useState(false);
  const [paid, setPaid] = useState(false);
  const confirm = useServerFn(confirmPreviewPayment);
  const cd = useCountdown(data?.expiresAt ?? null);

  useEffect(() => {
    if (!session_id) return;
    confirm({ data: { token, sessionId: session_id, environment: getStripeEnvironment() } }).then((r) => setPaid(r.paid)).catch(() => {});
  }, [session_id, token, confirm]);

  if (!data) return null;
  const save = savings(data.regularPrice, data.offerPrice);
  const purchased = paid || data.state === "purchased";
  const expired = data.state === "expired" || (cd?.done ?? false);

  return (
    <div className="px-4 md:px-6 py-12">
      <div className="max-w-[1280px] mx-auto">
        <span className="section-label">Private preview for {data.businessName}</span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] mb-6">{data.businessName}'s new website</h1>

        {data.previewUrl ? (
          <div className="mb-12">
            <div className="flex gap-2 mb-4" role="group" aria-label="Preview size">
              {(["desktop", "mobile"] as const).map((d) => (
                <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)} className={device === d ? "btn-primary" : "btn-secondary"}>{d === "desktop" ? "Desktop" : "Mobile"}</button>
              ))}
            </div>
            <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-white overflow-hidden mx-auto transition-all" style={{ maxWidth: device === "mobile" ? 390 : "100%" }}>
              <iframe title={`${data.businessName} website preview`} src={data.previewUrl} className="w-full h-[720px] block" />
            </div>
          </div>
        ) : (
          <p className="mb-12 text-[rgba(255,255,255,0.7)]">We're still putting the finishing touches on your preview. You'll get an email as soon as it's ready.</p>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[rgba(255,255,255,0.08)] p-6 md:p-8">
            <h2 className="text-2xl font-extrabold mb-4">What's included</h2>
            <ul className="space-y-2 text-[rgba(255,255,255,0.8)]">{PREVIEW_INCLUSIONS.map((i) => <li key={i} className="flex gap-2"><span className="text-[#4da3ff]">✓</span>{i}</li>)}</ul>
            <p className="mt-6 text-sm text-[rgba(255,255,255,0.6)]">Hosting is not included in this one-time payment; it's covered by an optional Website Care plan disclosed before you commit. Extra pages, custom features and changes beyond the included revisions are quoted separately before any work begins. You own the completed website once paid in full.</p>
          </div>

          <div className="rounded-2xl border border-[#007bff]/50 p-6 md:p-8 text-center bg-[rgba(0,123,255,0.06)]">
            {purchased ? (
              <>
                <h2 className="text-3xl font-extrabold mb-3">It's yours! 🎉</h2>
                <p className="text-[rgba(255,255,255,0.75)]">Thanks for your purchase. We'll email you within one business day to start onboarding and your final revisions before launch.</p>
              </>
            ) : data.state === "pending" ? (
              <p className="text-[rgba(255,255,255,0.75)]">Your personalized offer appears here once your preview is ready.</p>
            ) : (
              <>
                <p className="text-sm font-mono uppercase tracking-wider text-[#4da3ff] mb-2">Exclusive website preview offer</p>
                <h2 className="text-2xl font-extrabold mb-4">Love your new website? Make it yours.</h2>
                <p className="text-[rgba(255,255,255,0.6)] line-through">Standard package: ${data.regularPrice.toLocaleString()} CAD</p>
                <p className="text-5xl font-extrabold my-2">${data.offerPrice.toLocaleString()} CAD</p>
                {save.amount > 0 && <p className="text-[#4ade80] font-bold mb-5">Save ${save.amount.toLocaleString()} — {save.percent}% off</p>}
                {expired ? (
                  <p className="text-[rgba(255,255,255,0.75)]">This offer has ended. Reply to your preview email or contact support@jasonrszova.com and we'll help you with options.</p>
                ) : (
                  <>
                    {cd && (
                      <div className="flex justify-center gap-3 mb-6" aria-label="Time left on this offer">
                        {[["Hours", cd.h], ["Minutes", cd.m], ["Seconds", cd.s]].map(([l, v]) => (
                          <div key={l} className="rounded-lg bg-[rgba(255,255,255,0.06)] px-4 py-3 min-w-[80px]"><div className="text-3xl font-extrabold tabular-nums">{String(v).padStart(2, "0")}</div><div className="text-xs text-[rgba(255,255,255,0.6)]">{l}</div></div>
                        ))}
                      </div>
                    )}
                    {buying ? (
                      <ClientOnly fallback={<p>Loading secure checkout…</p>}>
                        <Suspense fallback={<p>Loading secure checkout…</p>}><PreviewCheckout token={token} /></Suspense>
                      </ClientOnly>
                    ) : (
                      <button type="button" onClick={() => setBuying(true)} className="btn-primary w-full py-4">Claim My Website — ${data.offerPrice.toLocaleString()} CAD</button>
                    )}
                    <p className="text-xs mt-3 text-[rgba(255,255,255,0.55)]">One-time website design payment, plus applicable taxes. Hosting and optional services disclosed separately.</p>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[rgba(255,255,255,0.08)] p-6 md:p-8">
          <h2 className="text-xl font-extrabold mb-2">Optional after launch: Growth Operator — $299 CAD/month</h2>
          <p className="text-[rgba(255,255,255,0.7)]">Local SEO, Google visibility optimization, competitor monitoring, SEO content, local authority building and monthly performance reports. Completely optional — not required to get your website.</p>
        </div>
      </div>
    </div>
  );
}
