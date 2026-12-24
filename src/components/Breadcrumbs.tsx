import Link from "@/components/IntentLink";
import { breadcrumbSchema, jsonLd } from "@/lib/jsonld";

/**
 * One breadcrumb trail, rendered twice from the same list: the visible
 * <nav> and the BreadcrumbList JSON-LD. Because both come from `crumbs`,
 * the names, order and links can't drift apart (Search Console flagged
 * "Missing field 'item'" on a hand-written microdata trail, Dec 2026).
 *
 * Rules for `crumbs`:
 * - Every crumb is a real, indexable page: `path` becomes the JSON-LD
 *   `item` (absolute URL) and, for all but the last, the visible link.
 *   No label-only crumbs (e.g. a blog topic): leave them out instead.
 * - The last crumb is the current page, with its own canonical path.
 * - Render one per page: it carries the page's only BreadcrumbList.
 */
export type Crumb = { name: string; path: string };

type Props = {
  crumbs: Crumb[];
  /** Arabic pages: the nav's accessible name in Arabic. */
  lang?: "en" | "ar";
  /** Visual wrapper class; the global "breadcrumb" style by default. */
  className?: string;
  /** List class. A wrapper whose CSS module styles its own <ol> passes "". */
  listClassName?: string;
};

const LABEL = { en: "Breadcrumb", ar: "مسار التنقل" } as const;

export default function Breadcrumbs({ crumbs, lang = "en", className = "breadcrumb", listClassName = "crumbs-list" }: Props) {
  const last = crumbs.length - 1;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(crumbs)) }} />
      <nav aria-label={LABEL[lang]} className={className}>
        <ol className={listClassName || undefined}>
          {crumbs.map((c, i) => (
            <li key={c.path} aria-current={i === last ? "page" : undefined}>
              {i === last ? c.name : <Link href={c.path}>{c.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
