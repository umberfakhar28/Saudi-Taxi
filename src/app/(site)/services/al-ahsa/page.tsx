import { generatePageMetadata } from "@/lib/seo";
import CityServicePage from "@/components/CityServicePage";
import { alAhsa } from "@/lib/cityData3";

// W7 P2 (docs/page-gap-analysis.md) — Al-Ahsa was previously only referenced
// as a rest-stop/waypoint on GCC route pages, never as a destination.
export const metadata = generatePageMetadata({
  title: "Al-Ahsa (Hofuf) Taxi: Umrah, Airport & Intercity Car",
  brandSuffix: false,
  description: "Private car from Al-Ahsa and Hofuf to Makkah for Umrah, Dammam Airport, Riyadh and Bahrain. Fixed fare per car, English & Arabic drivers. WhatsApp.",
  path: "/services/al-ahsa",
  keywords: ["Al-Ahsa taxi", "Hofuf taxi", "Al-Ahsa Oasis transfer", "Al-Ahsa car service"],
  ogImage: alAhsa.heroImage,
  ogImageAlt: alAhsa.heroImageAlt,
});

export default function AlAhsaPage() {
  return <CityServicePage data={alAhsa} />;
}
