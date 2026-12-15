import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { HOTEL_TRANSFERS_AR } from "@/lib/ar/serviceLandingDataAr";

// Arabic twin of the Dec 2026 Transport Services redesign.
export const metadata = generatePageMetadata({
  title: "التوصيل الفندقي | مكة والمدينة وجدة والرياض",
  description: HOTEL_TRANSFERS_AR.description,
  path: HOTEL_TRANSFERS_AR.path,
  hreflangPath: "/hotel-transfers",
  ogImage: HOTEL_TRANSFERS_AR.hero.image.src,
  ogImageAlt: HOTEL_TRANSFERS_AR.hero.image.alt,
  keywords: ["توصيل فندقي مكة","توصيل من الفندق إلى المطار","تاكسي فندق المدينة","توصيل فنادق جدة"],
});

export default function Page() {
  return <ServiceLanding data={HOTEL_TRANSFERS_AR} />;
}
