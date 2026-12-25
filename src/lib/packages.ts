// Website projects are quoted individually. Monthly plan IDs match Stripe lookup keys.
export const PACKAGES = {
  website: {
    name: "Professional Website",
    priceId: null,
    amountCad: 1000,
    priceLabel: "$1,000 CAD one-time",
    cadence: "one-time",
  },
  care: {
    name: "Website Care",
    priceId: "website_care_monthly",
    amountCad: 49,
    priceLabel: "$49 CAD/month",
    cadence: "monthly",
  },
  crm: {
    name: "Website + CRM",
    priceId: "website_crm_monthly",
    amountCad: 99,
    priceLabel: "from $99 CAD/month",
    cadence: "monthly",
  },
  whiteGlove: {
    name: "White-Glove Digital Setup",
    priceId: null,
    amountCad: null,
    priceLabel: "Custom quote",
    cadence: "quoted",
  },
} as const;

export const INQUIRY_PACKAGE_OPTIONS = [
  "Professional Website",
  "Get Found",
  "Get Leads",
  "14-Day Growth Trial",
  "Complete Growth System",
  "Get Leads + $500 Website (6-month commitment)",
  "AI-Assisted Ad Management",
  "RingBoss AI Receptionist — Starter",
  "RingBoss AI Receptionist — Pro",
  "Website + CRM",
  "White-Glove Digital Setup",
  "Website Care",
  "Custom Project",
] as const;

export const PRICE_LABELS: Record<string, string> = {
  premium_website_onetime: "Premium Trade Website",
  website_care_monthly: "Website Care ($49 CAD/mo)",
  website_crm_monthly: "Website + CRM ($99 CAD/mo)",
  preview_website_offer: "Website Design (preview offer)",
  growth_operator_monthly: "Growth Operator ($299 CAD/mo)",
  // legacy plans
  starter_onetime: "Website Build (legacy)",
  growth_monthly: "Growth Plan (legacy)",
  dominate_monthly: "Dominate Plan (legacy)",
};
