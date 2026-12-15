import { generatePageMetadata } from "@/lib/seo";
import AboutPage from "@/components/company/AboutPage";
import { ABOUT_AR } from "@/lib/ar/companyPagesAr";

/** Copy and layout: components/company/AboutPage.tsx (Dec 2026). */
const c = ABOUT_AR;

export const metadata = generatePageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: c.path,
  hreflangPath: "/about-us",
  ogImage: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
  ogImageAlt: c.meta.ogAlt,
});

export default function Page() {
  return <AboutPage locale="ar" />;
}
