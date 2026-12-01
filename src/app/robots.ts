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
        // /book-online?… URLs are NOT disallowed (owner decision, Dec 2026):
        // Google must be able to read their canonical to /book-online. They
        // are kept out of the crawl by rel="nofollow" on every internal link
        // (components/IntentLink.tsx) and are not in the sitemap.
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: "https://gulftripservice.com/sitemap.xml",
  };
}
