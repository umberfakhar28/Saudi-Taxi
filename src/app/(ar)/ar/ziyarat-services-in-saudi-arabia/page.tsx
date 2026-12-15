import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { ZIYARAT_AR } from "@/lib/ar/serviceLandingDataAr";

// Arabic twin of the Dec 2026 Transport Services redesign.
export const metadata = generatePageMetadata({
  title: "تاكسي الزيارة في مكة والمدينة | مواقع الزيارة",
  description: ZIYARAT_AR.description,
  path: ZIYARAT_AR.path,
  hreflangPath: "/ziyarat-services-in-saudi-arabia",
  ogImage: ZIYARAT_AR.hero.image.src,
  ogImageAlt: ZIYARAT_AR.hero.image.alt,
  keywords: ["تاكسي الزيارة","زيارة مكة","مزارات المدينة المنورة","جولة زيارة مكة والمدينة"],
});

export default function Page() {
  return <ServiceLanding data={ZIYARAT_AR} />;
}
