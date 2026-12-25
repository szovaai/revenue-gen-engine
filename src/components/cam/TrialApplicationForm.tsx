import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { GROWTH_TRIAL, GROWTH_TRIAL_AD_BUDGET, formatCad } from "@/lib/public-pricing";
import { INDUSTRIES } from "@/lib/industries";

const input =
  "w-full bg-transparent border border-[rgba(255,255,255,0.12)] rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#3978F6] transition-colors";
const select = `${input} [&>option]:text-black`;
const label =
  "text-[11px] font-mono uppercase tracking-wider text-[rgba(255,255,255,0.55)] block mb-1.5";
const muted = "text-[rgba(255,255,255,0.62)]";

const INDUSTRY_OPTIONS = [...INDUSTRIES.map((i) => i.name), "Other local service"];
const AVAILABILITY = [
  "Ready for more jobs now",
  "Ready within the next few weeks",
  "Ready in one to two months",
  "Limited availability right now",
];

const EMPTY = { name: "", business: "", phone: "", email: "", industry: "", website: "", serviceArea: "", service: "", availability: "" };

/** 14-day trial application. Sends through the same inquiry endpoint as the contact form, tagged as a trial. */
export function TrialApplicationForm() {
  const [form, setForm] = useState(EMPTY);
  const [budgetOk, setBudgetOk] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });
  const budget = formatCad(GROWTH_TRIAL_AD_BUDGET);

  if (status === "done") {
    return (
      <div className="text-center py-8" role="status">
        <h3 className="text-2xl font-bold mb-2">Thanks — your trial application is in.</h3>
        <p className={muted}>
          We&apos;ll review it and contact you at {form.email} or {form.phone} about next steps for {form.business}. Nothing is charged and no campaign starts until you approve it.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      aria-label="14-day growth trial application"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!budgetOk) { setStatus("error"); setError(`Please confirm the proposed ${budget} advertising budget.`); return; }
        if (!consent) { setStatus("error"); setError("Please agree to be contacted about your application."); return; }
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
              trade: form.industry,
              pkg: GROWTH_TRIAL.inquiry,
              budget: `${budget} advertising budget confirmed`,
              details: `14-day growth trial application. Primary service to advertise: ${form.service}. Availability for additional jobs: ${form.availability}. City and service area: ${form.serviceArea}. Applicant confirmed the proposed ${budget} advertising budget and agreed to follow-up contact.`,
            }),
          });
          if (!res.ok) throw new Error("We couldn't send your application. Please try again or email support@jasonrszova.com.");
          setStatus("done");
        } catch (err) {
          setStatus("error");
          setError(err instanceof TypeError ? "We couldn't send your application. Please check your connection and try again." : err instanceof Error ? err.message : "Something went wrong");
        }
      }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={label} htmlFor="ta-name">Contact name *</label><input id="ta-name" required maxLength={120} autoComplete="name" className={input} value={form.name} onChange={set("name")} /></div>
        <div><label className={label} htmlFor="ta-biz">Business name *</label><input id="ta-biz" required maxLength={160} autoComplete="organization" className={input} value={form.business} onChange={set("business")} /></div>
        <div><label className={label} htmlFor="ta-phone">Phone number *</label><input id="ta-phone" type="tel" required minLength={3} maxLength={40} autoComplete="tel" className={input} value={form.phone} onChange={set("phone")} /></div>
        <div><label className={label} htmlFor="ta-email">Email address *</label><input id="ta-email" type="email" required maxLength={255} autoComplete="email" className={input} value={form.email} onChange={set("email")} /></div>
        <div><label className={label} htmlFor="ta-industry">Industry *</label>
          <select id="ta-industry" required className={select} value={form.industry} onChange={set("industry")}>
            <option value="" disabled>Choose your industry</option>
            {INDUSTRY_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select></div>
        <div><label className={label} htmlFor="ta-site">Website address (if you have one)</label><input id="ta-site" maxLength={255} className={input} placeholder="yourbusiness.ca" value={form.website} onChange={set("website")} /></div>
        <div><label className={label} htmlFor="ta-area">City and service area *</label><input id="ta-area" required maxLength={160} className={input} placeholder="e.g. Calgary and area" value={form.serviceArea} onChange={set("serviceArea")} /></div>
        <div><label className={label} htmlFor="ta-service">Primary service to advertise *</label><input id="ta-service" required maxLength={160} className={input} placeholder="e.g. furnace replacement" value={form.service} onChange={set("service")} /></div>
        <div className="sm:col-span-2"><label className={label} htmlFor="ta-avail">Availability for additional jobs *</label>
          <select id="ta-avail" required className={select} value={form.availability} onChange={set("availability")}>
            <option value="" disabled>Choose the closest match</option>
            {AVAILABILITY.map((o) => <option key={o}>{o}</option>)}
          </select></div>
      </div>
      <label className="flex items-start gap-3 text-xs text-[rgba(255,255,255,0.7)]">
        <input type="checkbox" className="mt-0.5" checked={budgetOk} onChange={(e) => setBudgetOk(e.target.checked)} />
        <span>I understand the trial uses a proposed {budget} advertising budget that I fund, and that it is advertising spend, not a ClickAdMedia management fee.</span>
      </label>
      <label className="flex items-start gap-3 text-xs text-[rgba(255,255,255,0.7)]">
        <input type="checkbox" className="mt-0.5" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <span>I agree to be contacted by ClickAdMedia by phone, text message and email about this application. See our <Link to="/privacy" className="underline">privacy policy</Link>.</span>
      </label>
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full text-center py-4 disabled:opacity-60">
        {status === "sending" ? "Sending…" : `Apply for My ${GROWTH_TRIAL.days}-Day Growth Trial →`}
      </button>
      <p className="text-xs text-[rgba(255,255,255,0.5)] text-center">Applying is free. No payment is taken on this form.</p>
    </form>
  );
}
