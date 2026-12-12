import { generatePageMetadata } from "@/lib/seo";
import KuwaitKhafjiPage from "@/components/KuwaitKhafjiPage";
import { KK_FROM, KK_PATH, fare } from "@/lib/kuwaitKhafji";

// Bespoke money page (Dec 2026 redesign); was RoutePage(kuwaitToKhafji).
// The fare in the title and meta is the same KK_FROM the page shows.
export const metadata = generatePageMetadata({
  title: `Kuwait to Khafji Taxi from ${fare(KK_FROM)} | Via Nuwaiseeb Border`,
  description: `Kuwait to Khafji taxi: ~125 km, 2–3 hours door to door with the Al Nuwaiseeb border. Private car starting from ${fare(KK_FROM)}, 24/7. Book on WhatsApp.`,
  path: KK_PATH,
  brandSuffix: false,
  keywords: [
    "Kuwait to Khafji taxi",
    "Kuwait to Khafji",
    "Kuwait to Khafji distance",
    "Kuwait to Khafji taxi price",
    "Al Nuwaiseeb border taxi",
    "Kuwait border with Saudi Arabia",
    "Kuwait to Saudi Arabia by road",
    "Kuwait Airport to Khafji",
  ],
});

export default function KuwaitToKhafji() {
  return <KuwaitKhafjiPage />;
}
