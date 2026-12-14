import { generatePageMetadata } from "@/lib/seo";
import AlAhsaPage from "@/components/AlAhsaPage";
import { AA_PATH } from "@/lib/alAhsaPage";

// Bespoke page (Dec 2026 redesign, "Heritage day planner"); was
// CityServicePage(alAhsa). The alAhsa object in cityData3 stays for the
// service listings and the GCC map. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "Al-Ahsa Taxi & Private Driver | Hofuf Tours & Airport",
  brandSuffix: false,
  description: "Car with driver in Al-Ahsa: half- or full-day oasis tours, Al Qarah and Hofuf souq, plus transfers to Dammam Airport, Riyadh, Doha and Bahrain.",
  path: AA_PATH,
  hreflangPath: AA_PATH,
  keywords: ["Al-Ahsa taxi", "Hofuf taxi", "Al-Ahsa private driver", "Al-Ahsa tour", "Al-Ahsa to Dammam Airport taxi"],
  ogImage: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp",
  ogImageAlt: "Date palms in the Al-Ahsa oasis at golden hour",
});

export default function Page() {
  return <AlAhsaPage />;
}
