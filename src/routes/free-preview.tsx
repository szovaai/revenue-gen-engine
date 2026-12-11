import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/free-preview")({
  head: () => ({ meta: [
    { title: "Get Your Free Website Preview | ClickAdMedia" },
    { name: "description", content: "Tell us about your business and we'll design a personalized website preview for you. No upfront payment, no obligation." },
    { property: "og:title", content: "Get Your Free Website Preview | ClickAdMedia" },
    { property: "og:description", content: "See your new website before you pay. Free, personalized and no obligation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: FreePreviewPage,
});

const INDUSTRIES = ["Plumbing", "HVAC", "Electrical", "Roofing", "General Contractor", "Landscaping", "Painting", "Cleaning", "Auto Repair", "Other local service"];
const input = "w-full bg-transparent border border-[rgba(255,255,255,0.15)] rounded-lg px-4 py-3 text-white text-sm focus:outline-hidden focus:border-[#007bff]";
const label = "text-[11px] font-mono uppercase tracking-wider text-[rgba(255,255,255,0.6)] block mb-1.5";

function FreePreviewPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [f, setF] = useState({ business: "", website: "", industry: "Plumbing", serviceArea: "", name: "", email: "", phone: "", designPreferences: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-[720px] mx-auto">
        <span className="section-label">Free · No obligation</span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em] mb-4">See your new website before you pay.</h1>
        <p className="text-lg text-[rgba(255,255,255,0.65)] mb-10">Tell us about your business. We'll design a personalized preview and send you a private link to review it.</p>
        <form
          className="space-y-5 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] p-6 md:p-8"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            setBusy(true); setError(null);
            try {
              const res = await fetch("/api/public/free-preview-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
              if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { error?: string }).error || "Something went wrong");
              navigate({ to: "/free-preview-confirmed" });
            } catch (err) {
              setError(err instanceof Error ? err.message : "Something went wrong");
            } finally { setBusy(false); }
          }}
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div><label htmlFor="business" className={label}>Business name</label><input id="business" required maxLength={160} className={input} value={f.business} onChange={set("business")} /></div>
            <div><label htmlFor="industry" className={label}>Industry</label>
              <select id="industry" className={`${input} bg-[#0f1f38]`} value={f.industry} onChange={set("industry")}>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></div>
            <div><label htmlFor="website" className={label}>Existing website (optional)</label><input id="website" maxLength={300} className={input} placeholder="www.example.com" value={f.website} onChange={set("website")} /></div>
            <div><label htmlFor="serviceArea" className={label}>Location & service area</label><input id="serviceArea" required maxLength={200} className={input} placeholder="Edmonton & surrounding area" value={f.serviceArea} onChange={set("serviceArea")} /></div>
            <div><label htmlFor="name" className={label}>Your name</label><input id="name" required maxLength={120} className={input} value={f.name} onChange={set("name")} /></div>
            <div><label htmlFor="phone" className={label}>Phone</label><input id="phone" type="tel" required maxLength={40} className={input} value={f.phone} onChange={set("phone")} /></div>
          </div>
          <div><label htmlFor="email" className={label}>Email</label><input id="email" type="email" required maxLength={255} className={input} value={f.email} onChange={set("email")} /></div>
          <div><label htmlFor="designPreferences" className={label}>Design preferences (optional)</label><textarea id="designPreferences" rows={3} maxLength={1500} className={input} placeholder="Colours, websites you like, services to highlight…" value={f.designPreferences} onChange={set("designPreferences")} /></div>
          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full text-center py-4 disabled:opacity-60">{busy ? "Sending…" : "Get My Free Website Preview →"}</button>
          <p className="text-xs text-center text-[rgba(255,255,255,0.5)]">No upfront payment. No obligation. You only pay if you love it.</p>
        </form>
      </div>
    </section>
  );
}
