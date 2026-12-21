/**
 * The three cars on the UAE routes (owner brief, Dec 2026): Suzuki Ertiga
 * (budget MPV), GMC Yukon and Chevrolet Suburban (premium SUVs). Seats,
 * bags and photos come from SHOWCASE (lib/fleetShowcase, the owner's own
 * photos with plates blurred); the Ertiga has no bag figure there, so the
 * card says "ask us" instead of guessing.
 */

import { SHOWCASE, type FleetImage } from "@/lib/fleetShowcase";
import type { Fare, VehicleKey } from "./types";

export type UaeVehicle = {
  key: VehicleKey;
  slug: string;
  name: string;
  cls: string;
  badge: "Budget friendly" | "Premium service";
  line: string;
  seats: number | null;
  bags: number | null;
  image: FleetImage;
};

const SPEC: { key: VehicleKey; slug: string; cls: string; badge: UaeVehicle["badge"]; line: string }[] = [
  { key: "ertiga", slug: "suzuki-ertiga", cls: "MPV", badge: "Budget friendly", line: "The lowest fare per car on this road, for small families and groups." },
  { key: "yukon", slug: "gmc-yukon", cls: "Premium SUV", badge: "Premium service", line: "Full-size SUV with room for six and their bags on a long day." },
  { key: "suburban", slug: "chevrolet-suburban", cls: "Premium SUV", badge: "Premium service", line: "The long SUV, with the most room for suitcases behind the third row." },
];

export const UAE_VEHICLES: UaeVehicle[] = SPEC.map((s) => {
  const v = SHOWCASE.find((x) => x.slug === s.slug);
  if (!v) throw new Error(`uae/fleet: no showcase vehicle "${s.slug}"`);
  return { ...s, name: v.name.en, seats: v.seats, bags: v.bags, image: v.images[0] };
});

export const vehicle = (k: VehicleKey) => UAE_VEHICLES.find((v) => v.key === k)!;

/** "2,200 SAR", "from 2,500 SAR" or null. */
export function fareText(f: Fare): string | null {
  if (!f) return null;
  const n = `${f.amount.toLocaleString("en-US")} SAR`;
  return f.from ? `from ${n}` : n;
}

export const seatsLine = (v: UaeVehicle) => (v.seats ? `Up to ${v.seats} passengers` : "Seats: ask us");
export const bagsLine = (v: UaeVehicle) => (v.bags != null ? `${v.bags} large bags` : "Luggage: ask us");

/** The brief's per-vehicle WhatsApp text. */
export function vehicleWa(route: string, v: UaeVehicle, f: Fare): string {
  const p = fareText(f);
  return `Hi, I want to book ${route} in ${v.name} (${p ?? "please quote"})`;
}

export function srcSetOf(img: FleetImage): string {
  return img.set.map((s) => `${s.src} ${s.w}w`).join(", ");
}
