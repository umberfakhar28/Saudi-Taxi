/**
 * Destination and pickup data for the UAE route pages (Dec 2026 brief:
 * 5 redesigned + 5 new routes). Each page shows the DROP-OFF city's
 * airports, sights and hotels; the pickup city appears only as chips.
 *
 * Names checked on 21 Dec 2026:
 * - Dropped: Burj Al Arab (closed for an 18-month restoration since
 *   15 Apr 2026, reopening reported for 2027) and Armani Hotel Dubai
 *   (closed for refurbishment since 1 Apr 2026, full reopening reported
 *   for 2027). Sources: Khaleej Times, The National, Gulf News.
 * - Added: Atlantis The Royal (already on the Riyadh → Dubai page).
 * - Abu Dhabi hotels: each on its own operator site or Visit Abu Dhabi.
 * - Global Village season 31: 14 Oct 2026 to May 2027 (Khaleej Times).
 * - Riyadh lists reuse the Doha → Riyadh page data (DR_PLACES,
 *   DR_HOTEL_GROUPS), Dammam / Khobar the Bahrain → Dammam page data
 *   (easternProvincePlaces), both checked 7 and 15 Dec 2026.
 * No opening hours, ticket prices or "24/7 border" claims.
 */

import { DR_HOTEL_GROUPS, DR_PLACES } from "@/lib/dohaRiyadh";
import { DAMMAM_HOTELS, DAMMAM_SIGHTS, KHOBAR_HOTELS, KHOBAR_SIGHTS, HOTEL_NOTE } from "@/lib/easternProvincePlaces";

export { HOTEL_NOTE };

export type UPlace = {
  name: string;
  line: string;
  /** Text the chip puts in the booking form. */
  fill: string;
  /** Short label: area for a hotel, kind for a sight. */
  tag?: string;
  /** Lucide icon key for sights. */
  icon?: SightIcon;
};

export type SightIcon =
  | "mosque" | "museum" | "palace" | "park" | "beach" | "tower" | "city" | "heritage" | "cliff" | "shopping" | "fair" | "road";

export type UAirport = { name: string; code: string; line: string; fill: string };

export type UCity = {
  key: "abu-dhabi" | "dubai" | "riyadh" | "eastern";
  name: string;
  /** For "Hotels in {city}" style headings. */
  short: string;
  airports: UAirport[];
  sights: UPlace[];
  hotels: UPlace[];
  /** Area chips (fill the drop-off). */
  areas: { name: string; fill: string }[];
  /** Destination page on the site, when one exists. */
  destinationHref?: string;
  /** One-line note shown with the hotels (e.g. dropped names). */
  hotelExtra?: string;
};

/* ── Abu Dhabi ─────────────────────────────────────────────── */

