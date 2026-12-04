import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { qatarToRiyadh } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  title: "Doha to Riyadh Taxi from 1,700 SAR | Qatar to Riyadh Car",
  brandSuffix: false,
  description: "Private taxi from Doha to Riyadh via the Abu Samra–Salwa border: ~580 km, 6.5–7.5 hrs. Fixed fare per car, same driver door to door. Book on WhatsApp.",
  path: "/qatar-to-riyadh-taxi-service",
  // Added once /ar/qatar-to-riyadh-taxi-service existed. Before that the
  // Arabic twin was a 404 that Google had nonetheless indexed, and declaring
  // an alternate pointing at it would have advertised the broken URL — which
  // is the trap the comment in kuwait-to-riyadh-taxi-service warns about.
  hreflangPath: "/qatar-to-riyadh-taxi-service",
  keywords: ["Qatar to Riyadh taxi", "Doha to Riyadh taxi", "Salwa border transfer", "Qatar to Saudi Arabia taxi"],
});

export default function Page() {
  return <RoutePage data={qatarToRiyadh} />;
}
