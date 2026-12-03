import Link from "@/components/IntentLink";
import Image from "next/image";
import {
  ArrowRight, BadgeCheck, Calendar, CalendarDays, Car, ChevronDown, CircleCheck, Clock, ExternalLink, Info, MapPin,
  RefreshCw, Sun, UserRound, Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import ShareButtons from "@/components/ShareButtons";
import MonthFilter from "@/components/MonthFilter";
import { Block, Icon, PostCard, longDate, plain, readingMinutes, rich } from "@/components/ArticlePage";
import { faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/seo";
import {
  ARTICLES, TOPICS, TOPIC_ORDER,
  type ArticleBlock, type ArticleData, type ArticleImage, type ArticleSection, type ArticleSummary, type EventItem, type PlaceCard,
} from "@/lib/articles";
import a from "./ArticlePage.module.css";
import s from "./TravelGuidePage.module.css";

/*
  TRAVEL GUIDE layout (blog batch 1, Nov 2026): places-to-visit posts.

  Main column (~65%): breadcrumb + tag, H1, answer-first intro, meta row with
  share buttons, cover, key facts, contents, then the sections: place cards
  (each with a "Get a ride here" WhatsApp link), a dark "Need a reliable ride
  in {city}?" banner, practical tables / tips / checklists / itineraries,
  FAQ, author box.
  Sidebar (~35%, sticky on desktop; below the article on phones): quote
  card, popular routes, recent articles, topic tags.
  After: related routes and related guides. Phones get a compact sticky
  "Book a ride" bar above the bottom navigation.

  Schema: BlogPosting + BreadcrumbList + FAQPage (the visible FAQ text).
  Click tracking via data-wa-cta: blog-card, blog-inline, blog-sidebar,
  blog-sticky; data-route names the place or route.
*/

function PlaceCards({ items, city }: { items: PlaceCard[]; city: string }) {
  return (
    <ul className={s.places}>
      {items.map((p) => (
        <li key={p.id} id={p.id} className={s.place} data-route={`${city}: ${p.name}`}>
          <div className={s.placeMedia}>
            {p.image ? (
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 700px) 100vw, 380px" className={s.placeImg} />
            ) : (
              <span className={s.placePlaceholder} aria-hidden="true"><MapPin size={34} strokeWidth={1.6} /></span>
            )}
            <span className={s.placeTag}>{p.tag}</span>
          </div>
          <div className={s.placeBody}>
            <h3 className={s.placeName}>{p.name}</h3>
            <p className={s.placeText}>{rich(p.body)}</p>
            <ul className={s.placeFacts}>
              <li><MapPin size={15} aria-hidden="true" /><span><span className={s.srOnly}>Area: </span>{p.area}</span></li>
              <li><Clock size={15} aria-hidden="true" /><span><span className={s.srOnly}>Time needed: </span>{p.time}</span></li>
              {p.best && <li><Sun size={15} aria-hidden="true" /><span><span className={s.srOnly}>Best time: </span>{p.best}</span></li>}
              {p.goodFor && <li><Users size={15} aria-hidden="true" /><span><span className={s.srOnly}>Good for: </span>{p.goodFor}</span></li>}
              {p.note && <li><Info size={15} aria-hidden="true" /><span>{rich(p.note)}</span></li>}
            </ul>
            <a
              href={waLink(p.cta ? `Hi, I want a transfer to ${p.ridePlace}` : `Hi, I want a ride to ${p.ridePlace}`)}
              className={s.placeCta}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-cta="blog-card"
            >
              <WhatsAppIcon size={15} /> {p.cta ?? "Get a ride here"}
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

/*
  EVENT GUIDES (blog batch 2, Dec 2026): the same layout plus month tabs,
  a summary table and event cards grouped by city. Each card: date badge,
  category, name (H3), dates, venue, our own short description, "Getting
  there" chips to existing route pages, a WhatsApp ride button
  (data-wa-cta="event-card" → button_location "event_card") and the
  official source with the "dates may change" line. No Event schema.
*/

const NOTICE = "Dates and details may change. Check the official site before you travel.";

/** Pre-sized WebP with its own srcset (blog batch 2). Width/height are set,
 * so the box is reserved before the file loads (no layout shift). */
function Pic({ img, eager = false, className }: { img: ArticleImage; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={img.sizes}
      alt={img.alt}
      width={img.width}
      height={img.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}

function EventCards({ items }: { items: EventItem[] }) {
  return (
    <ul className={s.events}>
      {items.map((e) => (
        <li
          key={e.id}
          id={e.id}
          className={`${s.event} ${e.image ? s.eventWithMedia : ""} ${s.monthItem}`}
          data-months={e.months.join(" ")}
          data-route={`Event: ${e.name}`}
        >
          {e.image && (
            <div className={s.eventMedia}>
              <Pic img={e.image} className={s.eventImg} />
            </div>
          )}
          <div className={s.eventBadge} aria-hidden="true">
            <span className={s.badgeBig}>{e.badge.big}</span>
            <span className={s.badgeSmall}>{e.badge.small}</span>
          </div>
          <div className={s.eventBody}>
            <span className={s.eventTag}>{e.category}</span>
            <h3 className={s.eventName}>{e.name}</h3>
            <ul className={s.eventFacts}>
              <li><CalendarDays size={15} aria-hidden="true" /><span><span className={s.srOnly}>Dates: </span>{e.dates}</span></li>
              <li><MapPin size={15} aria-hidden="true" /><span><span className={s.srOnly}>Venue: </span>{e.venue}</span></li>
            </ul>
            <p className={s.eventText}>{rich(e.body)}</p>
            {e.getThere.length > 0 && (
              <div className={s.getThere}>
                <p className={s.getThereLabel}>Getting there by road</p>
                <ul className={s.chips}>
                  {e.getThere.map((g) => (
                    <li key={g.from}>
                      <Link href={g.href} className={s.routeChip}>
                        <Car size={14} aria-hidden="true" />
                        <span>{g.from}</span>
                        <span className={s.chipTime}>{g.time}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className={s.eventFoot}>
              <a
                href={waLink(e.ride.message ?? `Hi, I want a ride to ${e.ride.event} at ${e.ride.place} on ${e.ride.date}`)}
                className={s.placeCta}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-cta="event-card"
              >
                <WhatsAppIcon size={15} /> Book a ride to {e.ride.label}
              </a>
              <div className={s.source}>
                <a href={e.source.href} target="_blank" rel="noopener nofollow" className={s.sourceLink}>
                  Source: {e.source.label} <ExternalLink size={12} aria-hidden="true" />
                  <span className={s.srOnly}> (opens in a new tab)</span>
                </a>
                <span className={s.sourceNote}>{NOTICE}</span>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function EventTable({ events, caption }: { events: EventItem[]; caption?: string }) {
  const label = caption ?? "Events at a glance";
  return (
    <figure className={a.tableFigure}>
      <figcaption className={a.tableCaption}>{label}</figcaption>
      <div className={a.tableWrap} role="region" aria-label={label} tabIndex={0}>
        <table className={`${a.table} ${s.eventTable}`}>
          <thead>
            <tr>
              <th scope="col">Event</th>
              <th scope="col">Dates</th>
              <th scope="col">City</th>
              <th scope="col">Venue</th>
              <th scope="col">Get there</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.id} className={s.monthItem} data-months={e.months.join(" ")}>
                <th scope="row"><a href={`#${e.id}`}>{e.name}</a></th>
                <td>{e.dates}</td>
                <td>{e.city}</td>
                <td>{e.venue}</td>
                <td><Link href={e.tableLink.href}>{e.tableLink.label}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** Months of the events in a section (for hiding a city group under a tab). */
function sectionMonths(x: ArticleSection, d: ArticleData): string | undefined {
  const groups = x.blocks.flatMap((b) => (b.type === "events" ? [b.group] : []));
  if (groups.length === 0) return undefined;
  const months = new Set((d.travel?.events ?? []).filter((e) => groups.includes(e.group)).flatMap((e) => e.months));
  return [...months].join(" ");
}

function TravelBlock({ b, d }: { b: ArticleBlock; d: ArticleData }) {
  const city = d.travel?.city ?? "";
  const events = d.travel?.events ?? [];
  switch (b.type) {
    case "monthFilter":
      return d.travel?.months ? <MonthFilter months={d.travel.months} /> : null;
    case "eventTable":
      return <EventTable events={events} caption={b.caption} />;
    case "events":
      return <EventCards items={events.filter((e) => e.group === b.group)} />;
    case "places":
      return <PlaceCards items={b.items} city={city} />;
    case "tips":
      return (
        <ul className={s.tips}>
          {b.items.map((t, i) => (
            <li key={i} className={s.tip}>
              <span className={a.chip}><Icon name={t.icon} /></span>
              <p>{rich(t.text)}</p>
            </li>
          ))}
        </ul>
      );
    case "checklist":
      return (
        <ul className={s.checklist}>
          {b.items.map((t, i) => (
            <li key={i}><CircleCheck size={18} aria-hidden="true" /><span>{rich(t)}</span></li>
          ))}
        </ul>
      );
    case "cta":
      return (
        <aside className={`${s.banner} ${b.image ? s.bannerWithImage : ""}`} aria-label="Book a private car">
          {b.image && <Pic img={b.image} className={s.bannerImg} />}
          <div>
            <span className={s.bannerBadge}><span className={s.dot} aria-hidden="true" /> 24/7 private cars</span>
            <p className={s.bannerTitle}>{b.heading ?? `Need a reliable ride in ${city}?`}</p>
            <p className={s.bannerBody}>{b.body ?? d.cta.body}</p>
          </div>
          <div className={s.bannerButtons}>
            <a href={waLink(d.cta.waMessage)} className={`btn ${s.waBtn}`} target="_blank" rel="noopener noreferrer" data-wa-cta="blog-inline">
              <WhatsAppIcon size={18} /> Book on WhatsApp
            </a>
            <Link href={d.cta.bookHref} className={`btn ${s.bannerQuote}`} data-wa-cta="blog-inline">
              Get a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      );
    default:
      return <Block b={b} d={d} />;
  }
}

function Sidebar({ d, recent, toc }: { d: ArticleData; recent: ArticleSummary[]; toc: React.ReactNode }) {
  const t = d.travel!;
  return (
    <aside className={s.sidebar} aria-label="Book a ride and more guides">
      <div className={s.sideCard}>
        <p className={s.sideTitle}>{t.sidebar.title}</p>
        <p className={s.sideText}>{t.sidebar.body}</p>
        <Link href={d.cta.bookHref} className={`btn btn-primary ${s.sideQuote}`} data-wa-cta="blog-sidebar">
          Get a quote <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <a href={waLink(d.cta.waMessage)} className={s.sideWa} target="_blank" rel="noopener noreferrer" data-wa-cta="blog-sidebar">
          <WhatsAppIcon size={16} /> Chat on WhatsApp
        </a>
        <ul className={s.sideBadges}>
          <li><BadgeCheck size={14} aria-hidden="true" /> Instant confirmation</li>
          <li><BadgeCheck size={14} aria-hidden="true" /> Fixed rates</li>
          <li><BadgeCheck size={14} aria-hidden="true" /> 24/7</li>
        </ul>
      </div>

      <div className={s.sideBox}>
        <p className={s.sideHeading}>{t.sidebar.routesHeading ?? "Popular routes for this trip"}</p>
        <ul className={s.sideRoutes}>
          {t.sidebar.routes.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className={s.sideRoute}>
                <span className={s.sideRouteIcon}><Icon name={r.icon ?? "route"} size={16} /></span>
                <span>
                  <span className={s.sideRouteTitle}>{r.title}</span>
                  <span className={s.sideRouteLine}>{r.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {recent.length > 0 && (
        <div className={s.sideBox}>
          <p className={s.sideHeading}>Recent articles</p>
          <ul className={s.sideRecent}>
            {recent.map((r) => (
              <li key={r.path}>
                <Link href={r.path} className={s.sideRecentLink}>
                  <span className={s.sideThumb}>
                    {r.cover
                      ? <Image src={r.cover.src} alt="" fill sizes="64px" />
                      : <Icon name={TOPICS[r.topic].icon} size={18} />}
                  </span>
                  <span>
                    <span className={s.sideRecentTitle}>{r.title}</span>
                    {r.updated && <span className={s.sideRecentDate}>{longDate(r.updated)}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className={s.sideAll}>View all posts <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      )}

      <div className={s.sideBox}>
        <p className={s.sideHeading}>Topics</p>
        <ul className={s.tags}>
          {TOPIC_ORDER.map((k) => (
            <li key={k}><Link href={`/blog?topic=${k}`} className={s.tag}>{TOPICS[k].label}</Link></li>
          ))}
        </ul>
      </div>

      {/* Stays on screen for the rest of the article (desktop), so the right
          column is never empty once the boxes above have scrolled away. The
          whole sidebar used to be sticky, but at ~1,400 px it is taller than
          a laptop screen, so it could not stay in view. */}
      <div className={s.sideSticky}>
        <nav className={s.sideToc} aria-label="On this page, sidebar">
          <p className={s.sideHeading}>On this page</p>
          <ol className={s.sideTocList}>{toc}</ol>
        </nav>
        <div className={s.sideMini}>
          <Link href={d.cta.bookHref} className={`btn btn-primary ${s.sideMiniQuote}`} data-wa-cta="blog-sidebar">
            Get a quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href={waLink(d.cta.waMessage)} className={`btn btn-whatsapp ${s.sideMiniWa}`} target="_blank" rel="noopener noreferrer" data-wa-cta="blog-sidebar">
            <WhatsAppIcon size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </aside>
  );
}

export default function TravelGuidePage({ data: d }: { data: ArticleData }) {
  const t = d.travel!;
  const base = SITE_CONFIG.baseUrl;
  const url = `${base}${d.path}`;
  const topic = TOPICS[d.topic];
  const minutes = readingMinutes(d);
  const isEvents = !!t.events?.length;
  const image = d.ogImage ?? d.cover?.src ?? SITE_CONFIG.defaultOgImage;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: d.h1,
      description: d.description,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      image: `${base}${image}`,
      datePublished: d.published,
      dateModified: d.updated,
      inLanguage: "en",
      articleSection: topic.label,
      author: { "@type": "Organization", name: "Gulf Trip Service Travel Team", url: `${base}/about-us` },
      publisher: { "@type": "Organization", name: SITE_CONFIG.siteName, logo: { "@type": "ImageObject", url: `${base}/logo.svg` } },
    },
    // Three levels: the topic view (/blog?topic=…) is a filter of /blog,
    // not a page of its own, so it is shown but not listed here.
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: d.h1, path: d.path },
    ]),
    ...(d.faqs.length ? [faqSchema(d.faqs.map((f) => ({ question: f.q, answer: plain(f.a) })))] : []),
  ];

  const related = d.related.map((p) => ARTICLES.find((x) => x.path === p)).filter((x): x is ArticleSummary => !!x);
  const recent = ARTICLES
    .filter((x) => x.kind === "blog" && x.path !== d.path && x.updated)
    .sort((x, y) => (y.updated ?? "").localeCompare(x.updated ?? ""))
    .slice(0, 3);

  const toc = d.sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.toc ?? x.heading}</a></li>);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <main data-page-template="blog" data-route={d.cta.route} className={`${a.page} ${s.page}`}>
        <div className="container">
          <div className={s.layout}>
            <article className={s.main}>
              <header className={s.head}>
                <nav aria-label="Breadcrumb" className={s.breadcrumb}>
                  <ol>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/blog">Blog</Link></li>
                    <li><Link href={`/blog?topic=${d.topic}`}>{t.crumb ?? t.tag}</Link></li>
                    <li aria-current="page">{d.h1}</li>
                  </ol>
                </nav>
                <span className={s.tagPill}>{t.tag}</span>
                <h1 className={s.h1}>{d.h1}</h1>
                <p className={s.lead}>{rich(d.lead)}</p>
                <div className={s.metaRow}>
                  <p className={s.meta}>
                    <span><UserRound size={15} aria-hidden="true" /> Gulf Trip Service Travel Team</span>
                    {isEvents ? (
                      <>
                        <span><Calendar size={15} aria-hidden="true" /> Published: <time dateTime={d.published}>{longDate(d.published)}</time></span>
                        <span><RefreshCw size={15} aria-hidden="true" /> Last updated: <time dateTime={d.updated}>{longDate(d.updated)}</time></span>
                      </>
                    ) : (
                      <span><Calendar size={15} aria-hidden="true" /> Updated <time dateTime={d.updated}>{longDate(d.updated)}</time></span>
                    )}
                    <span><Clock size={15} aria-hidden="true" /> {minutes} min read</span>
                  </p>
                  <ShareButtons url={url} title={d.h1} />
                </div>
              </header>

              <figure className={s.cover}>
                {d.cover?.srcSet ? (
                  <Pic img={d.cover} eager />
                ) : d.cover ? (
                  <Image src={d.cover.src} alt={d.cover.alt} width={d.cover.width} height={d.cover.height} priority sizes="(max-width: 1024px) 100vw, 760px" />
                ) : (
                  <span className={s.coverPlaceholder} aria-hidden="true">
                    {isEvents ? <CalendarDays size={40} strokeWidth={1.5} /> : <MapPin size={40} strokeWidth={1.5} />}
                    <span>{t.tag}</span>
                  </span>
                )}
              </figure>

              {t.video && (
                <figure className={s.video}>
                  <video
                    className={s.videoEl}
                    controls
                    muted
                    playsInline
                    preload="none"
                    poster={t.video.poster}
                    width={t.video.width}
                    height={t.video.height}
                    aria-label={t.video.label}
                  >
                    <source src={t.video.src} type="video/mp4" />
                  </video>
                  <figcaption className={s.videoCaption}>
                    <span className={s.videoKicker}>Watch</span>
                    <span className={s.videoTitle}>{t.video.label}</span>
                    <span className={s.videoNote}>Muted by default · 8 seconds</span>
                  </figcaption>
                </figure>
              )}

              <section className={s.facts} aria-labelledby="key-facts">
                <h2 id="key-facts" className={s.factsTitle}>{t.factsTitle ?? "Key facts"}</h2>
                <ul className={s.factGrid}>
                  {d.quickAnswer.stats.map((st) => (
                    <li key={st.label} className={s.fact}>
                      <span className={a.chip}><Icon name={st.icon} size={18} /></span>
                      <span>
                        <span className={s.factLabel}>{st.label}</span>
                        <span className={s.factValue}>{st.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {d.quickAnswer.points.length > 0 && (
                  <ul className={s.factPoints}>
                    {d.quickAnswer.points.map((p, i) => <li key={i}>{rich(p)}</li>)}
                  </ul>
                )}
              </section>

              <nav className={s.toc} aria-label="On this page">
                <details className={s.tocDetails}>
                  <summary>On this page <ChevronDown size={18} aria-hidden="true" /></summary>
                  <ol className={s.tocList}>{toc}</ol>
                </details>
                <div className={s.tocDesktop}>
                  <p className={s.tocTitle}>On this page</p>
                  <ol className={s.tocList}>{toc}</ol>
                </div>
              </nav>

              {d.sections.map((x) => (
                <section
                  key={x.id}
                  id={x.id}
                  className={sectionMonths(x, d) !== undefined ? `${s.section} ${s.monthItem}` : s.section}
                  data-months={sectionMonths(x, d)}
                >
                  <h2 className={s.h2}>{x.heading}</h2>
                  {x.blocks.map((b, i) => <TravelBlock key={i} b={b} d={d} />)}
                </section>
              ))}

              {d.faqs.length > 0 && (
                <section id="faq" className={s.section}>
                  <h2 className={s.h2}>Frequently asked questions</h2>
                  <div className={a.faqList}>
                    {d.faqs.map((f) => (
                      <details key={f.q} className={a.faq}>
                        <summary><h3>{f.q}</h3><ChevronDown size={18} aria-hidden="true" className={a.faqChevron} /></summary>
                        <p>{rich(f.a)}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              <footer className={a.author}>
                <span className={a.authorMark} aria-hidden="true">GTS</span>
                <div>
                  <p className={a.authorName}>Gulf Trip Service Travel Team</p>
                  <p className={a.authorBio}>
                    We drive pilgrims, families and business travellers across Saudi Arabia and to Bahrain, Qatar, Kuwait
                    and the UAE every day. This guide was last checked on {longDate(d.updated)}. <Link href="/about-us">About us</Link>
                  </p>
                  {d.sourcesNote && <p className={a.sources}>{rich(d.sourcesNote)}</p>}
                </div>
              </footer>
            </article>

            <Sidebar d={d} recent={recent} toc={toc} />
          </div>
        </div>

        {d.routes.length > 0 && (
          <section className={a.band}>
            <div className="container">
              <div className={a.bandHead}>
                <span className={a.eyebrow}>Book the trip</span>
                <h2 className={a.bandTitle}>Related routes</h2>
              </div>
              <ul className={a.routeGrid}>
                {d.routes.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className={a.routeCard}>
                      <span className={a.chip}><Icon name={r.icon ?? "route"} /></span>
                      <span>
                        <span className={a.routeTitle}>{r.title}</span>
                        <span className={a.routeBody}>{r.body}</span>
                      </span>
                      <ArrowRight size={18} aria-hidden="true" className={a.routeArrow} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className={a.bandPlain}>
            <div className="container">
              <div className={a.bandHead}>
                <span className={a.eyebrow}>Keep reading</span>
                <h2 className={a.bandTitle}>Related guides</h2>
              </div>
              <div className={a.postGrid}>
                {related.map((x) => <PostCard key={x.path} a={x} />)}
              </div>
            </div>
          </section>
        )}

        {/* Phones: compact sticky "Book a ride" bar above the bottom navigation. */}
        <div className={s.sticky}>
          <span className={s.stickyText}>Need a ride?</span>
          <a href={waLink(d.cta.waMessage)} className={s.stickyWa} target="_blank" rel="noopener noreferrer" data-wa-cta="blog-sticky" aria-label="Book on WhatsApp">
            <WhatsAppIcon size={18} />
          </a>
          <Link href={d.cta.bookHref} className={s.stickyQuote} data-wa-cta="blog-sticky">Book a ride</Link>
        </div>
      </main>
    </>
  );
}
