import Link from "@/components/IntentLink";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { Icon, PostCard, longDate } from "@/components/ArticlePage";
import BlogFilter from "@/components/BlogFilter";
import { breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/seo";
import { ARTICLES, TOPICS, TOPIC_ORDER } from "@/lib/articles";
import a from "./ArticlePage.module.css";
import s from "./BlogIndex.module.css";

/**
 * /blog (redesigned for blog batch 1, Nov 2026): the newest featured post
 * at the top, topic pills, then every post as a card (newest first). The
 * pills filter in the browser; all cards are in the HTML. /guides keeps
 * ArticleIndex.
 */
export default function BlogIndex() {
  const posts = ARTICLES
    .filter((x) => x.kind === "blog")
    .map((x, i) => ({ x, i }))
    .sort((p, q) => (q.x.updated ?? "").localeCompare(p.x.updated ?? "") || p.i - q.i)
    .map((p) => p.x);
  const featured = posts.find((p) => p.featured && p.updated) ?? posts[0];
  const topics = TOPIC_ORDER
    .map((k) => ({ key: k, label: TOPICS[k].label, count: posts.filter((p) => p.topic === k).length }))
    .filter((t) => t.count > 0);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Saudi Arabia Travel Blog",
      url: `${SITE_CONFIG.baseUrl}/blog`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_CONFIG.baseUrl}${p.path}`, name: p.title })),
      },
    },
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <main data-page-template="blog-index" className={`${a.page} ${s.page}`}>
        <section className={a.hero}>
          <div className="container">
            <nav aria-label="Breadcrumb" className={a.breadcrumb}>
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Blog</li>
              </ol>
            </nav>
            <span className={a.heroEyebrow}>Travel blog</span>
            <h1 className={a.heroTitle}>Saudi Arabia Travel Blog</h1>
            <p className={a.heroLead}>
              Ziyarat guides for Makkah and Madinah, weekend trips to Bahrain and Qatar, family destinations and
              airport tips: written by the team that drives these roads every day.
            </p>
          </div>
        </section>

        {featured && (
          <section className={s.featuredBand}>
            <div className="container">
              <Link href={featured.path} className={s.featured}>
                <span className={s.featuredMedia}>
                  {featured.cover
                    ? <Image src={featured.cover.src} alt={featured.cover.alt} fill priority sizes="(max-width: 900px) 100vw, 560px" />
                    : <span className={s.featuredIcon}><Icon name={TOPICS[featured.topic].icon} size={44} /></span>}
                  <span className={s.featuredTag}>{featured.tag ?? TOPICS[featured.topic].label}</span>
                </span>
                <span className={s.featuredBody}>
                  <span className={a.eyebrow}>Featured</span>
                  <span className={s.featuredTitle}>{featured.title}</span>
                  <span className={s.featuredExcerpt}>{featured.excerpt}</span>
                  <span className={s.featuredMeta}>
                    {featured.updated && <span>{longDate(featured.updated)}</span>}
                    {featured.minutes && <span><Clock size={14} aria-hidden="true" /> {featured.minutes} min read</span>}
                  </span>
                  <span className={s.featuredMore}>Read the guide <ArrowRight size={16} aria-hidden="true" /></span>
                </span>
              </Link>
            </div>
          </section>
        )}

        <section className={a.bandPlain} aria-labelledby="all-posts">
          <div className="container">
            <div className={a.bandHead}>
              <h2 id="all-posts" className={a.bandTitle}>All posts</h2>
            </div>
            <BlogFilter topics={topics}>
              <div className={a.postGrid}>
                {posts.map((p) => (
                  <div key={p.path} data-topic={p.topic} className={s.item}>
                    <PostCard a={p} />
                  </div>
                ))}
              </div>
            </BlogFilter>
          </div>
        </section>

        <section className={a.band}>
          <div className="container">
            <Link href="/guides" className={s.crossLink}>
              <span>
                <span className={a.eyebrow}>Also on Gulf Trip Service</span>
                <span className={s.crossTitle}>Travel guides</span>
                <span className={s.crossBody}>Airports, borders, the Red Sea coast, Umrah transport and getting around with a driver.</span>
              </span>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className={a.final}>
          <div className="container">
            <div className={a.finalInner}>
              <h2 className={a.finalTitle}>Planning a trip? Book a private car</h2>
              <p className={a.finalBody}>Airport pickups, Ziyarat, trips between cities and across the borders to Bahrain, Qatar, Kuwait and the UAE, 24/7.</p>
              <div className={`${a.btnRow} ${a.finalButtons}`}>
                <a href={waLink("Hi, I'd like to book a private car.")} className={`btn btn-lg ${s.waBtn}`} target="_blank" rel="noopener noreferrer" data-wa-cta="blog-final">
                  <WhatsAppIcon size={18} /> Book on WhatsApp
                </a>
                <Link href="/book-online" className={`btn btn-lg ${a.btnOnDark}`} data-wa-cta="blog-final">Book online</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
