import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { HOTEL_TRANSFERS } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  title: "Hotel Transfer Taxi Service | Makkah, Jeddah, Madinah",
  description: HOTEL_TRANSFERS.description,
  path: HOTEL_TRANSFERS.path,
  hreflangPath: "/hotel-transfers",
  ogImage: HOTEL_TRANSFERS.hero.image.src,
  ogImageAlt: HOTEL_TRANSFERS.hero.image.alt,
  keywords: ["hotel transfer Makkah", "hotel transfer Madinah", "hotel taxi Saudi Arabia", "door to door transfer Saudi"],
});

export default function HotelTransfers() {
  return <ServiceLanding data={HOTEL_TRANSFERS} />;
}
