import { generatePageMetadata } from "@/lib/seo";
import RouteLanding from "@/components/RouteLanding";
import { khobarToBahrain } from "@/lib/routeData";

// Dec 2026 GSC recovery, Phase 4B: "khobar to bahrain taxi" and "taxi from
// khobar to bahrain airport". English only (no Arabic page, so no hreflang).
// No price: Khobar fares are confirmed on WhatsApp.
export const metadata = generatePageMetadata({
  title: "Khobar to Bahrain Taxi & Bahrain Airport Transfer 24/7",
  brandSuffix: false,
  description: "Private taxi from Al Khobar or Dhahran to Bahrain and Bahrain Airport (BAH): about 52 km to Manama, 58 km to BAH. Fare per car. Book on WhatsApp.",
  path: "/khobar-to-bahrain-taxi-service",
  ogImage: "/images/routes/dammam-to-bahrain/dammam-khobar-pickup-taxi.webp",
  ogImageAlt: "Private taxi pickup on Al Khobar Corniche",
  keywords: ["Khobar to Bahrain taxi", "taxi from Khobar to Bahrain airport", "taxi Khobar to Bahrain", "Al Khobar to Bahrain"],
});

export default function KhobarToBahrain() {
  return <RouteLanding data={khobarToBahrain} />;
}
