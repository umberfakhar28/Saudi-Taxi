import RoutePage from "@/components/RoutePage";
import { riyadhToQatarAr } from "@/lib/ar/routeDataAr";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
    title: "سيارة خاصة من الرياض إلى الدوحة | عبر منفذ سلوى",
    // Title kept (this page is holding up); the meta now carries the fare,
    // distance and time, matching the Arabic homepage card (Dec 2026).
    description: "سيارة خاصة من الرياض إلى الدوحة عبر منفذ سلوى: نحو 580 كم و6.5–7.5 ساعات. السعر للسيارة لا للراكب، من 1,700 ريال. احجز عبر واتساب.",
    path: "/ar/riyadh-to-qatar-taxi-service",
    hreflangPath: "/riyadh-to-qatar-taxi-service",
});

export default function Page() {
    return <RoutePage data={riyadhToQatarAr} locale="ar" />;
}
