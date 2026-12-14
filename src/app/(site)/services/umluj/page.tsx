import { generatePageMetadata } from "@/lib/seo";
import UmlujPage from "@/components/UmlujPage";
import { UM_PATH } from "@/lib/umlujPage";

// Bespoke page (Dec 2026 redesign, "Red Sea coast — choose your airport");
// was CityServicePage(umluj). The umluj object in cityData3 stays for the
// service listings. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "Umluj Taxi & Private Driver | Red Sea Coast & Airports",
  brandSuffix: false,
  description: "Private car to Umluj from RSI, Yanbu, Madinah or Jeddah airport, plus a car and driver for the islands harbour, beaches and Al Wajh. Price per car.",
  path: UM_PATH,
  hreflangPath: UM_PATH,
  keywords: ["Umluj taxi", "Umluj private driver", "Red Sea International Airport to Umluj", "Yanbu to Umluj taxi", "Jeddah to Umluj taxi"],
});

export default function Page() {
  return <UmlujPage />;
}
