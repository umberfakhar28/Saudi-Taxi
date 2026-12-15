import { generatePageMetadata } from "@/lib/seo";
import ServiceLanding from "@/components/ServiceLanding";
import { PRIVATE_TAXI_AR } from "@/lib/ar/serviceLandingDataAr";

// Arabic twin of the Dec 2026 Transport Services redesign.
export const metadata = generatePageMetadata({
  title: "تاكسي خاص في السعودية: سيارتك وسائقك على مدار الساعة",
  description: PRIVATE_TAXI_AR.description,
  path: PRIVATE_TAXI_AR.path,
  hreflangPath: "/private-taxi",
  ogImage: PRIVATE_TAXI_AR.hero.image.src,
  ogImageAlt: PRIVATE_TAXI_AR.hero.image.alt,
  keywords: ["تاكسي خاص السعودية","سيارة خاصة مع سائق","تاكسي خاص مكة","تاكسي خاص الرياض"],
});

export default function Page() {
  return <ServiceLanding data={PRIVATE_TAXI_AR} />;
}
