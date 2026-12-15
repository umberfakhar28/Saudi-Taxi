import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { CORPORATE } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  title: "Corporate Taxi & Transportation Service | Saudi Arabia",
  description: CORPORATE.description,
  path: CORPORATE.path,
  hreflangPath: "/corporate-transportation-services",
  ogImage: CORPORATE.hero.image.src,
  ogImageAlt: CORPORATE.hero.image.alt,
  keywords: ["corporate transport Saudi Arabia", "executive taxi", "business car hire", "corporate travel Saudi Arabia"],
});

export default function CorporateTransportation() {
  return <ServiceLanding data={CORPORATE} />;
}
