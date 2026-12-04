import { generatePageMetadata } from "@/lib/seo";
import CityServicePage from "@/components/CityServicePage";
import { khobar } from "@/lib/cityData2";

export const metadata = generatePageMetadata({
  title: "Khobar Taxi & Private Car: Airport, Bahrain, Dhahran 24/7",
  brandSuffix: false,
  description: "Private taxi in Al Khobar: Dammam Airport (DMM), Khobar to Bahrain and Bahrain Airport, Dhahran and Aramco. Fixed fare per car. Book on WhatsApp.",
  path: "/services/khobar",
  keywords: ["Khobar taxi", "Al Khobar taxi service", "Khobar airport transfer", "Khobar Dammam taxi", "Eastern Province taxi"],
  ogImage: khobar.heroImage,
  ogImageAlt: khobar.heroImageAlt,
});

export default function KhobarPage() {
  return <CityServicePage data={khobar} />;
}
