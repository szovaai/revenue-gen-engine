import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientSitesGallery } from "@/components/cam/ClientSitesGallery";
import { OwnershipSection } from "@/components/cam/Ownership";
import { PricingSection } from "@/components/cam/PricingSection";
import { GrowthAuditSection } from "@/components/cam/GrowthAuditForm";
import { GrowthSystemSection, HowItWorksSection, ProblemSection } from "@/components/cam/GrowthSystem";
import { IndustryCards } from "@/components/cam/Industries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClickAdMedia — More Leads, Calls & Booked Jobs for Contractors" },
      { name: "description", content: "The done-for-you growth system for contractors and local service businesses. Get Found $199 CAD/month, Get Leads $449 CAD/month plus ad spend, or a custom Complete Growth System. Free growth audit." },
      { property: "og:title", content: "ClickAdMedia — More Leads. More Calls. More Booked Jobs." },
      { property: "og:description", content: "Local marketing, websites, AI reception and customer follow-up in one connected, managed system. Clear pricing and a free growth audit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const muted = "text-[rgba(255,255,255,0.62)]";

const TRUST = [
  "One dedicated growth partner",
  "Done-for-you setup and management",
  "Clear, transparent pricing",
  "Measurable performance",
];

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
          <p className="text-xl md:text-2xl font-semibold mb-5 max-w-[680px]">
            The done-for-you growth system built for contractors and local service businesses.
          </p>
          <p className={`text-lg ${muted} mb-3 max-w-[680px]`}>
            We bring together local marketing, professional websites, AI-powered reception and automated customer follow-up into one connected solution designed to help you win more business.
          </p>
          <p className="text-lg text-white mb-8 max-w-[680px]">You focus on doing great work. We focus on helping you grow.</p>
          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#growth-audit" className="btn-primary">Get My Free Growth Audit →</a>
            <a href="#how-it-works" className="btn-secondary">See How It Works</a>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[rgba(255,255,255,0.75)]">
            {TRUST.map((b) => (
              <li key={b} className="flex gap-2"><span className="text-[#4da3ff]">✓</span>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <ProblemSection />
      <GrowthSystemSection showLink />
      <HowItWorksSection />

      <section className="px-6 py-20 border-t border-white/10" aria-label="Pricing">
        <PricingSection />
      </section>

      <section className="px-6 py-20 border-t border-white/10" aria-label="Industries we serve">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[700px] mb-10">
            <span className="section-label">Industries We Serve</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em]">Built for Businesses That Work With Their Hands.</h2>
          </div>
          <IndustryCards />
          <div className="mt-8"><Link to="/website-designs" className="btn-secondary">View Industry Website Designs →</Link></div>
        </div>
      </section>

      <section className="px-6 py-20 border-t border-white/10" aria-label="Featured client websites">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-[700px] mb-10">
            <span className="section-label">Client Websites</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">Built Around Real Businesses.</h2>
            <p className={muted}>A selection of completed client websites. Website design concepts are shown separately and labelled as concepts.</p>
          </div>
          <ClientSitesGallery limit={3} />
          <div className="mt-8 text-center"><Link to="/portfolio" className="btn-secondary">View All Client Websites →</Link></div>
        </div>
      </section>

      <OwnershipSection />

      <GrowthAuditSection
        heading="Ready to Win More Local Business?"
        intro="Find out where you're missing customer opportunities and discover how ClickAdMedia can help build a connected growth system for your business."
      />
    </>
  );
}
