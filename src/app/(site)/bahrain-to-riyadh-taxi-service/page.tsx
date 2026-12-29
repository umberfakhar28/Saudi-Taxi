import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { bahrainToRiyadh } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  // Dec 2026 GSC review: "bahrain to riyadh by car" 5.9 → 9.2 and "by road"
  // lost its clicks. The title had neither phrase (and ran to 75 characters
  // with the brand). Fare = the Riyadh to Bahrain cards (owner, 20 Nov 2026).
  title: "Bahrain to Riyadh by Car: Private Taxi from 1,250 SAR",
  brandSuffix: false,
  description: "Bahrain to Riyadh by road in a private taxi: one car from Manama over King Fahd Causeway to your door, ~470 km, 4.5–5.5 hrs. From 1,250 SAR per car.",
  path: "/bahrain-to-riyadh-taxi-service",
  keywords: ["Bahrain to Riyadh taxi", "Bahrain to Riyadh by car", "Bahrain to Riyadh by road", "Manama to Riyadh transfer", "King Fahd Causeway taxi to Riyadh"],
});

export default function Page() {
  return <RoutePage data={bahrainToRiyadh} />;
}
