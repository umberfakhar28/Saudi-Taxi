/**
 * The places the From/To search boxes suggest: city name/region and airport
 * names only (Dec 2026 performance pass).
 *
 * searchIndex.ts used to import allCities and AIRPORTS directly, which put
 * every city page's full data (cityData1–3, airportRoutesData) into the
 * browser bundle of every page with a search box, the homepage included.
 * This small copy is all the browser needs.
 *
 * Kept in step with the data: config/navigation.ts (server only) compares
 * these lists with allCities and AIRPORTS and fails the build if a city or
 * airport is added, renamed or removed there and not here.
 */

export const SEARCH_CITIES: { slug: string; city: string; region: string }[] = [
  { slug: "riyadh", city: "Riyadh", region: "Riyadh Province" },
  { slug: "jeddah", city: "Jeddah", region: "Makkah Province" },
  { slug: "makkah", city: "Makkah", region: "Makkah Province" },
  { slug: "madinah", city: "Madinah", region: "Madinah Province" },
  { slug: "dammam", city: "Dammam", region: "Eastern Province" },
  { slug: "khobar", city: "Khobar", region: "Eastern Province" },
  { slug: "jubail", city: "Jubail", region: "Eastern Province" },
  { slug: "taif", city: "Taif", region: "Makkah Province" },
  { slug: "abha", city: "Abha", region: "Asir Province" },
  { slug: "yanbu", city: "Yanbu", region: "Madinah Province" },
  { slug: "alula", city: "AlUla", region: "Madinah Province" },
  { slug: "neom", city: "NEOM", region: "Tabuk Province" },
  { slug: "tabuk", city: "Tabuk", region: "Tabuk Province" },
  { slug: "al-ahsa", city: "Al-Ahsa", region: "Eastern Province" },
  { slug: "dhahran", city: "Dhahran", region: "Eastern Province" },
  { slug: "khamis-mushait", city: "Khamis Mushait", region: "Asir Province" },
  { slug: "umluj", city: "Umluj", region: "Tabuk Province" },
];

export const SEARCH_AIRPORTS: { code: string; name: string; fullName: string; city: string }[] = [
  { code: "JED", name: "Jeddah Airport", fullName: "King Abdulaziz International Airport", city: "Jeddah" },
  { code: "MED", name: "Madinah Airport", fullName: "Prince Mohammad Bin Abdulaziz International Airport", city: "Madinah" },
  { code: "DMM", name: "Dammam Airport", fullName: "King Fahd International Airport", city: "Dammam" },
  { code: "RUH", name: "Riyadh Airport", fullName: "King Khalid International Airport", city: "Riyadh" },
  { code: "AHB", name: "Abha Airport", fullName: "Abha International Airport", city: "Abha" },
  { code: "TIF", name: "Taif Airport", fullName: "Taif Regional Airport", city: "Taif" },
  { code: "TUU", name: "Tabuk Airport", fullName: "Tabuk Regional Airport", city: "Tabuk" },
  { code: "YNB", name: "Yanbu Airport", fullName: "Yanbu Airport", city: "Yanbu" },
  { code: "ULH", name: "AlUla Airport", fullName: "AlUla Regional Airport", city: "AlUla" },
];
