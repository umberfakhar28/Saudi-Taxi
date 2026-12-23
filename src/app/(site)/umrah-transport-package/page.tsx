import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { UMRAH_PACKAGE } from "@/lib/serviceLandingData";

// Redesigned Dec 2026 on the car with driver layout; content in serviceLandingData.ts.
export const metadata = generatePageMetadata({
  // 23 Dec 2026: no "Umrah Taxi" here, so it does not compete with
  // /umrah-taxi-services (single rides); the two pages link to each other.
  title: "Umrah Transport Package: Airport, Hotels & Ziyarat Plan",
  brandSuffix: false,
  description: UMRAH_PACKAGE.description,
  path: UMRAH_PACKAGE.path,
  hreflangPath: "/umrah-transport-package",
  ogImage: UMRAH_PACKAGE.hero.image.src,
  ogImageAlt: UMRAH_PACKAGE.hero.image.alt,
  keywords: ["Umrah transport package", "Umrah transfer package", "all-inclusive Umrah transport"],
});

export default function UmrahTransportPackage() {
  return <ServiceLanding data={UMRAH_PACKAGE} />;
}
