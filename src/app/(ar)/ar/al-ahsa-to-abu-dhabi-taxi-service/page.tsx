import { generatePageMetadata } from "@/lib/seo";
import UaeRoutePage from "@/components/uae/UaeRoutePage";
import { AL_AHSA_ABU_DHABI_AR as P } from "@/lib/ar/uaePagesAr";

// Arabic twin of the UAE route page (Dec 2026): same layout, fares and
// photos as the English page; copy in lib/ar/uaePagesAr.ts.
export const metadata = generatePageMetadata({
  title: P.title,
  brandSuffix: false,
  description: P.meta,
  path: P.path,
  hreflangPath: P.enPath,
  keywords: P.keywords,
  ogImage: P.ogImage,
  ogImageAlt: P.ogAlt,
});

export default function Page() {
  return <UaeRoutePage p={P} />;
}
