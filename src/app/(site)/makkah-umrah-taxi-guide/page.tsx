import { generatePageMetadata } from "@/lib/seo";
import { readContentFile } from "@/lib/readContent";
import { withBreadcrumbs, breadcrumbJsonLd, type Crumb } from "@/components/Breadcrumbs";

export const metadata = generatePageMetadata({
  title: "Makkah Umrah Taxi Guide | Ihram-Friendly Transfers 24/7",
  description: "Makkah Umrah taxi guide with Ihram-friendly vehicles: airport transfers, Ziyarat tours, hotel shuttles. English-speaking drivers, 24/7. Book on WhatsApp.",
  path: "/makkah-umrah-taxi-guide",
  keywords: ["makkah umrah taxi", "umrah transport makkah", "taxi for umrah", "makkah ziyarat taxi", "ihram friendly taxi"],
});

// One list for the visible trail and the BreadcrumbList JSON-LD (Dec 2026 fix:
// the old hand-written microdata trail had crumbs without "item").
const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Makkah", path: "/services/makkah" },
  { name: "Umrah Taxi Service", path: "/makkah-umrah-taxi-guide" },
];

export default function MakkahUmrahGuide() {
  const html = withBreadcrumbs(readContentFile("makkah-umrah-taxi-service.html"), CRUMBS);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(CRUMBS) }} />
      <div className="guide-content" data-page-template="content-guide" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
