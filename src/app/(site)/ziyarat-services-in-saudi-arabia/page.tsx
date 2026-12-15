import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { ZIYARAT } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  title: "Ziyarat Taxi Service in Saudi Arabia | Guided Transfers",
  description: ZIYARAT.description,
  path: ZIYARAT.path,
  hreflangPath: "/ziyarat-services-in-saudi-arabia",
  ogImage: ZIYARAT.hero.image.src,
  ogImageAlt: ZIYARAT.hero.image.alt,
  keywords: ["Ziyarat services", "holy sites tour", "Makkah Madinah Ziyarat taxi", "Ziyarat tour Saudi Arabia"],
});

export default function ZiyaratServices() {
  return <ServiceLanding data={ZIYARAT} />;
}
