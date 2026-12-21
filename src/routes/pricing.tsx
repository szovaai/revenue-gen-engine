import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useStripeCheckout } from "@/hooks/use-stripe-checkout";
import { useAuth } from "@/hooks/use-auth";
import { PACKAGES } from "@/lib/packages";
import { OwnItBlock } from "@/components/cam/Ownership";
import { PricingSection } from "@/components/cam/PricingSection";
import { GrowthAuditSection } from "@/components/cam/GrowthAuditForm";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing for Contractors — Get Found & Get Leads Packages | ClickAdMedia" },
      { name: "description", content: "Get Found $199 CAD/month. Get Leads $449 CAD/month plus ad spend. Professional website $1,000 CAD one-time, ad management $299 CAD/month, RingBoss AI receptionist from $39 USD/month." },
      { property: "og:title", content: "ClickAdMedia Pricing" },
      { property: "og:description", content: "Two clear packages for contractors, plus individual services. Ad spend is separate. Free growth audit available." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

const muted = "text-[rgba(255,255,255,0.62)]";

function List({ items }: { items: string[] }) {
  return <ul className="space-y-2 mb-6 flex-1">{items.map((i) => <li key={i} className="text-sm flex gap-2"><span className="text-[#3978F6]">✓</span>{i}</li>)}</ul>;
}

function PricingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { openCheckout, closeCheckout, isOpen, checkoutElement } = useStripeCheckout();

  const buy = (priceId: string) => {
    if (!user) {
      navigate({ to: "/auth", search: { next: "/pricing" } as never });
      return;
    }
    openCheckout({
      priceId,
      customerEmail: user.email,
      userId: user.id,
      returnUrl: `${window.location.origin}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    });
  };

  return (
    <>
      <section className="pt-24 pb-16 px-6">
        <PricingSection headingLevel="h1" />
      </section>

      <GrowthAuditSection />

      <section className="px-6 pb-16">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl font-extrabold mb-2">Need More Than the Standard Website?</h2>
          <p className={`${muted} text-sm mb-6`}>These are quoted to your scope after a short conversation.</p>
        </div>
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-6">
          <div className="glass-card p-8 flex flex-col">
            <span className="section-label">Website + CRM</span>
            <h2 className="text-2xl font-extrabold">{PACKAGES.crm.name}</h2>
            <p className="text-3xl font-extrabold my-3">Custom quote</p>
            <p className="text-xs text-[rgba(255,255,255,0.5)] mb-4">Website setup is custom-quoted separately. Monthly plan confirmed in your quote.</p>
            <List items={["Everything in Professional Website", "Website forms connected to Leadstack CRM", "Centralized lead & contact management", "Estimate or appointment request workflows", "Configured lead notifications", "Website care per plan", "Basic support for the integrated system"]} />
            <Link to="/contact" search={{ service: "Website + CRM" }} className="btn-secondary text-center">Get a Website + CRM Quote →</Link>
          </div>
          <div className="glass-card p-8 flex flex-col">
            <span className="section-label">White-Glove</span>
            <h2 className="text-2xl font-extrabold">{PACKAGES.whiteGlove.name}</h2>
            <p className="text-3xl font-extrabold my-3">Custom quote</p>
            <p className="text-xs text-[rgba(255,255,255,0.5)] mb-4">Includes your website and agreed digital setup. One clear quote based on the full scope.</p>
            <List items={["Consultation & requirements gathering", "Website customization and launch", "CRM configuration & lead pipeline", "Booking / estimate-request setup", "Supported integrations & notifications", "Guided onboarding, training & handover"]} />
            <Link to="/contact" search={{ service: "White-Glove Digital Setup" }} className="btn-secondary text-center">Request White-Glove Setup →</Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl font-extrabold mb-6">Ongoing Plans</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-8 flex flex-col">
              <h3 className="text-xl font-bold">Website Care</h3>
              <p className={`text-sm ${muted} my-3`}>Website-only maintenance.</p>
              <List items={["Hosting or hosting coordination", "Routine maintenance", "Basic technical monitoring", "Allowance for minor content edits", "Support for common website issues"]} />
              <button onClick={() => buy(PACKAGES.care.priceId)} className="btn-secondary text-center">Add Website Care →</button>
            </div>
            <div className="glass-card p-8 flex flex-col">
              <h3 className="text-xl font-bold">Website + CRM Plan</h3>
              <p className={`text-sm ${muted} my-3`}>Website care plus lead management. Website setup is custom-quoted separately.</p>
              <List items={["Website care as specified in the plan", "Leadstack CRM access", "Lead capture and organization", "Configured booking or estimate workflows", "Defined support allowance"]} />
              <button onClick={() => buy(PACKAGES.crm.priceId)} className="btn-secondary text-center">Start Website + CRM →</button>
            </div>
          </div>
          <p className="text-xs text-[rgba(255,255,255,0.45)] mt-6">
            Plans don&apos;t include unlimited support, unlimited messaging or every CRM feature. Extra functionality, extensive content creation, advanced integrations and custom development may need a separate quote.
          </p>
          {!user && <p className="text-xs text-[rgba(255,255,255,0.45)] mt-2">You&apos;ll be asked to sign in first so we can link your purchase to your account.</p>}
        </div>
      </section>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="min-h-screen flex items-start justify-center p-4 pt-10">
            <div className="bg-white rounded-lg w-full max-w-2xl relative">
              <button onClick={closeCheckout} className="absolute -top-10 right-0 text-white text-sm hover:underline">← Cancel</button>
              {checkoutElement}
            </div>
          </div>
        </div>
      )}

      <section className="px-6 pb-4"><OwnItBlock /></section>

      <section className="py-20 px-6 text-center">
        <h2 className="text-2xl font-bold mb-3">See What We Can Build for Your Business.</h2>
        <p className={`${muted} mb-6`}>Tell us your trade, services, and goals. We&apos;ll recommend the right scope and create your free website preview. No obligation.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/free-preview" className="btn-primary">Get my free website preview →</Link>
          <Link to="/book-a-call" className="btn-secondary">Book a Free Consultation →</Link>
        </div>
      </section>
    </>
  );
}
