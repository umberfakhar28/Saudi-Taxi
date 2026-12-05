import { generatePageMetadata } from "@/lib/seo";
import { readContentFile } from "@/lib/readContent";
import { withBreadcrumbs, breadcrumbJsonLd, type Crumb } from "@/components/Breadcrumbs";

export const metadata = generatePageMetadata({
  title: "Madinah Umrah Taxi Guide | Prophet's Mosque Transfers",
  description: "Madinah Umrah taxi guide: transport to the Prophet's Mosque, Ziyarat tours and airport transfers. English-speaking drivers, 24/7. Reserve on WhatsApp.",
  path: "/madinah-umrah-taxi-guide",
  keywords: ["madinah umrah taxi", "madinah taxi service", "prophet mosque transport", "madinah ziyarat taxi", "madinah airport taxi"],
});

// One list for the visible trail and the BreadcrumbList JSON-LD (Dec 2026 fix:
// the old hand-written microdata trail had crumbs without "item").
const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Madinah", path: "/services/madinah" },
  { name: "Umrah Taxi Service", path: "/madinah-umrah-taxi-guide" },
];

export default function MadinahUmrahGuide() {
  const html = withBreadcrumbs(readContentFile("madinah-umrah-taxi-service.html"), CRUMBS);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(CRUMBS) }} />
      <div className="guide-content" data-page-template="content-guide" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
