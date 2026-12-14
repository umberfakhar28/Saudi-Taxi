import { generatePageMetadata } from "@/lib/seo";
import JubailPage from "@/components/JubailPage";
import { JB_PATH } from "@/lib/jubailPage";

// Bespoke page (Dec 2026 redesign, "Business | leisure split"); was
// CityServicePage(jubail). The jubail object in cityData2 stays for the
// service listings and the GCC map. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "Jubail Taxi Service | Airport, Bahrain & Intercity Rides",
  brandSuffix: false,
  description: "Jubail taxi for the Industrial City and city: KFIA in about 1 hour, plant-gate pickups, beaches, and rides to Dammam, Khobar, Bahrain and Riyadh.",
  path: JB_PATH,
  hreflangPath: JB_PATH,
  keywords: ["Jubail taxi", "Jubail taxi service", "Jubail Industrial City taxi", "Jubail to Dammam Airport taxi", "Jubail to Bahrain taxi"],
  ogImage: "/images/jubail/jubail-coastal-road-industrial-skyline.webp",
  ogImageAlt: "Coastal highway with the Jubail Industrial City skyline at sunset",
});

export default function Page() {
  return <JubailPage />;
}
