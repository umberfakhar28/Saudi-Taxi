import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { UMRAH_PACKAGE_AR } from "@/lib/ar/serviceLandingDataAr";

// Arabic twin of the Dec 2026 Transport Services redesign.
export const metadata = generatePageMetadata({
  title: "باقة نقل العمرة | مكة والمدينة والمطار",
  description: UMRAH_PACKAGE_AR.description,
  path: UMRAH_PACKAGE_AR.path,
  hreflangPath: "/umrah-transport-package",
  ogImage: UMRAH_PACKAGE_AR.hero.image.src,
  ogImageAlt: UMRAH_PACKAGE_AR.hero.image.alt,
  keywords: ["باقة نقل العمرة","تاكسي العمرة","نقل المعتمرين","توصيل مكة المدينة"],
});

export default function Page() {
  return <ServiceLanding data={UMRAH_PACKAGE_AR} />;
}
