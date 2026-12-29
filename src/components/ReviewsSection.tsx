import Link from '@/components/IntentLink';
import ReviewsCarousel from './ReviewsCarousel';
import styles from './ReviewsSection.module.css';
import {
  REVIEWS, REVIEW_COUNT, ALL_FIVE_STAR,
  TRUSTPILOT_PROFILE_URL, TRUSTPILOT_WRITE_URL, trustpilotReviewUrl,
  type CustomerReview, type ReviewRoute,
} from '@/content/reviews';

/**
 * "What Our Travellers Say" — real Trustpilot reviews (src/content/reviews.ts),
 * laid out per the approved mockup (11 Dec 2026): header + summary box,
 * 3 / 2 / 1 card carousel, dots and arrows, "Write a review".
 *
 * Plain HTML on purpose: NO Review or AggregateRating structured data.
 * Arabic pages (owner, 29 Dec 2026) show stars, name, country, date and a
 * link to the review on Trustpilot, but not the English review title or
 * text: ~240 English words (with "trip from Riyadh to Doha") made the
 * Arabic route pages rank for English queries in place of the English
 * pages. English pages show the full text, unchanged.
 */

type Lang = 'en' | 'ar';

const COPY = {
  en: {
    eyebrow: 'Customer reviews',
    title: 'What Our Travellers Say',
    intro: 'Real reviews from customers who booked private transfers across Saudi Arabia and the GCC.',
    countLong: (n: number) => <><strong>{n} five-star reviews</strong> on Trustpilot</>,
    countPlain: (n: number) => `${n} reviews on Trustpilot`,
    readAll: 'Read all reviews',
    readAllMobile: 'Read all reviews on Trustpilot',
    write: 'Write a review',
    newTab: '(opens in a new tab)',
    region: 'Customer reviews',
    prev: 'Previous reviews',
    next: 'Next reviews',
    dot: 'Show review {n}',
    rated: (n: number) => `Rated ${n} out of 5`,
    label: 'Unprompted review · Trustpilot',
    view: 'View on Trustpilot',
    viewLabel: (name: string) => `View on Trustpilot: review by ${name} (opens in a new tab)`,
    more: 'Read more',
    less: 'Show less',
    dateOf: 'Date of experience:',
    countries: { QA: 'Qatar', SA: 'Saudi Arabia', DK: 'Denmark', GB: 'United Kingdom', SE: 'Sweden' },
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    routes: {
      'riyadh-doha': { text: 'Riyadh → Doha', href: '/riyadh-to-qatar-taxi-service' },
      'doha-riyadh': { text: 'Doha → Riyadh', href: '/qatar-to-riyadh-taxi-service' },
      'cross-border': { text: 'Cross-border trip', href: undefined },
    },
  },
  ar: {
    eyebrow: 'آراء العملاء',
    title: 'ماذا يقول مسافرونا',
    intro: 'تقييمات حقيقية من عملاء حجزوا رحلات خاصة داخل السعودية ودول الخليج. نص كل تقييم بلغته الأصلية على Trustpilot.',
    cardTitle: (n: number) => (n === 5 ? 'تقييم بخمس نجوم' : `تقييم ${n} من 5`),
    cardNote: 'كتب العميل هذا التقييم بالإنجليزية. اقرأه كاملاً على Trustpilot.',
    countLong: (n: number) => <><strong>{n} تقييمات بخمس نجوم</strong> على Trustpilot</>,
    countPlain: (n: number) => `${n} تقييمات على Trustpilot`,
    readAll: 'اقرأ جميع التقييمات',
    readAllMobile: 'اقرأ جميع التقييمات على Trustpilot',
    write: 'اكتب تقييماً',
    newTab: '(تفتح في نافذة جديدة)',
    region: 'آراء العملاء',
    prev: 'التقييمات السابقة',
    next: 'التقييمات التالية',
    dot: 'عرض التقييم {n}',
    rated: (n: number) => `التقييم ${n} من 5`,
    label: 'تقييم دون دعوة · Trustpilot',
    view: 'عرض على Trustpilot',
    viewLabel: (name: string) => `عرض على Trustpilot: تقييم ${name} (تفتح في نافذة جديدة)`,
    more: 'اقرأ المزيد',
    less: 'عرض أقل',
    dateOf: 'تاريخ التجربة:',
    countries: { QA: 'قطر', SA: 'السعودية', DK: 'الدنمارك', GB: 'المملكة المتحدة', SE: 'السويد' },
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    routes: {
      'riyadh-doha': { text: 'الرياض ← الدوحة', href: '/ar/riyadh-to-qatar-taxi-service' },
      'doha-riyadh': { text: 'الدوحة ← الرياض', href: '/ar/qatar-to-riyadh-taxi-service' },
      'cross-border': { text: 'رحلة عبر الحدود', href: undefined },
    },
  },
} as const;

/** Reviews longer than this get the 4-line clamp and a "Read more" toggle. */
const CLAMP_CHARS = 240;

function formatDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  const month = COPY[lang].months[m - 1];
  return lang === 'ar' ? `${d} ${month} ${y}` : `${month} ${d}, ${y}`;
}

/* Stars and small icons are CSS backgrounds / masks, not inline SVG:
   seven cards of 5 star boxes + 2 icons were ~200 extra DOM nodes for the
   page to parse and hydrate (homepage perf, 12 Dec 2026). */

