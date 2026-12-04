import { generatePageMetadata } from "@/lib/seo";
import CoreServicePage from "@/components/CoreServicePage";
import { privateTaxi } from "@/lib/serviceData";

export const metadata = generatePageMetadata({
    // "Car with driver" moved to /car-with-driver-saudi-arabia, 4 Dec 2026.
    title: "Private Taxi in Saudi Arabia: Your Own Car & Driver 24/7",
    brandSuffix: false,
    description: "Private taxi across Saudi Arabia: your own car and driver, never shared, door to door. Airport, city and intercity trips at a fixed fare per car. WhatsApp.",
    path: "/private-taxi",
    keywords: ["private taxi Saudi Arabia", "hire private driver Makkah", "private car hire", "private taxi Makkah"],
});

export default function PrivateTaxi() {
    return <CoreServicePage data={privateTaxi} />;
}
