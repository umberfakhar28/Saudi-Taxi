import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { CORPORATE_AR } from "@/lib/ar/serviceLandingDataAr";

// Arabic twin of the Dec 2026 Transport Services redesign.
export const metadata = generatePageMetadata({
  title: "نقل الشركات في السعودية | تنفيذيون وموظفون وفعاليات",
  description: CORPORATE_AR.description,
  path: CORPORATE_AR.path,
  hreflangPath: "/corporate-transportation-services",
  ogImage: CORPORATE_AR.hero.image.src,
  ogImageAlt: CORPORATE_AR.hero.image.alt,
  keywords: ["نقل الشركات","نقل الموظفين","سيارة تنفيذية مع سائق","نقل الفعاليات"],
});

export default function Page() {
  return <ServiceLanding data={CORPORATE_AR} />;
}
