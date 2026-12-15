import { jsonLd } from "@/lib/jsonld";

/**
 * Organization schema for /about-us. Title, description and the breadcrumb
 * (visible + BreadcrumbList) come from page.tsx and its hero (Dec 2026).
 *
 * This used to carry an `aggregateRating` of 4.9 from 847 reviews and three
 * named `Review` objects. None of it was real. Rating markup may only come
 * back when there are genuine, verifiable reviews to count, derived from
 * them, never typed in by hand. The Trustpilot reviews on the page are
 * plain HTML on purpose (see content/reviews.ts).
 */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gulf Trip Service",
  url: "https://gulftripservice.com",
};

export default function AboutUsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }} />
      {children}
    </>
  );
}