export const ABU_DHABI: UCity = {
  key: "abu-dhabi",
  name: "Abu Dhabi",
  short: "Abu Dhabi",
  destinationHref: "/destinations/abu-dhabi",
  airports: [
    { name: "Zayed International Airport", code: "AUH", line: "Abu Dhabi's main airport, on the mainland near Yas Island.", fill: "Zayed International Airport (AUH), Abu Dhabi" },
  ],
  sights: [
    { name: "Sheikh Zayed Grand Mosque", line: "The white-marble mosque, open to visitors; modest dress is required.", fill: "Sheikh Zayed Grand Mosque, Abu Dhabi", tag: "Mosque", icon: "mosque" },
    { name: "Louvre Abu Dhabi", line: "Art museum under a vast latticed dome in Saadiyat's cultural district.", fill: "Louvre Abu Dhabi, Saadiyat Island", tag: "Museum", icon: "museum" },
    { name: "Qasr Al Watan", line: "Presidential palace complex open to visitors, beside Emirates Palace.", fill: "Qasr Al Watan, Abu Dhabi", tag: "Palace", icon: "palace" },
    { name: "Yas Island", line: "Ferrari World, Warner Bros. World and Yas Waterworld side by side.", fill: "Yas Island, Abu Dhabi", tag: "Theme parks", icon: "fair" },
    { name: "Abu Dhabi Corniche", line: "Long waterfront of beaches, walking paths and parks.", fill: "Abu Dhabi Corniche", tag: "Waterfront", icon: "beach" },
    { name: "Saadiyat Island & beach", line: "Beach resorts and the island's cultural district.", fill: "Saadiyat Island, Abu Dhabi", tag: "Beach", icon: "beach" },
    { name: "Heritage Village", line: "Recreated traditional village on the Breakwater, facing the Corniche.", fill: "Heritage Village, Breakwater, Abu Dhabi", tag: "Heritage", icon: "heritage" },
    { name: "Al Ain (day trip)", line: "The inland oasis city near the Oman border, a full day out from Abu Dhabi.", fill: "Al Ain, UAE", tag: "Day trip", icon: "road" },
  ],
  hotels: [
    { name: "Emirates Palace Mandarin Oriental", line: "Palace hotel at the western end of the Corniche.", fill: "Emirates Palace Mandarin Oriental, Abu Dhabi", tag: "Corniche West" },
    { name: "Conrad Abu Dhabi Etihad Towers", line: "Tower hotel on Corniche Road West.", fill: "Conrad Abu Dhabi Etihad Towers", tag: "Corniche" },
    { name: "The St. Regis Saadiyat Island Resort", line: "Beach resort on Saadiyat.", fill: "The St. Regis Saadiyat Island Resort, Abu Dhabi", tag: "Saadiyat" },
    { name: "Jumeirah at Saadiyat Island Resort", line: "Beach resort on Saadiyat Island East.", fill: "Jumeirah at Saadiyat Island Resort, Abu Dhabi", tag: "Saadiyat" },
    { name: "W Abu Dhabi – Yas Island", line: "Hotel at Yas Marina, by the circuit.", fill: "W Abu Dhabi – Yas Island", tag: "Yas Island" },
    { name: "Rosewood Abu Dhabi", line: "Tower hotel on Al Maryah Island, by The Galleria.", fill: "Rosewood Abu Dhabi, Al Maryah Island", tag: "Al Maryah" },
  ],
  areas: [
    { name: "Corniche", fill: "Corniche, Abu Dhabi" },
    { name: "Al Maryah Island", fill: "Al Maryah Island, Abu Dhabi" },
    { name: "Saadiyat", fill: "Saadiyat Island, Abu Dhabi" },
    { name: "Yas Island", fill: "Yas Island, Abu Dhabi" },
    { name: "Khalifa City", fill: "Khalifa City, Abu Dhabi" },
  ],
};

/* ── Dubai ─────────────────────────────────────────────────── */

