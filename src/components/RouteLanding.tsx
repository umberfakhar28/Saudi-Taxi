import Link from "@/components/IntentLink";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import Image from "next/image";
import { Fragment } from "react";
import { preload } from "react-dom";
import {
  MapPin, Clock, Landmark, Route, Coffee, Tag, Car, ShieldCheck, House, Luggage, Fuel,
  MessageCircle, Users, Briefcase, Plane, FileCheck, BadgeCheck, CalendarCheck, Navigation,
  Headset, CreditCard, Banknote, Mail, Receipt, Building2, Languages, Anchor, Flag,
  ArrowRight, ArrowLeft, ChevronDown, Info, CircleCheck, ShoppingBag, UtensilsCrossed, Waves, BedDouble,
  type LucideIcon,
} from "lucide-react";
// Lucide ships no brand logos, so WhatsApp buttons keep the WhatsApp mark.
import { WhatsAppIcon } from "@/components/Icons";
import QuickBookForm from "@/components/QuickBookForm";
import Reveal from "@/components/Reveal";
import RouteTabs from "@/components/RouteTabs";
import DriveRoute from "@/components/DriveRoute";
import type { RouteData } from "@/components/RoutePage";
import { serviceSchema, faqSchema, breadcrumbSchema, videoSchema, jsonLd } from "@/lib/jsonld";
import { waLink, pageWhatsAppMessage, EMAIL } from "@/lib/contact";
import { formatRoutePrice } from "@/lib/routePricing";
import type { LandingIcon, LandingImage, LandingPlaceCards, LandingSection, LandingVehicle } from "@/lib/routeLanding";
import SwitchCarSection from "@/components/SwitchCarSection";
import s from "./RouteLanding.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/** The only icons this page bundles: imported by name, so Lucide's other
 *  icons are tree-shaken out. */
const ICONS: Record<LandingIcon, LucideIcon> = {
  mapPin: MapPin, clock: Clock, landmark: Landmark, route: Route, coffee: Coffee, tag: Tag,
  car: Car, shieldCheck: ShieldCheck, home: House, luggage: Luggage, fuel: Fuel,
  messageCircle: MessageCircle, users: Users, briefcase: Briefcase, plane: Plane,
  fileCheck: FileCheck, badgeCheck: BadgeCheck, calendarCheck: CalendarCheck,
  navigation: Navigation, headset: Headset, creditCard: CreditCard, banknote: Banknote,
  mail: Mail, receipt: Receipt, building: Building2, languages: Languages, anchor: Anchor, flag: Flag,
  shoppingBag: ShoppingBag, utensils: UtensilsCrossed, waves: Waves, bed: BedDouble,
};

type Locale = "en" | "ar";

/**
 * The page's own words, per language. Everything route-specific lives in
 * the route's data; these are the labels the layout adds around it.
 */
const UI = {
  en: {
    home: "Home", homeHref: "/", borderCrossing: "Border Crossing", borderHref: "/border-crossing",
    bookWhatsApp: "Book on WhatsApp", bookOnline: "Book Online", perVehicle: "one way, per vehicle",
    passengers: (n: string) => `${n} passengers`, bags: (n: string) => `${n} bags`, bagsAsk: "Bags: ask us",
    oneWay: "one way", priceOnRequest: "Price on request", priceOnRequestShort: "price on request",
    bookThisCar: "Book this car", getPrice: "Get a price",
    pricesConfirmed: (d: string) => `Prices confirmed ${d}.`, lastReviewed: (d: string) => `Page last reviewed: ${d}.`,
    recommended: "Recommended", yes: "Yes", no: "No", view: (n: string) => `View ${n}`, viewRoute: "View route",
    to: "to", photoSoon: "Photo coming soon",
    faqHeading: (route: string) => `${route} Taxi: Your Questions Answered`,
    fromAirport: "from Kuwait Airport", bookHotel: (origin: string) => `Book ${origin} to this hotel`,
    hotelMessage: (origin: string, hotel: string) => `Hi, I want to book ${origin} to ${hotel}, Kuwait`,
    vehicleMessage: (origin: string, destination: string, name: string, price: string | null) => {
      const route = `${origin} to ${destination}`;
      return price
        ? `Hi, I want to book ${route} in ${/^[aeiou]/i.test(name) ? "an" : "a"} ${name} (${price})`
        : `Hi, I want to book ${route} in ${/^[aeiou]/i.test(name) ? "an" : "a"} ${name}. Please send me the price.`;
    },
    eyebrow: {
      highlights: "Route highlights", prices: "Prices", videos: "Real cars", journey: "Journey",
      crossing: "Border crossing", included: "What's included", howToBook: "How it works", nearby: "Explore",
      faq: "FAQ", moreRoutes: "More routes", bookingMethods: "Ways to book", payment: "Payment",
      documents: "Documents", airport: "Airport", destinations: "Things to see", hotels: "Where to stay",
      finalCta: "Ready when you are", pickup: "Pickup", compare: "Compare", timing: "When to travel",
      steps: "Step by step", ideas: "Ideas", crossLinks: "Other ways", fares: "Fares",
      malls: "Shopping", dining: "Food and dining", cities: "Cities we cover",
    },
    routeTo: (origin: string, place: string) => `${origin} to ${place}`,
    dropMeAt: (place: string) => `Drop me at ${place}`,
    placeMessage: (origin: string, place: string, city: string) => `Hi, I want to book ${origin} to ${place}, ${city}`,
    dropOffMessage: (origin: string, destination: string, place: string, city: string) => `Hi, I want to book ${origin} to ${destination}, drop-off at ${place}, ${city}`,
  },
  ar: {
    home: "الرئيسية", homeHref: "/ar", borderCrossing: "عبور الحدود", borderHref: "/ar/border-crossing",
    bookWhatsApp: "احجز عبر واتساب", bookOnline: "احجز أونلاين", perVehicle: "اتجاه واحد، للسيارة كاملة",
    passengers: (n: string) => `${n} ركاب`, bags: (n: string) => `${n} حقائب`, bagsAsk: "الحقائب: اسألنا",
    oneWay: "اتجاه واحد", priceOnRequest: "السعر عند الطلب", priceOnRequestShort: "السعر عند الطلب",
    bookThisCar: "احجز هذه السيارة", getPrice: "اطلب السعر",
    pricesConfirmed: (d: string) => `الأسعار مؤكدة بتاريخ ${d}.`, lastReviewed: (d: string) => `آخر مراجعة للصفحة: ${d}.`,
    recommended: "الخيار الأفضل", yes: "نعم", no: "لا", view: (n: string) => `عرض ${n}`, viewRoute: "عرض الرحلة",
    to: "إلى", photoSoon: "الصورة قريباً",
    faqHeading: (route: string) => `أسئلة شائعة عن تاكسي ${route}`,
    fromAirport: "من مطار الكويت", bookHotel: (origin: string) => `احجز من ${origin} إلى هذا الفندق`,
    hotelMessage: (origin: string, hotel: string) => `السلام عليكم، أرغب في حجز رحلة من ${origin} إلى ${hotel} في الكويت`,
    vehicleMessage: (origin: string, destination: string, name: string, price: string | null) => price
      ? `السلام عليكم، أرغب في حجز رحلة من ${origin} إلى ${destination} بسيارة ${name} (${price})`
      : `السلام عليكم، أرغب في حجز رحلة من ${origin} إلى ${destination} بسيارة ${name}. أرجو إرسال السعر.`,
    eyebrow: {
      highlights: "الرحلة باختصار", prices: "الأسعار", videos: "سياراتنا", journey: "الرحلة",
      crossing: "عبور الحدود", included: "ما يشمله السعر", howToBook: "طريقة الحجز", nearby: "استكشف",
      faq: "أسئلة شائعة", moreRoutes: "رحلات أخرى", bookingMethods: "طرق الحجز", payment: "الدفع",
      documents: "المستندات", airport: "المطار", destinations: "معالم الكويت", hotels: "أين تقيم",
      finalCta: "جاهزون متى ما كنت جاهزاً", pickup: "الاستلام", compare: "مقارنة", timing: "متى تسافر",
      steps: "خطوة بخطوة", ideas: "أفكار", crossLinks: "خيارات أخرى", fares: "الأسعار",
      malls: "التسوق", dining: "المطاعم", cities: "المدن التي نخدمها",
    },
    routeTo: (origin: string, place: string) => `من ${origin} إلى ${place}`,
    dropMeAt: (place: string) => `أوصلني إلى ${place}`,
    placeMessage: (origin: string, place: string, city: string) => `السلام عليكم، أرغب في حجز رحلة من ${origin} إلى ${place}، ${city}`,
    dropOffMessage: (origin: string, destination: string, place: string, city: string) => `السلام عليكم، أرغب في حجز رحلة من ${origin} إلى ${destination}، والنزول في ${place}، ${city}`,
  },
} as const;

