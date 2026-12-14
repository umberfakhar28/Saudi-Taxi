import { generatePageMetadata } from "@/lib/seo";
import QatarDammamPage from "@/components/QatarDammamPage";
import { QD_PATH } from "@/lib/qatarDammam";

// Bespoke page (Dec 2026 redesign, "Vertical route map + stopover"); was
// RoutePage(qatarToDammam). No confirmed fare: no number in the title or
// description, and no Offer in the schema. Arabic twin at /ar/….
export const metadata = generatePageMetadata({
  title: "Doha to Dammam Taxi | Qatar to Dammam via Salwa Border",
  brandSuffix: false,
  description: "Private car from Doha to Dammam, Khobar or KFIA via Salwa: about 330–340 km, one driver all the way, optional Al-Ahsa stop. Fixed price per car.",
  path: QD_PATH,
  hreflangPath: QD_PATH,
  keywords: ["Doha to Dammam taxi", "Qatar to Dammam taxi", "Salwa border taxi", "Doha to Khobar taxi", "Qatar to Saudi Arabia taxi"],
  ogImage: "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp",
  ogImageAlt: "Private car at the Salwa land border on the way from Doha to Dammam",
});

export default function Page() {
  return <QatarDammamPage />;
}
