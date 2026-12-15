import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { PRIVATE_TAXI } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  title: "Private Taxi in Saudi Arabia: Your Own Car & Driver 24/7",
  brandSuffix: false,
  description: PRIVATE_TAXI.description,
  path: PRIVATE_TAXI.path,
  hreflangPath: "/private-taxi",
  ogImage: PRIVATE_TAXI.hero.image.src,
  ogImageAlt: PRIVATE_TAXI.hero.image.alt,
  keywords: ["private taxi Saudi Arabia", "hire private driver Makkah", "private car hire", "private taxi Makkah"],
});

export default function PrivateTaxi() {
  return <ServiceLanding data={PRIVATE_TAXI} />;
}
