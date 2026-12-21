import { Link } from "@tanstack/react-router";
import {
  BUNDLE_SAVINGS, GROWTH_PLANS, RINGBOSS_PLANS, WEBSITE_PLAN, formatPlanPrice, planCadenceLabel, type PublicPlan,
} from "@/lib/public-pricing";

const muted = "text-[rgba(255,255,255,0.62)]";

function Price({ plan }: { plan: PublicPlan }) {
  return (
    <p className="my-3 flex flex-wrap items-baseline gap-x-2">
      <span className="text-3xl font-extrabold">{formatPlanPrice(plan)}</span>
      <span className={`text-sm ${muted}`}>{planCadenceLabel(plan)}</span>
    </p>
  );
}

function Features({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="space-y-2 mb-6">
      {items.map((i) => (
        <li key={i} className="text-sm flex gap-2"><span className="text-[#3978F6]">✓</span>{i}</li>
      ))}
    </ul>
  );
}

function GetStarted({ plan, primary = false }: { plan: PublicPlan; primary?: boolean }) {
  return (
    <Link
      to="/contact"
      search={{ service: plan.inquiry }}
      className={`${primary ? "btn-primary" : "btn-secondary"} text-center mt-auto`}
      aria-label={`Get started with ${plan.name}`}
    >
      Get Started →
    </Link>
  );
}

/** Public price list, shared by the homepage and /pricing so the two never disagree. */
export function PricingSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="max-w-[720px] mb-10">
        <span className="section-label">Pricing</span>
        <Heading className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">
          Get Found Locally. Generate Inquiries. Answer Every Call.
        </Heading>
        <p className={muted}>
          Straightforward pricing for trades and local service businesses. Start with the website, then add what helps you win more local work.
        </p>
      </div>

      {/* Website */}
      <div className="glass-card border-2 !border-[#3978F6] p-6 md:p-10 grid md:grid-cols-2 gap-8 mb-6">
        <div className="flex flex-col">
          <span className="section-label">Start Here</span>
          <h3 className="text-2xl font-extrabold">{WEBSITE_PLAN.name}</h3>
          <Price plan={WEBSITE_PLAN} />
          <p className={`${muted} mb-6`}>{WEBSITE_PLAN.tagline} See a free, personalized preview first — you don&apos;t pay for a website you don&apos;t approve.</p>
          <div className="flex flex-wrap gap-3 mt-auto">
            <Link to="/free-preview" className="btn-primary text-center">Get my free website preview →</Link>
          </div>
        </div>
        <div>
          <Features items={WEBSITE_PLAN.features} />
          <p className="text-xs text-[rgba(255,255,255,0.5)]">{WEBSITE_PLAN.note} Hosting and optional services are disclosed separately.</p>
        </div>
      </div>

      {/* Local growth */}
      <div className="grid md:grid-cols-3 gap-6 mb-4">
        {GROWTH_PLANS.map((plan) => (
          <div key={plan.id} className={`glass-card p-6 md:p-8 flex flex-col ${plan.featured ? "border-2 !border-[#8050ff]" : ""}`}>
            {plan.featured && (
              <span className="self-start mb-3 rounded-full bg-[#8050ff]/20 text-[#c9b5ff] text-xs font-bold px-3 py-1">
                Save ${BUNDLE_SAVINGS}/month
              </span>
            )}
            <h3 className="text-xl font-extrabold">{plan.name}</h3>
            <Price plan={plan} />
            <p className={`text-sm ${muted} mb-5`}>{plan.tagline}</p>
            <Features items={plan.features} />
            <GetStarted plan={plan} primary={Boolean(plan.featured)} />
          </div>
        ))}
      </div>
      <p className="text-xs text-[rgba(255,255,255,0.5)] mb-10">
        Ad spend is paid separately by you, directly to the ad platform. It is not included in the management fee.
      </p>

      {/* RingBoss */}
      <div className="glass-card p-6 md:p-8 mb-6">
        <span className="section-label">Answer Every Call</span>
        <h3 className="text-2xl font-extrabold mb-2">RingBoss AI Receptionist</h3>
        <p className={`text-sm ${muted} mb-6 max-w-[640px]`}>An AI receptionist that picks up when you&apos;re on the job, so callers aren&apos;t left with voicemail.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {RINGBOSS_PLANS.map((plan) => (
            <div key={plan.id} className="rounded-xl border border-white/10 p-6 flex flex-col">
              <h4 className="text-lg font-bold">{plan.name}</h4>
              <Price plan={plan} />
              <p className={`text-sm ${muted} mb-5`}>{plan.tagline}</p>
              <GetStarted plan={plan} />
            </div>
          ))}
        </div>
        <p className="text-xs text-[rgba(255,255,255,0.5)] mt-5">RingBoss plans are priced in US dollars. All other prices are in Canadian dollars.</p>
      </div>

      {/* Consultation */}
      <div className="glass-card p-6 md:p-8 grid sm:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center">
        <div className="min-w-0">
          <h3 className="text-xl font-bold mb-1">Not sure where to start?</h3>
          <p className={`text-sm ${muted}`}>Book a free consultation and we&apos;ll recommend what fits your business.</p>
        </div>
        <Link to="/book-a-call" className="btn-secondary text-center whitespace-nowrap">Book a Free Consultation →</Link>
      </div>
    </div>
  );
}
