import { generatePageMetadata } from "@/lib/seo";
import ContactPage from "@/components/company/ContactPage";
import { CONTACT_AR } from "@/lib/ar/companyPagesAr";

/** Copy and layout: components/company/ContactPage.tsx (Dec 2026). */
const c = CONTACT_AR;

export const metadata = generatePageMetadata({
  title: c.meta.title,
  description: c.meta.description,
  path: c.path,
  hreflangPath: "/contact-us",
});

export default function Page() {
  return <ContactPage locale="ar" />;
}
