import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CLIENT_SITES } from "@/lib/client-sites";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ClientSitesGallery({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<(typeof CLIENT_SITES)[number] | null>(null);
  const sites = limit ? CLIENT_SITES.slice(0, limit) : CLIENT_SITES;

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sites.map((site) => (
          <article key={site.name} className="glass-card overflow-hidden flex flex-col">
            <button type="button" onClick={() => setSelected(site)} aria-label={`View ${site.name} website screenshot`} className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
                <span className="size-2 rounded-full bg-white/30" />
                <span className="size-2 rounded-full bg-white/20" />
                <span className="size-2 rounded-full bg-white/10" />
                <span className="ml-auto text-[10px] uppercase tracking-widest text-white/60">Client website</span>
              </div>
              <img src={site.image} alt={`${site.name} client website screenshot`} width={site.width} height={"height" in site ? site.height : 1920} loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
            </button>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs uppercase tracking-widest text-white/55 mb-2">{site.industry}</p>
              <h3 className="text-xl font-bold mb-3">{site.name}</h3>
              <p className="text-sm text-white/65 mb-5 flex-1">{site.description}</p>
              <button type="button" onClick={() => setSelected(site)} className="btn-secondary text-sm self-start">View Website Screenshot →</button>
            </div>
          </article>
        ))}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="z-[70] w-[calc(100%-2rem)] max-w-[1000px] max-h-[90dvh] flex flex-col overflow-hidden border-white/15 bg-[#0a1628] text-white p-4 md:p-6">
          <DialogHeader className="pr-8 shrink-0">
            <DialogTitle>{selected?.name}</DialogTitle>
            <DialogDescription>{selected && "height" in selected ? "Client website homepage screenshot." : "Client website screenshot. Scroll to explore the full page."}</DialogDescription>
          </DialogHeader>
          <div className="min-h-0 overflow-y-auto rounded-lg border border-white/10">
            {selected && <img src={selected.image} alt={`${selected.name} website screenshot`} width={selected.width} height={"height" in selected ? selected.height : 1920} className="w-full h-auto" />}
          </div>
          <Link to="/free-preview" className="btn-primary text-sm text-center shrink-0">Get my free website preview →</Link>
        </DialogContent>
      </Dialog>
    </>
  );
}