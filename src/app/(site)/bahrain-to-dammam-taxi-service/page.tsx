import { generatePageMetadata } from "@/lib/seo";
import BahrainDammamPage from "@/components/BahrainDammamPage";
import { BD_PATH } from "@/lib/bahrainDammam";

// Bespoke page (Dec 2026 redesign, "Causeway timeline"); was
// RoutePage(bahrainToDammam). The title keeps "Bahrain to Dammam Taxi" at
// the front, the page's best query pair in Search Console. The Arabic twin
// (/ar/…) still renders RoutePage with its own data until the owner approves
// the Arabic update; hreflang stays paired.
export const metadata = generatePageMetadata({
  title: "Bahrain to Dammam Taxi from 500 SAR | Door to Door 24/7",
  brandSuffix: false,
  description: "Bahrain to Dammam taxi over King Fahd Causeway to Dammam, Khobar, Dhahran or KFIA. Sedan from 500 SAR per car, same car across the border, 24/7.",
  path: BD_PATH,
  hreflangPath: BD_PATH,
  keywords: ["Bahrain to Dammam taxi", "taxi Bahrain to Dammam", "Manama to Dammam taxi", "King Fahd Causeway taxi", "Bahrain to Khobar taxi"],
  ogImage: "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp",
  ogImageAlt: "Private car on the way from Bahrain to Dammam over the King Fahd Causeway",
});

export default function Page() {
  return <BahrainDammamPage />;
}
