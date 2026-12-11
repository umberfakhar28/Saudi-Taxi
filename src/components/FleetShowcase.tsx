import Link from "@/components/IntentLink";
import { Users, Luggage } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import {
  CITY_TAGS, CAT_ORDER, byCategory, fleetWaText, formatFleetPrice,
  type FleetCat, type FleetImage, type FleetTag, type Lang, type ShowcaseVehicle,
} from "@/lib/fleetShowcase";
import FleetGrid, { type LightboxVehicle } from "./FleetGrid";
import s from "./FleetShowcase.module.css";

/**
 * Fleet cards with filter pills (Dec 2026). Server-rendered, so every card,
 * tag and link is in the HTML; FleetGrid (client) only adds the filter,
 * gallery arrows/dots, the lightbox and the scroll fade-in, by delegation.
 * The vehicle data never reaches the browser bundle.
 *
 * variant "home": homepage section, small cards, 3 city tags + "+N", a
 *   "Select in form" link that fills the hero booking form (#book), and a
 *   swipe carousel on phones.
 * variant "full": /fleet and /ar/fleet, all tags, "Book online", and a
 *   lightbox on every photo.
 */

const CAT: Record<FleetCat, { en: string; ar: string }> = {
  sedan: { en: "Sedan", ar: "سيدان" },
  budget: { en: "Budget SUV & MPV", ar: "دفع رباعي اقتصادية وعائلية" },
  premium: { en: "Premium SUV", ar: "دفع رباعي فاخرة" },
  van: { en: "Group Van", ar: "فان للمجموعات" },
};

const T = {
  en: {
    all: "All", filterLabel: "Filter by vehicle type",
    seats: (n: number, v: ShowcaseVehicle) => (v.cat === "van" && n >= 15 ? `Up to ${n} seats` : `Up to ${n} passengers`),
    bags: (n: number) => `${n} large bags`,
    bestFor: "Best for:", from: "Starting from", quote: "Get a quote", quoteNote: "Fixed fare confirmed on WhatsApp",
    wa: "Book on WhatsApp", select: "Select in form", book: "Book online",
    more: (n: number) => `+${n} more`, moreLabel: (n: number) => `and ${n} more cities`,
    photo: (i: number, n: number, name: string) => `Open photo ${i} of ${n}: ${name}`,
    prev: "Previous photo", next: "Next photo", dot: (i: number) => `Photo ${i}`,
    close: "Close", of: "of", tagsLabel: "Routes and cities",
  },
  ar: {
    all: "الكل", filterLabel: "تصفية حسب نوع السيارة",
    seats: (n: number, v: ShowcaseVehicle) => (v.cat === "van" && n >= 15 ? `حتى ${n} مقعداً` : `حتى ${n} ركاب`),
    bags: (n: number) => `${n} حقائب كبيرة`,
    bestFor: "مناسبة لـ:", from: "يبدأ من", quote: "اطلب عرض سعر", quoteNote: "سعر ثابت يُؤكَّد عبر واتساب",
    wa: "احجز عبر واتساب", select: "اختر في النموذج", book: "احجز أونلاين",
    more: (n: number) => `+${n}`, moreLabel: (n: number) => `و${n} مدن أخرى`,
    photo: (i: number, n: number, name: string) => `عرض الصورة ${i} من ${n}: ${name}`,
    prev: "الصورة السابقة", next: "الصورة التالية", dot: (i: number) => `الصورة ${i}`,
    close: "إغلاق", of: "من", tagsLabel: "المسارات والمدن",
  },
};

const SIZES = {
  home: "(min-width: 1100px) 290px, (min-width: 640px) 46vw, 80vw",
  full: "(min-width: 1100px) 290px, (min-width: 640px) 46vw, 92vw",
};

const srcSet = (im: FleetImage) => im.set.map((x) => `${x.src} ${x.w}w`).join(", ");

function Tag({ tag, lang }: { tag: FleetTag; lang: Lang }) {
  const href = tag.href ? (lang === "ar" ? tag.href.ar ?? tag.href.en : tag.href.en) : null;
  return (
    <li>
      {href ? <Link href={href} className={s.tag}>{tag.label[lang]}</Link> : <span className={`${s.tag} ${s.tagPlain}`}>{tag.label[lang]}</span>}
    </li>
  );
}