/** "220 KWD" in English; "220 دينار كويتي" in Arabic. */
function money(amount: number, currency: "SAR" | "KWD", locale: Locale): string {
  if (locale === "en") return formatRoutePrice(amount, currency);
  return `${amount.toLocaleString("en-US")} ${currency === "KWD" ? "دينار كويتي" : "ريال"}`;
}

/** Decorative icon in a tinted chip (or bare). Hidden from screen readers,
 *  which read the text beside it. */
function Icon({ name, size = 20, chip }: { name: LandingIcon; size?: number; chip?: boolean }) {
  const Svg = ICONS[name];
  return (
    <span className={chip ? s.chip : s.icon} aria-hidden="true">
      <Svg size={size} strokeWidth={2} aria-hidden="true" focusable="false" />
    </span>
  );
}

/** [anchor](/path) links and **bold** figures. Bold renders in the accent
 *  ink, which is how the page highlights its key data. */
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
function rich(text: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(m[1] !== undefined
      ? <strong key={at} className={s.em}>{m[1]}</strong>
      : <Link key={at} href={m[3]}>{m[2]}</Link>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
/** The same text without markup, for JSON-LD. */
const plain = (text: string) => text.replace(INLINE, (_, bold, anchor) => bold ?? anchor);

/**
 * A photo, or the slot for one, in a box of fixed aspect ratio so swapping
 * a slot for its photo later shifts nothing. Photos with their own srcSet
 * are served as-is (already sized WebP); others go through next/image.
 */
function Media({ image, ratio, sizes, className, label }: { image: LandingImage; ratio: string; sizes: string; className?: string; label: string }) {
  if ("src" in image && image.srcSet) {
    return (
      <div className={`${s.media} ${className ?? ""}`} style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          srcSet={image.srcSet.map((x) => `${x.src} ${x.width}w`).join(", ")}
          sizes={sizes}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }
  if ("src" in image) {
    return (
      <div className={`${s.media} ${className ?? ""}`} style={{ aspectRatio: ratio }}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    // TODO: add image — see data-image-todo for the size, and aria-label for the alt text.
    <div
      className={`${s.placeholder} ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={image.alt}
      data-image-todo={`${image.todo} | alt="${image.alt}"`}
    >
      <Icon name="mapPin" size={28} />
      <span className={s.placeholderLabel} aria-hidden="true">{label}</span>
    </div>
  );
}

function SectionHeader({ eyebrow, title, intro, align = "center" }: { eyebrow: string; title: string; intro?: string; align?: "center" | "start" }) {
  return (
    <div className={`${s.head} ${align === "center" ? s.headCenter : ""}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.title}>{title}</h2>
      {intro && <p className={`${s.sub} ${s.inlineLink}`}>{rich(intro)}</p>}
    </div>
  );
}

/** A generic "Book on WhatsApp" button with the page's fixed message. */
function WhatsAppButton({ message, cta, label }: { message: string; cta: string; label: string }) {
  return (
    <a href={waLink(message)} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer" data-wa-cta={cta}>
      <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={18} /></span> {label}
    </a>
  );
}

/** Small line drawings for the animated booking steps: a driver in a cap
 *  at the first step, a traveller with a suitcase at the last. Decorative
 *  inline SVG (no image request, no animation library). */
function Chauffeur() {
  return (
    <svg className={s.driveArt} viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
      <circle cx="32" cy="22" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M22 16h20l-2-6H24z" fill="currentColor" />
      <path d="M14 56c0-10 8-17 18-17s18 7 18 17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 39l4 7 4-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

function Traveller() {
  return (
    <svg className={s.driveArt} viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
      <circle cx="26" cy="18" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 56c0-10 6-18 14-18s14 8 14 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="42" y="36" width="14" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M46 36v-4h6v4M49 56v4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Sections in their original order, for routes that don't set `order`. */
const DEFAULT_ORDER: LandingSection[] = [
  "highlights", "prices", "videos", "timeline", "crossing", "waysToTravel",
  "included", "howToBook", "nearby", "faq", "returnRoutes",
];

/**
 * The designed route layout: hero and booking form, then the sections the
 * route lists in `landing.order` (DEFAULT_ORDER otherwise). Used by routes
 * that set `RouteData.landing`; every other route keeps RoutePage.
 *
 * Colours come only from the page tokens at the top of
 * RouteLanding.module.css (primary navy, gold accent, ivory tint, white
 * surface, muted text, border); sections alternate ivory and white by
 * position, whatever the order.
 *
 * `locale="ar"` renders the same layout in Arabic, right to left (the /ar
 * layout sets dir="rtl"); the route's data then carries Arabic copy.
 */
export default function RouteLanding({ data, locale = "en" }: { data: RouteData; locale?: Locale }) {
  const L = data.landing!;
  const t = UI[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const { hero, prices } = L;
  const route = locale === "ar" ? `${data.origin} إلى ${data.destination}` : `${data.origin} to ${data.destination}`;
  const pagePath = locale === "ar" ? `/ar/${data.slug}` : `/${data.slug}`;
  const vehicles = prices.groups.flatMap((g) => g.vehicles);
  const priceText = (v: LandingVehicle) => {
    if (v.amount === null) return null;
    const figure = money(v.amount, prices.currency, locale);
    if (prices.basis !== "starting") return figure;
    return locale === "ar" ? `من ${figure}` : `from ${figure}`;
  };

  // Generic buttons send the page's one fixed message (lib/contact.ts), the
  // same one the header, floating button and mobile bar send.
  const genericMessage = pageWhatsAppMessage(pagePath) ?? `Hi, I want to book ${route}`;
  const vehicleWhatsApp = (v: LandingVehicle) => waLink(t.vehicleMessage(data.origin, data.destination, v.name, priceText(v)));

  // The hero photo is the largest thing above the fold on desktop: fetch it
  // first, at the size the browser will actually use.
  const heroSizes = "(max-width: 1024px) calc(100vw - 32px), 640px";
  const heroSrcSet = hero.image.srcSet.map((x) => `${x.src} ${x.width}w`).join(", ");
  preload(hero.image.src, { as: "image", imageSrcSet: heroSrcSet, imageSizes: heroSizes, fetchPriority: "high" });

  const schemas = [
    serviceSchema({
      name: locale === "ar" ? `تاكسي ${route}` : `${route} Taxi Service`,
      description: plain(data.intro),
      url: pagePath,
      areaServed: [data.origin, data.destination],
      airportsServed: L.airportsServed,
      image: hero.image.src,
      // One Offer per vehicle with a confirmed fare, as shown on the page,
      // or the route's own list when the fare depends on the drop-off.
      offers: L.schemaOffers
        ? L.schemaOffers.map((o) => ({ name: o.name, price: o.price, priceCurrency: prices.currency }))
        : vehicles.filter((v) => v.amount !== null).map((v) => ({
          name: `${v.name}, ${route}, one-way`,
          price: v.amount as number,
          priceCurrency: prices.currency,
        })),
      startingPrice: prices.basis === "starting",
    }),
    faqSchema(data.faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
    breadcrumbSchema([
      { name: t.home, path: t.homeHref },
      { name: t.borderCrossing, path: t.borderHref },
      { name: data.breadcrumbLabel, path: pagePath },
    ]),
    ...(L.videos?.items.map((v) => videoSchema({
      name: v.title, description: v.description, contentUrl: v.src, thumbnailUrl: v.poster,
      uploadDate: v.uploadDate, duration: v.duration,
    })) ?? []),
  ];

  const bookOnline = (cls: string) => <Link href={hero.bookOnlineHref} className={cls}>{t.bookOnline}</Link>;

  /** Malls and dining areas: icon cards with a WhatsApp button that names
   *  the place. Shared by the "malls" and "dining" sections. */
  const placeCards = (bg: string, P: LandingPlaceCards, eyebrow: string, cta: string) => (
    <section className={`section ${bg}`}>
      <div className="container">
        <SectionHeader eyebrow={P.eyebrow ?? eyebrow} title={P.heading} intro={P.intro} />
        <ul className={s.placeCards}>
          {P.items.map((p) => (
            <li key={p.name} className={s.placeCard}>
              <div className={s.placeCardHead}>
                <Icon name={p.icon} chip />
                <div>
                  <h3>{p.name}</h3>
                  <p className={s.placeCardArea}>{p.area}, {p.city}</p>
                </div>
              </div>
              <p className={s.placeCardBlurb}>{p.blurb}</p>
              <a
                href={waLink(P.cta === "route"
                  ? t.placeMessage(data.origin, p.name, p.city)
                  : t.dropOffMessage(data.origin, data.destination, p.name, p.city))}
                className={`btn btn-whatsapp btn-sm ${s.placeCardCta}`}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-cta={cta}
              >
                <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={14} /></span>
                {P.cta === "route" ? t.routeTo(data.origin, p.name) : t.dropMeAt(p.name)}
              </a>
            </li>
          ))}
        </ul>
        {P.note && <p className={s.sectionNote}>{P.note}</p>}
      </div>
    </section>
  );

  /** One renderer per section. `bg` is the alternating background class;
   *  a renderer returns null when the route has no data for it. */
  const SECTIONS: Record<LandingSection, (bg: string) => React.ReactNode> = {
    /* Route highlights: text left, stat cards right. */
    highlights: (bg) => (
      <section className={`section ${bg}`}>
        <div className="container">
          <div className={s.highlights}>
            <div className={s.highlightsText}>
              <span className={s.eyebrow}>{t.eyebrow.highlights}</span>
              <h2 className={s.title}>{L.highlights.heading}</h2>
              <p className={s.lead}>{rich(L.highlights.intro)}</p>
              <Link href={L.highlights.link.href} className={s.guideLink}>
                {L.highlights.link.label} <Arrow size={18} strokeWidth={2.25} aria-hidden="true" />
              </Link>
              <p className={s.smallNote}>{L.highlights.note}</p>
            </div>
            <ul className={s.statGrid}>
              {L.highlights.items.map((it) => (
                <li key={it.label} className={`${s.stat} ${it.emphasis ? s.statEmphasis : ""}`}>
                  <Icon name={it.icon} chip />
                  <div>
                    <span className={s.statLabel}>{it.label}</span>
                    <span className={s.statValue}>{it.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    ),

    /* Prices and vehicles, grouped by fare. */
    switchCar: (bg) => (L.switchCar ? <SwitchCarSection data={L.switchCar} className={bg} /> : null),

    prices: (bg) => (
      <section id="price" className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.prices} title={prices.heading} intro={prices.intro} />
          {prices.groups.map((g) => {
            const [kind, fare] = g.heading.split(" · ");
            return (
              <div key={g.heading} className={s.carGroup}>
                <h3 className={s.carGroupTitle}>
                  {kind} {fare && <span className={s.carGroupFare}>· {fare}</span>}
                </h3>
                <div className={s.carGrid}>
                  {g.vehicles.map((v) => {
                    const price = priceText(v);
                    return (
                      <article key={v.name} className={s.car}>
                        <div className={s.carMedia}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={v.image.src}
                            srcSet={v.image.srcSet.map((x) => `${x.src} ${x.width}w`).join(", ")}
                            sizes="(max-width: 640px) 140px, (max-width: 1024px) 50vw, 380px"
                            width={v.image.width}
                            height={v.image.height}
                            alt={v.image.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className={s.carBadge}>{v.category}</span>
                        </div>
                        <div className={s.carBody}>
                          <h4 className={s.carName}>{v.name}</h4>
                          <ul className={s.carSpecs}>
                            <li><Icon name="users" size={16} /> {t.passengers(v.passengers)}</li>
                            <li><Icon name="luggage" size={16} /> {v.luggage ? t.bags(v.luggage) : t.bagsAsk}</li>
                          </ul>
                          <p className={s.carPrice}>
                            {price ? <><strong>{price}</strong> <span>{t.oneWay}</span></> : <strong>{prices.unpricedLabel ?? t.priceOnRequest}</strong>}
                          </p>
                          <a href={vehicleWhatsApp(v)} className={`btn btn-whatsapp ${s.carCta}`} target="_blank" rel="noopener noreferrer" data-wa-cta="vehicle-card" data-vehicle={v.name}>
                            <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span>
                            {price ? t.bookThisCar : t.getPrice}<span className="sr-only">: {v.name}</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {(prices.privateVsShared || prices.fareFactors) && (
            <div className={s.fareExtras}>
              {prices.privateVsShared && (
                <div className={s.noteCard} role="note">
                  <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
                  <div>
                    <h3>{prices.privateVsShared.title}</h3>
                    <p>{prices.privateVsShared.body}</p>
                  </div>
                </div>
              )}
              {prices.fareFactors && (
                <div className={s.factorCard}>
                  <h3>{prices.fareFactors.heading}</h3>
                  <ul>
                    {prices.fareFactors.items.map((it) => (
                      <li key={it.label}><Icon name={it.icon} size={18} chip /> {it.label}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <p className={`${s.priceFootnote} ${s.inlineLink}`}>{rich(prices.note)}</p>
          <p className={s.reviewed}>{t.pricesConfirmed(prices.confirmedOn)}</p>
        </div>
      </section>
    ),

    /* Three ways to book, each card with its own button. */
    bookingMethods: (bg) => L.bookingMethods && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.bookingMethods} title={L.bookingMethods.heading} intro={L.bookingMethods.intro} />
          <div className={s.methodGrid}>
            {L.bookingMethods.items.map((m) => (
              <div key={m.kind} className={s.method}>
                <Icon name={m.icon} chip />
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                {m.kind === "whatsapp" && (
                  <a href={waLink(genericMessage)} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer" data-wa-cta="booking-methods">
                    <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span> {m.cta}
                  </a>
                )}
                {m.kind === "form" && <a href="#booking" className="btn btn-primary">{m.cta}</a>}
                {m.kind === "email" && (
                  <a href={`mailto:${EMAIL}`} className="btn btn-outline-gold" data-wa-cta="booking-methods">{m.cta}</a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    ),

    payment: (bg) => L.payment && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.payment} title={L.payment.heading} intro={L.payment.intro} />
          <div className={s.methodGrid}>
            {L.payment.items.map((it) => (
              <div key={it.title} className={s.method}>
                <Icon name={it.icon} chip />
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
          <p className={`${s.callout} ${s.calloutCenter}`} role="note">
            <span className={s.icon} aria-hidden="true"><Receipt size={20} aria-hidden="true" /></span>
            {L.payment.note}
          </p>
        </div>
      </section>
    ),

    /* Videos: real cars, plates covered. Nothing downloads until play. */
    videos: (bg) => L.videos && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.videos} title={L.videos.heading} intro={L.videos.intro} />
          <div className={s.videoGrid}>
            {L.videos.items.map((v) => (
              <figure key={v.src} className={s.videoCard}>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={v.poster}
                  width={v.width}
                  height={v.height}
                  aria-label={v.title}
                >
                  <source src={v.src} type="video/mp4" />
                  <track kind="captions" src={v.captions} srcLang="en" label="English" />
                </video>
                <figcaption>{v.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    ),

    /* Journey timeline */
    timeline: (bg) => L.timeline && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.journey} title={L.timeline.heading} intro={L.timeline.intro} align="start" />
          <div className={L.timeline.image ? s.timelineGrid : s.timelineSolo}>
            <ol className={s.timeline}>
              {L.timeline.steps.map((st) => (
                <li key={st.title} className={s.timelineStep}>
                  <Icon name={st.icon} chip />
                  <div>
                    <h3 className={s.timelineTitle}>{st.title}</h3>
                    <p className={s.timelineBody}>{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            {L.timeline.image && (
              <figure className={s.timelineFigure}>
                <Media image={L.timeline.image} ratio="16 / 9" sizes="(max-width: 1024px) calc(100vw - 32px), 560px" label={t.photoSoon} />
              </figure>
            )}
          </div>

          {/* Airport sub-block: part of the journey, not its own section. */}
          {L.timeline.airport && (
            <div className={s.airport}>
              <h3 className={s.airportTitle}>
                <Icon name="plane" chip /> {L.timeline.airport.heading}
              </h3>
              <div className={s.airportGrid}>
                <div className={s.card}>
                  <h4>{L.timeline.airport.pickup.title}</h4>
                  <ul className={s.checkList}>
                    {L.timeline.airport.pickup.points.map((x) => (
                      <li key={x}><span className={s.icon} aria-hidden="true"><CircleCheck size={18} aria-hidden="true" /></span> {x}</li>
                    ))}
                  </ul>
                </div>
                <div className={s.card}>
                  <h4>{L.timeline.airport.dropoff.title}</h4>
                  <p>{L.timeline.airport.dropoff.body}</p>
                </div>
              </div>
              <div className={s.airportFoot}>
                <p className={s.inlineLink}>{rich(L.timeline.airport.links)}</p>
                <a href={waLink(L.timeline.airport.whatsappMessage)} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer" data-wa-cta="airport-block">
                  <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span> {L.timeline.airport.ctaLabel}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    ),

    /* The border crossing: which crossing when, then driver vs passenger. */
    crossing: (bg) => L.crossing && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.crossing.eyebrow ?? t.eyebrow.crossing} title={L.crossing.heading} intro={L.crossing.intro} />
          {(L.crossing.image || L.crossing.options) && (
            <div className={s.crossingIntro}>
              {L.crossing.image && (
                <figure className={s.crossingFigure}>
                  <Media image={L.crossing.image} ratio="4 / 3" sizes="(max-width: 1024px) calc(100vw - 32px), 520px" label={t.photoSoon} />
                </figure>
              )}
              {L.crossing.options && (
                <div className={s.optionList}>
                  {L.crossing.options.map((o) => (
                    <div key={o.title} className={s.option}>
                      {o.tag && <span className={s.optionTag}>{o.tag}</span>}
                      <h3>{o.title}</h3>
                      <p className={s.inlineLink}>{rich(o.body)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className={s.crossingGrid}>
            <div className={s.card}>
              <div className={s.cardHead}>
                <Icon name="car" chip />
                <h3>{L.crossing.driverHeading}</h3>
              </div>
              <ul className={s.checkList}>
                {L.crossing.driver.map((x) => (
                  <li key={x}><span className={s.icon} aria-hidden="true"><ShieldCheck size={18} aria-hidden="true" /></span> {x}</li>
                ))}
              </ul>
            </div>
            <div className={s.card}>
              <div className={s.cardHead}>
                <Icon name="fileCheck" chip />
                <h3>{L.crossing.passengerHeading}</h3>
              </div>
              <ul className={s.checkList}>
                {L.crossing.passenger.map((x) => (
                  <li key={x}><span className={s.icon} aria-hidden="true"><CircleCheck size={18} aria-hidden="true" /></span> {x}</li>
                ))}
              </ul>
            </div>
          </div>
          {L.crossing.selfDrive && <p className={s.selfDrive}>{L.crossing.selfDrive}</p>}
          <p className={s.callout} role="note">
            <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
            {L.crossing.callout}
          </p>
          {L.crossing.links && (
            <div className={s.linkRow}>
              {L.crossing.links.map((x) => (
                <Link key={x.href} href={x.href} className="btn btn-outline-gold btn-sm">{x.label}</Link>
              ))}
            </div>
          )}
          <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(L.crossing.outro)}</p>
        </div>
      </section>
    ),

    documents: (bg) => L.documents && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.documents} title={L.documents.heading} intro={L.documents.intro} />
          <ul className={s.docGrid}>
            {L.documents.items.map((d) => (
              <li key={d.title} className={s.doc}>
                <span className={s.icon} aria-hidden="true"><CircleCheck size={20} aria-hidden="true" /></span>
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.callout} role="note">
            <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
            {L.documents.callout}
          </p>
        </div>
      </section>
    ),

    airport: (bg) => L.airport && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.airport} title={L.airport.heading} intro={L.airport.intro} />
          <div className={s.methodGrid}>
            {L.airport.items.map((it) => (
              <div key={it.title} className={s.method}>
                <Icon name={it.icon} chip />
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
          <div className={s.airportFoot}>
            <p className={s.inlineLink}>{rich(L.airport.links)}</p>
            <a href={waLink(L.airport.whatsappMessage)} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer" data-wa-cta="airport-block">
              <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span> {L.airport.ctaLabel}
            </a>
          </div>
        </div>
      </section>
    ),

    /* Ways to travel: a real table on wide screens, stacked cards on
       phones (CSS). Our row carries the accent and a badge. */
    waysToTravel: (bg) => L.waysToTravel && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.waysToTravel.eyebrow} title={L.waysToTravel.heading} intro={L.waysToTravel.intro} />
          <table className={s.compare}>
            <thead>
              <tr>{L.waysToTravel.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {L.waysToTravel.rows.map((r) => (
                <tr key={r.option} className={r.recommended ? s.compareOurs : undefined}>
                  <th scope="row">
                    {r.option}
                    {r.recommended && <span className={s.recommended}>{t.recommended}</span>}
                  </th>
                  <td data-label={L.waysToTravel!.head[1]}>
                    <span className={r.doorToDoor ? s.yes : s.no} aria-hidden="true">{r.doorToDoor ? "✔" : "✖"}</span>
                    <span className="sr-only">{r.doorToDoor ? t.yes : t.no}</span>
                  </td>
                  <td data-label={L.waysToTravel!.head[2]}>{r.connections}</td>
                  <td data-label={L.waysToTravel!.head[3]}>{r.time}</td>
                  <td data-label={L.waysToTravel!.head[4]}>{r.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.takeaway}>{L.waysToTravel.takeaway}</p>
          <div className={`${s.ctaRow} ${s.stepsCta}`}>
            <WhatsAppButton message={genericMessage} cta="ways-to-travel" label={t.bookWhatsApp} />
            {bookOnline("btn btn-primary btn-lg")}
          </div>
        </div>
      </section>
    ),

    /* What's included: staggered fade-up as it scrolls in. */
    included: (bg) => L.included && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.included.eyebrow ?? t.eyebrow.included} title={L.included.heading} />
          <Reveal className={s.includedGrid}>
            {L.included.items.map((it, i) => (
              <div key={it.title} className={s.revealItem} style={{ "--i": i } as React.CSSProperties}>
                <div className={s.includedItem}>
                  <Icon name={it.icon} chip />
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    ),

    howToBook: (bg) => L.howToBook && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.howToBook} title={L.howToBook.heading} intro={L.howToBook.intro} />
          {L.howToBook.animated ? (
            /* A car drives a dotted line past the steps as they scroll in
               (DriveRoute: transform and opacity only, no layout shift;
               nothing moves with reduced motion). */
            <DriveRoute className={s.drive}>
              <div className={s.driveLine} data-drive-line aria-hidden="true" />
              <span className={s.driveCar} data-drive-car aria-hidden="true"><Car size={18} strokeWidth={2} aria-hidden="true" /></span>
              <ol className={s.driveSteps}>
                {L.howToBook.steps.map((st, i) => (
                  <li key={st.title} className={s.driveStep} style={{ "--i": i } as React.CSSProperties}>
                    <span className={s.driveIcon} data-drive-icon><Icon name={st.icon} size={22} /></span>
                    <span className={s.driveNumber} aria-hidden="true">{i + 1}</span>
                    <h3>{st.title}</h3>
                    <p>{st.body}</p>
                    {i === 0 && <Chauffeur />}
                    {i === L.howToBook!.steps.length - 1 && <Traveller />}
                  </li>
                ))}
              </ol>
            </DriveRoute>
          ) : (
            <ol className={s.steps}>
              {L.howToBook.steps.map((st, i) => (
                <li key={st.title} className={s.step}>
                  <span className={s.stepNumber} aria-hidden="true">{i + 1}</span>
                  <Icon name={st.icon} chip />
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          )}
          <div className={`${s.ctaRow} ${s.stepsCta}`}>
            <WhatsAppButton message={genericMessage} cta="how-to-book" label={t.bookWhatsApp} />
            {bookOnline("btn btn-primary btn-lg")}
          </div>
        </div>
      </section>
    ),

    /* Things to see at the destination: icon cards, linked where we have
       a page for the place. */
    destinations: (bg) => L.destinations && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.destinations} title={L.destinations.heading} intro={L.destinations.intro} />
          <ul className={s.placeGrid}>
            {L.destinations.items.map((d) => {
              const body = (
                <>
                  <Icon name="landmark" chip />
                  <div>
                    <h3>{d.name}</h3>
                    <p>{d.blurb}</p>
                    {d.href && <span className={s.viewLink}>{t.view(d.name)} <Arrow size={14} aria-hidden="true" /></span>}
                  </div>
                </>
              );
              return (
                <li key={d.name}>
                  {d.href ? <Link href={d.href} className={`${s.place} ${s.placeLink}`}>{body}</Link> : <div className={s.place}>{body}</div>}
                </li>
              );
            })}
          </ul>
          <div className={s.centerLink}>
            <Link href={L.destinations.link.href} className={s.guideLink}>
              {L.destinations.link.label} <Arrow size={18} strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    ),

    /* Hotel cards: name, area, type and time from the airport. Booking a
       hotel opens WhatsApp with the hotel already named. */
    hotels: (bg) => L.hotels && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.hotels} title={L.hotels.heading} intro={L.hotels.intro} />
          <ul className={s.hotelGrid}>
            {L.hotels.items.map((h) => (
              <li key={h.name} className={s.hotel}>
                <span className={s.hotelType}>{h.type}</span>
                <h3>{h.name}</h3>
                <p className={s.hotelMeta}><Icon name="mapPin" size={16} /> {h.area}</p>
                <p className={s.hotelMeta}><Icon name="plane" size={16} /> {h.fromAirport} {t.fromAirport}</p>
                <a
                  href={waLink(t.hotelMessage(data.origin, h.name))}
                  className={`btn btn-whatsapp btn-sm ${s.hotelCta}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-cta="hotel-card"
                >
                  <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={14} /></span> {t.bookHotel(data.origin)}<span className="sr-only">: {h.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className={s.sectionNote}>{L.hotels.note}</p>
        </div>
      </section>
    ),

    /* Hotels in tabs, one per city: image slot, type, area, and a
       WhatsApp button naming the hotel. */
    hotelTabs: (bg) => L.hotelTabs && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.hotelTabs.eyebrow ?? t.eyebrow.hotels} title={L.hotelTabs.heading} intro={L.hotelTabs.intro} />
          <RouteTabs idBase="hotels" tabs={L.hotelTabs.tabs.map((x) => ({ id: x.id, label: x.label }))}>
            {L.hotelTabs.tabs.map((tab) => (
              <div key={tab.id}>
                <h3 className="sr-only">{tab.label}</h3>
                <ul className={s.hotelCards}>
                  {tab.hotels.map((h) => (
                    <li key={h.name} className={s.hotelCard}>
                      <Media image={h.image} ratio="3 / 2" sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 45vw, 360px" label={t.photoSoon} />
                      <div className={s.hotelCardBody}>
                        <span className={s.hotelType}>{h.type}</span>
                        <h4>{h.name}</h4>
                        <p className={s.hotelMeta}><Icon name="mapPin" size={16} /> {h.area}, {tab.city}</p>
                        <a
                          href={waLink(t.placeMessage(data.origin, h.name, tab.city))}
                          className={`btn btn-whatsapp btn-sm ${s.hotelCta}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-wa-cta="hotel-card"
                        >
                          <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={14} /></span> {t.routeTo(data.origin, h.name)}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </RouteTabs>
          <p className={s.sectionNote}>{L.hotelTabs.note}</p>
        </div>
      </section>
    ),

    malls: (bg) => L.malls && placeCards(bg, L.malls, t.eyebrow.malls, "mall-card"),
    dining: (bg) => L.dining && placeCards(bg, L.dining, t.eyebrow.dining, "dining-card"),

    /* Cities at the destination: a link where we have a page, a WhatsApp
       button where we don't. */
    cities: (bg) => L.cities && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.cities.eyebrow ?? t.eyebrow.cities} title={L.cities.heading} intro={L.cities.intro} />
          <ul className={s.cityGrid}>
            {L.cities.items.map((c) => (
              <li key={c.name} className={s.cityCard}>
                <Icon name="building" chip />
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
                {c.href ? (
                  <Link href={c.href} className={s.guideLink}>
                    {c.linkLabel ?? t.view(c.name)} <Arrow size={16} strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                ) : (
                  <a href={waLink(t.placeMessage(data.origin, c.name, "UAE"))} className="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer" data-wa-cta="city-card">
                    <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={14} /></span> {t.routeTo(data.origin, c.name)}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),

    /* Nearby destinations */
    nearby: (bg) => L.nearby && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.nearby} title={L.nearby.heading} intro={L.nearby.intro} />
          <div className={s.destGrid}>
            {L.nearby.items.map((d) => (
              <Link key={d.href} href={d.href} className={s.destCard}>
                <Media image={d.image} ratio="3 / 2" sizes="(max-width: 640px) calc(100vw - 32px), 280px" label={t.photoSoon} />
                <div className={s.destBody}>
                  <h3>{d.name}</h3>
                  <p>{d.blurb}</p>
                  <span className={s.viewLink}>{t.view(d.name)} <Arrow size={14} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ),

    /* FAQ. Answers are in the HTML whether or not a question is open. */
    faq: (bg) => (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.faq} title={L.faqHeading ?? t.faqHeading(route)} />
          <div className={s.faqList}>
            {data.faqs.map((f, i) => (
              <details key={f.q} className={s.faq} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className={`${s.icon} ${s.faqChevron}`} aria-hidden="true"><ChevronDown size={18} aria-hidden="true" /></span>
                </summary>
                <p className={s.inlineLink}>{rich(f.a)}</p>
              </details>
            ))}
          </div>
          {data.lastReviewed && <p className={s.reviewed}>{t.lastReviewed(data.lastReviewed)}</p>}
        </div>
      </section>
    ),

    /* Return trip and other popular routes */
    returnRoutes: (bg) => (
      <section className={`section ${bg}`}>
        <div className="container">
          <div className={s.returnStrip}>
            <p>{L.returnTrip.text}</p>
            <Link href={L.returnTrip.href} className="btn btn-primary">
              {L.returnTrip.label} <Arrow size={16} aria-hidden="true" />
            </Link>
          </div>
          <SectionHeader eyebrow={t.eyebrow.moreRoutes} title={L.popularRoutes.heading} />
          <div className={s.routeGrid}>
            {L.popularRoutes.items.map((r) => (
              <Link key={r.href} href={r.href} className={s.routeCard}>
                <span className={s.routeTag}>{r.tag}</span>
                <h3 className={s.routeName}>
                  {r.from} <Arrow size={16} aria-hidden="true" className={s.routeArrow} />
                  <span className="sr-only">{t.to}</span> {r.to}
                </h3>
                <span className={s.viewLink}>{t.viewRoute} <Arrow size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <div className={s.servicesRow}>
            <h3>{L.popularRoutes.servicesHeading}</h3>
            {L.popularRoutes.services.map((x) => (
              <Link key={x.href} href={x.href} className="btn btn-outline-gold btn-sm">{x.label}</Link>
            ))}
          </div>
        </div>
      </section>
    ),

    /* Pickup areas with the road distance from each: named cards, or a
       comparison table, optionally beside a photo. */
    pickupAreas: (bg) => L.pickupAreas && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.pickupAreas.eyebrow ?? t.eyebrow.pickup} title={L.pickupAreas.heading} intro={L.pickupAreas.intro} />
          <div className={L.pickupAreas.image ? s.pickupGrid : undefined}>
            {L.pickupAreas.layout === "cards" ? (
              <ul className={s.zoneGrid}>
                {L.pickupAreas.items.map((z) => (
                  <li key={z.name} className={s.zone}>
                    <Icon name="mapPin" chip />
                    <h3>{z.name}</h3>
                    <p>{z.detail}</p>
                    <p className={s.zoneFigures}>{z.figures.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={s.tableWrap}>
                <table className={s.dataTable}>
                  <thead>
                    <tr>{(L.pickupAreas.head ?? []).map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {L.pickupAreas.items.map((z) => (
                      <tr key={z.name}>
                        <th scope="row">{z.name}<span className={s.cellDetail}>{z.detail}</span></th>
                        {z.figures.map((f, i) => <td key={i}>{f}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {L.pickupAreas.image && (
              <figure className={s.pickupFigure}>
                <Media image={L.pickupAreas.image} ratio="4 / 3" sizes="(max-width: 1024px) calc(100vw - 32px), 460px" label={t.photoSoon} />
              </figure>
            )}
          </div>
          {L.pickupAreas.note && <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(L.pickupAreas.note)}</p>}
        </div>
      </section>
    ),

    /* A comparison table; our row carries the accent. */
    compare: (bg) => L.compare && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.compare.eyebrow ?? t.eyebrow.compare} title={L.compare.heading} intro={L.compare.intro} />
          <div className={s.tableWrap}>
            <table className={s.dataTable}>
              <thead>
                <tr>{L.compare.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
              </thead>
              <tbody>
                {L.compare.rows.map((r) => (
                  <tr key={r.cells[0]} className={r.ours ? s.rowOurs : undefined}>
                    <th scope="row">{r.cells[0]}</th>
                    {r.cells.slice(1).map((c, i) => <td key={i} className={s.inlineLink}>{rich(c)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {L.compare.note && <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(L.compare.note)}</p>}
        </div>
      </section>
    ),

    /* When to travel: each row tagged quiet, busy or busiest. */
    timingGuide: (bg) => L.timingGuide && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.timingGuide.eyebrow ?? t.eyebrow.timing} title={L.timingGuide.heading} intro={L.timingGuide.intro} />
          <div className={s.tableWrap}>
            <table className={s.dataTable}>
              <thead>
                <tr>{L.timingGuide.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
              </thead>
              <tbody>
                {L.timingGuide.rows.map((r) => (
                  <tr key={r.when}>
                    <th scope="row">{r.when}</th>
                    <td><span className={`${s.level} ${s[`level_${r.level}`]}`}>{r.levelLabel}</span></td>
                    <td>{r.advice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {L.timingGuide.note && <p className={s.sectionNote}>{L.timingGuide.note}</p>}
        </div>
      </section>
    ),

    /* Numbered steps in order, e.g. the causeway from exit to entry. */
    checklist: (bg) => L.checklist && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.checklist.eyebrow ?? t.eyebrow.steps} title={L.checklist.heading} intro={L.checklist.intro} />
          <ol className={s.stepList}>
            {L.checklist.steps.map((st, i) => (
              <li key={st.title} className={s.stepItem}>
                <span className={s.stepNo} aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{st.title}</h3>
                  <p className={s.inlineLink}>{rich(st.body)}</p>
                </div>
              </li>
            ))}
          </ol>
          {L.checklist.callout && (
            <p className={s.callout} role="note">
              <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
              {L.checklist.callout}
            </p>
          )}
        </div>
      </section>
    ),

    /* Idea cards with a tag; linked where we have a page. */
    ideas: (bg) => L.ideas && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.ideas.eyebrow ?? t.eyebrow.ideas} title={L.ideas.heading} intro={L.ideas.intro} />
          <ul className={s.ideaGrid}>
            {L.ideas.items.map((it) => {
              const body = (
                <>
                  <Icon name={it.icon} chip />
                  {it.tag && <span className={s.ideaTag}>{it.tag}</span>}
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                  {it.href && <span className={s.viewLink}>{t.view(it.title)} <Arrow size={14} aria-hidden="true" /></span>}
                </>
              );
              return (
                <li key={it.title}>
                  {it.href ? <Link href={it.href} className={`${s.idea} ${s.ideaLink}`}>{body}</Link> : <div className={s.idea}>{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    ),

    /* Sibling pages: the other direction, the airport version, a nearby city. */
    crossLinks: (bg) => L.crossLinks && (
      <section className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={L.crossLinks.eyebrow ?? t.eyebrow.crossLinks} title={L.crossLinks.heading} />
          <ul className={s.crossGrid}>
            {L.crossLinks.items.map((c) => (
              <li key={c.href} className={s.crossCard}>
                <Icon name={c.icon} chip />
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <Link href={c.href} className={s.guideLink}>
                    {c.label} <Arrow size={16} strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),

    /* Fare table for routes priced by drop-off rather than by car. */
    fares: (bg) => L.fares && (
      <section id="price" className={`section ${bg}`}>
        <div className="container">
          <SectionHeader eyebrow={t.eyebrow.fares} title={L.fares.heading} intro={L.fares.intro} />
          <div className={s.tableWrap}>
            <table className={s.dataTable}>
              <thead>
                <tr>{L.fares.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
              </thead>
              <tbody>
                {L.fares.rows.map((r) => (
                  <tr key={r.trip + r.vehicle}>
                    <th scope="row">{r.trip}</th>
                    <td>{r.vehicle}</td>
                    <td><strong className={s.em}>{r.fare}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`${s.priceFootnote} ${s.inlineLink}`}>{rich(L.fares.note)}</p>
          <p className={s.reviewed}>{t.pricesConfirmed(L.fares.confirmedOn)}</p>
        </div>
      </section>
    ),

    /* Closing call to action, for routes that set one. The Bahrain page
       has none (the owner removed it, 12 Nov). */
    finalCta: () => L.finalCta && (
      <section className={s.finalCta}>
        <div className="container">
          <div className={s.finalInner}>
            <span className={s.heroEyebrow}>{t.eyebrow.finalCta}</span>
            <h2 className={s.finalTitle}>{L.finalCta.heading}</h2>
            <p className={s.finalBody}>{L.finalCta.body}</p>
            <div className={`${s.ctaRow} ${s.finalButtons}`}>
              <WhatsAppButton message={genericMessage} cta="final-cta" label={t.bookWhatsApp} />
              {bookOnline(`btn btn-lg ${s.btnOnDark}`)}
            </div>
          </div>
        </div>
      </section>
    ),
  };

  // Render in order, skipping sections the route has no data for, and
  // alternate backgrounds by what is actually on the page.
  const body = (L.order ?? DEFAULT_ORDER)
    .reduce<{ key: LandingSection; node: React.ReactNode }[]>((done, key) => {
      const node = SECTIONS[key](done.length % 2 === 0 ? s.tint : s.surface);
      return node ? [...done, { key, node }] : done;
    }, [])
    .map(({ key, node }) => <Fragment key={key}>{node}</Fragment>);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <main data-page-template="route-landing" className={s.page}>

        {/* Hero. The photo sits beside the H1 rather than behind it, so the
            headline never sits on top of a busy image. */}
        <section className={s.hero}>
          <div className="container">
            <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className={`breadcrumb ${s.breadcrumb}`}>
              <ol>
                <li><Link href={t.homeHref}>{t.home}</Link></li>
                <li><Link href={t.borderHref}>{t.borderCrossing}</Link></li>
                <li aria-current="page">{data.breadcrumbLabel}</li>
              </ol>
            </nav>
            <div className={s.heroGrid}>
              <div>
                <span className={s.heroEyebrow}>{data.eyebrow}</span>
                <h1 className={s.heroTitle}>{data.h1}</h1>
                <p className={s.heroLead}>{hero.subheading}</p>
                <ul className={s.heroChips}>
                  {hero.chips.map((c) => (
                    <li key={c.label} className={s.heroChip}><Icon name={c.icon} size={16} /> {c.label}</li>
                  ))}
                </ul>
                <div className={s.priceRow}>
                  <span className={s.priceBadge}>{hero.priceBadge}</span>
                  {hero.priceTag && <span className={s.priceTag}>{hero.priceTag}</span>}
                  <span className={s.priceNote}>
                    {hero.facts ?? <>{t.perVehicle} · <strong>{data.travelTime.replace(" (incl. causeway)", "").replace(/ – /, "–")}</strong> · {data.distance}</>}
                  </span>
                </div>
                <div className={s.ctaRow}>
                  <WhatsAppButton message={genericMessage} cta="hero" label={t.bookWhatsApp} />
                  {bookOnline(`btn btn-lg ${s.btnOnDark}`)}
                </div>
              </div>
              <figure className={s.heroFigure}>
                {/* Plain <img> with our own WebP sizes: the files are already
                    optimised, and this keeps eager loading, fetchpriority and
                    the preload above pointing at the same URLs. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hero.image.src}
                  srcSet={heroSrcSet}
                  sizes={heroSizes}
                  width={hero.image.width}
                  height={hero.image.height}
                  alt={hero.image.alt}
                  title={hero.image.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Booking form. #booking is where every "Book Online" link lands. */}
        <section id="booking" className={s.formSection}>
          <div className="container">
            <QuickBookForm
              defaultFrom={data.origin}
              defaultTo={data.destination}
              heading={L.form.heading}
              headingAs="h2"
              headingStyle={L.form.headingStyle}
              subheading={L.form.subheading}
              locale={locale}
              vehicles={vehicles.map((v) => ({ value: v.name, label: `${v.name} – ${priceText(v) ?? t.priceOnRequestShort}` }))}
              maxPassengers={L.form.maxPassengers}
              footerNote={L.form.footerNote}
              whatsappIntro={genericMessage}
            />
          </div>
        </section>

        {body}
        {/* Blog posts written for this route (English pages only). */}
        {locale === "en" && <TravelGuidesBlock path={pagePath} />}
        {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
        {locale === "en" && <HubBackLink path={pagePath} />}
      </main>
    </>
  );
}
