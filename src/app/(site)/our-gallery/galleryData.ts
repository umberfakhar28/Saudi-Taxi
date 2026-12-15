/**
 * /our-gallery albums (Dec 2026). Every photo is a file already on the site;
 * every card links to the page it belongs to.
 *
 * `real: true` marks photos of our own cars (number plates blurred). The
 * other photos are the destination, route and city images the site already
 * uses; they are not presented as photos of our trips.
 *
 * `src` is the grid size (≈800px or smaller), `full` the largest file, for
 * the lightbox.
 */

export interface GalleryPhoto {
  src: string;
  full: string;
  title: string;
  caption: string;
  href: string;
  linkLabel: string;
  real?: boolean;
  position?: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  intro: string;
  cover: string;
  photos: GalleryPhoto[];
}

const F = "/images/fleet/";
const car = (file: string, title: string, caption: string, sizes: "800" | "400" | "full" = "800", position?: string): GalleryPhoto => ({
  src: sizes === "full" ? `${F}${file}.webp` : `${F}${file}-${sizes}.webp`,
  full: `${F}${file}.webp`,
  title, caption, href: "/fleet", linkLabel: "See the fleet", real: true, position,
});
const pic = (src: string, full: string, title: string, caption: string, href: string, linkLabel: string, position?: string): GalleryPhoto =>
  ({ src, full, title, caption, href, linkLabel, position });