function Card({ v, lang, variant, index }: { v: ShowcaseVehicle; lang: Lang; variant: "home" | "full"; index: number }) {
  const t = T[lang];
  const tags = v.routes ?? CITY_TAGS;
  const cap = variant === "home" && !v.routes ? 3 : tags.length;
  const hidden = tags.length - cap;
  const n = v.images.length;
  const bookHref = `${lang === "ar" ? "/ar" : ""}/book-online?vehicle=${v.slug}&vehicleName=${encodeURIComponent(v.name.en)}`;

  return (
    <article id={`vehicle-${v.slug}`} className={s.card} data-cat={v.cat} style={{ "--i": index } as React.CSSProperties}>
      <div className={s.gallery} data-gallery>
        <div className={s.track} data-track tabIndex={n > 1 ? 0 : undefined} aria-label={n > 1 ? v.name[lang] : undefined}>
          {v.images.map((im, i) => {
            const pic = (
              // eslint-disable-next-line @next/next/no-img-element -- plain <img> with our own srcset: no Vercel image transformations (same as the route pages)
              <img
                src={im.set[0].src}
                srcSet={srcSet(im)}
                sizes={SIZES[variant]}
                width={im.w}
                height={im.h}
                alt={im.alt[lang]}
                loading="lazy"
                decoding="async"
                className={`${s.img} ${im.contain ? s.contain : ""}`}
                style={im.pos ? { objectPosition: im.pos } : undefined}
              />
            );
            return (
              <div key={im.src} className={s.slide}>
                {variant === "full" ? (
                  <button type="button" className={s.zoom} data-lightbox={v.slug} data-index={i} aria-label={t.photo(i + 1, n, im.alt[lang])}>
                    {pic}
                  </button>
                ) : pic}
              </div>
            );
          })}
        </div>
        {n > 1 && (
          <>
            <button type="button" className={`${s.arrow} ${s.arrowPrev}`} data-gal-dir="-1" aria-label={t.prev}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" className={`${s.arrow} ${s.arrowNext}`} data-gal-dir="1" aria-label={t.next}>
              <span aria-hidden="true">›</span>
            </button>
            <div className={s.dots}>
              {v.images.map((im, i) => (
                <button key={im.src} type="button" className={s.dot} data-gal-to={i} aria-label={t.dot(i + 1)} aria-current={i === 0 ? "true" : undefined} />
              ))}
            </div>
          </>
        )}
        <span className={s.badge}>{CAT[v.cat][lang]}</span>
      </div>

      <div className={s.body}>
        <h3 className={s.name}>{v.name[lang]}</h3>

        {(v.seats != null || v.bags != null) && (
          <ul className={s.specs}>
            {v.seats != null && <li><Users size={15} strokeWidth={2} aria-hidden="true" />{t.seats(v.seats, v)}</li>}
            {v.bags != null && <li><Luggage size={15} strokeWidth={2} aria-hidden="true" />{t.bags(v.bags)}</li>}
          </ul>
        )}

        <p className={s.best}><strong>{t.bestFor}</strong> {v.bestFor[lang]}</p>

        <ul className={s.tags} aria-label={t.tagsLabel}>
          {tags.slice(0, cap).map((tag) => <Tag key={tag.label.en} tag={tag} lang={lang} />)}
          {hidden > 0 && <li><span className={`${s.tag} ${s.tagMore}`} aria-label={t.moreLabel(hidden)}>{t.more(hidden)}</span></li>}
        </ul>

        <div className={s.price}>
          {v.price ? (
            <>
              <span className={s.priceLabel}>{t.from}</span>
              <span className={s.priceValue}>{formatFleetPrice(v.price, lang)}</span>
              <span className={s.priceRoute}>{v.price.route[lang]}</span>
            </>
          ) : (
            <>
              <span className={s.priceValue}>{t.quote}</span>
              <span className={s.priceRoute}>{t.quoteNote}</span>
            </>
          )}
        </div>

        <div className={s.actions}>
          <a href={waLink(fleetWaText(v, lang))} data-wa-cta={variant === "home" ? "home-fleet-card" : "fleet-card"} target="_blank" rel="noopener noreferrer" className={s.waBtn}>
            <WhatsAppIcon size={16} /> {t.wa}
          </a>
          {variant === "home" ? (
            <a href="#book" data-booking-fill data-fill-vehicle={v.slug} className={s.ghostBtn}>{t.select}</a>
          ) : (
            <Link href={bookHref} className={s.ghostBtn}>{t.book}</Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FleetShowcase({ vehicles, lang = "en", variant }: { vehicles: ShowcaseVehicle[]; lang?: Lang; variant: "home" | "full" }) {
  const t = T[lang];
  const list = byCategory(vehicles);
  const cats = CAT_ORDER.filter((c) => list.some((v) => v.cat === c));
  const lightbox: LightboxVehicle[] = variant === "full"
    ? list.map((v) => ({ slug: v.slug, name: v.name[lang], images: v.images.map((im) => ({ src: im.src, srcSet: srcSet(im), alt: im.alt[lang], w: im.w, h: im.h })) }))
    : [];

  return (
    <FleetGrid
      variant={variant}
      gridClass={`${s.grid} ${variant === "home" ? s.gridHome : s.gridFull}`}
      pillsClass={s.pills}
      pillClass={s.pill}
      filters={[{ key: "all", label: t.all }, ...cats.map((c) => ({ key: c, label: CAT[c][lang] }))]}
      filterLabel={t.filterLabel}
      lightbox={lightbox}
      text={{ close: t.close, prev: t.prev, next: t.next, of: t.of }}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {list.map((v, i) => <Card key={v.slug} v={v} lang={lang} variant={variant} index={i} />)}
    </FleetGrid>
  );
}

/** Fleet photos in a lazy grid; each opens the same lightbox on /fleet. */
export function FleetGalleryGrid({ images, lang = "en" }: { images: FleetImage[]; lang?: Lang }) {
  return (
    <ul className={s.galleryGrid}>
      {images.map((im) => (
        <li key={im.src}>
          {/* eslint-disable-next-line @next/next/no-img-element -- own srcset, no image transformations */}
          <img src={im.set[0].src} srcSet={srcSet(im)} sizes="(min-width: 1100px) 260px, (min-width: 640px) 31vw, 46vw" width={im.w} height={im.h} alt={im.alt[lang]} loading="lazy" decoding="async" className={s.galleryImg} style={im.pos ? { objectPosition: im.pos } : undefined} />
        </li>
      ))}
    </ul>
  );
}