export const DUBAI: UCity = {
  key: "dubai",
  name: "Dubai",
  short: "Dubai",
  destinationHref: "/destinations/dubai",
  airports: [
    { name: "Dubai International", code: "DXB", line: "The main airport, by Deira and Garhoud: Terminals 1, 2 and 3.", fill: "Dubai International Airport (DXB)" },
    { name: "Al Maktoum International", code: "DWC", line: "Dubai South, on the Abu Dhabi side of the city.", fill: "Al Maktoum International Airport (DWC), Dubai South" },
  ],
  sights: [
    { name: "Burj Khalifa & Dubai Mall", line: "The tallest tower and the mall at its foot, in Downtown.", fill: "Dubai Mall, Downtown Dubai", tag: "Downtown", icon: "tower" },
    { name: "Dubai Marina & JBR", line: "Waterfront towers, the marina walk and The Beach at JBR.", fill: "Dubai Marina", tag: "Waterfront", icon: "beach" },
    { name: "Palm Jumeirah", line: "The palm-shaped island of resorts and beach clubs.", fill: "Palm Jumeirah, Dubai", tag: "Island", icon: "beach" },
    { name: "Museum of the Future", line: "The torus-shaped museum on Sheikh Zayed Road.", fill: "Museum of the Future, Dubai", tag: "Museum", icon: "museum" },
    { name: "Dubai Frame", line: "A giant picture frame in Zabeel Park with views old and new.", fill: "Dubai Frame, Zabeel Park", tag: "Landmark", icon: "tower" },
    { name: "Al Fahidi & the Old Souks", line: "Old Dubai by the creek: wind towers, abra boats, gold and spice souks.", fill: "Al Fahidi Historical Neighbourhood, Dubai", tag: "Old Dubai", icon: "heritage" },
    { name: "Global Village (seasonal)", line: "Season 31 runs from 14 October 2026 into May 2027.", fill: "Global Village, Dubai", tag: "Seasonal", icon: "fair" },
    { name: "Expo City Dubai", line: "The former Expo 2020 site, now a city district with attractions.", fill: "Expo City Dubai", tag: "District", icon: "city" },
  ],
  hotels: [
    { name: "Atlantis The Palm", line: "Resort at the tip of Palm Jumeirah.", fill: "Atlantis The Palm, Dubai", tag: "Palm Jumeirah" },
    { name: "Atlantis The Royal", line: "Resort on the crescent of Palm Jumeirah.", fill: "Atlantis The Royal, Dubai", tag: "Palm Jumeirah" },
    { name: "Address Downtown", line: "Tower hotel by Dubai Mall and the fountain.", fill: "Address Downtown, Dubai", tag: "Downtown" },
    { name: "Jumeirah Beach Hotel", line: "Wave-shaped beach hotel on Jumeirah Road.", fill: "Jumeirah Beach Hotel, Dubai", tag: "Jumeirah" },
  ],
  areas: [
    { name: "Business Bay hotels", fill: "Business Bay, Dubai" },
    { name: "Downtown hotels", fill: "Downtown Dubai" },
    { name: "Deira hotels", fill: "Deira, Dubai" },
    { name: "Marina hotels", fill: "Dubai Marina" },
  ],
  hotelExtra: "Burj Al Arab and Armani Hotel Dubai are closed for renovation until 2027, so they are not listed.",
};

/* ── Riyadh (reuses the Doha → Riyadh page data) ───────────── */

const RIYADH_SIGHT_IDS: { id: string; icon: SightIcon; tag: string }[] = [
  { id: "diriyah", icon: "heritage", tag: "UNESCO" },
  { id: "boulevard", icon: "city", tag: "Entertainment" },
  { id: "sky-bridge", icon: "tower", tag: "Views" },
  { id: "masmak", icon: "palace", tag: "History" },
  { id: "national-museum", icon: "museum", tag: "Museum" },
  { id: "edge", icon: "cliff", tag: "Day trip" },
];

const RIYADH_HOTEL_IDS = ["ritz", "four-seasons", "fairmont", "mandarin"];

const drHotels = DR_HOTEL_GROUPS.flatMap((g) => g.hotels);

export const RIYADH: UCity = {
  key: "riyadh",
  name: "Riyadh",
  short: "Riyadh",
  airports: [
    { name: "King Khalid International Airport", code: "RUH", line: "North of the city; Terminals 1 to 5.", fill: "King Khalid International Airport (RUH), Riyadh" },
  ],
  sights: [
    ...RIYADH_SIGHT_IDS.map(({ id, icon, tag }) => {
      const p = DR_PLACES.find((x) => x.id === id);
      if (!p) throw new Error(`uae/places: no Riyadh place "${id}"`);
      return { name: p.name.en, line: p.text.en, fill: p.fillTo.en, icon, tag };
    }),
    { name: "Via Riyadh", line: "Low-rise quarter of restaurants, shops and a cinema near the Diplomatic Quarter.", fill: "Via Riyadh", icon: "shopping", tag: "Dining" },
  ],
  hotels: RIYADH_HOTEL_IDS.map((id) => {
    const h = drHotels.find((x) => x.id === id);
    if (!h) throw new Error(`uae/places: no Riyadh hotel "${id}"`);
    return { name: h.name.en, line: h.area.en, fill: `${h.name.en}`, tag: h.area.en.split(",")[0] };
  }),
  areas: [
    { name: "Olaya", fill: "Olaya, Riyadh" },
    { name: "KAFD", fill: "King Abdullah Financial District (KAFD), Riyadh" },
    { name: "Diplomatic Quarter", fill: "Diplomatic Quarter, Riyadh" },
    { name: "Diriyah", fill: "Diriyah, Riyadh" },
  ],
};

