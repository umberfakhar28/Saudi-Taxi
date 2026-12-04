import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { dammamToAbuDhabi } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  title: "Dammam to Abu Dhabi Taxi: Private Car via Batha Border",
  brandSuffix: false,
  description: "Private taxi from Dammam to Abu Dhabi via Al Batha (Ghuwaifat): ~700 km, 8–9.5 hrs. One car and driver all the way, fare per car. Book on WhatsApp.",
  path: "/dammam-to-abu-dhabi-taxi-service",
  keywords: ["Dammam to Abu Dhabi taxi", "Saudi Arabia to Abu Dhabi transfer", "Ghuwaifat border taxi", "Dammam to UAE taxi"],
});

export default function Page() {
  return <RoutePage data={dammamToAbuDhabi} />;
}
