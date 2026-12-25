import { Link } from "@tanstack/react-router";
import {
  ADS_PLAN, COMPLETE_SYSTEM, GROWTH_TRIAL, GROWTH_TRIAL_AD_BUDGET, GET_FOUND_PLAN, GET_LEADS_PLAN, PACKAGES_LEAD, PACKAGE_SAVINGS, RINGBOSS_PLANS, SOPHIE_DEMO,
  WEBSITE_INCENTIVE, WEBSITE_INCENTIVE_TOTAL, WEBSITE_PLAN, formatCad, formatPlanPrice, planCadenceLabel,
  type PublicPlan,
} from "@/lib/public-pricing";

const muted = "text-[rgba(255,255,255,0.62)]";
const fine = "text-xs text-[rgba(255,255,255,0.5)]";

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

/**
 * Public price list, shared by the homepage and /pricing so the two never disagree.
 */
export function PricingSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const separately = GET_FOUND_PLAN.amount + ADS_PLAN.amount;
  return (
    <div id="packages" className="max-w-[1200px] mx-auto scroll-mt-40">
      <div className="max-w-[720px] mb-10">
        <span className="section-label">Packages &amp; Pricing</span>
        <Heading className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">
          Packages Built Around Outcomes.
        </Heading>
        <p className={muted}>
          Choose the result you want, not a stack of software. Start by getting found, add managed advertising to bring in inquiries, or try the complete system for 14 days with no management fee.
        </p>
      </div>

      {/* The three packages */}
      <div className="grid lg:grid-cols-3 gap-6 mb-4">
        {PACKAGES_LEAD.map((plan) => (
          <div key={plan.id} className="glass-card p-6 md:p-8 flex flex-col">
            <h3 className="text-2xl font-extrabold">{plan.name}</h3>
            <Price plan={plan} />
            <p className={`text-sm ${muted} mb-5`}>{plan.tagline}</p>
            <Features items={plan.features} />
            {plan.id === GET_LEADS_PLAN.id && (
              <p className="text-sm font-semibold text-[#c9b5ff] mb-5">
                Save ${PACKAGE_SAVINGS}/month compared with Get Found (${GET_FOUND_PLAN.amount}) and ad management (${ADS_PLAN.amount}) separately at ${separately}/month. Advertising spend is separate.
              </p>
            )}
            <GetStarted plan={plan} />
          </div>
        ))}
        <div className="glass-card p-6 md:p-8 flex flex-col border-2 !border-[#8050ff]">
          <span className="self-start mb-3 rounded-full bg-[#8050ff]/20 text-[#c9b5ff] text-xs font-bold px-3 py-1">
            Our flagship
          </span>
          <h3 className="text-2xl font-extrabold">{COMPLETE_SYSTEM.name}</h3>
          <p className="my-3 flex flex-wrap items-baseline gap-x-2">
            <span className="text-3xl font-extrabold">{formatCad(GROWTH_TRIAL.afterMonthly)}</span>
            <span className={`text-sm ${muted}`}>/month + ad budget, after your trial</span>
          </p>
          <p className={`text-sm ${muted} mb-5`}>{COMPLETE_SYSTEM.tagline}</p>
          <Features items={COMPLETE_SYSTEM.features} />
          <p className={`${fine} mb-5`}>
            Starts with a {GROWTH_TRIAL.days}-day trial: you fund a {formatCad(GROWTH_TRIAL_AD_BUDGET)} advertising budget and pay ${GROWTH_TRIAL.managementFee} in management fees. No obligation to continue. Any usage limits or extra costs are confirmed before your campaign goes live.
          </p>
          <Link to="/growth-trial" className="btn-primary text-center mt-auto">
            Apply for My {GROWTH_TRIAL.days}-Day Growth Trial →
          </Link>
        </div>
      </div>
      <p className={`${fine} mb-10`}>
        Advertising spend is separate. You pay it directly to the ad platform and it is not included in the {formatPlanPrice(GET_LEADS_PLAN)}/month Get Leads price or in the Complete Growth System price. Get Found and Get Leads are month to month.
      </p>

      {/* Optional website incentive */}
      <div className="glass-card p-6 md:p-8 mb-10 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8">
        <div className="flex flex-col">
          <span className="section-label">Optional Website Offer</span>
          <h3 className="text-2xl font-extrabold mb-2">
            Standard website for {formatCad(WEBSITE_INCENTIVE.websiteAmount)} one-time with a six-month Get Leads commitment
          </h3>
          <p className={`text-sm ${muted} mb-6`}>
            Need a website too? Commit to Get Leads for {WEBSITE_INCENTIVE.months} months and the standard Professional Website is {formatCad(WEBSITE_INCENTIVE.websiteAmount)} instead of {formatCad(WEBSITE_PLAN.amount)}.
          </p>
          <Link
            to="/contact"
            search={{ service: WEBSITE_INCENTIVE.inquiry }}
            className="btn-secondary text-center mt-auto self-start"
          >
            Ask About the {formatCad(WEBSITE_INCENTIVE.websiteAmount).replace(" CAD", "")} Website Offer →
          </Link>
        </div>
        <div>
          <dl className="text-sm space-y-2 mb-4">
            <div className="flex justify-between gap-4">
              <dt className={muted}>Standard website, one-time</dt>
              <dd className="font-semibold whitespace-nowrap">{formatCad(WEBSITE_INCENTIVE.websiteAmount)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className={muted}>Get Leads, {WEBSITE_INCENTIVE.months} months × {formatCad(GET_LEADS_PLAN.amount)}</dt>
              <dd className="font-semibold whitespace-nowrap">{formatCad(WEBSITE_INCENTIVE.months * GET_LEADS_PLAN.amount)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/15 pt-3">
              <dt className="font-bold">Full cost for six months, before ad spend</dt>
              <dd className="font-extrabold text-lg whitespace-nowrap">{formatCad(WEBSITE_INCENTIVE_TOTAL)}</dd>
            </div>
          </dl>
          <p className={fine}>
            Ad spend is separate. The six-month commitment applies only to this website offer; it is not a condition of Get Found, Get Leads or the regular-price website.
          </p>
        </div>
      </div>

      {/* Individual services */}
      <h3 className="text-xl font-extrabold mb-4">Individual Services</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="glass-card p-6 md:p-8 flex flex-col">
          <h4 className="text-xl font-extrabold">{WEBSITE_PLAN.name}</h4>
          <Price plan={WEBSITE_PLAN} />
          <p className={`text-sm ${muted} mb-5`}>{WEBSITE_PLAN.tagline} See a free, personalized preview first — you don&apos;t pay for a website you don&apos;t approve.</p>
          <Features items={WEBSITE_PLAN.features} />
          <p className={`${fine} mb-5`}>{WEBSITE_PLAN.note} Hosting and optional services are disclosed separately.</p>
          <Link to="/free-preview" className="btn-secondary text-center mt-auto">Get my free website preview →</Link>
        </div>
        <div className="glass-card p-6 md:p-8 flex flex-col">
          <h4 className="text-xl font-extrabold">{ADS_PLAN.name}</h4>
          <Price plan={ADS_PLAN} />
          <p className={`text-sm ${muted} mb-5`}>{ADS_PLAN.tagline}</p>
          <Features items={ADS_PLAN.features} />
          <p className={`${fine} mb-5`}>Ad spend is separate and paid directly to the ad platform.</p>
          <GetStarted plan={ADS_PLAN} />
        </div>
      </div>

      {/* RingBoss */}
      <div className="glass-card p-6 md:p-8 mb-6">
        <span className="section-label">Answer Every Call</span>
        <h3 className="text-2xl font-extrabold mb-2">RingBoss AI Receptionist</h3>
        <p className={`text-sm ${muted} mb-6 max-w-[640px]`}>An AI receptionist that picks up when you&apos;re on the job, so callers aren&apos;t left with voicemail.</p>

        <div className="rounded-xl border border-[#8050ff]/50 bg-[#8050ff]/10 p-6 mb-6 grid sm:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#c9b5ff] mb-1">Live demo</p>
            <h4 className="text-lg font-bold mb-1">Call Sophie, our RingBoss demo receptionist.</h4>
            <p className={`text-sm ${muted}`}>Hear how an AI receptionist answers before you choose a plan. Sophie is a demo line, not a live person.</p>
          </div>
          <a href={`tel:${SOPHIE_DEMO.tel}`} className="btn-primary text-center whitespace-nowrap" aria-label={`Call Sophie at ${SOPHIE_DEMO.display}`}>
            Call Sophie: {SOPHIE_DEMO.display}
          </a>
        </div>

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
        <p className={`${fine} mt-5`}>RingBoss plans are priced in US dollars. All other prices are in Canadian dollars.</p>
      </div>

      {/* Audit / consultation */}
      <div className="glass-card p-6 md:p-8 grid sm:grid-cols-[minmax(0,1fr)_auto] gap-5 items-center">
        <div className="min-w-0">
          <h3 className="text-xl font-bold mb-1">Not sure which package fits?</h3>
          <p className={`text-sm ${muted}`}>Request a free growth audit, or book a free consultation and we&apos;ll recommend what fits your business.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/growth-audit" className="btn-primary text-center whitespace-nowrap">Get My Free Growth Audit →</Link>
          <Link to="/book-a-call" className="btn-secondary text-center whitespace-nowrap">Book a Free Consultation →</Link>
        </div>
      </div>
    </div>
  );
}
