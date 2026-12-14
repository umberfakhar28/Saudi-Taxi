import { generatePageMetadata } from "@/lib/seo";
import BahrainDammamPage from "@/components/BahrainDammamPage";
import { BD_AR_PATH } from "@/lib/ar/bahrainDammamAr";

// Arabic twin of the Dec 2026 redesign (was RoutePage(bahrainToDammamAr); that
// data object stays in routeDataAr for listings). Offer: sedan 500 SAR, as EN.
export const metadata = generatePageMetadata({
  title: "تاكسي البحرين إلى الدمام من 500 ريال | من الباب إلى الباب",
  brandSuffix: false,
  description: "تاكسي من البحرين عبر جسر الملك فهد إلى الدمام والخبر والظهران ومطار الملك فهد. سيدان من 500 ريال للسيارة، نفس السيارة عبر الحدود، على مدار الساعة.",
  path: BD_AR_PATH,
  hreflangPath: "/bahrain-to-dammam-taxi-service",
  keywords: ["تاكسي البحرين الدمام","تاكسي من البحرين إلى الدمام","سيارة خاصة البحرين الدمام","تاكسي جسر الملك فهد","تاكسي البحرين الخبر"],
  ogImage: "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp",
  ogImageAlt: "سيارة خاصة في الطريق من البحرين إلى الدمام عبر جسر الملك فهد",
});

export default function Page() {
  return <BahrainDammamPage locale="ar" />;
}
