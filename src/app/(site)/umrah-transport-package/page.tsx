import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { UMRAH_PACKAGE } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  title: "Umrah Taxi & Transport Package | Makkah–Madinah Transfers",
  description: UMRAH_PACKAGE.description,
  path: UMRAH_PACKAGE.path,
  hreflangPath: "/umrah-transport-package",
  ogImage: UMRAH_PACKAGE.hero.image.src,
  ogImageAlt: UMRAH_PACKAGE.hero.image.alt,
  keywords: ["Umrah transport package", "Umrah taxi package", "Umrah transfer package", "all-inclusive Umrah transport"],
});

export default function UmrahTransportPackage() {
  return <ServiceLanding data={UMRAH_PACKAGE} />;
}
