import plumbingD from "@/assets/designs/plumbing-desktop.jpg.asset.json";
import plumbingM from "@/assets/designs/plumbing-mobile.jpg.asset.json";
import electricalD from "@/assets/designs/electrical-desktop.jpg.asset.json";
import electricalM from "@/assets/designs/electrical-mobile.jpg.asset.json";
import hvacD from "@/assets/designs/hvac-desktop.jpg.asset.json";
import hvacM from "@/assets/designs/hvac-mobile.jpg.asset.json";
import roofingD from "@/assets/designs/roofing-desktop.jpg.asset.json";
import roofingM from "@/assets/designs/roofing-mobile.jpg.asset.json";
import landscapingD from "@/assets/designs/landscaping-desktop.jpg.asset.json";
import landscapingM from "@/assets/designs/landscaping-mobile.jpg.asset.json";
import contractingD from "@/assets/designs/contracting-desktop.jpg.asset.json";
import contractingM from "@/assets/designs/contracting-mobile.jpg.asset.json";

/** Fictional demonstration businesses — design concepts only. */
export const DESIGNS = [
  { slug: "plumbing", trade: "Plumbing", concept: "Northline Plumbing", image: plumbingD.url, mobile: plumbingM.url, palette: "Navy · White · Electric blue", style: "Editorial", desc: "Cinematic craftsmanship photography, a bold 24/7 emergency call-to-action and an asymmetric editorial service grid." },
  { slug: "electrical", trade: "Electrical", concept: "Voltway Electric", image: electricalD.url, mobile: electricalM.url, palette: "Charcoal · White · Restrained yellow", style: "Modern industrial", desc: "Architectural night photography, oversized grotesque type and fine yellow accent lines." },
  { slug: "hvac", trade: "HVAC", concept: "Clearair Heating & Cooling", image: hvacD.url, mobile: hvacM.url, palette: "Soft blue · Silver · White", style: "Airy & calm", desc: "Bright, serene layout built around comfort, energy efficiency and modern heat-pump technology." },
  { slug: "roofing", trade: "Roofing", concept: "Summit Roofing Co.", image: roofingD.url, mobile: roofingM.url, palette: "Graphite · Warm cream · Bronze", style: "Luxury architectural", desc: "Dramatic aerial photography, refined serif headlines and a gallery-led project showcase." },
  { slug: "landscaping", trade: "Landscaping", concept: "Fernhill Landscapes", image: landscapingD.url, mobile: landscapingM.url, palette: "Forest green · Stone · Warm white", style: "Photo-driven", desc: "Full-bleed outdoor living imagery with an elegant before-and-after transformation section." },
  { slug: "contracting", trade: "General Contracting", concept: "Ashford Build Group", image: contractingD.url, mobile: contractingM.url, palette: "Black · White · Concrete", style: "Minimalist luxury", desc: "Oversized editorial typography, cinematic build photography and a minimalist project gallery." },
] as const;
