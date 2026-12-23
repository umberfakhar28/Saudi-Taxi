/**
 * Doha → Riyadh money page (redesign brief, 7 Dec 2026): the stops, the
 * NADEC ↔ Doha route, the KKIA figures, hotels, places and FAQ for
 * /qatar-to-riyadh-taxi-service and its Arabic twin. Copy: dohaRiyadhCopy.ts.
 *
 * PRICES: the vehicles and their fares are RD_VEHICLES from riyadhDoha.ts
 * (owner, 4 Dec 2026: "the same prices apply Doha → Riyadh"). The NADEC
 * rate (1,200 SAR, Suzuki Ertiga) is the owner's figure from the brief and
 * is shown only in the NADEC section.
 *
 * DISTANCES (OSRM / OpenStreetMap routing, 7 Dec 2026, driving times
 * without border queues):
 *   central Doha → Abu Samra 98 km / 1.2 h; Abu Samra → Salwa 13 km;
 *   Salwa → Hofuf 151 km / 1.6 h; Hofuf → central Riyadh 325 km / 3.7 h;
 *   central Doha → central Riyadh 584 km / 6.5 h (the site says ~580 km);
 *   Hamad International Airport (DOH) → Al Murabba, Riyadh 595 km / 6.7 h
 *   (593 km / 6.7 h the other way);
 *   central Doha → King Khalid International Airport (RUH) 578 km / 6.5 h;
 *   DOH → RUH 589 km / 6.7 h.
 * Border: 30–60 min for both posts off-peak (as on the Riyadh → Doha page),
 * longer at weekends, holidays and big events.
 *
 * NADEC: the head office address in the brief (Imam Abdullah Bin Faisal Bin
 * Turki Rd, Al Murabba, Riyadh 12628) matches one public listing; another
 * gives Prince Abdulrahman Bin Abdulaziz Rd, also Al Murabba. The page says
 * "head office area, Al Murabba" (open question to the owner). Name in text
 * only: no logo, colours or images, no partnership claim.
 *
 * FACTS (checked 7 Dec 2026): Saudi visas through the official KSA Visa
 * platform (ksavisa.sa); GCC residents of any profession can apply for the
 * tourist eVisa; GCC citizens enter with a national ID. At-Turaif: UNESCO
 * World Heritage Site since 2010. Edge of the World: Visit Saudi listed it
 * as temporarily closed; the last stretch is an unpaved track, so we only
 * drive to a tour meeting point in Riyadh. Kimpton KAFD Riyadh opened Aug
 * 2025. Hotel areas from the hotels' own and public listings; no photos,
 * prices, ratings or partnership claims.
 */
import type { MapStop } from "@/components/RouteMap";
import type { Lang } from "./riyadhDoha";

type T = { en: string; ar: string };

export const DR_PATH = "/qatar-to-riyadh-taxi-service";

/* ── The road: Doha → Riyadh ────────────────────────────────── */

export type DrStop = { id: string; name: T; leg: T | null; text: T };

