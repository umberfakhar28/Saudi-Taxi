import { generatePageMetadata } from "@/lib/seo";
import CityServicePage from "@/components/CityServicePage";
import { taif } from "@/lib/cityData2";

export const metadata = generatePageMetadata({
  // Was "Taif Airport Taxi & Private Transfers", the same target as
  // /taif-airport-taxi-service. The two pages split one query between them
  // and ranked 40.8 and 35.6 (GSC, 11 Oct - 7 Nov 2026). This page is about
  // the city, so its title now says so and leaves the airport to the airport page.
  // 29 Dec 2026 (brief C4): "taif taxi service" (127 impressions, pos 7.7).
  // Exact phrase in title and H1; Makkah–Taif (~90 km) and Jeddah–Taif
  // (~170 km, OSRM 20 Nov 2026) routes; no Taif travel blog (this page absorbs it).
  title: "Taif Taxi Service: Makkah & Jeddah to Taif, Al Hada, Shafa",
  brandSuffix: false,
  description: "Taif taxi service with a private driver: Makkah to Taif (~90 km), Jeddah to Taif (~170 km), the airport, Al Hada, Al Shafa and the rose farms, 24/7.",
  path: "/services/taif",
  keywords: ["Taif taxi", "Taif airport transfer", "Makkah to Taif taxi", "Taif rose farm tour", "Al-Hada taxi"],
  ogImage: taif.heroImage,
  ogImageAlt: taif.heroImageAlt,
});

export default function TaifPage() {
  return <CityServicePage data={taif} />;
}
