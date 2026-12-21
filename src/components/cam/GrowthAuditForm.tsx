import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { GROWTH_AUDIT_INQUIRY } from "@/lib/public-pricing";

const input =
  "w-full bg-transparent border border-[rgba(255,255,255,0.12)] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3978F6] transition-colors";
const label =
  "text-[11px] font-mono uppercase tracking-wider text-[rgba(255,255,255,0.55)] block mb-1.5";
const muted = "text-[rgba(255,255,255,0.62)]";

const EMPTY = { business: "", serviceArea: "", name: "", email: "", phone: "", website: "" };

/** Short free growth audit request. Sends through the same inquiry endpoint as the contact form, tagged as an audit. */
function AuditForm() {
  const [form, setForm] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  if (status === "done") {
    return (
      <div className="text-center py-8" role="status">
        <h3 className="text-2xl font-bold mb-2">Thanks — your growth audit request is in.</h3>
        <p className={muted}>
          We review each business ourselves, so there is no instant report. We&apos;ll follow up at {form.email} with what we find for {form.business}.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      aria-label="Free growth audit request"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!consent) { setStatus("error"); setError("Please agree to be contacted about your audit request."); return; }
        setStatus("sending"); setError(null);
        try {
          const res = await fetch("/api/public/project-inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: form.name,
              business: form.business,
              email: form.email,
              phone: form.phone,
              website: form.website,
              serviceArea: form.serviceArea,
              trade: "Not specified",
              pkg: GROWTH_AUDIT_INQUIRY,
              details: `Free growth audit request from the website audit form. Service area: ${form.serviceArea}`,
            }),
          });
          if (!res.ok) throw new Error("We couldn't send your request. Please try again or email support@jasonrszova.com.");
          setStatus("done");
        } catch (err) {
          setStatus("error");
          setError(err instanceof TypeError ? "We couldn't send your request. Please check your connection and try again." : err instanceof Error ? err.message : "Something went wrong");
        }
      }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={label} htmlFor="ga-biz">Business name *</label><input id="ga-biz" required maxLength={160} className={input} value={form.business} onChange={set("business")} /></div>
        <div><label className={label} htmlFor="ga-area">Service area *</label><input id="ga-area" required maxLength={160} className={input} placeholder="City or region you serve" value={form.serviceArea} onChange={set("serviceArea")} /></div>
        <div><label className={label} htmlFor="ga-name">Your name *</label><input id="ga-name" required maxLength={120} autoComplete="name" className={input} value={form.name} onChange={set("name")} /></div>
        <div><label className={label} htmlFor="ga-email">Email *</label><input id="ga-email" type="email" required maxLength={255} autoComplete="email" className={input} value={form.email} onChange={set("email")} /></div>
        <div><label className={label} htmlFor="ga-phone">Phone *</label><input id="ga-phone" type="tel" required minLength={3} maxLength={40} autoComplete="tel" className={input} value={form.phone} onChange={set("phone")} /></div>
        <div><label className={label} htmlFor="ga-site">Website (optional)</label><input id="ga-site" maxLength={255} className={input} placeholder="yourbusiness.ca" value={form.website} onChange={set("website")} /></div>
      </div>
      <label className="flex items-start gap-3 text-xs text-[rgba(255,255,255,0.6)]">
        <input type="checkbox" className="mt-0.5" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>I agree to be contacted by ClickAdMedia about this audit request. See our <Link to="/privacy" className="underline">privacy policy</Link>.</span>
      </label>
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full text-center py-4 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Request My Free Growth Audit →"}
      </button>
    </form>
  );
}

/** Free growth audit block; `#growth-audit` is the target of the hero and pricing buttons. */
export function GrowthAuditSection() {
  return (
    <section id="growth-audit" className="px-6 py-20 border-t border-white/10 scroll-mt-32" aria-label="Free growth audit">
      <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10 items-start">
        <div>
          <span className="section-label">Free Growth Audit</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-4">Find Out Where You&apos;re Losing Local Work.</h2>
          <p className={`${muted} mb-5`}>
            Tell us about your business and we&apos;ll look at how you show up on Google Maps, your Google Business Profile and your website, then tell you what we&apos;d fix first.
          </p>
          <ul className="space-y-2 text-sm text-[rgba(255,255,255,0.75)]">
            {["Free, with no obligation", "Reviewed by a person, not an instant automated score", "Sent to you by email"].map((b) => (
              <li key={b} className="flex gap-2"><span className="text-[#4da3ff]">✓</span>{b}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-6 md:p-8"><AuditForm /></div>
      </div>
    </section>
  );
}
