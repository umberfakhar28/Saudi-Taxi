/**
 * RouteData records for the five new UAE pages (Dec 2026), built from
 * their UaePage objects so /routes, the homepage route cards, the admin
 * route list and the distance-fare lookups (routeFare) read the same
 * figures the pages show. The pages themselves render UaeRoutePage, not
 * RoutePage, so only the list-level fields matter here.
 */

import type { RouteData } from "@/components/RoutePage";
import { CROSS_BORDER_EXCLUSIONS, CROSS_BORDER_INCLUSIONS } from "@/lib/routePricing";
import { UAE_VEHICLES, seatsLine } from "./fleet";
import type { UaePage } from "./types";

export function uaeRouteData(p: UaePage, x: { reverseSlug: string; fromSlug?: string; toSlug?: string }): RouteData {
  const e = p.fares.ertiga;
  const qatar = p.borderKind === "qatarToUae";
  return {
    slug: p.slug,
    tags: ["gcc"],
    priority: 2,
    reverseSlug: x.reverseSlug,
    fromSlug: x.fromSlug,
    toSlug: x.toSlug,
    origin: p.origin,
    destination: p.destination,
    isCrossBorder: true,
    borderCrossingName: qatar ? "Abu Samra / Salwa, then Al Batha / Al Ghuwaifat" : "Al Batha / Al Ghuwaifat",
    eyebrow: p.hero.eyebrow,
    h1: p.h1,
    intro: p.hero.sub,
    breadcrumbLabel: p.crumb,
    distance: p.facts.km,
    travelTime: `${p.facts.drive.replace(/–/, " – ")} driving, plus the border`,
    overviewTitle: p.intro.title,
    overviewParagraphs: p.intro.paras,
    documents: [],
    pickupPoints: p.pickups.map((q) => q.name),
    dropoffInfo: p.destLead,
    vehicleOptions: UAE_VEHICLES.map((v) => ({ name: v.name, capacity: seatsLine(v), note: v.line })),
    faqs: p.faqs,
    relatedRoutes: p.related.map((r) => ({ href: r.href, label: r.label })),
    ctaText: `Book ${p.route}`,
    ...(e && {
      pricing: {
        currency: "SAR" as const,
        amount: e.amount,
        basis: e.from ? ("starting" as const) : ("fixed" as const),
        direction: "one-way" as const,
        vehicleSlugs: ["suzuki-ertiga"],
        includes: CROSS_BORDER_INCLUSIONS,
        excludes: CROSS_BORDER_EXCLUSIONS,
        confirmedOn: "21 December 2026",
      },
    }),
    reviews: [],
  };
}
