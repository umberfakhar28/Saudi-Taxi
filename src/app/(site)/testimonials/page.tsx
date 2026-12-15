import Link from "@/components/IntentLink";
import { ArrowRight, CheckCircle2, MessageCircle, PenLine, Star } from "lucide-react";
import { generatePageMetadata } from "@/lib/seo";
import CompanyHero from "@/components/company/CompanyHero";
import { Wa } from "@/components/pageKit";
import { waLink } from "@/lib/contact";
import {
  REVIEWS, REVIEW_COUNT, ALL_FIVE_STAR, TRUSTPILOT_PROFILE_URL, TRUSTPILOT_WRITE_URL, trustpilotReviewUrl,
  type CustomerReview,
} from "@/content/reviews";
import co from "@/components/company/company.module.css";
import s from "./testimonials.module.css";

/**
 * /testimonials (Dec 2026 redesign): every review from src/content/reviews.ts,
 * which mirrors the public Trustpilot profile word for word. The longest is
 * featured, the rest follow newest first, each in full with a link to the
 * review on Trustpilot. Plain HTML only: NO Review / AggregateRating schema
 * (owner rule, 11 Dec 2026), and no average score is shown because
 * Trustpilot's TrustScore is not the same thing as our five-star count.
 */

export const metadata = generatePageMetadata({
  title: "Customer Reviews from Trustpilot",
  description: "Read real reviews from travellers who booked Gulf Trip Service for Riyadh–Doha and other GCC trips, copied word for word from Trustpilot. Leave yours too.",
  path: "/testimonials",
  keywords: ["Gulf Trip Service reviews", "Riyadh to Doha taxi reviews", "GCC private driver reviews", "Trustpilot Gulf Trip Service"],
  ogImage: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
  ogImageAlt: "A Gulf Trip Service driver helping a passenger with luggage",
});

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const COUNTRIES: Record<CustomerReview["country"], string> = { QA: "Qatar", SA: "Saudi Arabia", DK: "Denmark", GB: "United Kingdom", SE: "Sweden" };
const ROUTES = {
  "riyadh-doha": { text: "Riyadh → Doha", href: "/riyadh-to-qatar-taxi-service" },
  "doha-riyadh": { text: "Doha → Riyadh", href: "/qatar-to-riyadh-taxi-service" },
  "cross-border": { text: "Cross-border trip", href: undefined },
} as const;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const fmt = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const len = (r: CustomerReview) => r.text.join(" ").length;

function Stars({ n }: { n: number }) {
  return <span className={s.stars} role="img" aria-label={`Rated ${n} out of 5`}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}

function Who({ r, i }: { r: CustomerReview; i: number }) {
  return (
    <>
      <span className={i % 2 ? `${s.avatar} ${s.avatarGold}` : s.avatar} aria-hidden="true">{r.initials}</span>
      <span className={s.whoText}>
        <strong>{r.name}</strong>
        <span>{COUNTRIES[r.country]} · <time dateTime={r.date}>{fmt(r.date)}</time></span>
      </span>
    </>
  );
}

function RouteChip({ r }: { r: CustomerReview }) {
  if (!r.route) return null;
  const ro = ROUTES[r.route];
  return ro.href ? <Link href={ro.href} className={s.chip}>{ro.text}</Link> : <span className={s.chip}>{ro.text}</span>;
}

const WA_TEXT = "Hi, I travelled with Gulf Trip Service and would like to share some feedback.";

