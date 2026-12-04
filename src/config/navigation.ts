import { allCities } from "@/lib/cityData3";
import { allRoutes } from "@/lib/routeData";
import { AIRPORTS } from "@/lib/airportRoutesData";
import { TOURS } from "@/lib/tourData";
import { FEATURED_DESTINATIONS } from "@/lib/destinationData";
import { SEARCH_CITIES, SEARCH_AIRPORTS } from "@/lib/searchPlaces";

/**
 * Single source of truth for header nav curation (Execution Brief v3 W9).
 * Every dropdown below is either a small evergreen list (services, company
 * pages — these don't come from a data layer, so hardcoding them here is
 * correct, not a violation of ground rule 6) or derived live from
 * cityData/routeData/airportRoutesData, so a new W7 page becomes navigable
 * the moment it's added to one of those files — no second list to maintain.
 *
 * Each dropdown is grouped as `NavGroup[]`. Services, Locations and Cross
 * Border show their groups as stacked categories with the links as chips;
 * Company (one group) is a plain list (Navbar.tsx). "View all" links are
 * kept out of the groups as `hubs` and styled apart (Dec 2026).
 *
 * `showInNav` on RouteData/CityData defaults to true when omitted (see the
 * field's doc comment in RoutePage.tsx/CityServicePage.tsx) — set it to
 * `false` on an entry to keep a page linkable but out of the header until
 * it's ready to feature.
 */

export interface NavLink {
  href: string;
  label: string;
}

export interface NavGroup {
  label: string;
  items: NavLink[];
}

/** A "view all" hub link: shown apart from the lists, in one highlighted
 *  style at the foot of its dropdown (Dec 2026 header revision). `icon`
 *  names a Lucide icon that Navbar.tsx maps to a component. */
export interface NavHub extends NavLink {
  icon: "grid" | "map" | "route" | "ruler" | "plane" | "car";
}

/** One header dropdown: its category groups plus its hub links. */
export interface NavMenu {
  groups: NavGroup[];
  hubs?: NavHub[];
}

