import { createFileRoute } from "@tanstack/react-router";
import { FinalCta } from "@/components/cam/GrowthSystem";
import { IndustryDetailCards } from "@/components/cam/Industries";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — Trades & Local Service Businesses | ClickAdMedia" },
      { name: "description", content: "Done-for-you growth for plumbing, HVAC, electrical, roofing, concrete, landscaping, renovation and general contracting businesses." },
      { property: "og:title", content: "Built for Businesses That Work With Their Hands" },
      { property: "og:description", content: "ClickAdMedia helps trades and local service businesses get found, get leads and book more jobs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <section className="px-6 pt-16 md:pt-24 pb-20">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-[760px] mb-10">
            <span className="section-label">Industries We Serve</span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-[-0.02em] mb-4">Built for Businesses That Work With Their Hands.</h1>
            <p className="text-[rgba(255,255,255,0.62)]">
              The same growth system, shaped around how customers look for and hire your trade.
            </p>
          </div>
          <IndustryDetailCards />
          <p className="text-xs text-[rgba(255,255,255,0.5)] mt-6">
            Website design concepts show fictional businesses. Client websites are shown separately in our portfolio.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
