import { generatePageMetadata } from "@/lib/seo";
import UmlujPage from "@/components/UmlujPage";
import { UM_AR_PATH } from "@/lib/ar/umlujPageAr";

// Arabic twin of the Dec 2026 redesign. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "تاكسي وسائق خاص في أملج | ساحل البحر الأحمر والمطارات",
  brandSuffix: false,
  description: "سيارة خاصة إلى أملج من مطار البحر الأحمر الدولي أو ينبع أو المدينة المنورة أو جدة، مع سيارة وسائق لميناء الجزر والشواطئ والوجه. السعر للسيارة.",
  path: UM_AR_PATH,
  hreflangPath: "/services/umluj",
  keywords: ["تاكسي أملج","سائق خاص أملج","مطار البحر الأحمر الدولي إلى أملج","تاكسي ينبع أملج","تاكسي جدة أملج"],
});

export default function Page() {
  return <UmlujPage locale="ar" />;
}
