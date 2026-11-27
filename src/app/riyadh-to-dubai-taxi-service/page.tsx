import { generatePageMetadata } from "@/lib/seo";
import RouteLanding from "@/components/RouteLanding";
import { riyadhToDubai } from "@/lib/routeData";

// Redesigned 28 Nov 2026 (owner brief; docs/seo/routes/riyadh-to-dubai-report.md).
// Title and meta are the owner's wording, fare first: GSC shows the page at
// position ~9 with falling clicks, so the aim is click-through. No /ar
// version exists yet, so no hreflang.
export const metadata = generatePageMetadata({
  // The brief's "… | GMC & Tahoe Car Service" is 61 characters; "GMC, Tahoe"
  // brings it to 60 with every keyword kept.
  title: "Riyadh to Dubai Taxi from 3,000 SAR | GMC, Tahoe Car Service",
  brandSuffix: false,
  description: "Private Riyadh to Dubai taxi, car with driver door to door via Al Batha border. GMC Yukon & Chevrolet Tahoe from 3,000 SAR per car. 24/7, book on WhatsApp.",
  path: "/riyadh-to-dubai-taxi-service",
  ogImage: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-taxi-og.jpg",
  ogImageAlt: "GMC Yukon, private car with driver from Riyadh to Dubai",
});

export default function Page() {
  return <RouteLanding data={riyadhToDubai} />;
}