const serviceLinks = [
  { href: "/hotel-transfers", label: "Hotel Transfers" },
  { href: "/private-taxi", label: "Private Taxi" },
  { href: "/car-with-driver-saudi-arabia", label: "Car with Driver" },
  { href: "/umrah-transport-package", label: "Umrah Transport" },
  { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat Services" },
  { href: "/corporate-transportation-services", label: "Corporate Transportation" },
] satisfies NavLink[];

const tourLinks: NavLink[] = TOURS.map((t) => ({ href: t.href, label: t.label }));

const airportLinks: NavLink[] = AIRPORTS.map((a) => ({ href: a.pageHref, label: `${a.name} (${a.code})` }));

/** Services dropdown — 3 columns: transport services, airports, day tours. */
export const serviceGroups: NavGroup[] = [
  { label: "Transport Services", items: serviceLinks },
  { label: "Airport Transfers", items: airportLinks },
  { label: "Day Tours", items: tourLinks },
];

/** Locations dropdown — 3 columns, same clustering as /locations' province
 * grouping but recut into commercial buckets: the 5 P1 major cities, the
 * Eastern Province's secondary/industrial cities, and everything else (P2
 * tourism destinations). Derived from allCities so a new W7 city shows up
 * in the right column automatically. */
export const locationGroups: NavGroup[] = [
  {
    label: "Major Cities",
    items: allCities
      .filter((c) => c.priority === 1 && c.showInNav !== false)
      .map((c) => ({ href: `/services/${c.slug}`, label: c.city })),
  },
  {
    label: "Eastern & Industrial",
    items: allCities
      .filter((c) => c.priority === 2 && c.tags.includes("business") && c.showInNav !== false)
      .map((c) => ({ href: `/services/${c.slug}`, label: c.city })),
  },
  {
    label: "Tourism & Resorts",
    items: allCities
      .filter((c) => c.priority === 2 && c.tags.includes("tourism") && c.showInNav !== false)
      .map((c) => ({ href: `/services/${c.slug}`, label: c.city })),
  },
  {
    // Gulf-wide (Popular Destinations system, src/lib/destinationData.ts) —
    // separate from the Saudi-only columns above. Riyadh already appears
    // under Major Cities, so it's excluded here to avoid a duplicate link.
    label: "Gulf Destinations",
    items: FEATURED_DESTINATIONS
      .filter((d) => d.country !== "saudi-arabia")
      .map((d) => ({ href: d.href, label: d.name })),
  },
];

/** The routes in the Cross Border menu's "Popular Routes" column, by the
 * clicks they earn in Search Console (Dec 2026). This was the first five
 * priority-1 cross-border routes in allRoutes order, which left out
 * Riyadh → Qatar, the site's best-earning page: it sits near the end of
 * that list, so it was linked from 21 pages while its neighbours were on
 * every page. Names still come from the route data. */
const NAV_BORDER_ROUTES = [
  "riyadh-to-qatar-taxi-service",
  "riyadh-to-bahrain-taxi-service",
  "qatar-to-riyadh-taxi-service",
  "bahrain-to-dammam-taxi-service",
  "dammam-airport-to-bahrain-taxi-service",
  "dammam-airport-to-qatar-taxi-service",
];

/** Cross Border dropdown — 2 columns: the 4 country hub pages, and the
 * popular GCC routes above. */
export const crossBorderGroups: NavGroup[] = [
  {
    label: "By Country",
    items: [
      { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia → Bahrain" },
      { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia → Qatar" },
      { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia → UAE" },
      { href: "/saudi-arabia-to-jordan-land-transfer", label: "Saudi Arabia → Jordan" },
    ],
  },
  {
    label: "Popular Routes",
    items: NAV_BORDER_ROUTES.map((slug) => {
      const r = allRoutes.find((x) => x.slug === slug);
      if (!r) throw new Error(`navigation: no route data for ${slug}`);
      return { href: `/${r.slug}`, label: `${r.origin} → ${r.destination}` };
    }),
  },
];

/** Company dropdown — single column, no data-layer dependency. */
export const companyGroups: NavGroup[] = [
  {
    label: "Company",
    items: [
      { href: "/about-us", label: "About Us" },
      // Blog placed in this existing dropdown rather than as a new
      // top-level nav item — the header already carries four dropdowns, and
      // the whole blog cluster previously depended on two inline paragraph
      // mentions (/about-us, /our-gallery) for discovery.
      { href: "/blog", label: "Travel Blog" },
      { href: "/our-gallery", label: "Gallery" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact-us", label: "Contact Us" },
    ],
  },
];

/** Flat list of every P1 city — used by Footer.tsx's Locations column, which
 * renders as a single list rather than the Navbar's 3-column layout. */
export const locationLinks: NavLink[] = allCities
  .filter((c) => c.priority === 1 && c.showInNav !== false)
  .map((c) => ({ href: `/services/${c.slug}`, label: c.city }));

/** The four header dropdowns, built here on the server and handed to the
 * client Navbar as props (app/layout.tsx → PublicLayout → Navbar), so the
 * data files above never reach the browser bundle (Dec 2026 performance
 * pass: they were ~100 KB gzipped of JS on every page). */
export interface HeaderNav {
  services: NavMenu;
  locations: NavMenu;
  border: NavMenu;
  company: NavMenu;
}

export const headerNav: HeaderNav = {
  services: {
    groups: serviceGroups,
    hubs: [
      { href: "/our-services", label: "All Services", icon: "grid" },
      { href: "/airport-transfers", label: "All Airport Transfers", icon: "plane" },
      // SEO recovery Phase 3 hub page (live 4 Dec 2026).
      { href: "/car-with-driver-saudi-arabia", label: "Car with Driver", icon: "car" },
    ],
  },
  locations: {
    groups: locationGroups,
    hubs: [{ href: "/destinations", label: "All Popular Destinations", icon: "map" }],
  },
  border: {
    groups: crossBorderGroups,
    hubs: [
      { href: "/routes", label: "View All Routes", icon: "route" },
      { href: "/border-crossing", label: "All Border Crossings", icon: "grid" },
      { href: "/distance", label: "Distance & Travel Time Guides", icon: "ruler" },
    ],
  },
  company: { groups: companyGroups },
};

/* The search boxes' small place list (lib/searchPlaces.ts) must match the
 * data. This file runs at build time for every page, so a city or airport
 * added, renamed or removed in the data without updating searchPlaces.ts
 * fails the build instead of quietly drifting. */
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
if (!same(SEARCH_CITIES, allCities.map((c) => ({ slug: c.slug, city: c.city, region: c.region })))) {
  throw new Error("lib/searchPlaces.ts SEARCH_CITIES is out of step with allCities (lib/cityData3.ts). Update it.");
}
if (!same(SEARCH_AIRPORTS, AIRPORTS.map((a) => ({ code: a.code, name: a.name, fullName: a.fullName, city: a.city })))) {
  throw new Error("lib/searchPlaces.ts SEARCH_AIRPORTS is out of step with AIRPORTS (lib/airportRoutesData.ts). Update it.");
}
