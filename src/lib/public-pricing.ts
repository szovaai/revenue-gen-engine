// Public price list shown on the homepage and /pricing. No checkout is attached:
// the website leads to the free preview and every other plan to the contact intake.
export type PublicPlan = {
  id: string;
  name: string;
  /** Value preselected in the contact intake's service field. */
  inquiry: string;
  amount: number;
  currency: "CAD" | "USD";
  cadence: "one-time" | "month";
  plusAdSpend?: boolean;
  tagline: string;
  features: readonly string[];
  note?: string;
  featured?: boolean;
};

// ── The two lead packages ────────────────────────────────────────────────
export const GET_FOUND_PLAN: PublicPlan = {
  id: "get-found",
  name: "Get Found",
  inquiry: "Get Found",
  amount: 199,
  currency: "CAD",
  cadence: "month",
  tagline: "Show up when locals search for your trade.",
  features: [
    "Google Maps and Google Business Profile management",
    "Review requests",
    "Visibility report",
    "Website check",
  ],
};

export const GET_LEADS_PLAN: PublicPlan = {
  id: "get-leads",
  name: "Get Leads",
  inquiry: "Get Leads",
  amount: 449,
  currency: "CAD",
  cadence: "month",
  plusAdSpend: true,
  featured: true,
  tagline: "Everything in Get Found, plus managed ads that bring in inquiries.",
  features: [
    "Everything in Get Found",
    "Ad management",
    "AI-assisted ad creative production",
    "Split testing",
    "Ongoing optimization",
    "Lead tracking",
  ],
};

export const PACKAGES_LEAD = [GET_FOUND_PLAN, GET_LEADS_PLAN] as const;

// ── Individual services ──────────────────────────────────────────────────
export const WEBSITE_PLAN: PublicPlan = {
  id: "website",
  name: "Professional Website",
  inquiry: "Professional Website",
  amount: 1000,
  currency: "CAD",
  cadence: "one-time",
  tagline: "A professional site that turns local searches into inquiries.",
  features: [
    "Custom design for your trade",
    "Mobile-friendly on every device",
    "Homepage and core service pages",
    "Click-to-call and quote-request form",
    "Basic on-page SEO setup",
    "You own the finished website",
  ],
  note: "Standard scope. Larger or more complex projects are quoted after your free preview.",
};

export const ADS_PLAN: PublicPlan = {
  id: "ads",
  name: "AI-Assisted Ad Management",
  inquiry: "AI-Assisted Ad Management",
  amount: 299,
  currency: "CAD",
  cadence: "month",
  plusAdSpend: true,
  tagline: "Managed local ads on their own, without Get Found.",
  features: [
    "Campaign setup and ongoing management",
    "Ad copy and visuals created for your approval",
    "Split testing of ad variations",
    "Call and form inquiry tracking",
  ],
};

/** What Get Leads saves each month against Get Found plus ad management bought separately. */
export const PACKAGE_SAVINGS = GET_FOUND_PLAN.amount + ADS_PLAN.amount - GET_LEADS_PLAN.amount;

// ── Optional website incentive ───────────────────────────────────────────
// A standard website at a reduced one-time price, only with a Get Leads commitment.
export const WEBSITE_INCENTIVE = {
  websiteAmount: 500,
  months: 6,
  currency: "CAD",
  inquiry: "Get Leads + $500 Website (6-month commitment)",
} as const;

/** Full cost of the incentive over its commitment, before ad spend. */
export const WEBSITE_INCENTIVE_TOTAL =
  WEBSITE_INCENTIVE.websiteAmount + WEBSITE_INCENTIVE.months * GET_LEADS_PLAN.amount;

// ── RingBoss ─────────────────────────────────────────────────────────────
export const RINGBOSS_PLANS: readonly PublicPlan[] = [
  {
    id: "ringboss-starter",
    name: "RingBoss Starter",
    inquiry: "RingBoss AI Receptionist — Starter",
    amount: 39,
    currency: "USD",
    cadence: "month",
    tagline: "An AI receptionist so calls get answered.",
    features: [],
  },
  {
    id: "ringboss-pro",
    name: "RingBoss Pro",
    inquiry: "RingBoss AI Receptionist — Pro",
    amount: 99,
    currency: "USD",
    cadence: "month",
    tagline: "For busier phones and growing teams.",
    features: [],
  },
];

/** Sophie, the RingBoss demo receptionist visitors can call. */
export const SOPHIE_DEMO = { display: "+1 825 769 5256", tel: "+18257695256" } as const;

/** Tag sent as the service on free growth audit requests. */
export const GROWTH_AUDIT_INQUIRY = "Free Growth Audit";

export const PUBLIC_PLANS: readonly PublicPlan[] = [...PACKAGES_LEAD, WEBSITE_PLAN, ADS_PLAN, ...RINGBOSS_PLANS];

export function formatCad(amount: number): string {
  return `$${amount.toLocaleString("en-CA")} CAD`;
}

export function formatPlanPrice(plan: PublicPlan): string {
  return `$${plan.amount.toLocaleString("en-CA")} ${plan.currency}`;
}

export function planCadenceLabel(plan: PublicPlan): string {
  if (plan.cadence === "one-time") return "one-time";
  return plan.plusAdSpend ? "/month + ad spend" : "/month";
}
