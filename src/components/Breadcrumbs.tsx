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

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The same trail for the legacy guide pages whose body is an HTML file in
 * content/: the file holds a `<!--breadcrumbs-->` marker where the trail
 * goes. Throws at build time if the marker is missing, so a trail can't
 * silently disappear. Pair it with `breadcrumbJsonLd(crumbs)` on the page.
 */
export function withBreadcrumbs(html: string, crumbs: Crumb[], lang: "en" | "ar" = "en"): string {
  const MARKER = "<!--breadcrumbs-->";
  if (!html.includes(MARKER)) throw new Error("withBreadcrumbs: no <!--breadcrumbs--> marker in the content file");
  const last = crumbs.length - 1;
  const items = crumbs
    .map((c, i) => (i === last ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${esc(c.path)}">${esc(c.name)}</a></li>`))
    .join("");
  return html.replace(MARKER, `<nav class="breadcrumb" aria-label="${LABEL[lang]}"><ol class="crumbs-list">${items}</ol></nav>`);
}

/** The JSON-LD <script> payload for `withBreadcrumbs` pages. */
export function breadcrumbJsonLd(crumbs: Crumb[]): string {
  return jsonLd(breadcrumbSchema(crumbs));
}
