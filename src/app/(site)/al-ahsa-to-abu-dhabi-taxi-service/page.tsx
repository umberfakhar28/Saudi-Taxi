import { generatePageMetadata } from "@/lib/seo";
import UaeRoutePage from "@/components/uae/UaeRoutePage";
import { AL_AHSA_ABU_DHABI as P } from "@/lib/uae/pagesB";

// UAE route pages (Dec 2026 brief): section order and copy in lib/uae/pagesB.ts.
// No Arabic twin yet (English first, owner approves before Arabic).
export const metadata = generatePageMetadata({
  title: P.title,
  brandSuffix: false,
  description: P.meta,
  path: P.path,
  keywords: P.keywords,
  ogImage: P.ogImage,
  ogImageAlt: P.ogAlt,
});

export default function Page() {
  return <UaeRoutePage p={P} />;
}
