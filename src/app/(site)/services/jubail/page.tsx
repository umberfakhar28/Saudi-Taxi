import { generatePageMetadata } from "@/lib/seo";
import CityServicePage from "@/components/CityServicePage";
import { jubail } from "@/lib/cityData2";

export const metadata = generatePageMetadata({
  title: "Jubail Taxi Service: Airport, Bahrain & Intercity 24/7",
  brandSuffix: false,
  description: "Private taxi in Jubail: Dammam Airport transfers, Jubail to Bahrain, Khobar and Riyadh, industrial city pickups. Fixed fare per car. Book on WhatsApp.",
  path: "/services/jubail",
  keywords: ["Jubail taxi", "Jubail Industrial City transfer", "Jubail airport taxi", "corporate taxi Jubail"],
  ogImage: jubail.heroImage,
  ogImageAlt: jubail.heroImageAlt,
});

export default function JubailPage() {
  return <CityServicePage data={jubail} />;
}
