import { generatePageMetadata } from "@/lib/seo";
import CoreServicePage from "@/components/CoreServicePage";
import { umrahTaxiServices } from "@/lib/serviceData";

export const metadata = generatePageMetadata({
    // 23 Dec 2026: single rides; the whole-trip plan is /umrah-transport-package.
    title: "Umrah Taxi in Makkah & Madinah: Single Rides, 24/7",
    brandSuffix: false,
    description: "Private car service for Umrah in Makkah, Madinah and Jeddah: airport pickups, hotel to Haram, Makkah to Madinah and Ziyarat. Ihram-friendly cars, 24/7.",
    path: "/umrah-taxi-services",
    keywords: ["Umrah taxi", "Makkah taxi", "Umrah transport", "Umrah transfer Saudi Arabia", "Umrah transportation"],
});

export default function UmrahTaxiServices() {
    return <CoreServicePage data={umrahTaxiServices} />;
}