export const DR_STOPS: DrStop[] = [
  {
    id: "doha",
    name: { en: "Doha", ar: "الدوحة" },
    leg: null,
    text: {
      en: "Pickup at any Doha address or at Hamad International Airport (DOH). Bags in the boot, documents in hand, and you head south-west on Salwa Road.",
      ar: "الانطلاق من أي عنوان في الدوحة أو من مطار حمد الدولي. الأمتعة في السيارة والمستندات في يدك، ثم الاتجاه جنوب غرب على طريق سلوى.",
    },
  },
  {
    id: "abusamra",
    name: { en: "Abu Samra (Qatar exit)", ar: "أبو سمرة (الخروج من قطر)" },
    leg: { en: "~98 km · about 1 hr 10 min", ar: "نحو 98 كم · قرابة ساعة و10 دقائق" },
    text: {
      en: "Qatari exit control. You show your passport or GCC ID at the window; your driver presents the car's papers.",
      ar: "إجراءات المغادرة القطرية. تُبرز جوازك أو هويتك الخليجية عند النافذة، ويقدّم السائق أوراق السيارة.",
    },
  },
  {
    id: "salwa",
    name: { en: "Salwa (Saudi entry)", ar: "سلوى (الدخول إلى السعودية)" },
    leg: { en: "~13 km · a few minutes", ar: "نحو 13 كم · دقائق معدودة" },
    text: {
      en: "Saudi passport control (your visa or GCC ID) and the vehicle's customs check. Both posts usually take 30–60 minutes off-peak.",
      ar: "الجوازات السعودية (تأشيرتك أو هويتك الخليجية) وتفتيش جمارك السيارة. يستغرق المنفذان عادةً 30 إلى 60 دقيقة خارج أوقات الذروة.",
    },
  },
  {
    id: "ahsa",
    name: { en: "Al-Ahsa (Hofuf)", ar: "الأحساء (الهفوف)" },
    leg: { en: "~150 km · about 1 hr 40 min", ar: "نحو 150 كم · قرابة ساعة و40 دقيقة" },
    text: {
      en: "The usual break in the palm oasis: prayer, coffee, a meal and fuel before the long run west.",
      ar: "الاستراحة المعتادة في واحة النخيل: صلاة وقهوة ووجبة ووقود قبل الطريق الطويل غرباً.",
    },
  },
  {
    id: "riyadh",
    name: { en: "Riyadh", ar: "الرياض" },
    leg: { en: "~325 km · about 3 hr 40 min", ar: "نحو 325 كم · قرابة 3 ساعات و40 دقيقة" },
    text: {
      en: "Straight to your hotel, home or office, the NADEC area in Al Murabba, or King Khalid International Airport (RUH).",
      ar: "مباشرة إلى فندقك أو منزلك أو مكتبك، أو منطقة نادك في المربع، أو مطار الملك خالد الدولي.",
    },
  },
];

/* ── Maps (RouteMap's 1000 × 440 box: x = 40 + (lon − 46) × 150,
      y = 30 + (26.6 − lat) × 165). Paths run in driving order. ─── */

const DOHA = { x: 870, y: 246 };
const DOH = { x: 882, y: 252 };
const BORDER = { x: 756, y: 337 };
const AHSA = { x: 578, y: 231 };
const RIYADH = { x: 142, y: 342 };
const NADEC = { x: 147, y: 352 };
const KKIA = { x: 145, y: 301 };

export const DR_MAP_ROUTE = "M870 246 C830 300 790 330 756 337 C700 300 650 228 578 231 C440 236 300 300 142 342";
export const NADEC_MAP_ROUTE = "M147 352 C300 305 440 236 578 231 C650 228 700 300 756 337 C790 330 835 305 882 252";
export const KKIA_MAP_ROUTE = "M870 246 C830 300 790 330 756 337 C700 300 650 228 578 231 C440 236 290 270 145 301";

export function drMapStops(lang: Lang): MapStop[] {
  const ar = lang === "ar";
  return [
    { key: "doha", ...DOHA, lx: 18, ly: 5, anchor: "start", name: ar ? "الدوحة" : "Doha" },
    { key: "border", ...BORDER, lx: 0, ly: 32, anchor: "middle", name: ar ? "أبو سمرة · سلوى" : "Abu Samra · Salwa" },
    { key: "ahsa", ...AHSA, lx: 0, ly: -18, anchor: "middle", name: ar ? "الأحساء" : "Al-Ahsa" },
    { key: "riyadh", ...RIYADH, lx: 0, ly: 30, anchor: "middle", name: ar ? "الرياض" : "Riyadh" },
  ];
}

