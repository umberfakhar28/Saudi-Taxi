import { generatePageMetadata } from "@/lib/seo";
import KhafjiKuwaitPage from "@/components/KhafjiKuwaitPage";
import { KK_FROM, fare } from "@/lib/kuwaitKhafji";
import { KQ_PATH } from "@/lib/khafjiKuwait";

// Bespoke page (Dec 2026 redesign); was RoutePage(khafjiToKuwait). Owns the
// border searches ("khafji border kuwait", "nuwaiseeb border"), so the
// border section keeps its heading. The fare is the same KK_FROM the page
// and Kuwait → Khafji show.
export const metadata = generatePageMetadata({
  title: `Khafji to Kuwait Taxi from ${fare(KK_FROM)} | Al Nuwaiseeb Border`,
  brandSuffix: false,
  description: `Khafji to Kuwait taxi: ~125 km, 2–3 hours door to door via the Al Nuwaiseeb border. Private car starting from ${fare(KK_FROM)}, 24/7. Book on WhatsApp.`,
  path: KQ_PATH,
  keywords: [
    "Khafji to Kuwait taxi",
    "Khafji to Kuwait",
    "Khafji border Kuwait",
    "Al Nuwaiseeb border",
    "Khafji to Kuwait City taxi",
    "Khafji to Kuwait Airport",
    "Saudi Arabia to Kuwait taxi",
  ],
});

export default function Page() {
  return <KhafjiKuwaitPage />;
}