export const ALBUMS: GalleryAlbum[] = [
  {
    id: "our-cars",
    title: "Our cars",
    intro: "Real photos of cars from our fleet, from city sedans to big SUVs, vans and buses. Number plates are blurred.",
    cover: `${F}chevrolet-tahoe-gmc-yukon-lineup-800.webp`,
    photos: [
      car("chevrolet-tahoe-gmc-yukon-lineup", "Tahoe and Yukon line-up", "Full-size SUVs ready for a group transfer"),
      car("chevrolet-suburban-exterior", "Chevrolet Suburban", "Full-size SUV for families and long trips"),
      car("gmc-yukon-xl-exterior", "GMC Yukon XL", "Extra luggage room for cross-border trips"),
      car("gmc-yukon-exterior-rear", "GMC Yukon", "Premium SUV, black"),
      car("premium-suvs-lineup-night", "Premium SUVs", "SUVs lined up for an evening job", "800", "center 65%"),
      car("ford-expedition-exterior", "Ford Expedition", "Large SUV for families"),
      car("toyota-land-cruiser-prado-exterior-riyadh-to-kuwait", "Toyota Land Cruiser Prado", "Mid-size SUV for the Kuwait road"),
      car("chevrolet-suburban-exterior-rear", "Chevrolet Suburban, rear", "Big boot for suitcases"),
      car("lexus-ls-exterior", "Lexus LS", "Executive sedan"),
      car("lexus-es-exterior", "Lexus ES", "Business sedan"),
      car("ford-taurus-exterior", "Ford Taurus", "Comfortable sedan for intercity trips"),
      car("hyundai-sonata-exterior", "Hyundai Sonata", "Sedan, white"),
      car("toyota-camry-exterior", "Toyota Camry", "Our everyday sedan"),
      car("toyota-corolla-exterior", "Toyota Corolla", "Compact sedan"),
      car("kia-k5-exterior-kuwait-to-khafji", "Kia K5", "Sedan used on the Kuwait to Khafji route", "full"),
      car("kia-sportage-exterior", "Kia Sportage", "Compact SUV"),
      car("chery-tiggo-exterior", "Chery Tiggo", "Compact SUV"),
      car("toyota-veloz-exterior", "Toyota Veloz", "Family car with seven seats"),
      car("suzuki-ertiga-exterior", "Suzuki Ertiga", "Family car with seven seats", "full"),
      car("family-mpv-exterior-night", "Family MPV", "Sliding doors and room for the family"),
      car("hyundai-staria-exterior", "Hyundai Staria", "Modern van for families and small groups", "full"),
      car("force-urbania-exterior-qatar-to-riyadh", "Force Urbania", "Van for groups on the Qatar road"),
      car("toyota-coaster-exterior", "Toyota Coaster", "Minibus for larger groups"),
    ],
  },
  {
    id: "borders-and-roads",
    title: "Borders and roads",
    intro: "The crossings and highways our drivers know well: King Fahd Causeway, Salwa, Al Khafji and the long desert roads.",
    cover: "/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway-768.webp",
    photos: [
      pic("/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp", "/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp", "King Fahd Causeway", "The bridge between Saudi Arabia and Bahrain", "/riyadh-to-bahrain-taxi-service", "Riyadh to Bahrain"),
      pic("/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-800.webp", "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp", "Causeway at sunset", "Bahrain to Dammam, door to door", "/bahrain-to-dammam-taxi-service", "Bahrain to Dammam"),
      pic("/images/routes/dammam-to-bahrain/dammam-to-bahrain-taxi-king-fahd-causeway-768.webp", "/images/routes/dammam-to-bahrain/dammam-to-bahrain-taxi-king-fahd-causeway.webp", "Dammam to Bahrain", "Heading for the causeway", "/dammam-to-bahrain-taxi-service", "Dammam to Bahrain"),
      pic("/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp", "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp", "Salwa border", "The Saudi–Qatar crossing", "/qatar-to-dammam-taxi-service", "Qatar to Dammam"),
      pic("/images/home/routes/riyadh-to-qatar-route-600.webp", "/images/home/routes/riyadh-to-qatar-route.webp", "Road to Doha", "Riyadh to Doha by private car", "/riyadh-to-qatar-taxi-service", "Riyadh to Doha"),
      pic("/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp", "/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp", "Al Khafji – Nuwaiseeb", "The coastal crossing into Kuwait", "/riyadh-to-kuwait-taxi-service", "Riyadh to Kuwait"),
      pic("/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-768.webp", "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road.webp", "Riyadh to Kuwait by road", "Kuwait City towers at the end of the drive", "/riyadh-to-kuwait-taxi-service", "Riyadh to Kuwait"),
      pic("/images/home/routes/khafji-to-kuwait-route-600.webp", "/images/home/routes/khafji-to-kuwait-route.webp", "Khafji to Kuwait", "A short hop over the border", "/khafji-to-kuwait-taxi-service", "Khafji to Kuwait"),
      pic("/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway-800.webp", "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp", "Into Dubai", "The last stretch of the Riyadh to Dubai drive", "/riyadh-to-dubai-taxi-service", "Riyadh to Dubai"),
      pic("/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway-768.webp", "/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway.webp", "Desert road", "Eastern Province, on the way to the coast", "/riyadh-to-bahrain-taxi-service", "Riyadh to Bahrain"),
      pic("/images/routes/jubail-to-bahrain/jubail-to-bahrain-taxi-768.webp", "/images/routes/jubail-to-bahrain/jubail-to-bahrain-taxi.webp", "Jubail to Bahrain", "The coast road from Jubail", "/jubail-to-bahrain-taxi-service", "Jubail to Bahrain"),
      pic("/images/home/routes/riyadh-to-kuwait-route-600.webp", "/images/home/routes/riyadh-to-kuwait-route.webp", "Open desert highway", "Long, straight Saudi roads", "/routes", "All routes"),
    ],
  },
  {
    id: "gcc-cities",
    title: "GCC cities",
    intro: "Where our cross-border trips end: Doha, Dubai, Abu Dhabi, Kuwait City, Manama and more.",
    cover: "/destinations/doha-corniche-skyline.webp",
    photos: [
      pic("/destinations/doha-corniche-skyline.webp", "/destinations/doha-corniche-skyline.webp", "Doha, Qatar", "The Corniche skyline at dusk", "/destinations/doha", "Doha guide"),
      pic("/destinations/dubai-skyline-burj-khalifa.webp", "/destinations/dubai-skyline-burj-khalifa.webp", "Dubai, UAE", "Burj Khalifa and Downtown", "/destinations/dubai", "Dubai guide"),
      pic("/images/routes/riyadh-to-dubai/riyadh-to-dubai-hero.webp", "/images/routes/riyadh-to-dubai/riyadh-to-dubai-hero.webp", "Arriving in Dubai", "Door to door from Riyadh", "/riyadh-to-dubai-taxi-service", "Riyadh to Dubai"),
      pic("/destinations/abu-dhabi-louvre.webp", "/destinations/abu-dhabi-louvre.webp", "Abu Dhabi, UAE", "Louvre Abu Dhabi on Saadiyat Island", "/destinations/abu-dhabi", "Abu Dhabi guide"),
      pic("/destinations/kuwait-city-towers-skyline-800.webp", "/destinations/kuwait-city-towers-skyline-1200.webp", "Kuwait City", "The Kuwait Towers at sunset", "/destinations/kuwait-city", "Kuwait City guide"),
      pic("/destinations/manama-skyline-world-trade-center.webp", "/destinations/manama-skyline-world-trade-center.webp", "Manama, Bahrain", "Bahrain World Trade Center", "/destinations/manama", "Manama guide"),
      pic("/destinations/sharjah-waterfront-mosque.webp", "/destinations/sharjah-waterfront-mosque.webp", "Sharjah, UAE", "The waterfront and its mosque", "/destinations/sharjah", "Sharjah guide"),
      pic("/destinations/muscat-mutrah-corniche.webp", "/destinations/muscat-mutrah-corniche.webp", "Muscat, Oman", "Mutrah Corniche and the mountains", "/destinations/muscat", "Muscat guide"),
    ],
  },
  {
    id: "saudi-cities",
    title: "Saudi cities",
    intro: "Riyadh, where we started, and the cities we drive between across the Kingdom.",
    cover: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
    photos: [
      pic("/images/doha-to-riyadh/kingdom-centre-riyadh.webp", "/images/doha-to-riyadh/kingdom-centre-riyadh.webp", "Riyadh", "Kingdom Centre, where it all started", "/services/riyadh", "Car with driver in Riyadh"),
      pic("/images/doha-to-riyadh/boulevard-city-riyadh.webp", "/images/doha-to-riyadh/boulevard-city-riyadh.webp", "Boulevard City, Riyadh", "Evenings out in the capital", "/services/riyadh", "Car with driver in Riyadh"),
      pic("/destinations/riyadh-skyline-night.webp", "/destinations/riyadh-skyline-night.webp", "Riyadh at night", "The skyline after dark", "/riyadh-airport-taxi-service", "Riyadh airport transfers"),
      pic("/destinations/jeddah-corniche-skyline.webp", "/destinations/jeddah-corniche-skyline.webp", "Jeddah", "The Corniche and King Fahd's Fountain", "/services/jeddah", "Car with driver in Jeddah"),
      pic("/destinations/dammam-eastern-province-skyline.webp", "/destinations/dammam-eastern-province-skyline.webp", "Dammam", "The Eastern Province coast", "/services/dammam", "Car with driver in Dammam"),
      pic("/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp", "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-1200.webp", "Al Khobar", "The Water Tower and the promenade", "/services/khobar", "Car with driver in Al Khobar"),
      pic("/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-800.webp", "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp", "Al-Ahsa", "Palm oasis and heritage", "/services/al-ahsa", "Car with driver in Al-Ahsa", "center 70%"),
      pic("/images/jubail/jubail-coastal-road-industrial-skyline-800.webp", "/images/jubail/jubail-coastal-road-industrial-skyline-1200.webp", "Jubail", "The coast road", "/services/jubail", "Car with driver in Jubail"),
      pic("/destinations/taif-mountain-city-view.webp", "/destinations/taif-mountain-city-view.webp", "Taif", "The mountain road above Makkah", "/services/taif", "Car with driver in Taif"),
      pic("/destinations/abha-asir-mountains-view.webp", "/destinations/abha-asir-mountains-view.webp", "Abha", "The green Asir mountains", "/services/abha", "Car with driver in Abha"),
    ],
  },
  {
    id: "makkah-madinah",
    title: "Makkah and Madinah",
    intro: "Umrah and Ziyarat trips between Jeddah, Makkah, Madinah and Taif, with help at every stop.",
    cover: "/images/images-gulf/madinah-attractions.webp",
    photos: [
      pic("/images/images-gulf/makkah-attractions.webp", "/images/images-gulf/makkah-attractions.webp", "Makkah", "The Holy City and the Clock Tower", "/services/makkah", "Car with driver in Makkah"),
      pic("/images/distance/makkah.webp", "/images/distance/makkah.webp", "Masjid al-Haram", "The Grand Mosque", "/jeddah-to-makkah-taxi-service", "Jeddah to Makkah"),
      pic("/images/images-gulf/madinah-attractions.webp", "/images/images-gulf/madinah-attractions.webp", "Madinah", "Al-Masjid an-Nabawi", "/services/madinah", "Car with driver in Madinah"),
      pic("/images/distance/madinah.webp", "/images/distance/madinah.webp", "The Green Dome", "Al-Masjid an-Nabawi at sunrise", "/makkah-to-madinah-taxi-service", "Makkah to Madinah"),
      pic("/images/home/routes/makkah-to-madinah-route-600.webp", "/images/home/routes/makkah-to-madinah-route.webp", "On the road to Madinah", "Dates and Arabic coffee on the way", "/makkah-to-madinah-taxi-service", "Makkah to Madinah"),
      pic("/images/home/routes/jeddah-to-makkah-route-600.webp", "/images/home/routes/jeddah-to-makkah-route.webp", "Jeddah to Makkah", "The Clock Tower comes into view", "/jeddah-to-makkah-taxi-service", "Jeddah to Makkah"),
      pic("/images/home/routes/madinah-airport-taxi-600.webp", "/images/home/routes/madinah-airport-taxi.webp", "Madinah airport pickup", "Met at the terminal", "/madina-airport-taxi-service", "Madinah airport transfers"),
      pic("/images/private-chauffeur-luggage-assistance-madinah.webp", "/images/private-chauffeur-luggage-assistance-madinah.webp", "Help with the bags", "Door to door for pilgrims", "/umrah-taxi-services", "Umrah transport"),
    ],
  },
];
