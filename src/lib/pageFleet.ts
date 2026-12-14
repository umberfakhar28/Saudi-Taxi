/**
 * Real-fleet vehicle classes for the Dec 2026 page redesigns (Bahrain →
 * Dammam, Qatar → Dammam, Al-Ahsa, Umluj, Jubail), in English or Arabic.
 *
 * Every model, photo, seat and bag figure comes from SHOWCASE (lib/
 * fleetShowcase, the owner's own photos with plates blurred). Nothing here
 * adds a vehicle, a seat count or a price of its own: a class shows a fare
 * only when the page passes one in, and only for a fare the owner confirmed.
 *
 * The admin Fleet tab held a single MPV (Suzuki Ertiga) on 15 Dec 2026, so
 * the showcase is the only list of real models. No Toyota Sequoia and no
 * model years are shown: neither is in the fleet data.
 */

import { SHOWCASE, type FleetImage, type Lang, type ShowcaseVehicle } from "./fleetShowcase";

export type ClassKey = "sedan" | "mpv" | "suv" | "premium" | "van";

export type FleetModel = {
  slug: string;
  name: string;
  seats: number | null;
  bags: number | null;
};

export type FleetClass = {
  key: ClassKey;
  lang: Lang;
  label: string;
  models: FleetModel[];
  /** First photo of the first model. */
  image: FleetImage;
  /** "up to 4 passengers" from the largest seat figure in the class. */
  maxSeats: number | null;
  /** Value for the booking form's Vehicle field. */
  fill: string;
};

const CLASS_MODELS: Record<ClassKey, { label: Record<Lang, string>; slugs: string[] }> = {
  sedan: { label: { en: "Sedan", ar: "سيدان" }, slugs: ["kia-k5", "ford-taurus"] },
  mpv: { label: { en: "MPV", ar: "عائلية (MPV)" }, slugs: ["suzuki-ertiga", "toyota-veloz"] },
  suv: { label: { en: "SUV", ar: "دفع رباعي (SUV)" }, slugs: ["toyota-land-cruiser-prado"] },
  premium: { label: { en: "Premium SUV", ar: "دفع رباعي فاخرة" }, slugs: ["chevrolet-tahoe", "gmc-yukon"] },
  van: { label: { en: "Van", ar: "فان" }, slugs: ["force-urbania"] },
};

function vehicle(slug: string): ShowcaseVehicle {
  const v = SHOWCASE.find((x) => x.slug === slug);
  if (!v) throw new Error(`pageFleet: no showcase vehicle "${slug}"`);
  return v;
}

export function fleetClass(key: ClassKey, lang: Lang = "en"): FleetClass {
  const { label, slugs } = CLASS_MODELS[key];
  const vs = slugs.map(vehicle);
  const seats = vs.map((v) => v.seats).filter((n): n is number => n != null);
  return {
    key,
    lang,
    label: label[lang],
    models: vs.map((v) => ({ slug: v.slug, name: v.name[lang], seats: v.seats, bags: v.bags })),
    image: vs[0].images[0],
    maxSeats: seats.length ? Math.max(...seats) : null,
    fill: vs[0].slug,
  };
}

export function fleetClasses(keys: ClassKey[], lang: Lang = "en"): FleetClass[] {
  return keys.map((k) => fleetClass(k, lang));
}

/** "Kia K5 or Ford Taurus" / "كيا K5 أو فورد تورس" */
export function modelNames(c: FleetClass): string {
  const n = c.models.map((m) => m.name);
  const or = c.lang === "ar" ? " أو " : " or ";
  const comma = c.lang === "ar" ? "، " : ", ";
  return n.length > 1 ? `${n.slice(0, -1).join(comma)}${or}${n[n.length - 1]}` : n[0];
}

/** Booking-form Vehicle options for the classes a page shows. */
export function formVehicles(classes: FleetClass[], quote: (c: FleetClass) => string) {
  return classes.map((c) => ({ value: c.fill, label: `${c.label} (${modelNames(c)}) – ${quote(c)}` }));
}

/** srcset string for a showcase photo. */
export function srcSet(im: FleetImage): string {
  return im.set.map((s) => `${s.src} ${s.w}w`).join(", ");
}

/** "Up to 6 passengers" / "حتى 6 ركاب" */
export function seatsText(c: FleetClass, cap = true): string {
  if (c.lang === "ar") return c.maxSeats ? `حتى ${c.maxSeats} ركاب` : "عدد المقاعد عند الطلب";
  if (!c.maxSeats) return cap ? "Seats on request" : "ask us";
  return `${cap ? "Up" : "up"} to ${c.maxSeats} passengers`;
}
