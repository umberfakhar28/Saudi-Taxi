import { generatePageMetadata } from "@/lib/seo";
import TestimonialsPage from "@/components/company/TestimonialsPage";
import { TESTIMONIALS_AR } from "@/lib/ar/companyPagesAr";

/** Copy and layout: components/company/TestimonialsPage.tsx (Dec 2026). */
const c = TESTIMONIALS_AR;

export const metadata = generatePageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: c.path,
  hreflangPath: "/testimonials",
  ogImage: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
  ogImageAlt: c.meta.ogAlt,
});

export default function Page() {
  return <TestimonialsPage locale="ar" />;
}
