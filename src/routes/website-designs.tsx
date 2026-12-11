import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DESIGNS } from "@/lib/designs";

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

export function DesignGallery() {
  const [open, setOpen] = useState<(typeof DESIGNS)[number] | null>(null);
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {DESIGNS.map((d, i) => (
          <article key={d.slug} className="group flex flex-col">
            <button onClick={() => { setView("desktop"); setOpen(d); }} className="relative block text-left" aria-label={`Preview the ${d.trade} website concept`}>
              <div className="overflow-hidden rounded-md border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[rgba(255,255,255,0.08)]">
                  <span className="size-2 rounded-full bg-[rgba(255,255,255,0.25)]" /><span className="size-2 rounded-full bg-[rgba(255,255,255,0.18)]" /><span className="size-2 rounded-full bg-[rgba(255,255,255,0.12)]" />
                </div>
                <img src={d.image} alt={`${d.trade} website design concept for ${d.concept}, desktop view`} width={1280} height={800} loading="lazy" className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
              </div>
              <div className="absolute -bottom-6 right-3 w-[22%] overflow-hidden rounded-[10px] border-2 border-[rgba(255,255,255,0.7)] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:-translate-y-1 motion-reduce:transition-none">
                <img src={d.mobile} alt="" width={540} height={960} loading="lazy" className="w-full aspect-[9/16] object-cover object-top" />
              </div>
            </button>
            <div className="pt-10 flex flex-col flex-1">
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <h3 className="text-xl font-bold">{d.trade}</h3>
                <span className="text-[11px] font-mono text-[rgba(255,255,255,0.4)]">0{i + 1}</span>
              </div>
              <p className="text-xs font-mono uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-3">{d.style} · {d.palette}</p>
              <p className="text-sm text-[rgba(255,255,255,0.6)] mb-5 flex-1">{d.desc}</p>
              <p className="text-[11px] text-[rgba(255,255,255,0.4)] mb-4">Design concept · “{d.concept}” is a fictional business</p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => { setView("desktop"); setOpen(d); }} className="btn-secondary text-sm">View Design</button>
                <Link to="/free-preview" className="btn-primary text-sm">Get My Free Website Preview →</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm overflow-y-auto p-4" role="dialog" aria-modal="true" aria-label={`${open.trade} design preview`} onClick={() => setOpen(null)}>
          <div className="max-w-[1200px] mx-auto pt-8 pb-12" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:flex sm:justify-between items-center gap-3 mb-4">
              <div className="min-w-0">
                <h3 className="text-xl font-bold truncate">{open.trade} — {open.concept}</h3>
                <p className="text-xs text-[rgba(255,255,255,0.5)]">Design concept for a fictional business</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex rounded-full border border-[rgba(255,255,255,0.2)] p-0.5 text-xs" role="group" aria-label="Preview size">
                  {(["desktop", "mobile"] as const).map((v) => (
                    <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={`px-3 py-1.5 rounded-full capitalize ${view === v ? "bg-white text-[#0a1628] font-semibold" : "text-[rgba(255,255,255,0.7)]"}`}>{v}</button>
                  ))}
                </div>
                <button onClick={() => setOpen(null)} className="text-sm underline px-2">Close</button>
              </div>
            </div>
            {view === "desktop" ? (
              <img src={open.image} alt={`${open.trade} website design concept, desktop preview`} width={1280} height={800} className="w-full rounded-lg" />
            ) : (
              <div className="mx-auto w-full max-w-[360px] rounded-[36px] border-[10px] border-[#1a1a1a] overflow-hidden shadow-2xl">
                <img src={open.mobile} alt={`${open.trade} website design concept, mobile preview`} width={540} height={960} className="w-full" />
              </div>
            )}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link to="/free-preview" className="btn-primary">Get My Free Website Preview →</Link>
            </div>
            <p className="text-center text-xs text-[rgba(255,255,255,0.45)] mt-3">Free and personalized for your business. You get a custom quote once your preview is ready.</p>
          </div>
        </div>
      )}
    </>
  );
}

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
