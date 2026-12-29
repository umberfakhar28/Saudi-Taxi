import { generatePageMetadata } from "@/lib/seo";
import CoreServicePage from "@/components/CoreServicePage";
import { airportTransferForUmrah } from "@/lib/serviceData";

export const metadata = generatePageMetadata({
    // 29 Dec 2026 (SEO brief D3): "airport transfer for umrah" (79, pos 27–35).
    title: "Airport Transfer for Umrah: Jeddah & Madinah Airports 24/7",
    brandSuffix: false,
    description: "Airport transfer for Umrah: a private car from Jeddah Airport, incl. the Hajj & Umrah Terminal, or Madinah Airport to your hotel. Flight tracked. WhatsApp.",
    path: "/airport-transfer-for-umrah",
    keywords: ["Umrah airport transfer", "Jeddah airport to Makkah", "Hajj airport transfer", "Umrah transportation"],
});

export default function AirportTransferForUmrah() {
    return <CoreServicePage data={airportTransferForUmrah} />;
}