function ReviewCard({ r, lang, index, uid, here }: { r: CustomerReview; lang: Lang; index: number; uid: string; here?: ReviewRoute }) {
  const c = COPY[lang];
  const ar = lang === 'ar';
  const long = !ar && r.text.join(' ').length > CLAMP_CHARS;
  const bodyId = `${uid}-body-${r.id}`;
  const route = r.route ? c.routes[r.route] : undefined;
  return (
    <li className={styles.slide}>
      <article className={styles.card} aria-labelledby={`${uid}-t-${r.id}`}>
        <div className={styles.cardTop}>
          <span className={styles.cardStars} role="img" aria-label={c.rated(r.rating)} style={{ ['--n' as string]: r.rating }} />
          <span className={styles.source}>{c.label}</span>
        </div>

        {/* The customer's own words — dir="ltr" keeps English punctuation right on Arabic pages. */}
        {ar ? (
          <>
            <h3 id={`${uid}-t-${r.id}`} className={styles.cardTitle}>{COPY.ar.cardTitle(r.rating)}</h3>
            <p className={styles.cardText}>{COPY.ar.cardNote}</p>
          </>
        ) : (
          <h3 id={`${uid}-t-${r.id}`} className={styles.cardTitle} dir="ltr" lang="en">{r.title}</h3>
        )}
        {!ar && r.text.length > 0 && (
          <div id={bodyId} className={long ? `${styles.cardText} ${styles.clamp}` : styles.cardText} dir="ltr" lang="en">
            {r.text.map((p, k) => <p key={k}>{p}</p>)}
          </div>
        )}
        {long && (
          <button
            type="button"
            className={styles.more}
            aria-expanded="false"
            aria-controls={bodyId}
            data-readmore=""
            data-more={c.more}
            data-less={c.less}
          >
            {c.more}
          </button>
        )}

        <div className={styles.chipRow}>
          {/* No self-link: on a route page its own route's chip is plain text. */}
          {route && (route.href && r.route !== here
            ? <Link href={route.href} className={styles.chip}>{route.text}</Link>
            : <span className={styles.chip}>{route.text}</span>)}
          <a
            className={styles.view}
            href={trustpilotReviewUrl(r.id)}
            target="_blank"
            rel="noopener"
            aria-label={c.viewLabel(r.name)}
          >
            {c.view}
          </a>
        </div>

        <div className={styles.cardFoot}>
          <span className={index % 2 === 0 ? styles.avatar : `${styles.avatar} ${styles.avatarGold}`} aria-hidden="true">{r.initials}</span>
          <div className={styles.meta}>
            <span className={styles.name}>{r.name}</span>
            <span className={styles.metaLine}>{c.countries[r.country]}</span>
            <span className={styles.metaDate}>{c.dateOf} <time dateTime={r.date}>{formatDate(r.date, lang)}</time></span>
          </div>
        </div>
      </article>
    </li>
  );
}

export default function ReviewsSection({
  lang = 'en',
  pinFirst,
  id = 'reviews',
}: {
  lang?: Lang;
  /** Route pages show their own route's review first. */
  pinFirst?: ReviewRoute;
  id?: string;
}) {
  const c = COPY[lang];
  const list = pinFirst
    ? [...REVIEWS.filter((r) => r.route === pinFirst), ...REVIEWS.filter((r) => r.route !== pinFirst)]
    : REVIEWS;
  const headingId = `${id}-heading`;
  const newTab = <span className="sr-only"> {c.newTab}</span>;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <div className="container">
        <div className={styles.head}>
          <div className={styles.headText}>
            <span className={styles.eyebrow}>{c.eyebrow}</span>
            <h2 id={headingId} className={styles.title}>{c.title}</h2>
            <p className={styles.intro}>{c.intro}</p>
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryScore}>
              <div className={styles.scoreRow}>
                <span className={styles.summaryStars} aria-hidden="true" />
              </div>
              <span className={styles.countLong}>
                {ALL_FIVE_STAR ? c.countLong(REVIEW_COUNT) : c.countPlain(REVIEW_COUNT)}
              </span>
            </div>
            <a className={styles.readAll} href={TRUSTPILOT_PROFILE_URL} target="_blank" rel="noopener">
              {c.readAll}{newTab}
            </a>
          </div>
        </div>

        <ReviewsCarousel
          count={list.length}
          labels={{ region: c.region, prev: c.prev, next: c.next, dot: c.dot }}
          footerEnd={
            <a className={styles.write} href={TRUSTPILOT_WRITE_URL} target="_blank" rel="noopener">{c.write}{newTab}</a>
          }
        >
          {list.map((r, i) => <ReviewCard key={r.id} r={r} lang={lang} index={i} uid={id} here={pinFirst} />)}
        </ReviewsCarousel>

        {/* Phones: the summary box's button and the "Write a review" link move here (mockup). */}
        <div className={styles.mobileCtas}>
          <a className={styles.readAllWide} href={TRUSTPILOT_PROFILE_URL} target="_blank" rel="noopener">{c.readAllMobile}{newTab}</a>
          <a className={styles.writeMobile} href={TRUSTPILOT_WRITE_URL} target="_blank" rel="noopener">{c.write}{newTab}</a>
        </div>
      </div>
    </section>
  );
}
