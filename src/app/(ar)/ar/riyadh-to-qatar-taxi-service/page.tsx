import RiyadhDohaPage from "@/components/RiyadhDohaPage";
import { generatePageMetadata } from "@/lib/seo";

// Arabic twin of the Riyadh to Doha page (redesign, 4 Dec 2026): the same
// sections, prices and facts, in Arabic (lib/riyadhDohaCopy.ts). Links go to
// Arabic pages that exist; the English-only guides are left out.
export const metadata = generatePageMetadata({
    title: "تاكسي من الرياض إلى الدوحة من 1,500 ريال | سيارة مع سائق",
    brandSuffix: false,
    description: "احجز تاكسي خاص من الرياض إلى الدوحة أونلاين: سيارة مع سائق من الباب إلى الباب عبر منفذ سلوى. من 1,500 ريال للسيارة، على مدار الساعة.",
    path: "/ar/riyadh-to-qatar-taxi-service",
    hreflangPath: "/riyadh-to-qatar-taxi-service",
    ogImage: "/og/riyadh-to-qatar-taxi.webp",
});

export default function Page() {
    return <RiyadhDohaPage lang="ar" />;
}
