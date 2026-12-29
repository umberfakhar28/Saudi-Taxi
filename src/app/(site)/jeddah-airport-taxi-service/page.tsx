import { generatePageMetadata } from "@/lib/seo";
import AirportPage from "@/components/AirportPage";
import { AIRPORTS } from "@/lib/airportRoutesData";

// Renders through the shared AirportPage template (Airport Page Spec,
// addendum to Execution Brief v3 §W2) — see docs/page-inventory.md D1/D4 for
// why this isn't hand-authored per airport. Also absorbs the former
// /jeddah-airport-taxi-guide (now 301'd here — see next.config.ts).
export const metadata = generatePageMetadata({
    // Title leads with "Jeddah Airport Taxi" and names the two onward
    // destinations most riders search for (Dec 2026 GSC recovery). The
    // "transfer" phrasing stays in the H1 and body copy.
    // 29 Dec 2026 (SEO brief D3): "jeddah airport transfer" (93, pos 38)
    // now in the title too, and in the intro.
    title: "Jeddah Airport Transfer & Taxi (JED) to Makkah & Madinah",
    brandSuffix: false,
    description: "Jeddah airport transfer by private car: Terminal 1, Terminal 4 or the Hajj & Umrah Terminal to Makkah (~1.5 h), Madinah or the city. Fixed fare, 24/7.",
    path: "/jeddah-airport-taxi-service",
    keywords: ["Jeddah airport transfer", "Jeddah airport taxi", "airport transfer Jeddah", "KAIA taxi", "King Abdulaziz airport transfer", "Jeddah airport to Makkah"],
});

const jeddah = AIRPORTS.find((a) => a.code === "JED")!;

export default function JeddahAirportTaxi() {
    return <AirportPage data={jeddah} />;
}
