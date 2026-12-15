import Link from "@/components/IntentLink";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, PenLine, Star } from "lucide-react";
import CompanyHero from "@/components/company/CompanyHero";
import { Wa } from "@/components/pageKit";
import { waLink } from "@/lib/contact";
import { localizedPath } from "@/lib/bilingualPages";
import {
  REVIEWS, REVIEW_COUNT, ALL_FIVE_STAR, TRUSTPILOT_PROFILE_URL, TRUSTPILOT_WRITE_URL, trustpilotReviewUrl,
  type CustomerReview,
} from "@/content/reviews";
import { TESTIMONIALS_EN, type Lang, type TestimonialsContent } from "@/lib/companyPages";
import { TESTIMONIALS_AR } from "@/lib/ar/companyPagesAr";
import co from "./company.module.css";
import s from "./testimonials.module.css";

/**
 * /testimonials and /ar/testimonials (Dec 2026 redesign): every review from
 * content/reviews.ts, which mirrors the public Trustpilot profile word for
 * word. The longest is featured, the rest follow newest first, each in
 * full with a link to the original. Review text stays in the customer's
 * English on the Arabic page (dir="ltr" lang="en").
 *
 * Plain HTML only: NO Review / AggregateRating schema (owner rule, 11 Dec
 * 2026), and no average score: Trustpilot's TrustScore is not the same
 * thing as our five-star count.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const len = (r: CustomerReview) => r.text.join(" ").length;

function Stars({ n, c }: { n: number; c: TestimonialsContent }) {
  return <span className={s.stars} role="img" aria-label={c.rated(n)}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}

function Who({ r, i, c }: { r: CustomerReview; i: number; c: TestimonialsContent }) {
  const [y, m, d] = r.date.split("-").map(Number);
  return (
    <>
      <span className={i % 2 ? `${s.avatar} ${s.avatarGold}` : s.avatar} aria-hidden="true">{r.initials}</span>
      <span className={s.whoText}>
        <strong dir="ltr">{r.name}</strong>
        <span>{c.countries[r.country]} · <time dateTime={r.date}>{c.dateFmt(d, c.months[m - 1], y)}</time></span>
      </span>
    </>
  );
}

function RouteChip({ r, c, locale }: { r: CustomerReview; c: TestimonialsContent; locale: Lang }) {
  if (!r.route) return null;
  const ro = c.routes[r.route];
  return ro.href
    ? <Link href={localizedPath(ro.href, locale)} className={s.chip}>{ro.text}</Link>
    : <span className={s.chip}>{ro.text}</span>;
}

export default function TestimonialsPage({ locale = "en" }: { locale?: Lang }) {
  const c = locale === "ar" ? TESTIMONIALS_AR : TESTIMONIALS_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const featured = [...REVIEWS].sort((a, b) => len(b) - len(a))[0];
  const rest = REVIEWS.filter((r) => r.id !== featured.id);
  const countries = new Set(REVIEWS.map((r) => r.country)).size;
  const newTab = <span className="sr-only"> {c.newTab}</span>;

  return (
    <main className={co.page}>
      <CompanyHero
        lang={locale}
        crumbs={c.crumbs}
        badge={<><Star {...I} size={14} /> {c.hero.badge}</>}
        title={<>{c.hero.h1[0]}<em>{c.hero.h1[1]}</em>{c.hero.h1[2]}</>}
        sub={c.hero.sub}
        stats={[
          [String(REVIEW_COUNT), c.hero.stats[0]],
          ...(ALL_FIVE_STAR ? [["5★", c.hero.stats[1]] as [string, string]] : []),
          [String(countries), c.hero.stats[2]],
        ]}
        image={{ src: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp", alt: c.hero.alt, position: "60% center" }}
      >
        <a href={TRUSTPILOT_PROFILE_URL} target="_blank" rel="noopener" className={co.gold}>{c.hero.read}{newTab}</a>
        <a href="#leave-a-review" className={co.ghostLight}>{c.hero.leave}</a>
      </CompanyHero>

      {/* ── Featured ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-label={c.featuredAria}>
        <div className="container">
          <figure className={s.featured}>
            <blockquote cite={trustpilotReviewUrl(featured.id)}>
              <Stars n={featured.rating} c={c} />
              <div dir="ltr" lang="en" className={s.reviewText}>
                <h2>{featured.title}</h2>
                {featured.text.map((p, k) => <p key={k}>{p}</p>)}
              </div>
              <div className={s.chipRow}>
                <RouteChip r={featured} c={c} locale={locale} />
                <a className={s.view} href={trustpilotReviewUrl(featured.id)} target="_blank" rel="noopener">{c.view}{newTab}</a>
              </div>
            </blockquote>
            <figcaption className={s.featuredWho}>
              <Who r={featured} i={0} c={c} />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── All reviews ── */}
      <section className={co.sec} aria-labelledby="t-all">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.all.kicker}</p>
            <h2 id="t-all">{c.all.title}</h2>
            <p className={co.lede}>{c.all.lede}</p>
          </header>
          <ul className={s.grid}>
            {rest.map((r, i) => (
              <li key={r.id}>
                <article className={s.card} aria-labelledby={`t-${r.id}`}>
                  <div className={s.cardTop}>
                    <Stars n={r.rating} c={c} />
                    <span className={s.source}>{c.source}</span>
                  </div>
                  <div dir="ltr" lang="en" className={s.reviewText}>
                    <h3 id={`t-${r.id}`}>{r.title}</h3>
                    {r.text.length > 0 && <div className={s.body}>{r.text.map((p, k) => <p key={k}>{p}</p>)}</div>}
                  </div>
                  <div className={s.chipRow}>
                    <RouteChip r={r} c={c} locale={locale} />
                    <a className={s.view} href={trustpilotReviewUrl(r.id)} target="_blank" rel="noopener" aria-label={c.viewLabel(r.name)}>{c.view}</a>
                  </div>
                  <div className={s.who}><Who r={r} i={i + 1} c={c} /></div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How we show reviews + leave one ── */}
      <section id="leave-a-review" className={`${co.sec} ${co.ivory}`} aria-label={c.leave.aria}>
        <div className={`container ${s.split}`}>
          <div className={s.rules}>
            <p className={co.kicker}>{c.rules.kicker}</p>
            <h2>{c.rules.title}</h2>
            <ul>
              {c.rules.items.map((t) => <li key={t}><CheckCircle2 {...I} /> <span>{t}</span></li>)}
            </ul>
          </div>
          <div className={s.leave}>
            <p className={co.kicker}>{c.leave.kicker}</p>
            <h2>{c.leave.title}</h2>
            <p>{c.leave.text}</p>
            <div className={s.leaveOpts}>
              <a href={TRUSTPILOT_WRITE_URL} target="_blank" rel="noopener" className={s.leaveOpt}>
                <span className={s.leaveIco}><PenLine {...I} /></span>
                <span><strong>{c.leave.tp[0]}</strong><small>{c.leave.tp[1]}</small></span>
                <Fwd {...I} />
                {newTab}
              </a>
              <a href={waLink(c.waFeedback)} data-wa-cta="review-request" target="_blank" rel="noopener noreferrer" className={s.leaveOpt}>
                <span className={s.leaveIco}><MessageCircle {...I} /></span>
                <span><strong>{c.leave.wa[0]}</strong><small>{c.leave.wa[1]}</small></span>
                <Fwd {...I} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final ── */}
      <section className={`${co.final} ${co.ivory}`}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={co.btns}>
              <Wa text={c.waBook} cta="closing-cta" label={c.final.wa} className={co.wa} />
              <Link href={localizedPath("/fleet", locale)} className={co.ghostLight}>{c.final.fleet}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
