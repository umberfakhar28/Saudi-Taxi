import Link from "@/components/IntentLink";
import Image from "next/image";
import { blogPostingSchema, faqSchema, jsonLd } from "@/lib/jsonld";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import { ARTICLES, articleByPath } from "@/lib/articles";
import { waLink } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/Icons";
import { GuideList, GuideTable, SectionCta, type GuideSection } from "@/components/GuidePage";

export interface BlogPostData {
  title: string;
  category: string;
  date: string;
  excerpt: string;
  path: string;
  /** Optional featured image — a contained, framed image below the hero
   * text (not a full-bleed hero), matching GuidePage's treatment so the
   * two long-form/editorial families read consistently. */
  featuredImage?: string;
  featuredImageAlt?: string;
  /** Every field beyond heading/text is optional, so existing posts render
   * exactly as before. The list, table and CTA reuse GuidePage's own
   * renderers rather than a second copy of the same markup. */
  body: {
    heading?: string;
    text: string;
    image?: string;
    imageAlt?: string;
    list?: string[];
    /** Every cell must be genuine, verifiable information — never an invented figure. */
    table?: GuideSection["table"];
    /** Used sparingly — a contextual next step, not a CTA after every section. */
    cta?: GuideSection["cta"];
  }[];
  /** Contextual links out to real service/city/route/guide pages. Blog
   * posts previously linked only to other blog posts, which left them
   * topically isolated — they passed no relevance to the commercial pages
   * they're written to support. Every href must resolve to a live page. */
  relatedServiceLinks?: { href: string; label: string; reason: string }[];
  /** Rendered as a visible FAQ and emitted as FAQPage structured data. Only
   * questions the article genuinely answers — never keyword filler. */
  faqs?: { q: string; a: string }[];
  /** Editorial freshness stamp — only set when the post has actually just
   * been reviewed. `date` stays the original publication date. */
  lastReviewed?: string;
}

/** Same-topic posts and guides first (lib/articles.ts), then fill to 4
 * with other blog posts. */
function relatedPosts(path: string) {
  const topic = articleByPath(path)?.topic;
  const others = ARTICLES.filter((p) => p.path !== path);
  const same = others.filter((p) => p.topic === topic);
  const rest = others.filter((p) => p.topic !== topic && p.kind === "blog");
  return [...same, ...rest].slice(0, 4).map((p) => ({
    slug: p.path, href: p.path, title: p.title, category: p.kind === "guide" ? "Guide" : "Blog",
    featuredImage: p.cover?.src, featuredImageAlt: p.cover?.alt,
  }));
}

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** schema.org wants an ISO 8601 date; the posts show a readable one
 * ("June 2025" or "19 November 2026"). Month-only dates become the 1st.
 * Anything unparseable is left out of the schema rather than emitted wrong. */
function isoDate(text: string): string | undefined {
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text;
  const m = text.trim().match(/^(?:(\d{1,2})\s+)?([A-Za-z]+)\s+(\d{4})$/);
  const month = m ? MONTHS.indexOf(m[2].toLowerCase()) + 1 : 0;
  if (!m || !month) return undefined;
  return `${m[3]}-${String(month).padStart(2, "0")}-${String(m[1] ?? 1).padStart(2, "0")}`;
}

