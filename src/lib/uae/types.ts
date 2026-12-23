/**
 * Shapes for the UAE route pages (Dec 2026 brief). One UaePage object per
 * URL drives the whole page: hero concept, section order and each
 * section's visual variant, so no two pages share a layout.
 */

import type { UCity, Pickup } from "./places";

export type VehicleKey = "ertiga" | "yukon" | "suburban";

/** A confirmed fare (per car, one way) or null = "Quote on WhatsApp". */
export type Fare = { amount: number; from?: boolean } | null;

export type HeroKind =
  | "skylineSplit"   // A1 Dubai → Riyadh
  | "darkCinematic"  // A2 Dammam → Dubai
  | "lightEditorial" // A3 Dubai → Dammam
  | "routeMap"       // A4 Dammam → Abu Dhabi
  | "verticalStory"  // A5 Abu Dhabi → Dammam
  | "premiumDark"    // B1 Riyadh → Abu Dhabi
  | "sunrise"        // B2 Abu Dhabi → Riyadh
  | "oasisSplit"     // B3 Al-Ahsa → Abu Dhabi
  | "journeyTimeline"// B4 Doha → Dubai
  | "bigNumber";     // B5 Doha → Abu Dhabi

export type HeroImage = {
  src: string;
  /** srcset, smallest first. */
  set?: { src: string; w: number }[];
  w: number;
  h: number;
  alt: string;
  pos?: string;
  /** "contain" for a transparent cut-out (shown whole, never cropped). */
  fit?: "contain";
};

export type Hero = {
  kind: HeroKind;
  eyebrow: string;
  /** Short line under the H1 (one sentence). */
  sub: string;
  images: HeroImage[];
  /** Small facts shown in the hero (icon stats, chips). */
  stats: { label: string; value: string }[];
};

/** A stop on the road, in driving order. */
export type Checkpoint = {
  name: string;
  /** "Qatar exit", "Saudi entry", "Pickup"… */
  role: string;
  kind: "city" | "border";
  /** Distance from the previous checkpoint, e.g. "~350 km". */
  leg?: string;
};

export type DestVariant = "tabs" | "pins" | "timeline" | "split" | "cards" | "mosaic" | "ledger" | "accordion";

export type Section =
  | { k: "intro" }
  | { k: "distance"; v: "block" | "strip" | "table" }
  | { k: "vehicles"; v: "cards" | "rows" | "compare" }
  | { k: "included"; v: "split" | "ticks" }
  | { k: "border"; v: "steps" | "checkpoints" | "navy" }
  | { k: "routeMap"; v: "horizontal" | "vertical" }
  | { k: "destination" }
  | { k: "pickups" }
  | { k: "flyDrive" }
  | { k: "how"; v: "row" | "vertical" }
  | { k: "faq"; v: "list" | "split" | "cards" }
  | { k: "related" }
  | { k: "guides" }
  | { k: "final"; v: "navy" | "gold" | "light" };

export type UaePage = {
  /** "ar" for the Arabic twins (lib/ar/uaePagesAr); English when absent. */
  locale?: "en" | "ar";
  /** Arabic twins: the English page's path, for hreflang. */
  enPath?: string;
  slug: string;
  path: string;
  origin: string;
  destination: string;
  /** "Dammam to Abu Dhabi", used in WhatsApp messages. */
  route: string;
  /** GA4 route name, "Dammam-AbuDhabi" style (routeFromPath). */
  title: string;
  meta: string;
  h1: string;
  keywords: string[];
  ogImage: string;
  ogAlt: string;
  crumb: string;
  hero: Hero;
  fares: Record<VehicleKey, Fare>;
  /** Fares given in the brief but not yet confirmed: shown as quotes. */
  faresPending?: Partial<Record<VehicleKey, number>>;
  facts: {
    km: string;
    drive: string;
    /** "+ border time" wording for this route. */
    plusBorder: string;
    checkpoints: Checkpoint[];
    source: string;
  };
  /** "dammam to uae border distance" style extra rows. */
  distanceRows?: { label: string; value: string; note?: string }[];
  distanceTitle: string;
  distanceLead: string;
  pickupKey: string;
  pickups: Pickup[];
  pickupNote: string;
  dest: UCity;
  destVariant: DestVariant;
  destTitle: string;
  destLead: string;
  intro: { kicker: string; title: string; paras: string[] };
  /** Saudi ↔ UAE, or Qatar → UAE through Saudi Arabia. */
  borderKind: "toUae" | "toSaudi" | "qatarToUae";
  borderTitle: string;
  borderLead: string;
  vehiclesTitle: string;
  vehiclesLead: string;
  flyDrive?: { title: string; lead: string; rows: { label: string; fly: string; drive: string }[]; verdict: string };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string; line: string }[];
  final: { title: string; text: string };
  order: Section[];
  schema: { name: string; areaServed: string[]; airports: { name: string; iataCode: string }[] };
  updated: string;
};
