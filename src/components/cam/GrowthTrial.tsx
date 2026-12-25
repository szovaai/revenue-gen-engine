import { Link } from "@tanstack/react-router";
import { CalendarCheck, Filter, Smartphone, Timer, UserCheck, type LucideIcon } from "lucide-react";
import { GROWTH_TRIAL, GROWTH_TRIAL_AD_BUDGET, formatCad } from "@/lib/public-pricing";
import { TrialApplicationForm } from "@/components/cam/TrialApplicationForm";

const muted = "text-[rgba(255,255,255,0.62)]";
const fine = "text-xs text-[rgba(255,255,255,0.5)]";
const section = "px-6 py-20 border-t border-white/10";
const h2 = "text-3xl md:text-4xl font-extrabold tracking-[-0.02em]";

const T = GROWTH_TRIAL;
const BUDGET = formatCad(GROWTH_TRIAL_AD_BUDGET);
const BUDGET_SHORT = `$${GROWTH_TRIAL_AD_BUDGET}`;
const AFTER = formatCad(T.afterMonthly);

function Check({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="text-sm flex gap-2"><span className="text-[#4da3ff]">✓</span>{i}</li>
      ))}
    </ul>
  );
}

/** One line that states the whole offer; used under primary buttons. */
export const TRIAL_SUMMARY = `${BUDGET_SHORT} advertising budget. $${T.managementFee} management fees during your trial. No obligation to continue.`;

const TRIAL_TERMS = [
  `$${T.dailyAdBudget} per day in advertising`,
  `${T.days} days of campaign activity`,
  `$${T.managementFee} ClickAdMedia management fees during the trial`,
  "No long-term commitment",
  "No obligation to continue",
];

const HANDLED = [
  "Advertising strategy",
  "Advertising creative and copywriting",
  "Campaign setup and management",
  "Customer lead capture",
  "AI receptionist",
  "Automated speed-to-lead follow-up",
  "Lead qualification",
  "Appointment scheduling",
  "Customer notifications",
  "CRM and lead tracking",
  "Trial performance report",
];

export function TrialOfferSection() {
  return (
    <section id="trial" className={`${section} scroll-mt-32`} aria-label="14-day growth trial pricing">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[760px] mb-10">
          <span className="section-label">Our Flagship Offer</span>
          <h2 className={`${h2} mb-3`}>Experience the Difference Before You Commit.</h2>
          <p className={`text-lg ${muted}`}>Try the ClickAdMedia Growth System for {T.days} days without paying a management fee.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 md:p-8 border-2 !border-[#8050ff] flex flex-col">
            <h3 className="text-xl font-extrabold mb-3">Your {T.days}-Day Growth Trial</h3>
            <p className="text-5xl font-extrabold">{BUDGET}</p>
            <p className="text-sm font-semibold text-[#c9b5ff] mt-2 mb-6">Your initial advertising budget, not a ClickAdMedia management fee.</p>
            <Check items={TRIAL_TERMS} />
          </div>

          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl font-extrabold mb-5">What We Handle for You</h3>
            <Check items={HANDLED} />
          </div>

          <div className="glass-card p-6 md:p-8 flex flex-col">
            <h3 className="text-xl font-extrabold mb-3">After Your Trial</h3>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-4xl font-extrabold">{AFTER}</span>
              <span className={`text-sm ${muted}`}>/month</span>
            </p>
            <p className={`text-sm ${muted} mt-2 mb-5`}>Plus your agreed advertising budget.</p>
            <p className="text-sm mb-4">If you are happy with the service and choose to continue, we will keep managing your growth system for you.</p>
            <p className={`text-sm ${muted} mb-6`}>No complicated software to learn. No juggling multiple marketing companies. One dedicated growth partner.</p>
            <a href="#apply" className="btn-primary text-center mt-auto">Apply for My {T.days}-Day Growth Trial →</a>
          </div>
        </div>
        <p className={`${fine} mt-6 max-w-[860px]`}>
          We never spend more than your agreed advertising budget without your approval. Any usage limits or additional costs are disclosed and confirmed with you before your campaign goes live.
        </p>
      </div>
    </section>
  );
}

const BENEFITS: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: UserCheck, t: "Your Own Leads", d: "Generate customer inquiries specifically for your business." },
  { icon: Timer, t: "Faster Follow-Up", d: "Automatically respond to eligible inquiries, with a target response time of 60 seconds." },
  { icon: Filter, t: "Better Opportunities", d: "Qualify potential customers based on their location, project requirements and availability." },
  { icon: CalendarCheck, t: "More Booked Appointments", d: "Help turn customer conversations into scheduled estimates and appointments." },
];

