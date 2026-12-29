/**
 * Starting fares for the distance pages, read from the route pages' own
 * price data so a distance page can never quote a different number.
 *
 * A route's fare can live in three places, depending on its template:
 * `pricing` (one figure), `landing.prices` (designed layout, per vehicle)
 * or `fareTable` (per vehicle). The lowest confirmed amount is the
 * "from" fare. Routes with none return null and the page says
 * "Quote on WhatsApp".
 */
import { allRoutes } from "./routeData";
import { formatRoutePrice, type RouteCurrency } from "./routePricing";
import type { DistanceRouteData } from "./distanceRouteData";
import { generatePageMetadata } from "./seo";

export interface Fare {
  amount: number;
  currency: RouteCurrency;
  /** "1,250 SAR" */
  en: string;
  /** "1,250 ريال" */
  ar: string;
}

const AR_CURRENCY: Record<RouteCurrency, string> = { SAR: "ريال", KWD: "دينار كويتي", AED: "درهم" };

export function routeFare(routeSlug: string): Fare | null {
  const r = allRoutes.find((x) => x.slug === routeSlug);
  if (!r) return null;
  const candidates: { amount: number; currency: RouteCurrency }[] = [];
  if (r.pricing?.amount != null) candidates.push({ amount: r.pricing.amount, currency: r.pricing.currency });
  if (r.landing) {
    for (const v of r.landing.prices.groups.flatMap((g) => g.vehicles)) {
      if (v.amount != null) candidates.push({ amount: v.amount, currency: r.landing.prices.currency });
    }
  }
  if (r.fareTable) {
    for (const row of r.fareTable.rows) if (row.amount != null) candidates.push({ amount: row.amount, currency: r.fareTable.currency });
  }
  if (!candidates.length) return null;
  const min = candidates.reduce((a, b) => (b.amount < a.amount ? b : a));
  return {
    ...min,
    en: formatRoutePrice(min.amount, min.currency),
    ar: `${min.amount.toLocaleString("en-US")} ${AR_CURRENCY[min.currency]}`,
  };
}

export const distanceFare = (d: DistanceRouteData): Fare | null => (d.fareRoute ? routeFare(d.fareRoute) : null);

/** Fill {{fare}}, {{fareAr}} and {{fare:<route-slug>}} in a piece of copy. */
export function fillFare(text: string, d: DistanceRouteData): string {
  const own = distanceFare(d);
  return text
    .replace(/\{\{fare:([a-z0-9-]+)\}\}/g, (_, slug: string) => routeFare(slug)?.en ?? "quote on WhatsApp")
    .replace(/\{\{fareAr\}\}/g, own?.ar ?? "")
    .replace(/\{\{fare\}\}/g, own?.en ?? "");
}

/** "about 4.5 hours" → "4.5 hrs", "about 7 hours 40 minutes" → "7h 40m". */
function shortDrive(drive: string): string {
  const t = drive.replace(/^about /, "");
  const hm = /^(\d+) hours (\d+) minutes$/.exec(t);
  if (hm) return `${hm[1]}h ${hm[2]}m`;
  return t.replace(/ hours$/, " hrs").replace(/ hour$/, " hr");
}

/**
 * "{A} to {B} Distance by Road: {X} km, {T} hrs", built from the record's
 * own figures so the title can never disagree with the page. {T} is the
 * door-to-door time with the border where the pair crosses one.
 *
 * No "Taxi" in the title (Dec 2026 GSC review): "+ Taxi Fare" was added on
 * 4 Dec and the route pages then lost their "… taxi" rankings to these
 * pages. Distance pages answer "how far / how long"; "taxi" belongs to the
 * route page each one links to. The November titles had no "Taxi" either.
 *
 * Titles over 60 characters drop "by Road" so Google doesn't cut off the
 * km and time at the end.
 */
export function distanceTitle(d: DistanceRouteData): string {
  const tail = `${d.km.toLocaleString("en-US")} km, ${shortDrive(d.withBorder ?? d.drive)}`;
  const full = `${d.origin} to ${d.destination} Distance by Road: ${tail}`;
  return full.length <= 60 ? full : `${d.origin} to ${d.destination} Distance: ${tail}`;
}

/** Page metadata for a distance page: the generated title and the
 *  record's own meta, with the fare filled in. No brand suffix. */
export function distanceMetadata(d: DistanceRouteData) {
  return generatePageMetadata({
    title: distanceTitle(d),
    brandSuffix: false,
    description: fillFare(d.meta, d),
    path: `/distance/${d.slug}`,
    ogImage: `/images/distance/${d.destination.toLowerCase().replace(/ /g, "-")}.webp`,
    ogImageAlt: `${d.origin} to ${d.destination} by road`,
    noindex: d.noindex,
  });
}
