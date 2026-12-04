import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { qatarToDammam } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  title: "Doha to Dammam Taxi: Qatar to Dammam Private Car 24/7",
  brandSuffix: false,
  description: "Private taxi from Doha to Dammam, Khobar or Dammam Airport via the Salwa border: ~330 km, 4.5–5.5 hrs. Fixed fare per car. Book on WhatsApp.",
  path: "/qatar-to-dammam-taxi-service",
  keywords: ["Qatar to Dammam taxi", "Doha to Dammam transfer", "Salwa border taxi", "Qatar to Saudi Arabia taxi"],
});

export default function Page() {
  return <RoutePage data={qatarToDammam} />;
}
