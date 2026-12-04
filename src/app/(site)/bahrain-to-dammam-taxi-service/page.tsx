import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { bahrainToDammam } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  // Title keeps "Bahrain to Dammam Taxi" at the front — it's this page's
  // best-performing query pair in Search Console (positions 13 and 16, i.e.
  // striking distance of page one). Description rewritten to surface the
  // concrete journey facts (65 km, 1–2 hrs, causeway) that make the
  // snippet more useful than a generic reliability claim.
  title: "Bahrain to Dammam Taxi from 500 SAR | Door to Door 24/7",
  brandSuffix: false,
  description: "Taxi from Bahrain to Dammam, Khobar or Dammam Airport over King Fahd Causeway: ~65 km, 1–2 hrs. From 500 SAR per car, not per person. Book on WhatsApp.",
  path: "/bahrain-to-dammam-taxi-service",
  hreflangPath: "/bahrain-to-dammam-taxi-service",
  keywords: ["Bahrain to Dammam taxi", "taxi Bahrain to Dammam", "Bahrain to Saudi Arabia taxi", "King Fahd Causeway transfer", "Manama to Dammam taxi"],
});

export default function Page() {
  return <RoutePage data={bahrainToDammam} />;
}
