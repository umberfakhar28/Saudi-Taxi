import { generatePageMetadata } from "@/lib/seo";
import TestimonialsPage from "@/components/company/TestimonialsPage";
import { TESTIMONIALS_EN } from "@/lib/companyPages";

/** Copy and layout: components/company/TestimonialsPage.tsx (Dec 2026). */
const c = TESTIMONIALS_EN;

export const metadata = generatePageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: c.path,
  hreflangPath: "/testimonials",
  ogImage: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
  ogImageAlt: c.meta.ogAlt,
});

export default function Page() {
  return <TestimonialsPage />;
}
