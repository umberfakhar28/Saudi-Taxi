import { generatePageMetadata } from "@/lib/seo";
import RiyadhDohaPage from "@/components/RiyadhDohaPage";

// Riyadh to Doha money page, redesigned 4 Dec 2026 (owner's brief): title,
// meta and H1 lead with "Riyadh to Doha taxi" and the new "from 1,500 SAR"
// price. Until then the title was kept unchanged on purpose (it had been
// the site's best page, ~13% CTR at position ~4.6 in Oct 2026); the owner's
// brief replaces it now that "riyadh to doha taxi" has slipped to page 2.
// The URL stays /riyadh-to-qatar-taxi-service; "Riyadh to Qatar" stays in
// the intro, an H2 and the FAQ. Content and prices: lib/riyadhDoha.ts.
export const metadata = generatePageMetadata({
  title: "Riyadh to Doha Taxi from 1,500 SAR | Car with Driver 24/7",
  brandSuffix: false,
  description: "Book a private Riyadh to Doha taxi online: car with driver, door to door via Salwa border. From 1,500 SAR per car, 24/7. Book on WhatsApp.",
  path: "/riyadh-to-qatar-taxi-service",
  hreflangPath: "/riyadh-to-qatar-taxi-service",
  keywords: [
    "riyadh to doha taxi", "riyadh to qatar taxi", "taxi from riyadh to doha", "riyadh to doha car service",
    "riyadh to doha by road", "private car with driver riyadh to doha",
  ],
  // Dedicated 1200x630 card (unchanged).
  ogImage: "/og/riyadh-to-qatar-taxi.webp",
  ogImageAlt: "Private Riyadh to Doha taxi: GMC Yukon on the Doha waterfront",
});

export default function RiyadhToQatar() {
  return <RiyadhDohaPage lang="en" />;
}
