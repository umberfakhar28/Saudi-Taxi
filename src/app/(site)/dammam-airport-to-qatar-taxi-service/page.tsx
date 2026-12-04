import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { dammamAirportToQatar } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  title: "Dammam Airport to Qatar Taxi: Private Car to Doha 24/7",
  brandSuffix: false,
  description: "Taxi from Dammam Airport (DMM) to Doha via the Salwa border: ~350 km, 4.5–5.5 hrs. Same car door to door, fixed fare per car. Book on WhatsApp.",
  path: "/dammam-airport-to-qatar-taxi-service",
  keywords: ["Dammam airport to Qatar taxi", "DMM to Doha taxi", "Salwa border transfer", "Dammam to Doha taxi"],
  hreflangPath: "/dammam-airport-to-qatar-taxi-service",
});

export default function Page() {
  return <RoutePage data={dammamAirportToQatar} />;
}