/* ── Dammam & Al Khobar (reuses the Bahrain → Dammam page data) ── */

const tagSights = (xs: typeof DAMMAM_SIGHTS, tag: string, icons: SightIcon[]): UPlace[] =>
  xs.map((p, i) => ({ ...p, tag, icon: icons[i] ?? "park" }));

export const EASTERN: UCity = {
  key: "eastern",
  name: "Dammam & Al Khobar",
  short: "Dammam & Khobar",
  airports: [
    { name: "King Fahd International Airport", code: "DMM", line: "North-west of Dammam, serving Dammam, Al Khobar and Dhahran.", fill: "King Fahd International Airport (DMM), Dammam" },
  ],
  sights: [
    ...tagSights(DAMMAM_SIGHTS, "Dammam", ["beach", "park", "heritage", "park", "beach", "museum"]),
    ...tagSights(KHOBAR_SIGHTS, "Al Khobar", ["beach", "tower", "beach", "museum", "shopping"]),
  ],
  hotels: [
    ...DAMMAM_HOTELS.map((h) => ({ ...h, tag: "Dammam" })),
    ...KHOBAR_HOTELS.map((h) => ({ ...h, tag: "Al Khobar" })),
  ],
  areas: [
    { name: "Dammam", fill: "Dammam" },
    { name: "Al Khobar", fill: "Al Khobar" },
    { name: "Dhahran", fill: "Dhahran" },
    { name: "Qatif", fill: "Qatif" },
  ],
};

/* ── Pickup chips (origin city only) ───────────────────────── */

export type Pickup = { name: string; fill: string; airport?: boolean };

export const PICKUPS: Record<string, Pickup[]> = {
  doha: [
    { name: "West Bay", fill: "West Bay, Doha" },
    { name: "The Pearl", fill: "The Pearl, Doha" },
    { name: "Lusail", fill: "Lusail, Qatar" },
    { name: "Hamad International Airport", fill: "Hamad International Airport (DOH), Doha", airport: true },
  ],
  "al-ahsa": [
    { name: "Hofuf", fill: "Hofuf, Al-Ahsa" },
    { name: "Mubarraz", fill: "Mubarraz, Al-Ahsa" },
    { name: "InterContinental Al Ahsa", fill: "InterContinental Al Ahsa, Hofuf" },
  ],
  riyadh: [
    { name: "King Khalid Airport (RUH)", fill: "King Khalid International Airport (RUH), Riyadh", airport: true },
    { name: "Olaya", fill: "Olaya, Riyadh" },
    { name: "KAFD", fill: "King Abdullah Financial District (KAFD), Riyadh" },
  ],
  "abu-dhabi": [
    { name: "Zayed Airport (AUH)", fill: "Zayed International Airport (AUH), Abu Dhabi", airport: true },
    { name: "Corniche", fill: "Corniche, Abu Dhabi" },
    { name: "Yas Island", fill: "Yas Island, Abu Dhabi" },
  ],
  dubai: [
    { name: "Dubai Airport (DXB)", fill: "Dubai International Airport (DXB)", airport: true },
    { name: "Downtown", fill: "Downtown Dubai" },
    { name: "Dubai Marina", fill: "Dubai Marina" },
    { name: "Deira", fill: "Deira, Dubai" },
  ],
  dammam: [
    { name: "Dammam", fill: "Dammam" },
    { name: "Al Khobar", fill: "Al Khobar" },
    { name: "Dhahran", fill: "Dhahran" },
    { name: "Dammam Airport (DMM)", fill: "King Fahd International Airport (DMM), Dammam", airport: true },
  ],
};
