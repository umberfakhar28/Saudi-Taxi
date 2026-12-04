import { generatePageMetadata } from "@/lib/seo";
import RoutePage from "@/components/RoutePage";
import { khafjiToKuwait } from "@/lib/routeData";

export const metadata = generatePageMetadata({
  title: "Khafji to Kuwait Taxi via Al Nuwaiseeb Border 24/7",
  brandSuffix: false,
  description: "Private taxi from Khafji to Kuwait City via Al Nuwaiseeb: 15 km to the border, ~125 km in all. Fixed fare per car, licensed driver. Book on WhatsApp.",
  path: "/khafji-to-kuwait-taxi-service",
  keywords: ["Khafji to Kuwait taxi", "Al Nuwaiseeb border transfer", "Khafji Kuwait border crossing", "Saudi Arabia to Kuwait taxi"],
});

export default function Page() {
  return <RoutePage data={khafjiToKuwait} />;
}