export default function BlogPost({ data }: { data: BlogPostData }) {
  const related = relatedPosts(data.path);
  const schemas: object[] = [
    blogPostingSchema({
      headline: data.title,
      description: data.excerpt,
      url: data.path,
      datePublished: isoDate(data.date),
    }),
  ];
  if (data.faqs && data.faqs.length > 0) {
    schemas.push(faqSchema(data.faqs.map((f) => ({ question: f.q, answer: f.a }))));
  }

  // One list for the visible trail and the BreadcrumbList (Dec 2026 fix:
  // the trail used to end on the category, the JSON-LD on the title).
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: data.title, path: data.path },
  ];

  return (
    <main data-page-template="blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <section className="page-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="section-eyebrow">{data.category}</span>
          <h1>{data.title}</h1>
          <p style={{ opacity: 0.7, fontSize: "var(--text-sm)" }}>{data.date} · Gulf Trip Service</p>
          <Breadcrumbs crumbs={crumbs} />
        </div>
      </section>

      {data.featuredImage && (
        <div className="container" style={{ marginTop: "var(--space-10)" }}>
          <div style={{ maxWidth: 780, margin: "0 auto", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
            <Image
              src={data.featuredImage}
              alt={data.featuredImageAlt ?? data.title}
              width={1560}
              height={878}
              priority
              sizes="(max-width: 780px) 100vw, 780px"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      )}

      <section className="section-lg">
        <div className="container">
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <p style={{ color: "var(--text-body)", fontSize: "var(--text-lg)", lineHeight: 1.85, marginBottom: "var(--space-10)", borderLeft: "3px solid var(--accent)", paddingLeft: "var(--space-6)", fontStyle: "italic" }}>{data.excerpt}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
              {data.body.map((block, i) => (
                <div key={i}>
                  {block.heading && <h2 style={{ color: "var(--text-main)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-4)" }}>{block.heading}</h2>}
                  <p style={{ color: "var(--text-body)", lineHeight: 1.85 }}>{block.text}</p>
                  {block.list && block.list.length > 0 && <GuideList items={block.list} />}
                  {block.table && <GuideTable table={block.table} />}
                  {block.image && (
                    <div style={{ marginTop: "var(--space-6)", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
                      <Image
                        src={block.image}
                        alt={block.imageAlt ?? block.heading ?? data.title}
                        width={1200}
                        height={675}
                        sizes="(max-width: 780px) 100vw, 780px"
                        style={{ width: "100%", height: "auto", display: "block" }}
                      />
                    </div>
                  )}
                  {block.cta && <SectionCta cta={block.cta} />}
                </div>
              ))}
            </div>

            {data.lastReviewed && (
              <p style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)", marginTop: "var(--space-8)", marginBottom: 0 }}>Last reviewed: {data.lastReviewed}</p>
            )}

            {data.faqs && data.faqs.length > 0 && (
              <div style={{ marginTop: "var(--space-16)" }}>
                <h2 style={{ color: "var(--text-main)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-6)" }}>Frequently Asked Questions</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                  {data.faqs.map((f, i) => (
                    <div key={i} className="card" style={{ padding: "var(--space-6) var(--space-8)" }}>
                      <h3 style={{ color: "var(--accent)", fontSize: "var(--text-base)", marginBottom: "var(--space-3)" }}>{f.q}</h3>
                      <p style={{ color: "var(--text-body)", marginBottom: 0 }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.relatedServiceLinks && data.relatedServiceLinks.length > 0 && (
              <div style={{ marginTop: "var(--space-16)" }}>
                <h3 style={{ color: "var(--text-main)", fontSize: "var(--text-xl)", marginBottom: "var(--space-5)" }}>Plan Your Trip</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
                  {data.relatedServiceLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="card" style={{ display: "block", textDecoration: "none" }}>
                      <h4 style={{ color: "var(--text-main)", fontSize: "var(--text-base)", lineHeight: 1.4, marginBottom: "var(--space-2)" }}>{l.label}</h4>
                      <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", margin: 0 }}>{l.reason}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <div style={{ marginTop: "var(--space-16)" }}>
                <h3 style={{ color: "var(--text-main)", fontSize: "var(--text-xl)", marginBottom: "var(--space-5)" }}>Related Reading</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
                  {related.map((p) => (
                    <Link key={p.slug} href={p.href} className="card" style={{ display: "block", textDecoration: "none", padding: p.featuredImage ? 0 : undefined, overflow: "hidden" }}>
                      {p.featuredImage && (
                        <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}>
                          <Image
                            src={p.featuredImage}
                            alt={p.featuredImageAlt ?? p.title}
                            fill
                            sizes="220px"
                            style={{ objectFit: "cover" }}
                          />
                        </div>
                      )}
                      <div style={{ padding: p.featuredImage ? "var(--space-5) var(--space-5) var(--space-6)" : undefined }}>
                        <span className="badge badge-gold" style={{ marginBottom: "var(--space-3)", display: "inline-flex" }}>{p.category}</span>
                        <h4 style={{ color: "var(--text-main)", fontSize: "var(--text-base)", lineHeight: 1.4, margin: 0 }}>{p.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: "var(--space-16)", padding: "var(--space-8)", background: "var(--bg-card)", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)", textAlign: "center" }}>
              <h3 style={{ color: "var(--text-main)", marginBottom: "var(--space-3)" }}>Ready to Book Your Transfer?</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "var(--space-6)" }}>Professional, fixed-rate taxi service across Saudi Arabia — 24/7.</p>
              <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/book-online" className="btn btn-primary">Book Now</Link>
                <a data-wa-cta="closing-cta" href={waLink("Hi, I'd like to book a ride.")} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={16} /> Book on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
