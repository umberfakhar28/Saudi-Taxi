/**
 * Country hub pages (Cross Border → By Country, Dec 2026 brief). One
 * HubPage object per URL drives the whole page: the hero concept, the
 * order of the sections and each section's visual variant, so no two
 * hubs share a layout. Route figures are never typed here: the route
 * grid reads them from the route pages' own data (lib/hubs/common).
 */

import type { HeroImage } from "@/lib/uae/types";
import type { SightIcon, UAirport, UPlace } from "@/lib/uae/places";

export type HubKey = "bahrain" | "qatar" | "uae" | "kuwait" | "jordan";

export type HubHeroKind =
  | "bridgeSplit"     // Bahrain: text + form left, tall causeway photo right
  | "departureBoard"  // Qatar: departures board of routes, form beside it
  | "twoCity"         // UAE: Dubai | Abu Dhabi toggle, form on the right
  | "mapFirst"        // Kuwait: big SVG map, form card on the map
  | "cinematic";      // Jordan: dark full-bleed photo, search bar at the bottom

/** [lon, lat] */
export type LonLat = [number, number];

/** One row of the route grid. `href` only when a route page exists. */
export type RouteRow = {
  href?: string;
  from: string;
  to: string;
  km: string;
  time: string;
  /** "1,250 SAR" from the route's own data, or null = Quote on WhatsApp. */
  fare: string | null;
  /** The fare's number, for the Service schema's Offers. */
  amount?: number;
  /** Shown on rows that use a different crossing from the page's main one. */
  via?: string;
};

export type HubSection =
  | { k: "glance"; v: "strip" | "table" | "cards" | "compare" }
  | { k: "routes"; v: "cards" | "table" | "list" | "scroll" }
  | { k: "border"; v: "timeline" | "steps" | "split" | "accordion" }
  | { k: "map"; v: "side" | "wide" }
  | { k: "airports"; v: "cards" | "row" }
  | { k: "hotels"; v: "list" | "chips" | "cards" | "tabs" }
  | { k: "sights"; v: "numbered" | "cards" | "scroll" | "mosaic" | "tabs" }
  | { k: "cities"; v: "chips" | "columns" | "cards" }
  | { k: "weather"; v: "strip" | "bars" | "seasons" }
  | { k: "food"; v: "cards" | "row" | "list" }
  | { k: "vehicles"; v: "cards" | "rows" }
  | { k: "faq"; v: "list" | "split" | "cards" | "accordion" }
  | { k: "weekend" }
  | { k: "flyDrive" }
  | { k: "related" }
  | { k: "final"; v: "navy" | "gold" | "light" };

export type GlanceIcon = "capital" | "airport" | "border" | "clock" | "currency" | "sun";

export type Crossing = {
  /** "Al Khafji – Al Nuwaiseeb" */
  name: string;
  saudi: string;
  other: string;
  /** One line: who uses it. */
  line: string;
  steps: { title: string; text: string }[];
};

export type FoodIcon = "rice" | "sweet" | "coffee" | "bread" | "soup" | "fish" | "grill";

export type HubPlace = UPlace & { city?: string };

export type HubPage = {
  key: HubKey;
  slug: string;
  path: string;
  /** "Bahrain" */
  country: string;
  /** "Saudi Arabia to Bahrain", used in WhatsApp messages and form titles. */
  route: string;
  title: string;
  meta: string;
  h1: string;
  keywords: string[];
  ogImage: string;
  ogAlt: string;
  crumb: string;
  hero: {
    kind: HubHeroKind;
    eyebrow: string;
    sub: string;
    images: HeroImage[];
    facts: { label: string; value: string }[];
    /** twoCity hero: one entry per city, in the order of `images`. */
    toggle?: { name: string; to: string; facts: { label: string; value: string }[] }[];
  };
  /** The form's default pickup and destination. */
  form: { from: string; to: string };
  glance: { label: string; value: string; icon: GlanceIcon }[];
  routes: { kicker: string; title: string; lead: string; out: RouteRow[]; back: RouteRow[]; backTitle: string; backLead: string; note?: string };
  border: { title: string; lead: string; crossings: Crossing[]; docs: string[] };
  map: {
    title: string;
    lead: string;
    /** SVG viewBox crop of the GCC base map, "x y w h". */
    view: string;
    lines: LonLat[][];
    pins: { at: LonLat; label: string; kind: "city" | "border" | "dest"; dx?: number; dy?: number; anchor?: "start" | "middle" | "end" }[];
    stats: { label: string; value: string }[];
    source: string;
  };
  airports: UAirport[];
  airportsTitle: string;
  airportsLead: string;
  hotels: HubPlace[];
  hotelsTitle: string;
  hotelsLead: string;
  /** Extra line under the hotels (dropped names and why). */
  hotelExtra?: string;
  sights: HubPlace[];
  sightsTitle: string;
  sightsLead: string;
  cities: { title: string; lead: string; groups: { label: string; items: { name: string; line: string; fill: string }[] }[] };
  weather: { title: string; lead: string; cities: { name: string; highs: number[] }[]; best: string; source: string; seasons?: { name: string; months: string; text: string }[] };
  food: { title: string; lead: string; items: { name: string; line: string; icon: FoodIcon }[] };
  vehiclesTitle: string;
  vehiclesLead: string;
  weekend?: { kicker: string; title: string; lead: string; days: { day: string; plan: string }[]; tips: string[] };
  flyDrive?: { title: string; lead: string; rows: { label: string; fly: string; drive: string }[]; verdict: string };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string; line: string }[];
  final: { title: string; text: string };
  order: HubSection[];
  schema: { name: string; areaServed: string[]; airports: { name: string; iataCode: string }[] };
  updated: string;
};

export type { SightIcon };
