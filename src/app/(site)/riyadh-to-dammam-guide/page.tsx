import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { riyadhToDammam } from "@/lib/routeData";

// Migrated off the legacy content/riyadh-to-dammam-taxi.html
// (dangerouslySetInnerHTML) onto the shared RoutePage template —
// Execution Brief v3 W3 / docs/page-inventory.md D2. Not a duplicate
// consolidation: this was the only content for the corridor, so the slug
// is unchanged and there's no redirect.
export const metadata = generatePageMetadata({
  // Retitled 23 Dec 2026 (indexing plan): the Riyadh city-to-city page, kept
  // apart from /riyadh-to-dammam-airport-taxi-service (the KFIA page).
  title: "Riyadh to Dammam Taxi: Private Car to Dammam & Khobar",
  brandSuffix: false,
  description: "Private taxi from Riyadh to Dammam, Al Khobar and Dhahran: about 400 km on Highway 40, around 4 hours door to door. One car, one driver. Book on WhatsApp.",
  path: "/riyadh-to-dammam-guide",
  keywords: ["riyadh to dammam taxi", "taxi riyadh to dammam", "riyadh to khobar taxi", "riyadh to dhahran taxi", "riyadh dammam private car"],
});

export default function RiyadhToDammam() {
  return <RoutePage data={riyadhToDammam} />;
}
