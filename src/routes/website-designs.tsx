import { createFileRoute, Link } from "@tanstack/react-router";
import { DesignGallery } from "@/components/cam/DesignGallery";

export const Route = createFileRoute("/website-designs")({
  head: () => ({
    meta: [
      { title: "Website Designs for Trades — ClickAdMedia" },
      { name: "description", content: "Plumber, electrician, HVAC, roofing, landscaping and contractor website design concepts. Customized for your business with a clear, project-specific quote and free preview first." },
      { property: "og:title", content: "Website Designs for Trades — ClickAdMedia" },
      { property: "og:description", content: "Explore trade-specific website designs for plumbers, electricians, HVAC, roofers and contractors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignsPage,
});

function DesignsPage() {
  return (
    <>
      <section className="pt-24 pb-12 px-6">
        <div className="max-w-[900px] mx-auto text-center">
          <span className="section-label">Website Designs</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-[-0.02em] mb-4">Your Business Deserves a Website That Looks as Professional as Your Work.</h1>
          <p className="text-[rgba(255,255,255,0.6)] text-lg">Explore our premium website concepts, then request a free personalized preview designed specifically for your business.</p>
        </div>
      </section>
      <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><DesignGallery /></div></section>
      <section className="px-6 pb-24">
        <p className="max-w-[800px] mx-auto text-center text-xs text-[rgba(255,255,255,0.45)]">
          These are design concepts for fictional businesses, shown to illustrate style direction. Your site is customized with your own branding, services, photos and content.
        </p>
        <div className="text-center mt-8"><Link to="/free-preview" className="btn-primary">Get My Free Website Preview →</Link></div>
      </section>
    </>
  );
}