export default function Testimonials() {
  const featured = [...REVIEWS].sort((a, b) => len(b) - len(a))[0];
  const rest = REVIEWS.filter((r) => r.id !== featured.id);
  const countries = new Set(REVIEWS.map((r) => r.country)).size;

  return (
    <main className={co.page}>
      <CompanyHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials" }]}
        badge={<><Star {...I} size={14} /> Real reviews · Trustpilot</>}
        title={<>What our <em>travellers</em> say</>}
        sub="Every review here was written by a customer on Trustpilot and is copied word for word. We don't pick, edit or translate them."
        stats={[
          [String(REVIEW_COUNT), "Trustpilot reviews"],
          ...(ALL_FIVE_STAR ? [["5★", "Every review so far"] as [string, string]] : []),
          [String(countries), "Countries"],
        ]}
        image={{
          src: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
          alt: "A driver in a suit loading a passenger's suitcase into a black SUV at a hotel entrance",
          position: "60% center",
        }}
      >
        <a href={TRUSTPILOT_PROFILE_URL} target="_blank" rel="noopener" className={co.gold}>
          Read them on Trustpilot <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a href="#leave-a-review" className={co.ghostLight}>Leave a review</a>
      </CompanyHero>

      {/* ── Featured ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-label="Featured review">
        <div className="container">
          <figure className={s.featured}>
            <blockquote cite={trustpilotReviewUrl(featured.id)}>
              <Stars n={featured.rating} />
              <h2 lang="en">{featured.title}</h2>
              {featured.text.map((p, k) => <p key={k}>{p}</p>)}
              <div className={s.chipRow}>
                <RouteChip r={featured} />
                <a className={s.view} href={trustpilotReviewUrl(featured.id)} target="_blank" rel="noopener">
                  View on Trustpilot<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </blockquote>
            <figcaption className={s.featuredWho}>
              <Who r={featured} i={0} />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── All reviews ── */}
      <section className={co.sec} aria-labelledby="t-all">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>All reviews</p>
            <h2 id="t-all">In their own words</h2>
            <p className={co.lede}>Newest first. Each one links to the original on Trustpilot.</p>
          </header>
          <ul className={s.grid}>
            {rest.map((r, i) => (
              <li key={r.id}>
                <article className={s.card} aria-labelledby={`t-${r.id}`}>
                  <div className={s.cardTop}>
                    <Stars n={r.rating} />
                    <span className={s.source}>Unprompted review · Trustpilot</span>
                  </div>
                  <h3 id={`t-${r.id}`}>{r.title}</h3>
                  {r.text.length > 0 && <div className={s.body}>{r.text.map((p, k) => <p key={k}>{p}</p>)}</div>}
                  <div className={s.chipRow}>
                    <RouteChip r={r} />
                    <a className={s.view} href={trustpilotReviewUrl(r.id)} target="_blank" rel="noopener" aria-label={`View on Trustpilot: review by ${r.name} (opens in a new tab)`}>
                      View on Trustpilot
                    </a>
                  </div>
                  <div className={s.who}><Who r={r} i={i + 1} /></div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How we show reviews + leave one ── */}
      <section id="leave-a-review" className={`${co.sec} ${co.ivory}`} aria-label="Reviews: how we show them and how to leave one">
        <div className={`container ${s.split}`}>
          <div className={s.rules}>
            <p className={co.kicker}>Our review rules</p>
            <h2>How we show reviews</h2>
            <ul>
              <li><CheckCircle2 {...I} /> <span>Only reviews customers posted publicly on Trustpilot.</span></li>
              <li><CheckCircle2 {...I} /> <span>Copied exactly as written, spelling included. Nothing shortened or reworded.</span></li>
              <li><CheckCircle2 {...I} /> <span>Every review is shown, and new ones are added, good or bad.</span></li>
              <li><CheckCircle2 {...I} /> <span>Each card links to the original, so you can check it yourself.</span></li>
            </ul>
          </div>
          <div className={s.leave}>
            <p className={co.kicker}>Travelled with us?</p>
            <h2>Tell other travellers how it went</h2>
            <p>A few lines help someone else plan their trip, and they help us get better.</p>
            <div className={s.leaveOpts}>
              <a href={TRUSTPILOT_WRITE_URL} target="_blank" rel="noopener" className={s.leaveOpt}>
                <span className={s.leaveIco}><PenLine {...I} /></span>
                <span><strong>Write a review on Trustpilot</strong><small>Public, and shown on this page</small></span>
                <ArrowRight {...I} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={waLink(WA_TEXT)} data-wa-cta="review-request" target="_blank" rel="noopener noreferrer" className={s.leaveOpt}>
                <span className={s.leaveIco}><MessageCircle {...I} /></span>
                <span><strong>Send us private feedback</strong><small>On WhatsApp, straight to our team</small></span>
                <ArrowRight {...I} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final ── */}
      <section className={`${co.final} ${co.ivory}`}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>Plan your trip with us</h2>
            <p>Tell us your route, date and number of passengers. We&apos;ll reply on WhatsApp with the car and the price.</p>
            <div className={co.btns}>
              <Wa text="Hi Gulf Trip Service, I'd like to book a trip." cta="closing-cta" label="Book on WhatsApp" className={co.wa} />
              <Link href="/fleet" className={co.ghostLight}>See our fleet</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
