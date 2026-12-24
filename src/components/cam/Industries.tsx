import { Link } from "@tanstack/react-router";
import { BrickWall, Fan, Hammer, HardHat, House, Trees, Wrench, Zap, type LucideIcon } from "lucide-react";
import { INDUSTRIES } from "@/lib/industries";
import { DESIGNS } from "@/lib/designs";
import { CLIENT_SITES } from "@/lib/client-sites";

const muted = "text-[rgba(255,255,255,0.62)]";

const ICONS: Record<(typeof INDUSTRIES)[number]["name"], LucideIcon> = {
  Plumbing: Wrench,
  HVAC: Fan,
  Electrical: Zap,
  Roofing: House,
  Concrete: BrickWall,
  Landscaping: Trees,
  Renovations: Hammer,
  "General Contracting": HardHat,
};

/** Compact industry cards for the homepage; each opens /industries. */
export function IndustryCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {INDUSTRIES.map((i) => {
        const Icon = ICONS[i.name];
        return (
          <Link key={i.name} to="/industries" className="glass-card p-5 md:p-6 flex flex-col gap-3 hover:border-[#3978F6]/60 transition-colors">
            <Icon className="size-7 text-[#4da3ff]" aria-hidden="true" />
            <span className="font-bold">{i.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

/** Detailed industry cards for /industries, tied to the matching design concept or client website. */
export function IndustryDetailCards() {
  const concrete = CLIENT_SITES.find((c) => c.name === "Big Jay Concrete");
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {INDUSTRIES.map((i) => {
        const Icon = ICONS[i.name];
        const design = DESIGNS.find((d) => d.slug === i.design);
        return (
          <article key={i.name} className="glass-card overflow-hidden flex flex-col">
            {design ? (
              <img src={design.image} alt={`${design.concept}, a fictional ${i.name.toLowerCase()} website design concept`} loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
            ) : i.name === "Concrete" && concrete ? (
              <img src={concrete.image} alt={`${concrete.name} client website`} loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
            ) : (
              <div className="w-full aspect-[16/10] bg-white/5 flex items-center justify-center"><Icon className="size-12 text-[#4da3ff]" aria-hidden="true" /></div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <h2 className="text-lg font-bold flex items-center gap-2 mb-2"><Icon className="size-5 text-[#4da3ff] shrink-0" aria-hidden="true" />{i.name}</h2>
              <p className={`text-sm ${muted} mb-4 flex-1`}>{i.blurb}</p>
              {design ? (
                <Link to="/website-designs" className="text-sm font-semibold text-[#4da3ff] hover:underline">See the {i.name.toLowerCase()} design concept →</Link>
              ) : i.name === "Concrete" && concrete ? (
                <Link to="/portfolio" className="text-sm font-semibold text-[#4da3ff] hover:underline">See a concrete client website →</Link>
              ) : (
                <Link to="/website-designs" className="text-sm font-semibold text-[#4da3ff] hover:underline">Browse website designs →</Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