export function nadecMapStops(lang: Lang): MapStop[] {
  const ar = lang === "ar";
  return [
    { key: "nadec", ...NADEC, lx: -20, ly: 28, anchor: "start", name: ar ? "نادك" : "NADEC" },
    { key: "ahsa", ...AHSA, lx: 0, ly: -18, anchor: "middle", name: ar ? "الأحساء" : "Al-Ahsa" },
    { key: "border", ...BORDER, lx: 0, ly: 32, anchor: "middle", name: ar ? "سلوى · أبو سمرة" : "Salwa · Abu Samra" },
    { key: "doh", ...DOH, lx: 14, ly: -24, anchor: "end", name: ar ? "مطار حمد" : "Hamad Airport" },
  ];
}

export function kkiaMapStops(lang: Lang): MapStop[] {
  const ar = lang === "ar";
  return [
    { key: "doha", ...DOHA, lx: 18, ly: 5, anchor: "start", name: ar ? "الدوحة" : "Doha" },
    { key: "border", ...BORDER, lx: 0, ly: 32, anchor: "middle", name: ar ? "أبو سمرة · سلوى" : "Abu Samra · Salwa" },
    { key: "ahsa", ...AHSA, lx: 0, ly: -18, anchor: "middle", name: ar ? "الأحساء" : "Al-Ahsa" },
    { key: "kkia", ...KKIA, lx: -10, ly: 38, anchor: "start", name: ar ? "مطار الملك خالد (RUH)" : "King Khalid Airport (RUH)" },
  ];
}

