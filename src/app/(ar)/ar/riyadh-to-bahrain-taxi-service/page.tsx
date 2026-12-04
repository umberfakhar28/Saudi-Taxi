import RoutePage from "@/components/RoutePage";
import { riyadhToBahrainAr } from "@/lib/ar/routeDataAr";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
    // Dec 2026 GSC recovery: leads with the wording Arabic searchers use
    // ("من الرياض إلى البحرين بالسيارة"); the old meta ran to ~200
    // characters and was cut off in results.
    title: "من الرياض إلى البحرين بالسيارة: تاكسي خاص من 1,250 ريال",
    brandSuffix: false,
    description: "تاكسي خاص من الرياض إلى البحرين عبر جسر الملك فهد: نحو 470 كم و4.5–5.5 ساعات. السعر للسيارة لا للراكب، سيدان من 1,250 ريال. احجز عبر واتساب.",
    path: "/ar/riyadh-to-bahrain-taxi-service",
    hreflangPath: "/riyadh-to-bahrain-taxi-service",
});

export default function Page() {
    return <RoutePage data={riyadhToBahrainAr} locale="ar" />;
}
