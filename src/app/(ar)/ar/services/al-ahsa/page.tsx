import { generatePageMetadata } from "@/lib/seo";
import AlAhsaPage from "@/components/AlAhsaPage";
import { AA_AR_PATH } from "@/lib/ar/alAhsaPageAr";

// Arabic twin of the Dec 2026 redesign. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "تاكسي وسائق خاص في الأحساء | جولات الهفوف والمطار",
  brandSuffix: false,
  description: "سيارة مع سائق في الأحساء: جولات نصف يوم أو يوم كامل في الواحة وجبل القارة وسوق الهفوف، مع توصيل إلى مطار الدمام والرياض والدوحة والبحرين.",
  path: AA_AR_PATH,
  hreflangPath: "/services/al-ahsa",
  keywords: ["تاكسي الأحساء","تاكسي الهفوف","سائق خاص الأحساء","جولة الأحساء","تاكسي الأحساء مطار الدمام"],
  ogImage: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp",
  ogImageAlt: "نخيل واحة الأحساء وقت الغروب",
});

export default function Page() {
  return <AlAhsaPage locale="ar" />;
}
