import { generatePageMetadata } from "@/lib/seo";
import { readContentFile } from "@/lib/readContent";
import { withBreadcrumbs, breadcrumbJsonLd, type Crumb } from "@/components/Breadcrumbs";

export const metadata = generatePageMetadata({
  title: "Makkah → Madinah Private Transfer & Chauffeur | Gulf Trip",
  description: "Makkah to Madinah by private taxi — about 450 km and 4 to 5 hours via the Haramain Expressway, with licensed drivers and 24/7 departures for Umrah itineraries.",
  path: "/makkah-to-madinah-guide",
  keywords: ["makkah to madinah taxi", "taxi between holy cities", "madinah makkah transfer", "umrah transport holy cities"],
});

// One list for the visible trail and the BreadcrumbList JSON-LD (Dec 2026 fix:
// the old hand-written microdata trail had crumbs without "item").
const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Routes", path: "/routes" },
  { name: "Makkah to Madinah", path: "/makkah-to-madinah-guide" },
];

export default function MakkahToMadinahGuide() {
  const html = withBreadcrumbs(readContentFile("makkah-to-madinah-taxi.html"), CRUMBS);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(CRUMBS) }} />
      <div className="guide-content" data-page-template="content-guide" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
