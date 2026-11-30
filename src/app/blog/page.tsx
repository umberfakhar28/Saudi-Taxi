import { generatePageMetadata } from "@/lib/seo";
import BlogIndex from "@/components/BlogIndex";

export const metadata = generatePageMetadata({
  title: "Saudi Arabia Travel Blog: Ziyarat, Trips and Tips",
  brandSuffix: false,
  description: "Saudi travel blog: Ziyarat guides for Makkah and Madinah, weekend trips to Bahrain and Qatar, family destinations, Umrah planning and airport tips.",
  path: "/blog",
});

// Featured post, topic pills and every post as a card (redesigned for blog
// batch 1, Nov 2026). Posts come from lib/articles.ts.
export default function BlogPage() {
  return <BlogIndex />;
}
