import bandistas from "@/assets/clients/bandistas.png.asset.json";
import jodys from "@/assets/clients/jodys-auto-vault.png.asset.json";
import westlights from "@/assets/clients/westlights.webp.asset.json";
import bigJay from "@/assets/clients/big-jay-concrete.webp.asset.json";
import camino from "@/assets/clients/camino-chemicals.webp.asset.json";
import marcellinus from "@/assets/clients/marcellinus-wines.webp.asset.json";
import wesauna from "@/assets/clients/wesauna-website.png.asset.json";

export const CLIENT_SITES = [
  { name: "Big Jay Concrete", industry: "Concrete & Construction", image: bigJay.url, width: 402, description: "A craftsmanship-focused website with project galleries, finish comparisons, and a clear quote request." },
  { name: "WestLights", industry: "Permanent Lighting", image: westlights.url, width: 575, description: "A lighting showcase with residential and commercial projects, installation information, and dealer inquiries." },
  { name: "Jody’s Auto Vault", industry: "Automotive", image: jodys.url, width: 1099, description: "A bold automotive website that guides visitors through vehicle types and a personalized matching process." },
  { name: "Bandistas", industry: "Tequila & Spirits", image: bandistas.url, width: 347, description: "An editorial brand experience featuring the tequila collection, brand story, and signature cocktails." },
  { name: "Camino Chemicals", industry: "Industrial Products", image: camino.url, width: 955, description: "A product-led website highlighting industrial supplies, application guidance, and quote requests." },
  { name: "Marcellinus Wines", industry: "Wine & Hospitality", image: marcellinus.url, width: 696, description: "A refined wine website bringing together the collection, vineyard story, and rich visual storytelling." },
  { name: "WeSauna", industry: "Saunas & Wellness", image: wesauna.url, width: 1920, height: 1080, description: "An immersive sauna website with striking product photography, a bold yellow accent, and clear paths to explore or build a custom sauna." },
] as const;