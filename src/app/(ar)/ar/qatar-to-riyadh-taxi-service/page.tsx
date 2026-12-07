import DohaRiyadhPage from "@/components/DohaRiyadhPage";
import { generatePageMetadata } from "@/lib/seo";

// Arabic twin of the Doha to Riyadh page (redesign, 7 Dec 2026): the same
// sections, prices and facts, in Arabic (lib/dohaRiyadhCopy.ts). The URL
// was first built because Google ranked it at position 1 while it was a
// 404 (see qatarToRiyadhAr in lib/ar/routeDataAr.ts, still used by lists).
export const metadata = generatePageMetadata({
    title: "تاكسي من الدوحة إلى الرياض من 1,500 ريال | سيارة مع سائق",
    brandSuffix: false,
    description: "تاكسي خاص من الدوحة إلى الرياض: سيارة مع سائق من الباب إلى الباب عبر منفذ أبو سمرة وسلوى، نحو 580 كم. من 1,500 ريال للسيارة، على مدار الساعة.",
    path: "/ar/qatar-to-riyadh-taxi-service",
    hreflangPath: "/qatar-to-riyadh-taxi-service",
    ogImage: "/og/qatar-to-riyadh-taxi.webp",
});

export default function Page() {
    return <DohaRiyadhPage lang="ar" />;
}
