import { generatePageMetadata } from "@/lib/seo";
import CoreServicePage from "@/components/CoreServicePage";
import { airportTransferForUmrah } from "@/lib/serviceData";

export const metadata = generatePageMetadata({
    title: "Airport Transfer for Umrah Pilgrims | 24/7 Service",
    description: "Airport transfer for Umrah: a private car from Jeddah Airport, incl. the Hajj & Umrah Terminal, or Madinah Airport to your hotel. Flight tracked. WhatsApp.",
    path: "/airport-transfer-for-umrah",
    keywords: ["Umrah airport transfer", "Jeddah airport to Makkah", "Hajj airport transfer", "Umrah transportation"],
});

export default function AirportTransferForUmrah() {
    return <CoreServicePage data={airportTransferForUmrah} />;
}
