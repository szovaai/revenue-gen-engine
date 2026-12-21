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

export const MAPS_PLAN: PublicPlan = {
  id: "maps",
  name: "Google Maps Management",
  inquiry: "Google Maps Management",
  amount: 199,
  currency: "CAD",
  cadence: "month",
  tagline: "Get found when locals search for your trade.",
  features: [
    "Google Business Profile management",
    "Services, service areas and hours kept current",
    "Regular photo and post updates",
    "Review request and response support",
    "Monthly visibility summary",
  ],
};

export const ADS_PLAN: PublicPlan = {
  id: "ads",
  name: "AI-Assisted Ad Management",
  inquiry: "AI-Assisted Ad Management",
  amount: 299,
  currency: "CAD",
  cadence: "month",
  plusAdSpend: true,
  tagline: "Generate inquiries with managed local ads.",
  features: [
    "Campaign setup and ongoing management",
    "AI-assisted ad copy and targeting",
    "Call and form inquiry tracking",
    "Budget monitoring and adjustments",
    "Monthly performance summary",
  ],
};

export const BUNDLE_PLAN: PublicPlan = {
  id: "bundle",
  name: "Business Growth Bundle",
  inquiry: "Business Growth Bundle",
  amount: 449,
  currency: "CAD",
  cadence: "month",
  plusAdSpend: true,
  featured: true,
  tagline: "Google Maps management and ad management together.",
  features: [
    "Everything in Google Maps Management",
    "Everything in AI-Assisted Ad Management",
    "One plan, one monthly summary",
  ],
};

export const GROWTH_PLANS = [MAPS_PLAN, ADS_PLAN, BUNDLE_PLAN] as const;

/** What the bundle saves each month against buying its two plans separately. */
export const BUNDLE_SAVINGS = MAPS_PLAN.amount + ADS_PLAN.amount - BUNDLE_PLAN.amount;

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

export const PUBLIC_PLANS: readonly PublicPlan[] = [WEBSITE_PLAN, ...GROWTH_PLANS, ...RINGBOSS_PLANS];

export function formatPlanPrice(plan: PublicPlan): string {
  return `$${plan.amount.toLocaleString("en-CA")} ${plan.currency}`;
}

export function planCadenceLabel(plan: PublicPlan): string {
  if (plan.cadence === "one-time") return "one-time";
  return plan.plusAdSpend ? "/month + ad spend" : "/month";
}
