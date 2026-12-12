import { createFileRoute, Link } from "@tanstack/react-router";
import { useReveal } from "@/lib/use-reveal";
import plumberPreview from "@/assets/demos/plumber-preview.png.asset.json";
import rooferPreview from "@/assets/demos/roofer-preview.png.asset.json";
import hvacPreview from "@/assets/demos/hvac-preview.png.asset.json";
import electricianPreview from "@/assets/demos/electrician-preview.png.asset.json";
import cleanerPreview from "@/assets/demos/cleaner-preview.png.asset.json";
import contractorPreview from "@/assets/demos/contractor-preview.png.asset.json";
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
  { niche: "Plumber", tagline: "Northline Plumbing · Navy editorial design with luxury bathroom photography", img: plumberPreview.url, href: "/demos/plumber-demo.html" },
  { niche: "Roofer", tagline: "Summit Roofing Co. · Architectural imagery, warm cream and refined serif type", img: rooferPreview.url, href: "/demos/roofer-demo.html" },
  { niche: "HVAC", tagline: "Clearair Heating & Cooling · Airy blue tones and calm, contemporary interiors", img: hvacPreview.url, href: "/demos/hvac-demo.html" },
  { niche: "Electrician", tagline: "Voltway Electric · Cinematic night photography and bold industrial typography", img: electricianPreview.url, href: "/demos/electrician-demo.html" },
  { niche: "Cleaner", tagline: "Stillwell Home Care · Sage, cream and an elegant, considered home-care design", img: cleanerPreview.url, href: "/demos/cleaner-demo.html" },
  { niche: "Contractor", tagline: "Ashford Build Group · Minimalist luxury with a full-width architectural showcase", img: contractorPreview.url, href: "/demos/contractor-demo.html" },
];

function PortfolioPage() {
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

      <section className="px-6 py-16 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto">
          <span className="section-label">Design Inspiration</span>
          <h2 className="text-3xl font-extrabold mb-3">Explore Our Contractor Demos</h2>
          <p className="text-white/55 mb-8">Explore six premium, fully browsable website concepts. Each is a fictional business, separate from the real client websites above.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {demos.map((d) => (
              <div
                key={d.niche}
                className="glass-card overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={d.img}
                    alt={`${d.niche} website demo`}
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover object-top group-hover:scale-105 transition-transform duration-500"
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
                      to="/free-preview"
                      className="flex-1 py-2 rounded-lg text-xs font-semibold text-center border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.8)] hover:border-[#007bff] transition-colors"
                    >
                      Get My Preview
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[rgba(255,255,255,0.5)] text-sm mt-10 max-w-[600px] mx-auto">
            Fictional businesses and generated concept imagery — not client projects. Your personalized preview will reflect your own brand, services and photographs.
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
