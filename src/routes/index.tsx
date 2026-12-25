import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientSitesGallery } from "@/components/cam/ClientSitesGallery";
import { GrowthSystemSection } from "@/components/cam/GrowthSystem";
import {
  FoundingSection, PhoneSection, ReportingSection, RiskReversalSection, TRIAL_SUMMARY, TrialApplySection,
  TrialFaqSection, TrialOfferSection, TrialStepsSection, WhyChooseSection,
} from "@/components/cam/GrowthTrial";
import { IndustryCards } from "@/components/cam/Industries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClickAdMedia — More Leads, Calls & Booked Jobs for Contractors" },
      { name: "description", content: "The done-for-you growth system for contractors. Try it for 14 days with a $210 CAD advertising budget and $0 management fees, then $299 CAD/month plus advertising if you continue." },
      { property: "og:title", content: "ClickAdMedia — More Leads. More Calls. More Booked Jobs." },
      { property: "og:description", content: "Advertising, lead capture, fast follow-up and appointment booking, managed for you. Start with a 14-day growth trial and no obligation to continue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const muted = "text-[rgba(255,255,255,0.62)]";

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-16 md:pt-24 pb-16">
        <div className="max-w-[820px] mx-auto">
          <span className="section-label">Your Done-for-You Business Growth Partner</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05] mb-5">
            More Leads. More Calls. <span className="text-gradient">More Booked Jobs.</span>
          </h1>
          <p className="text-xl md:text-2xl font-semibold mb-5 max-w-[700px]">
            The done-for-you growth system built for contractors who want more business without having to manage complicated marketing technology.
          </p>
          <p className={`text-lg ${muted} mb-3 max-w-[680px]`}>
            We help attract potential customers, respond to inquiries, qualify leads and book appointments directly into your calendar.
          </p>
          <p className="text-lg text-white mb-8 max-w-[680px]">You focus on doing the work. We focus on helping you bring it in.</p>
          <div className="flex flex-wrap gap-3 mb-5">
            <a href="#apply" className="btn-primary !py-4 !px-7">Start My 14-Day Growth Trial →</a>
            <a href="#how-it-works" className="btn-secondary !py-4 !px-7">See How It Works</a>
          </div>
          <p className="text-sm text-[rgba(255,255,255,0.75)]">{TRIAL_SUMMARY}</p>
        </div>
      </section>

      <GrowthSystemSection
        showLink
        heading="You Do the Work. We Help Bring It In."
        intro="From attracting potential customers to booking appointments, our connected growth system helps manage the entire journey."
      />
      <TrialOfferSection />
      <WhyChooseSection />
      <PhoneSection />
      <TrialStepsSection />
      <ReportingSection />

      <section className="px-6 py-20 border-t border-white/10" aria-label="Industries we serve">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[760px] mb-10">
            <span className="section-label">Industries We Serve</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">Built for Contractors and Local Service Businesses.</h2>
            <p className={muted}>Our core growth system is customized to each customer&apos;s business, services and local market.</p>
          </div>
          <IndustryCards />
        </div>
      </section>

      <section className="px-6 py-20 border-t border-white/10" aria-label="Featured client websites">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-[700px] mb-10">
            <span className="section-label">Client Websites</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">Built Around Real Businesses.</h2>
            <p className={muted}>A selection of completed client websites.</p>
          </div>
          <ClientSitesGallery limit={3} />
          <div className="mt-8 text-center"><Link to="/portfolio" className="btn-secondary">View All Client Websites →</Link></div>
        </div>
      </section>

      <RiskReversalSection />
      <FoundingSection />
      <TrialFaqSection />
      <TrialApplySection />
    </>
  );
}
