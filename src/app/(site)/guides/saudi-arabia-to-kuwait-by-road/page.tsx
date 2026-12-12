import { generatePageMetadata } from "@/lib/seo";
import KuwaitRoadGuide from "@/components/KuwaitRoadGuide";

export const metadata = generatePageMetadata({
  title: "Saudi Arabia to Kuwait by Road: Distance, Border & Time",
  brandSuffix: false,
  description: "Riyadh, Dammam or Khafji to Kuwait by road: distances, the Al Khafji–Al Nuwaiseeb border, documents and drive time. Private car from Riyadh 3,000 SAR.",
  path: "/guides/saudi-arabia-to-kuwait-by-road",
  ogImage: "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-og.jpg",
  ogImageAlt: "Private car on the road from Saudi Arabia to Kuwait City",
});

/*
 * Content map — Search Console, 28 days to 19 Nov 2026
 * (docs/seo/kuwait/keyword-map.md)
 *
 * QUERIES: "saudi to kuwait by road", "saudi to kuwait distance (by road)",
 *   "kuwait saudi border crossing", "kuwait--saudi arabia border",
 *   "nuwaiseeb border", "دخول الكويت".
 * INTENT: planning the whole trip: which road, which border, what to carry.
 * DOES NOT COMPETE WITH:
 *   /distance/riyadh-to-kuwait, /distance/dammam-to-kuwait — one corridor's
 *     distance each ("riyadh to kuwait distance")
 *   /riyadh-to-kuwait-taxi-service — the booking page ("taxi", "by car")
 *   /khafji-to-kuwait-taxi-service — the Khafji border searches
 * FIGURES: the same as those pages. Riyadh: owner-confirmed route and time
 *   (19 Nov 2026). Dammam and Khafji: map routing (OSRM), Nov 2026.
 *
 * Layout and copy: components/KuwaitRoadGuide (designed layout, Dec 2026;
 * replaced the shared GuidePage template for this one guide).
 */

export default function SaudiArabiaToKuwaitByRoadGuide() {
  return <KuwaitRoadGuide />;
}
