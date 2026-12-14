import { generatePageMetadata } from "@/lib/seo";
import JubailPage from "@/components/JubailPage";
import { JB_AR_PATH } from "@/lib/ar/jubailPageAr";

// Arabic twin of the Dec 2026 redesign. No confirmed fare: no Offer.
export const metadata = generatePageMetadata({
  title: "تاكسي الجبيل | توصيل المطار والبحرين وبين المدن",
  brandSuffix: false,
  description: "تاكسي في الجبيل الصناعية ومدينة الجبيل: مطار الملك فهد في نحو ساعة، واستقبال من بوابات المصانع، والشواطئ، والتوصيل إلى الدمام والخبر والبحرين والرياض.",
  path: JB_AR_PATH,
  hreflangPath: "/services/jubail",
  keywords: ["تاكسي الجبيل","تاكسي الجبيل الصناعية","تاكسي الجبيل مطار الدمام","تاكسي الجبيل البحرين","سائق خاص الجبيل"],
  ogImage: "/images/jubail/jubail-coastal-road-industrial-skyline.webp",
  ogImageAlt: "طريق ساحلي وأفق مدينة الجبيل الصناعية وقت الغروب",
});

export default function Page() {
  return <JubailPage locale="ar" />;
}