/** Google Maps directions links: plain URLs, no API key. */
const gmaps = (origin: string, destination: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
export const NADEC_GMAPS = gmaps("Al Murabba, Riyadh 12628, Saudi Arabia", "Hamad International Airport, Doha, Qatar");
export const KKIA_GMAPS = gmaps("Doha, Qatar", "King Khalid International Airport, Riyadh, Saudi Arabia");
export const ROUTE_GMAPS = gmaps("Doha, Qatar", "Riyadh, Saudi Arabia");

/* ── NADEC ↔ Doha ───────────────────────────────────────────── */

export const NADEC_PRICE = 1200;
export const NADEC_VEHICLE = "suzuki-ertiga";
/** What "Select in form" puts in From / To (and the reverse link). */
export const NADEC_FILL: Record<Lang, { nadec: string; doh: string }> = {
  en: { nadec: "NADEC head office area, Al Murabba, Riyadh", doh: "Hamad International Airport (DOH)" },
  ar: { nadec: "منطقة المقر الرئيسي لنادك، حي المربع، الرياض", doh: "مطار حمد الدولي (DOH)" },
};

/* ── Places the booking form suggests on this page ─────────── */

export function drExtraPlaces(lang: Lang) {
  const ar = lang === "ar";
  return [
    { id: "dr-doha", label: ar ? "الدوحة" : "Doha", sublabel: ar ? "قطر" : "Qatar", type: "city" as const, value: ar ? "الدوحة" : "Doha", searchTerms: ["Doha", "الدوحة", "Qatar", "قطر"] },
    { id: "dr-doh", label: NADEC_FILL[lang].doh, sublabel: ar ? "الدوحة، قطر" : "Doha, Qatar", type: "airport" as const, value: NADEC_FILL[lang].doh, searchTerms: ["Hamad", "DOH", "Doha airport", "مطار حمد", "الدوحة"] },
  ];
}

/* ── Hotels in Riyadh (three groups) ────────────────────────── */

export type DrHotel = { id: string; name: T; area: T };
export type DrHotelGroup = { id: string; title: T; tag: T; hotels: DrHotel[] };

export const DR_HOTEL_GROUPS: DrHotelGroup[] = [
  {
    id: "luxury",
    title: { en: "Luxury", ar: "فنادق فاخرة" },
    tag: { en: "Luxury", ar: "فاخر" },
    hotels: [
      { id: "ritz", name: { en: "The Ritz-Carlton, Riyadh", ar: "فندق ريتز كارلتون الرياض" }, area: { en: "Al Hada, by the Diplomatic Quarter", ar: "الهدا، بجوار الحي الدبلوماسي" } },
      { id: "four-seasons", name: { en: "Four Seasons Hotel Riyadh at Kingdom Centre", ar: "فندق فورسيزونز الرياض في برج المملكة" }, area: { en: "Olaya, Kingdom Centre", ar: "العليا، برج المملكة" } },
      { id: "mandarin", name: { en: "Mandarin Oriental Al Faisaliah, Riyadh", ar: "ماندارين أورينتال الفيصلية، الرياض" }, area: { en: "Olaya, Al Faisaliah Tower", ar: "العليا، برج الفيصلية" } },
      { id: "bab-samhan", name: { en: "Bab Samhan, a Luxury Collection Hotel, Diriyah", ar: "فندق باب سمحان، لاكشري كولكشن، الدرعية" }, area: { en: "Diriyah, by At-Turaif", ar: "الدرعية، بجوار حي الطريف" } },
      { id: "kimpton", name: { en: "Kimpton KAFD Riyadh", ar: "كيمبتون كافد الرياض" }, area: { en: "King Abdullah Financial District (KAFD)", ar: "مركز الملك عبدالله المالي (كافد)" } },
      { id: "fairmont", name: { en: "Fairmont Riyadh", ar: "فيرمونت الرياض" }, area: { en: "Business Gate, airport road", ar: "بوابة الأعمال، طريق المطار" } },
    ],
  },
  {
    id: "business",
    title: { en: "Business & convention", ar: "فنادق الأعمال والمؤتمرات" },
    tag: { en: "Business", ar: "أعمال" },
    hotels: [
      { id: "crowne-rdc", name: { en: "Crowne Plaza Riyadh RDC Hotel & Convention", ar: "كراون بلازا الرياض RDC للفنادق والمؤتمرات" }, area: { en: "Riyadh Digital City", ar: "مدينة الرياض الرقمية" } },
      { id: "sofitel", name: { en: "Sofitel Riyadh Hotel & Convention Centre", ar: "سوفيتيل الرياض للفنادق والمؤتمرات" }, area: { en: "Ar Rahmaniyah, Al Urubah Road", ar: "الرحمانية، طريق العروبة" } },
      { id: "jw", name: { en: "JW Marriott Hotel Riyadh", ar: "فندق جي دبليو ماريوت الرياض" }, area: { en: "Olaya, King Fahd Road", ar: "العليا، طريق الملك فهد" } },
      { id: "hilton", name: { en: "Hilton Riyadh Hotel & Residences", ar: "هيلتون الرياض للفنادق والأجنحة الفندقية" }, area: { en: "Eastern Ring Road, Ghirnatah", ar: "الطريق الدائري الشرقي، حي غرناطة" } },
      { id: "radisson-dq", name: { en: "Radisson Blu Hotel, Riyadh Diplomatic Quarter", ar: "راديسون بلو الرياض، الحي الدبلوماسي" }, area: { en: "Diplomatic Quarter", ar: "الحي الدبلوماسي" } },
    ],
  },
  {
    id: "value",
    title: { en: "Value & airport", ar: "اقتصادية وقرب المطار" },
    tag: { en: "Value", ar: "اقتصادي" },
    hotels: [
      { id: "holiday-inn", name: { en: "Holiday Inn Riyadh Olaya", ar: "هوليداي إن الرياض العليا" }, area: { en: "Olaya", ar: "العليا" } },
      { id: "radisson-airport", name: { en: "Radisson Hotel Riyadh Airport", ar: "فندق راديسون مطار الرياض" }, area: { en: "Airport road, ~5 km from KKIA", ar: "طريق المطار، نحو 5 كم من مطار الملك خالد" } },
    ],
  },
];

/* ── Places in Riyadh ───────────────────────────────────────── */

export type DrPlace = {
  id: string;
  name: T;
  area: T;
  text: T;
  bestFor: T;
  fillTo: T;
  /** /images/doha-to-riyadh/{image}(.webp|-400.webp), when we have a photo. */
  image?: string;
  alt?: T;
  icon: "fort" | "museum" | "palace" | "tower" | "lights" | "cliff" | "city" | "heritage";
};

export const DR_PLACES: DrPlace[] = [
  {
    id: "diriyah",
    name: { en: "Diriyah & At-Turaif", ar: "الدرعية وحي الطريف" },
    area: { en: "Diriyah, north-west Riyadh", ar: "الدرعية، شمال غرب الرياض" },
    text: {
      en: "Mud-brick palaces of the first Saudi state, a UNESCO World Heritage Site since 2010, with Bujairi Terrace's restaurants across the wadi.",
      ar: "قصور طينية من عهد الدولة السعودية الأولى، مدرجة في قائمة التراث العالمي لليونسكو منذ 2010، ومطاعم مطل البجيري على الضفة المقابلة للوادي.",
    },
    bestFor: { en: "Heritage & dinner", ar: "التراث والعشاء" },
    fillTo: { en: "Diriyah (At-Turaif), Riyadh", ar: "الدرعية (حي الطريف)، الرياض" },
    icon: "heritage",
  },
  {
    id: "masmak",
    name: { en: "Masmak Fortress", ar: "قصر المصمك" },
    area: { en: "Ad Dirah, old Riyadh", ar: "الديرة، وسط الرياض القديم" },
    text: {
      en: "The clay fort King Abdulaziz took in 1902, now a small museum steps from Deera Square and the old souqs.",
      ar: "الحصن الطيني الذي استعاده الملك عبدالعزيز عام 1902، وهو اليوم متحف صغير بجوار ساحة الصفاة والأسواق القديمة.",
    },
    bestFor: { en: "A short history stop", ar: "محطة تاريخية قصيرة" },
    fillTo: { en: "Masmak Fortress, Riyadh", ar: "قصر المصمك، الرياض" },
    icon: "fort",
  },
  {
    id: "national-museum",
    name: { en: "National Museum of Saudi Arabia", ar: "المتحف الوطني السعودي" },
    area: { en: "Al Murabba, King Abdulaziz Historical Center", ar: "المربع، مركز الملك عبدالعزيز التاريخي" },
    text: {
      en: "Halls that walk you from prehistoric Arabia to the modern Kingdom, set in a large park: a good plan for a hot afternoon.",
      ar: "قاعات تأخذك من جزيرة العرب قبل التاريخ حتى المملكة الحديثة، داخل حديقة واسعة: خيار مناسب لظهيرة حارة.",
    },
    bestFor: { en: "Families & culture", ar: "العائلات والثقافة" },
    fillTo: { en: "National Museum, Al Murabba, Riyadh", ar: "المتحف الوطني، المربع، الرياض" },
    icon: "museum",
  },
  {
    id: "murabba",
    name: { en: "Murabba Palace", ar: "قصر المربع" },
    area: { en: "Al Murabba", ar: "المربع" },
    text: {
      en: "King Abdulaziz's mud-brick palace from the 1930s, in the same historical park as the National Museum.",
      ar: "قصر الملك عبدالعزيز الطيني من ثلاثينيات القرن الماضي، في الحديقة التاريخية نفسها مع المتحف الوطني.",
    },
    bestFor: { en: "Architecture", ar: "العمارة" },
    fillTo: { en: "Murabba Palace, Riyadh", ar: "قصر المربع، الرياض" },
    icon: "palace",
  },
  {
    id: "sky-bridge",
    name: { en: "Kingdom Centre Sky Bridge", ar: "جسر السماء في برج المملكة" },
    area: { en: "Olaya", ar: "العليا" },
    text: {
      en: "A glass-sided walkway about 300 m up, between the two peaks of the tower, with the whole city below.",
      ar: "ممر زجاجي على ارتفاع نحو 300 متر بين قمّتي البرج، تحته المدينة كلها.",
    },
    bestFor: { en: "City views at dusk", ar: "إطلالة على المدينة وقت الغروب" },
    fillTo: { en: "Kingdom Centre, Olaya, Riyadh", ar: "برج المملكة، العليا، الرياض" },
    image: "kingdom-centre-riyadh",
    alt: { en: "Riyadh skyline at dusk with the Kingdom Centre tower", ar: "أفق الرياض عند الغروب مع برج المملكة" },
    icon: "tower",
  },
  {
    id: "boulevard",
    name: { en: "Boulevard City", ar: "بوليفارد سيتي" },
    area: { en: "Hittin, north Riyadh", ar: "حطين، شمال الرياض" },
    text: {
      en: "A Riyadh Season zone of restaurants, shows and lit-up walkways. Opening dates and tickets change every season.",
      ar: "منطقة من مناطق موسم الرياض فيها مطاعم وعروض وممرات مضاءة. تتغيّر مواعيد الافتتاح والتذاكر كل موسم.",
    },
    bestFor: { en: "Riyadh Season nights", ar: "ليالي موسم الرياض" },
    fillTo: { en: "Boulevard City, Riyadh", ar: "بوليفارد سيتي، الرياض" },
    image: "boulevard-city-riyadh",
    alt: { en: "A Riyadh Season zone lit up at night, with a Ferris wheel", ar: "منطقة من مناطق موسم الرياض مضاءة ليلاً مع عجلة دوّارة" },
    icon: "lights",
  },
  {
    id: "edge",
    name: { en: "Edge of the World", ar: "حافة العالم" },
    area: { en: "Tuwaiq escarpment, north-west of Riyadh", ar: "جبال طويق، شمال غرب الرياض" },
    text: {
      en: "Sheer cliffs over the desert plain. The last stretch is a rough track and access has been closed at times: check the status first and go with a licensed 4x4 tour. We drive you to the tour's meeting point.",
      ar: "منحدرات شاهقة تطل على السهل الصحراوي. آخر الطريق مسار وعر، وقد أُغلق الوصول إليه في أوقات سابقة: تحقّق من الوضع أولاً واذهب مع جولة دفع رباعي مرخّصة. نوصلك إلى نقطة تجمّع الجولة.",
    },
    bestFor: { en: "Desert scenery", ar: "المناظر الصحراوية" },
    fillTo: { en: "Edge of the World tour meeting point, Riyadh", ar: "نقطة تجمّع جولة حافة العالم، الرياض" },
    icon: "cliff",
  },
  {
    id: "kafd",
    name: { en: "KAFD", ar: "كافد" },
    area: { en: "King Abdullah Financial District, north Riyadh", ar: "مركز الملك عبدالله المالي، شمال الرياض" },
    text: {
      en: "Riyadh's new financial district: sculpted towers, shaded walkways, cafés and its own metro station.",
      ar: "الحي المالي الجديد في الرياض: أبراج بتصاميم لافتة وممرات مظللة ومقاهٍ ومحطة مترو خاصة به.",
    },
    bestFor: { en: "Architecture & coffee", ar: "العمارة والقهوة" },
    fillTo: { en: "KAFD, Riyadh", ar: "كافد، الرياض" },
    icon: "city",
  },
];

/* ── FAQ (one line each; **bold** = key words) ──────────────── */

export const DR_FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "How much is a taxi from Doha to Riyadh?", a: "**From 1,500 SAR per car**, one way, in a Suzuki Ertiga or Toyota Veloz; Tahoe or Yukon **from 2,500 SAR**, Urbania van **from 4,500 SAR**." },
    { q: "Is the Qatar to Riyadh taxi fare per person?", a: "No: the **price is per car**, whoever rides in it." },
    { q: "What does the price include?", a: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included." },
    { q: "How far is Doha from Riyadh by road?", a: "About **580 km**, through Abu Samra, Salwa and Al-Ahsa." },
    { q: "How long is the drive from Doha to Riyadh?", a: "**6.5–7.5 hours** door to door, with the **border** off-peak." },
    { q: "Can you pick me up at Hamad International Airport?", a: "Yes: **DOH pickups** with flight tracking and **60 minutes' free waiting**." },
    { q: "When should I leave Doha for a flight from Riyadh?", a: "At least **11 hours** before an international flight from **KKIA**, 10 before a domestic one." },
    { q: "What documents do I need to enter Saudi Arabia?", a: "A valid **passport** and a **Saudi visa** if your nationality needs one; GCC citizens use their **national ID**." },
    { q: "Who handles the paperwork at the border?", a: "Your driver handles the **car's documents**; you show your own **passport, visa or ID**." },
    { q: "Do you run the NADEC to Doha route?", a: "Yes: **NADEC ↔ Doha / DOH from 1,200 SAR** per car in a Suzuki Ertiga, both directions." },
    { q: "Can I book the return trip as well?", a: "Yes: tick **return trip** in the form, or book a **Riyadh to Doha taxi** on its own." },
    { q: "How do I pay?", a: "**Cash** to the driver, **bank transfer** or a **payment link** (+15% card / payment link fee); an **invoice** is issued." },
    { q: "Do you drive at night and at weekends?", a: "Yes, **24/7**, every day of the year." },
  ],
  ar: [
    { q: "كم سعر التاكسي من الدوحة إلى الرياض؟", a: "**من 1,500 ريال للسيارة** ذهاباً، بسيارة سوزوكي إرتيغا أو تويوتا فيلوز؛ وتاهو أو يوكن **من 2,500 ريال**، وحافلة أوربانيا **من 4,500 ريال**." },
    { q: "هل أجرة التاكسي من قطر إلى الرياض للراكب؟", a: "لا، **السعر للسيارة** أياً كان عدد الركاب." },
    { q: "ماذا يشمل السعر؟", a: "يشمل السعر الوقود ورسوم الطرق والسائق ورسوم عبور المركبة على الحدود. لا يشمل التأشيرات ورسوم الدخول الشخصية." },
    { q: "كم المسافة من الدوحة إلى الرياض براً؟", a: "نحو **580 كم**، عبر أبو سمرة وسلوى والأحساء." },
    { q: "كم تستغرق الرحلة من الدوحة إلى الرياض؟", a: "**6.5 إلى 7.5 ساعات** من الباب إلى الباب، مع **الحدود** خارج أوقات الذروة." },
    { q: "هل تستقبلونني من مطار حمد الدولي؟", a: "نعم: **استقبال من مطار حمد** مع تتبّع الرحلة و**60 دقيقة انتظار مجاناً**." },
    { q: "متى أغادر الدوحة إذا كانت رحلتي من الرياض؟", a: "قبل **11 ساعة** على الأقل من الرحلة الدولية من **مطار الملك خالد**، و10 ساعات للرحلة الداخلية." },
    { q: "ما المستندات المطلوبة لدخول السعودية؟", a: "**جواز سفر** ساري و**تأشيرة سعودية** إذا كانت جنسيتك تتطلبها؛ ولمواطني الخليج **الهوية الوطنية**." },
    { q: "من يتولى الإجراءات على الحدود؟", a: "يتولى السائق **أوراق السيارة**، وتُبرز أنت **جوازك أو تأشيرتك أو هويتك**." },
    { q: "هل توفرون رحلة نادك إلى الدوحة؟", a: "نعم: **نادك ↔ الدوحة / مطار حمد من 1,200 ريال** للسيارة بسوزوكي إرتيغا، في الاتجاهين." },
    { q: "هل يمكن حجز رحلة العودة أيضاً؟", a: "نعم: فعّل **رحلة العودة** في النموذج، أو احجز **تاكسي من الرياض إلى الدوحة** منفصلاً." },
    { q: "كيف أدفع؟", a: "**نقداً** للسائق، أو **حوالة بنكية**، أو **رابط دفع** (+15% رسوم الدفع بالبطاقة أو رابط الدفع)؛ ونُصدر **فاتورة**." },
    { q: "هل تعملون ليلاً وفي عطلة نهاية الأسبوع؟", a: "نعم، **على مدار الساعة** طوال أيام السنة." },
  ],
};