export function WhyChooseSection() {
  return (
    <section className={section} aria-label="Why choose ClickAdMedia">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px] mb-10">
          <span className="section-label">Why Choose ClickAdMedia?</span>
          <h2 className={`${h2} mb-4`}>Stop Buying Leads. Start Building Your Own Customer Acquisition System.</h2>
          <p className={`${muted} mb-2`}>Unlike shared lead marketplaces, ClickAdMedia runs campaigns specifically for your business.</p>
          <p className="font-semibold">Your inquiries belong to your business. We do not sell or distribute your leads to competing contractors.</p>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <li key={t} className="glass-card p-6">
              <Icon className="size-7 text-[#4da3ff] mb-4" aria-hidden="true" />
              <h3 className="font-bold mb-2">{t}</h3>
              <p className={`text-sm ${muted}`}>{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PhoneSection() {
  return (
    <section className={section} aria-label="No technology experience required">
      <div className="max-w-[1000px] mx-auto glass-card p-8 md:p-12 grid md:grid-cols-[auto_minmax(0,1fr)] gap-8 items-center">
        <span className="flex size-20 md:size-24 shrink-0 items-center justify-center rounded-full bg-[#3978F6]/15 border border-[#3978F6]/40">
          <Smartphone className="size-10 md:size-12 text-[#4da3ff]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <span className="section-label">No Technology Experience Required</span>
          <h2 className={`${h2} mb-4`}>All You Need Is a Phone.</h2>
          <p className={`${muted} mb-3`}>You don&apos;t need to know how to run Facebook ads, manage a CRM, configure AI or build complicated marketing campaigns. We handle the technology behind the scenes.</p>
          <p className={`${muted} mb-4`}>Receive customer opportunities, appointment notifications and performance updates directly on your phone.</p>
          <p className="font-semibold">You run your business. We manage your growth system.</p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Apply", d: "Tell us about your business, the services you want to promote and the areas you serve." },
  { t: "We Set Everything Up", d: "We prepare your advertising campaign, lead capture, follow-up system and appointment workflow." },
  { t: "Experience the System", d: `Your campaign goes live with an agreed ${BUDGET_SHORT} advertising budget. We manage customer inquiries and help turn them into qualified opportunities.` },
  { t: "Review Your Results", d: `At the end of your trial, we review your performance together. If you choose to continue, your ongoing management subscription is ${AFTER} per month, plus advertising.` },
];

export function TrialStepsSection() {
  return (
    <section id="how-it-works" className={`${section} scroll-mt-32`} aria-label="How your trial works">
      <div className="max-w-[1200px] mx-auto">
        <span className="section-label">How It Works</span>
        <h2 className={`${h2} mb-10`}>How Your {T.days}-Day Trial Works</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative lg:pr-6">
              <div className="flex items-center mb-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#3978F6] text-white font-bold">{i + 1}</span>
                {i < STEPS.length - 1 && <span className="hidden lg:block h-0.5 flex-1 bg-[#3978F6]/40 ml-3" aria-hidden="true" />}
              </div>
              <h3 className="font-bold mb-2">Step {i + 1} — {s.t}</h3>
              <p className={`text-sm ${muted}`}>{s.d}</p>
            </li>
          ))}
        </ol>
        <p className={`${fine} mt-8`}>The {T.days}-day trial begins when the approved campaign goes live, not when the application is submitted.</p>
      </div>
    </section>
  );
}

const METRICS = [
  "Advertising spend", "Total customer inquiries", "Cost per lead", "Lead response times", "Qualified opportunities",
  "Answered calls", "Booked appointments", "Confirmed jobs won", "Customer-reported revenue",
];

