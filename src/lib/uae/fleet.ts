/**
 * The three cars on the UAE routes (owner brief, Dec 2026): Suzuki Ertiga
 * (budget MPV), GMC Yukon and Chevrolet Suburban (premium SUVs). Seats,
 * bags and photos come from SHOWCASE (lib/fleetShowcase, the owner's own
 * photos with plates blurred); the Ertiga has no bag figure there, so the
 * card says "ask us" instead of guessing.
 */

import { SHOWCASE, type FleetImage } from "@/lib/fleetShowcase";
import type { Fare, VehicleKey } from "./types";
import type { UaeLocale } from "./ui";

export type UaeVehicle = {
  key: VehicleKey;
  slug: string;
  name: string;
  cls: string;
  badge: "Budget friendly" | "Premium service";
  line: string;
  /** Arabic name, class and line (Arabic twins, Dec 2026). */
  nameAr: string;
  ar: { cls: string; line: string };
  seats: number | null;
  bags: number | null;
  image: FleetImage;
};

const SPEC: { key: VehicleKey; slug: string; cls: string; badge: UaeVehicle["badge"]; line: string; ar: UaeVehicle["ar"] }[] = [
  { key: "ertiga", slug: "suzuki-ertiga", cls: "MPV", badge: "Budget friendly", line: "The lowest fare per car on this road, for small families and groups.",
    ar: { cls: "عائلية", line: "أقل سعر للسيارة على هذا الطريق، للعائلات والمجموعات الصغيرة." } },
  { key: "yukon", slug: "gmc-yukon", cls: "Premium SUV", badge: "Premium service", line: "Full-size SUV with room for six and their bags on a long day.",
    ar: { cls: "دفع رباعي فاخرة", line: "سيارة دفع رباعي كبيرة تتسع لستة ركاب وحقائبهم في يوم طويل." } },
  { key: "suburban", slug: "chevrolet-suburban", cls: "Premium SUV", badge: "Premium service", line: "The long SUV, with the most room for suitcases behind the third row.",
    ar: { cls: "دفع رباعي فاخرة", line: "السيارة الأطول، وفيها أكبر مساحة للحقائب خلف الصف الثالث." } },
];

export const UAE_VEHICLES: UaeVehicle[] = SPEC.map((s) => {
  const v = SHOWCASE.find((x) => x.slug === s.slug);
  if (!v) throw new Error(`uae/fleet: no showcase vehicle "${s.slug}"`);
  return { ...s, name: v.name.en, nameAr: v.name.ar, seats: v.seats, bags: v.bags, image: v.images[0] };
});

export const vehicle = (k: VehicleKey) => UAE_VEHICLES.find((v) => v.key === k)!;

export const vName = (v: UaeVehicle, loc: UaeLocale = "en") => (loc === "ar" ? v.nameAr : v.name);

/** "2,200 SAR", "from 2,500 SAR" or null; Arabic "2,200 ريال", "من 2,500 ريال". */
export function fareText(f: Fare, loc: UaeLocale = "en"): string | null {
  if (!f) return null;
  const amount = f.amount.toLocaleString("en-US");
  if (loc === "ar") return f.from ? `من ${amount} ريال` : `${amount} ريال`;
  const n = `${amount} SAR`;
  return f.from ? `from ${n}` : n;
}

export const seatsLine = (v: UaeVehicle, loc: UaeLocale = "en") =>
  loc === "ar" ? (v.seats ? `حتى ${v.seats} ركاب` : "المقاعد: اسألنا") : v.seats ? `Up to ${v.seats} passengers` : "Seats: ask us";
export const bagsLine = (v: UaeVehicle, loc: UaeLocale = "en") =>
  loc === "ar" ? (v.bags != null ? `${v.bags} حقائب كبيرة` : "الأمتعة: اسألنا") : v.bags != null ? `${v.bags} large bags` : "Luggage: ask us";

/** The brief's per-vehicle WhatsApp text. */
export function vehicleWa(route: string, v: UaeVehicle, f: Fare, loc: UaeLocale = "en"): string {
  const p = fareText(f, loc);
  return loc === "ar"
    ? `السلام عليكم، أرغب في حجز ${route} بسيارة ${v.nameAr} (${p ?? "أرجو إرسال السعر"})`
    : `Hi, I want to book ${route} in ${v.name} (${p ?? "please quote"})`;
}

export function srcSetOf(img: FleetImage): string {
  return img.set.map((s) => `${s.src} ${s.w}w`).join(", ");
}
