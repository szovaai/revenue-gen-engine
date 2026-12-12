import { createFileRoute, Link } from "@tanstack/react-router";
import { useReveal } from "@/lib/use-reveal";
import { portfolioImg } from "@/lib/cam-assets";
import { ClientSitesGallery } from "@/components/cam/ClientSitesGallery";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Client Website Portfolio — ClickAdMedia.co" },
      {
        name: "description",
        content:
          "Explore ClickAdMedia client websites for construction, lighting, automotive, and premium brands. Request your free personalized website preview.",
      },
      { property: "og:title", content: "Client Website Portfolio — ClickAdMedia.co" },
      { property: "og:description", content: "Explore our client websites, from local services to premium brands. See your own website before you pay." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

const demos = [
  { niche: "Plumber", tagline: "Mobile-first, click-to-call, emergency service layout", img: portfolioImg["plumber-emergency"], href: "/demos/plumber-demo.html" },
  { niche: "Roofer", tagline: "Storm damage focus, insurance claims, gallery-ready", img: portfolioImg.roofer, href: "/demos/roofer-demo.html" },
  { niche: "HVAC", tagline: "Seasonal offers, maintenance plans, 24/7 emergency", img: portfolioImg.hvac, href: "/demos/hvac-demo.html" },
  { niche: "Electrician", tagline: "Residential & commercial, panel upgrades, lighting", img: portfolioImg.electrician, href: "/demos/electrician-demo.html" },
  { niche: "Cleaner", tagline: "Recurring plans, move-in/move-out, online booking", img: portfolioImg.cleaner, href: "/demos/cleaner-demo.html" },
  { niche: "Contractor", tagline: "Remodels, additions, new builds, project gallery", img: portfolioImg.contractor, href: "/demos/contractor-demo.html" },
];

function PortfolioPage() {
  const gridRef = useReveal<HTMLElement>();
  const ctaRef = useReveal<HTMLElement>();

  return (
    <>
      <section className="relative pt-32 pb-16 px-6">
        <div className="max-w-[1280px] mx-auto text-center">
          <span className="section-label">Our Work</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] mb-4">
            Real Businesses.
            <br />
            <span className="text-gradient">Distinctive Websites.</span>
          </h1>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-[600px] mx-auto">
            Explore our client website portfolio — from local service businesses to premium brands.
            Each website brings its own identity, story, and customer journey.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20" aria-label="Client website portfolio">
        <div className="max-w-[1280px] mx-auto">
          <ClientSitesGallery />
          <p className="text-center text-white/55 text-sm mt-8">Screenshots of client websites. Select a project to explore the full page.</p>
        </div>
      </section>

      <section ref={gridRef} className="px-6 py-16 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto">
          <span className="section-label">Design Inspiration</span>
          <h2 className="text-3xl font-extrabold mb-3">Explore Our Contractor Demos</h2>
          <p className="text-white/55 mb-8">These sample layouts are design demos, separate from the client websites above.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {demos.map((d, i) => (
              <div
                key={d.niche}
                className={`reveal reveal-delay-${(i % 4) + 1} glass-card overflow-hidden group`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={d.img}
                    alt={`${d.niche} website demo`}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      background: "rgba(10,22,40,0.9)",
                      border: "1px solid rgba(0,123,255,0.3)",
                      color: "#007bff",
                    }}
                  >
                    DEMO
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-base mb-1">{d.niche}</h4>
                  <p className="text-[12px] text-[rgba(255,255,255,0.5)] mb-3">{d.tagline}</p>
                  <div className="flex gap-2">
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg text-xs font-semibold text-center"
                      style={{ background: "var(--cam-gradient)" }}
                    >
                      View Live Demo →
                    </a>
                    <Link
                      to="/book-a-call"
                      className="flex-1 py-2 rounded-lg text-xs font-semibold text-center border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.8)] hover:border-[#007bff] transition-colors"
                    >
                      Want This?
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[rgba(255,255,255,0.5)] text-sm mt-10 max-w-[600px] mx-auto">
            These are generic demos. We&apos;ll customize yours with your business name, logo, and photos.
          </p>
        </div>
      </section>

      <section ref={ctaRef} className="relative py-24 px-6 overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #007bff, #00c6ff, transparent)",
          }}
        />
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="reveal text-3xl md:text-4xl font-extrabold tracking-[-0.02em] mb-3">
            Like What You See?
          </h2>
          <p className="reveal reveal-delay-1 text-[rgba(255,255,255,0.55)] mb-8">
            Request a free personalized website preview. Get a clear custom quote before you commit.
          </p>
          <div className="reveal reveal-delay-2">
            <Link to="/free-preview" className="btn-primary" style={{ boxShadow: "var(--cam-glow)" }}>
              Get my free website preview →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
