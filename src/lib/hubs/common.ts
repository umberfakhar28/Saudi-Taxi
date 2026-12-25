/**
 * Shared pieces of the country hubs: the route-grid rows (read from the
 * route pages' own data, so a hub can never show a different figure),
 * the four vehicle classes, and the owner's fixed lines.
 */

import { allRoutes } from "@/lib/routeData";
import { routeFare } from "@/lib/distanceFare";
import { SHOWCASE, type FleetImage } from "@/lib/fleetShowcase";
import type { RouteRow } from "./types";

/** Owner's wording (23 Dec 2026), on every hub since 26 Dec. */
export const PRICE_INCLUDES = "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included.";
export const ENTRY_RULES = "Check current entry rules before you travel.";
export const TIMES_VARY = "Times at the border vary with the day, the hour and the queue.";
export const HOTEL_NOTE = "Hotel names are for pickup/drop-off reference; we are not affiliated.";

/**
 * A route-grid row from a route page's data. Throws if the slug is gone,
 * so a renamed route breaks the build instead of leaving a dead link.
 * `from`/`to` override the display names ("Dammam Airport (DMM)").
 */
export function routeRow(slug: string, o: { from?: string; to?: string; via?: string; km?: string; time?: string } = {}): RouteRow {
  const r = allRoutes.find((x) => x.slug === slug);
  if (!r) throw new Error(`hubs: no route data for "${slug}"`);
  const f = routeFare(slug);
  return {
    href: `/${r.slug}`,
    from: o.from ?? r.origin,
    to: o.to ?? r.destination,
    km: o.km ?? r.distance.replace(/\s*by road$/, ""),
    time: o.time ?? r.travelTime,
    fare: f ? `from ${f.en}` : null,
    amount: f?.amount,
    via: o.via,
  };
}

/** A journey we run without its own page yet: always a WhatsApp quote. */
export const quoteRow = (from: string, to: string, km: string, time: string, via?: string): RouteRow => ({ from, to, km, time, fare: null, via });

/* ── Vehicles ───────────────────────────────────────────────── */

export type HubVehicle = {
  key: "sedan" | "mpv" | "suv" | "van";
  /** Form value and WhatsApp name. */
  name: string;
  cls: string;
  line: string;
  seats: number | null;
  bags: number | null;
  image: FleetImage;
  premium: boolean;
};

const SPEC: { key: HubVehicle["key"]; slug: string; name: string; cls: string; line: string; premium: boolean }[] = [
  { key: "sedan", slug: "toyota-camry", name: "Sedan (Toyota Camry or similar)", cls: "Sedan", line: "For one to three travellers with suitcases.", premium: false },
  { key: "mpv", slug: "suzuki-ertiga", name: "Suzuki Ertiga MPV", cls: "Family MPV", line: "Our lowest fare on most long routes, for small families.", premium: false },
  { key: "suv", slug: "gmc-yukon", name: "GMC Yukon / Chevrolet Suburban / Tahoe", cls: "Premium SUV", line: "Full-size SUV for six, with room for a long day's luggage.", premium: true },
  { key: "van", slug: "force-urbania", name: "Force Urbania van", cls: "Group van", line: "For larger families and groups travelling together.", premium: false },
];

export const HUB_VEHICLES: HubVehicle[] = SPEC.map((s) => {
  const v = SHOWCASE.find((x) => x.slug === s.slug);
  if (!v) throw new Error(`hubs: no showcase vehicle "${s.slug}"`);
  return { key: s.key, name: s.name, cls: s.cls, line: s.line, premium: s.premium, seats: v.seats, bags: v.bags, image: v.images[0] };
});

export const vehicleWaText = (route: string, v: HubVehicle) => `Hi, I want to book ${route} in a ${v.name}. Please send the price.`;

/* ── Hub list (siblings, menu, footer) ──────────────────────── */

export const HUB_LINKS: { key: string; href: string; label: string; short: string }[] = [
  { key: "bahrain", href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia → Bahrain", short: "Bahrain" },
  { key: "qatar", href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia → Qatar", short: "Qatar" },
  { key: "uae", href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia → UAE", short: "UAE" },
  { key: "kuwait", href: "/saudi-arabia-to-kuwait-taxi-service", label: "Saudi Arabia → Kuwait", short: "Kuwait" },
  { key: "jordan", href: "/saudi-arabia-to-jordan-land-transfer", label: "Saudi Arabia → Jordan", short: "Jordan" },
];

/** Route page slug → its country hub, for the "All routes to …" link on every route page. */
const HUB_ROUTES: Record<string, string[]> = {
  bahrain: [
    "dammam-to-bahrain-taxi-service", "khobar-to-bahrain-taxi-service", "jubail-to-bahrain-taxi-service",
    "dammam-airport-to-bahrain-taxi-service", "riyadh-to-bahrain-taxi-service",
    "bahrain-to-dammam-taxi-service", "bahrain-to-riyadh-taxi-service", "bahrain-to-jubail-taxi-service",
  ],
  qatar: ["riyadh-to-qatar-taxi-service", "dammam-airport-to-qatar-taxi-service", "qatar-to-riyadh-taxi-service", "qatar-to-dammam-taxi-service"],
  uae: [
    "riyadh-to-dubai-taxi-service", "riyadh-to-abu-dhabi-taxi-service", "dammam-to-dubai-taxi-service", "dammam-to-abu-dhabi-taxi-service",
    "al-ahsa-to-abu-dhabi-taxi-service", "doha-to-dubai-taxi-service", "doha-to-abu-dhabi-taxi-service",
    "dubai-to-riyadh-taxi-service", "dubai-to-dammam-taxi-service", "abu-dhabi-to-riyadh-taxi-service", "abu-dhabi-to-dammam-taxi-service",
  ],
  kuwait: [
    "riyadh-to-kuwait-taxi-service", "dammam-to-kuwait-taxi-service", "khafji-to-kuwait-taxi-service",
    "kuwait-to-riyadh-taxi-service", "kuwait-to-dammam-taxi-service", "kuwait-to-khafji-taxi-service",
  ],
};

/** The hub a route page belongs to, or null. Accepts "/slug" or "slug". */
export function hubForRoute(slugOrPath: string): { href: string; short: string } | null {
  const slug = slugOrPath.replace(/^\/+/, "");
  for (const [key, list] of Object.entries(HUB_ROUTES)) {
    if (list.includes(slug)) {
      const h = HUB_LINKS.find((x) => x.key === key)!;
      return { href: h.href, short: h.short };
    }
  }
  return null;
}

export const HUB_ROUTE_SLUGS = HUB_ROUTES;
