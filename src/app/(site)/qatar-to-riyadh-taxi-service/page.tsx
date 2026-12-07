import { generatePageMetadata } from "@/lib/seo";
import DohaRiyadhPage from "@/components/DohaRiyadhPage";

// Doha to Riyadh money page, redesigned 7 Dec 2026 (owner's brief, Phase 1
// money-page recovery). Title, meta and H1 lead with "taxi from Doha to
// Riyadh"; the URL stays /qatar-to-riyadh-taxi-service and "Qatar to
// Riyadh" stays in the intro and FAQ. Prices are the Riyadh → Doha ones
// (owner, 4 Dec 2026). Content: lib/dohaRiyadh.ts + dohaRiyadhCopy.ts.
// Until now the page used RoutePage with routeData's qatarToRiyadh, which
// stays in routeData for the route lists that read it.
export const metadata = generatePageMetadata({
  title: "Taxi from Doha to Riyadh from 1,500 SAR | Car with Driver",
  brandSuffix: false,
  description: "Private taxi from Doha to Riyadh: car with driver, door to door via the Abu Samra–Salwa border, ~580 km. From 1,500 SAR per car, 24/7. Book online.",
  path: "/qatar-to-riyadh-taxi-service",
  hreflangPath: "/qatar-to-riyadh-taxi-service",
  keywords: [
    "taxi from doha to riyadh", "doha to riyadh taxi", "qatar to riyadh taxi", "doha to riyadh by road", "doha to riyadh car",
    "doha airport to riyadh", "gcc taxi service qatar to saudi", "private car with driver", "door to door", "24/7",
  ],
  ogImage: "/og/qatar-to-riyadh-taxi.webp",
  ogImageAlt: "Taxi from Doha to Riyadh: private SUV arriving in Riyadh by the Kingdom Centre",
});

export default function QatarToRiyadh() {
  return <DohaRiyadhPage lang="en" />;
}
