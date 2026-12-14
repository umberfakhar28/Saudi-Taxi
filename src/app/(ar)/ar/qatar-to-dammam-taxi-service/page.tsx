import { generatePageMetadata } from "@/lib/seo";
import QatarDammamPage from "@/components/QatarDammamPage";
import { QD_AR_PATH } from "@/lib/ar/qatarDammamAr";

// Arabic twin of the Dec 2026 redesign. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "تاكسي الدوحة إلى الدمام | من قطر إلى الدمام عبر منفذ سلوى",
  brandSuffix: false,
  description: "سيارة خاصة من الدوحة إلى الدمام أو الخبر أو مطار الملك فهد عبر منفذ سلوى: نحو 330–340 كم، سائق واحد طوال الطريق، ووقفة اختيارية في الأحساء. سعر ثابت.",
  path: QD_AR_PATH,
  hreflangPath: "/qatar-to-dammam-taxi-service",
  keywords: ["تاكسي الدوحة الدمام","تاكسي من قطر إلى الدمام","تاكسي منفذ سلوى","تاكسي الدوحة الخبر","تاكسي من قطر إلى السعودية"],
  ogImage: "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp",
  ogImageAlt: "سيارة خاصة عند منفذ سلوى في الطريق من الدوحة إلى الدمام",
});

export default function Page() {
  return <QatarDammamPage locale="ar" />;
}
