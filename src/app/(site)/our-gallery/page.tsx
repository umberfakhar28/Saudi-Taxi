import { generatePageMetadata } from "@/lib/seo";
import GalleryPage from "@/components/company/GalleryPage";
import { GALLERY_EN } from "@/lib/companyPages";

/** Copy and layout: components/company/GalleryPage.tsx (Dec 2026). */
const c = GALLERY_EN;

export const metadata = generatePageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: c.path,
  hreflangPath: "/our-gallery",
  ogImage: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp",
  ogImageAlt: c.meta.ogAlt,
  // Photos with captions answer no search; links are still followed.
  noindex: true,
});

export default function Page() {
  return <GalleryPage />;
}