export function ReportingSection() {
  return (
    <section className={section} aria-label="Transparent results and reporting">
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <span className="section-label">Transparent Results and Reporting</span>
          <h2 className={`${h2} mb-4`}>Know Exactly What Your Marketing Is Doing.</h2>
          <p className={`${muted} mb-4`}>You receive straightforward performance reports written for business owners, not marketers. Each report covers the metrics available for your campaign.</p>
          <p className="text-sm">Actual results are always shown separately from any estimate of potential revenue, so you can tell what happened from what might happen.</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {METRICS.map((m) => (
            <li key={m} className="rounded-lg border border-white/10 px-4 py-3 text-sm flex gap-2"><span className="text-[#4da3ff]">✓</span>{m}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const COMMITMENTS = [
  `No management fees during your initial ${T.days}-day trial.`,
  "You control your agreed advertising budget.",
  "No additional advertising spend without your approval.",
  "No long-term commitment.",
  "A transparent review of your trial results.",
  "No obligation to continue.",
];

export function RiskReversalSection() {
  return (
    <section className={section} aria-label="Our commitment">
      <div className="max-w-[1000px] mx-auto">
        <span className="section-label">Our Commitment</span>
        <h2 className={`${h2} mb-8`}>Experience Our Service Before Paying for Management.</h2>
        <div className="glass-card p-6 md:p-8">
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-6">
            {COMMITMENTS.map((c) => (
              <li key={c} className="text-sm flex gap-2"><span className="text-[#4da3ff]">✓</span>{c}</li>
            ))}
          </ul>
          <p className={`text-sm ${muted} mb-3`}>
            If our agreed automation system fails to operate correctly due to an issue on our side, we will work to correct it and may extend the management trial at no additional management charge for up to {T.maxExtensionDays} days. Any additional advertising spend requires your approval.
          </p>
          <p className={fine}>We do not guarantee a specific number of leads, sales, appointments, revenue or Google rankings.</p>
        </div>
      </div>
    </section>
  );
}

const FOUNDING = [
  "Personalized campaign setup",
  `${T.days} days of management at no charge`,
  "Dedicated onboarding assistance",
  "Performance monitoring",
  "Personalized trial results review",
];

export function FoundingSection() {
  return (
    <section className={section} aria-label="Founding customer program">
      <div className="max-w-[1000px] mx-auto glass-card p-8 md:p-12 grid md:grid-cols-2 gap-8">
        <div>
          <span className="section-label">Founding Customer Program</span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-[-0.02em] mb-4">Become One of Our Founding Growth Partners.</h2>
          <p className={muted}>
            We are inviting our first three contractors to experience the ClickAdMedia Growth System and help us refine the service through real-world performance.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold mb-3">Participating businesses receive:</p>
          <Check items={FOUNDING} />
          <p className={`${fine} mt-5 mb-5`}>You fund your agreed advertising budget. The program is open to our first three qualified pilot businesses.</p>
          <a href="#apply" className="btn-secondary inline-block">Apply to Be a Founding Partner →</a>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Is the trial really free?", a: `There are no ClickAdMedia management fees during your ${T.days}-day trial. You fund your agreed ${BUDGET_SHORT} advertising budget.` },
  { q: `What happens after ${T.days} days?`, a: `We review your results together. If you choose to continue, our management service is ${AFTER} per month, plus your advertising budget.` },
  { q: "Do I need a website?", a: "Not necessarily. Depending on your business, we may use existing websites, dedicated landing pages or advertising lead forms." },
  { q: "Do I need to learn new software?", a: "No. We manage the system for you and provide straightforward updates and customer notifications." },
  { q: "Are my leads shared with other contractors?", a: "No. Your campaign is designed to generate inquiries specifically for your business." },
  { q: "Can you guarantee results?", a: "We cannot guarantee a specific number of leads or sales. Results depend on factors such as your market, offer, competition, advertising budget and customer availability. We provide transparent reporting so you can evaluate the service." },
  { q: "Am I locked into a contract?", a: "There is no obligation to continue after your initial trial." },
];

export function TrialFaqSection() {
  return (
    <section className={section} aria-label="Frequently asked questions">
      <div className="max-w-[860px] mx-auto">
        <h2 className={`${h2} mb-8`}>Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="glass-card px-6 py-4 group">
              <summary className="cursor-pointer font-semibold flex justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-[#4da3ff] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className={`text-sm ${muted} mt-3`}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action with the application form; `#apply` is the target of every trial button on the page. */
export function TrialApplySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="apply" className={`px-6 py-20 scroll-mt-32 ${headingLevel === "h2" ? "border-t border-white/10" : ""}`} aria-label="Apply for the 14-day growth trial">
      <div className="max-w-[1100px] mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10 items-start">
        <div>
          <span className="section-label">Start My {T.days}-Day Growth Trial</span>
          <Heading className={`${h2} mb-4`}>Ready to Put Your Business in Front of More Customers?</Heading>
          <p className={`${muted} mb-5`}>Experience what happens when advertising, lead capture, fast follow-up and appointment booking work together.</p>
          <p className="font-semibold mb-1">{BUDGET_SHORT} in advertising. {T.days} days of management at no charge.</p>
          <p className={`text-sm ${muted} mb-6`}>Then {AFTER} per month plus advertising, if you choose to continue.</p>
          <p className={fine}>
            Not ready for a trial? <Link to="/growth-audit" className="underline text-white">Get a free growth audit</Link> or <Link to="/pricing" className="underline text-white">see individual services and pricing</Link>.
          </p>
        </div>
        <div className="glass-card p-6 md:p-8"><TrialApplicationForm /></div>
      </div>
    </section>
  );
}
