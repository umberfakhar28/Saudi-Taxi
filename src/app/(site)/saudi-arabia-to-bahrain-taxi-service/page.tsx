import { generatePageMetadata } from "@/lib/seo";
import BorderPage from "@/components/BorderPage";
import { saudiToBahrain } from "@/lib/borderData";

export const metadata = generatePageMetadata({
  title: "Saudi Arabia to Bahrain Taxi: Causeway Car from 500 SAR",
  brandSuffix: false,
  description: "Private car over King Fahd Causeway: Dammam to Bahrain from 500 SAR, Riyadh from 1,250 SAR. Same driver door to door, fare per car. Book on WhatsApp.",
  path: "/saudi-arabia-to-bahrain-taxi-service",
  keywords: ["Saudi to Bahrain taxi", "King Fahd Causeway transfer", "Bahrain border taxi", "Saudi to Bahrain car"],
});

export default function SaudiToBahrain() {
  return <BorderPage data={saudiToBahrain} />;
}
