import type { MetadataRoute } from "next";

/**
 * Next.js Metadata API — robots.txt generation.
 * Returns standard robots.txt rules PLUS Content-Signal directives
 * (https://contentsignals.org / draft-romm-aipref-contentsignals) so that
 * AI crawlers understand this site's content usage preferences.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /book-online itself stays crawlable. Its prefilled-trip versions
        // (/book-online?from=…&to=…) all canonicalise to it and only wasted
        // crawl budget (Search Console, Dec 2026); the links to them are
        // rel="nofollow" too (components/IntentLink.tsx).
        disallow: ["/admin/", "/api/", "/book-online?", "/ar/book-online?"],
      },
    ],
    sitemap: "https://gulftripservice.com/sitemap.xml",
  };
}
