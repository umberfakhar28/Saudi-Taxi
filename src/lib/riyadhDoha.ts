/**
 * Riyadh → Doha money page (redesign, Dec 2026): every price, vehicle, stop,
 * place, hotel and FAQ for /riyadh-to-qatar-taxi-service and its Arabic twin.
 *
 * PRICES (owner, 4 Dec 2026): per vehicle, one way, "starting from".
 * Ertiga / Veloz 1,500 SAR, Tahoe / Yukon 2,500 SAR, Urbania 4,500 SAR,
 * Chery Tiggo on request. The same prices apply Doha → Riyadh (owner, 4 Dec).
 * routeData's RIYADH_DOHA_FARE_ROWS is built from RD_VEHICLES, so the route
 * pages, the homepage card, the distance box and the schema all follow this
 * one list.
 *
 * CAPACITIES: Tahoe 5 passengers / 4 bags and Yukon 6 / 6 are the figures
 * already on the Riyadh to Bahrain page. Ertiga and Veloz are 7-seat MPVs
 * (6 passengers + driver); the Urbania "up to 15 seats" is the owner's
 * figure. Tiggo capacity and the MPV / van luggage figures are not
 * confirmed, so nothing is shown for them (open question to the owner).
 *
 * ROUTE: OSRM routing, Dec 2026: Riyadh → Hofuf 326 km / 3.7 h, Hofuf →
 * Salwa 155 km / 1.8 h, Abu Samra → central Doha 96 km / 1.1 h. The through
 * road skips Hofuf centre, so the total stays the site's ~580 km and
 * 6.5–7.5 hours with the border, as on /distance/doha-to-riyadh.
 *
 * FACTS (checked Dec 2026): Hayya (hayya.qa) is Qatar's official visitor
 * visa platform, with a GCC-resident category; GCC citizens need no visa and
 * may use a national ID; Saudi residents need an exit & re-entry visa
 * (Absher / Muqeem). Al Zubarah: UNESCO World Heritage Site since 2013.
 * Khor Al Adaid: no road, 4x4 only (Visit Qatar), so we drive to Sealine.
 * Best weather roughly November to March. Hotels and areas from public
 * listings; no photos, prices, ratings or partnership claims.
 */

export type Lang = "en" | "ar";
type T = { en: string; ar: string };

export const RD_PATH = "/riyadh-to-qatar-taxi-service";

/* ── Vehicles & prices ──────────────────────────────────────── */

export type RdVehicle = {
  slug: string;
  name: T;
  /** SAR, one way, per vehicle; null = on request. */
  amount: number | null;
  /** Passenger figure to show, or null when not confirmed. */
  seats: T | null;
  bags: number | null;
  /** /images/riyadh-to-doha/{slug}-riyadh-to-doha(.webp|-400.webp), or null. */
  image: string | null;
  alt: T;
};

const IMG = "/images/riyadh-to-doha";

export const RD_VEHICLES: RdVehicle[] = [
  {
    slug: "chery-tiggo",
    name: { en: "Chery Tiggo", ar: "شيري تيجو" },
    amount: null,
    seats: null,
    bags: null,
    image: `${IMG}/chery-tiggo-riyadh-to-doha`,
    alt: { en: "White Chery Tiggo SUV for a private Riyadh to Doha taxi", ar: "سيارة شيري تيجو بيضاء لرحلة خاصة من الرياض إلى الدوحة" },
  },
  {
    slug: "suzuki-ertiga",
    name: { en: "Suzuki Ertiga", ar: "سوزوكي إرتيغا" },
    amount: 1500,
    seats: { en: "Up to 6 passengers", ar: "حتى 6 ركاب" },
    bags: null,
    image: `${IMG}/suzuki-ertiga-riyadh-to-doha`,
    alt: { en: "White Suzuki Ertiga MPV for a private Riyadh to Doha taxi", ar: "سيارة سوزوكي إرتيغا بيضاء لرحلة خاصة من الرياض إلى الدوحة" },
  },
  {
    slug: "toyota-veloz",
    name: { en: "Toyota Veloz", ar: "تويوتا فيلوز" },
    amount: 1500,
    seats: { en: "Up to 6 passengers", ar: "حتى 6 ركاب" },
    bags: null,
    image: `${IMG}/toyota-veloz-riyadh-to-doha`,
    alt: { en: "White Toyota Veloz MPV for a private Riyadh to Doha taxi", ar: "سيارة تويوتا فيلوز بيضاء لرحلة خاصة من الرياض إلى الدوحة" },
  },
  {
    slug: "chevrolet-tahoe",
    name: { en: "Chevrolet Tahoe 2024", ar: "شيفروليه تاهو 2024" },
    amount: 2500,
    seats: { en: "Up to 5 passengers", ar: "حتى 5 ركاب" },
    bags: 4,
    // Owner's photo (4 Dec 2026), plate hidden.
    image: `${IMG}/chevrolet-tahoe-riyadh-to-doha`,
    alt: { en: "Chevrolet Tahoe 2024 for a private Riyadh to Doha taxi", ar: "شيفروليه تاهو 2024 لرحلة خاصة من الرياض إلى الدوحة" },
  },
  {
    slug: "gmc-yukon",
    name: { en: "GMC Yukon 2024", ar: "جي إم سي يوكن 2024" },
    amount: 2500,
    seats: { en: "Up to 6 passengers", ar: "حتى 6 ركاب" },
    bags: 6,
    image: `${IMG}/gmc-yukon-riyadh-to-doha`,
    alt: { en: "Black GMC Yukon 2024 for a private Riyadh to Doha taxi", ar: "جي إم سي يوكن 2024 سوداء لرحلة خاصة من الرياض إلى الدوحة" },
  },
  {
    slug: "force-urbania",
    name: { en: "Force Urbania", ar: "فورس أوربانيا" },
    amount: 4500,
    seats: { en: "Up to 15 seats", ar: "حتى 15 مقعداً" },
    bags: null,
    image: `${IMG}/force-urbania-riyadh-to-doha`,
    alt: { en: "Black Force Urbania van for a group Riyadh to Doha transfer", ar: "حافلة فورس أوربانيا سوداء لنقل المجموعات من الرياض إلى الدوحة" },
  },
];

export const RD_FROM_PRICE = Math.min(...RD_VEHICLES.flatMap((v) => (v.amount == null ? [] : [v.amount])));

export const RD_CATEGORIES: { id: string; title: T; tag: T; vehicles: string[] }[] = [
  { id: "budget", title: { en: "Budget SUV & MPV", ar: "دفع رباعي وعائلية اقتصادية" }, tag: { en: "Budget friendly", ar: "الخيار الاقتصادي" }, vehicles: ["chery-tiggo", "suzuki-ertiga", "toyota-veloz"] },
  { id: "premium", title: { en: "Premium SUV", ar: "دفع رباعي فاخرة" }, tag: { en: "Most comfort", ar: "أعلى راحة" }, vehicles: ["chevrolet-tahoe", "gmc-yukon"] },
  { id: "van", title: { en: "Premium Group Van", ar: "حافلة فاخرة للمجموعات" }, tag: { en: "Groups up to 15", ar: "مجموعات حتى 15" }, vehicles: ["force-urbania"] },
];

export const rdVehicle = (slug: string) => RD_VEHICLES.find((v) => v.slug === slug)!;
export const sar = (n: number, lang: Lang) => (lang === "ar" ? `${n.toLocaleString("en-US")} ريال` : `${n.toLocaleString("en-US")} SAR`);

export function vehicleWa(v: RdVehicle, lang: Lang): string {
  if (lang === "ar") {
    return v.amount == null
      ? `مرحباً، أريد عرض سعر لرحلة من الرياض إلى الدوحة بسيارة ${v.name.ar}`
      : `مرحباً، أريد حجز رحلة من الرياض إلى الدوحة بسيارة ${v.name.ar} (من ${sar(v.amount, "ar")})`;
  }
  return v.amount == null
    ? `Hi, I'd like a quote for Riyadh to Doha in a ${v.name.en}`
    : `Hi, I want to book Riyadh to Doha in a ${v.name.en} (from ${v.amount.toLocaleString("en-US")} SAR)`;
}

/* ── The road: five stops ───────────────────────────────────── */

export type RdStop = { id: string; name: T; leg: T | null; text: T };

export const RD_STOPS: RdStop[] = [
  {
    id: "riyadh",
    name: { en: "Riyadh", ar: "الرياض" },
    leg: null,
    text: { en: "Pickup at your door, hotel or RUH airport. Your driver loads the bags and you head east.", ar: "الانطلاق من منزلك أو فندقك أو مطار الملك خالد. يحمّل السائق الأمتعة وتنطلقون شرقاً." },
  },
  {
    id: "ahsa",
    name: { en: "Al-Ahsa (Hofuf)", ar: "الأحساء (الهفوف)" },
    leg: { en: "~330 km · about 3.5 hrs", ar: "نحو 330 كم · قرابة 3.5 ساعات" },
    text: { en: "Rest stop for prayer, food and fuel, roughly halfway.", ar: "استراحة في منتصف الطريق تقريباً للصلاة والطعام والوقود." },
  },
  {
    id: "salwa",
    name: { en: "Salwa (Saudi exit)", ar: "سلوى (الخروج من السعودية)" },
    leg: { en: "~150 km · about 1.5–2 hrs", ar: "نحو 150 كم · ساعة ونصف إلى ساعتين" },
    text: { en: "Saudi exit. You show your passport or GCC ID; the driver handles the car's papers.", ar: "إجراءات الخروج السعودية. تُبرز جوازك أو هويتك الخليجية، ويتولى السائق أوراق السيارة." },
  },
  {
    id: "abusamra",
    name: { en: "Abu Samra (Qatar entry)", ar: "أبو سمرة (الدخول إلى قطر)" },
    leg: { en: "Both posts: 30–60 min off-peak", ar: "المنفذان: 30–60 دقيقة خارج الذروة" },
    text: { en: "Qatar passport control and the car's customs check. Your own documents are your part.", ar: "الجوازات القطرية وتفتيش جمارك السيارة. مستنداتك الشخصية مسؤوليتك." },
  },
  {
    id: "doha",
    name: { en: "Doha", ar: "الدوحة" },
    leg: { en: "~95 km · about 1 hr", ar: "نحو 95 كم · قرابة ساعة" },
    text: { en: "Drop-off at your hotel, home, office or Hamad International Airport (DOH).", ar: "التوصيل إلى فندقك أو منزلك أو مكتبك أو مطار حمد الدولي." },
  },
];

/* ── Places in Qatar ────────────────────────────────────────── */

export type RdPlace = {
  id: string;
  name: T;
  area: T;
  text: T;
  bestFor: T;
  /** What "Ride to" puts in the form's To field. */
  fillTo: T;
  /** A page of ours about it, when there is one (EN only). */
  href?: string;
  image?: string;
};

export const RD_PLACES: RdPlace[] = [
  {
    id: "souq-waqif",
    name: { en: "Souq Waqif", ar: "سوق واقف" },
    area: { en: "Old Doha, by the Corniche", ar: "وسط الدوحة القديمة قرب الكورنيش" },
    text: { en: "A restored old market of narrow lanes, spice and textile stalls, cafés and busy evenings.", ar: "سوق قديم مُرمَّم بأزقّة ضيّقة ومحلات توابل وأقمشة ومقاهٍ، ويزدحم في المساء." },
    bestFor: { en: "Evenings & shopping", ar: "المساء والتسوق" },
    fillTo: { en: "Souq Waqif, Doha", ar: "سوق واقف، الدوحة" },
  },
  {
    id: "mia",
    name: { en: "Museum of Islamic Art", ar: "متحف الفن الإسلامي" },
    area: { en: "Corniche", ar: "الكورنيش" },
    text: { en: "I. M. Pei's landmark museum on the water, with a waterfront park looking across to West Bay.", ar: "متحف من تصميم آي. إم. باي على الواجهة البحرية، وبجانبه حديقة تطلّ على الخليج الغربي." },
    bestFor: { en: "Art & culture", ar: "الفن والثقافة" },
    fillTo: { en: "Museum of Islamic Art, Doha", ar: "متحف الفن الإسلامي، الدوحة" },
  },
  {
    id: "nmoq",
    name: { en: "National Museum of Qatar", ar: "متحف قطر الوطني" },
    area: { en: "Corniche, east end", ar: "الطرف الشرقي للكورنيش" },
    text: { en: "Jean Nouvel's 'desert rose' building, telling Qatar's story from the land to the present day.", ar: "مبنى 'وردة الصحراء' من تصميم جان نوفيل، يروي قصة قطر من الأرض حتى اليوم." },
    bestFor: { en: "Families & history", ar: "العائلات والتاريخ" },
    fillTo: { en: "National Museum of Qatar, Doha", ar: "متحف قطر الوطني، الدوحة" },
  },
  {
    id: "katara",
    name: { en: "Katara Cultural Village", ar: "الحي الثقافي كتارا" },
    area: { en: "Between West Bay and The Pearl", ar: "بين الخليج الغربي واللؤلؤة" },
    text: { en: "Galleries, an open-air amphitheatre, mosques, restaurants and a beach by the sea.", ar: "معارض ومسرح مكشوف ومساجد ومطاعم وشاطئ على البحر." },
    bestFor: { en: "An afternoon out", ar: "نزهة بعد الظهر" },
    fillTo: { en: "Katara Cultural Village, Doha", ar: "كتارا، الدوحة" },
  },
  {
    id: "pearl",
    name: { en: "The Pearl-Qatar", ar: "اللؤلؤة - قطر" },
    area: { en: "North of West Bay", ar: "شمال الخليج الغربي" },
    text: { en: "An island district of marinas, waterfront cafés and the colourful Qanat Quartier.", ar: "جزيرة سكنية بمراسٍ ومقاهٍ على الماء وحي قناة كوارتييه الملوّن." },
    bestFor: { en: "Waterfront dining", ar: "المطاعم على الواجهة البحرية" },
    fillTo: { en: "The Pearl-Qatar, Doha", ar: "اللؤلؤة، الدوحة" },
    href: "/destinations/the-pearl-qatar",
  },
  {
    id: "corniche",
    name: { en: "Doha Corniche", ar: "كورنيش الدوحة" },
    area: { en: "Doha Bay", ar: "خليج الدوحة" },
    text: { en: "A waterfront promenade around Doha Bay, from the museums to the West Bay towers.", ar: "ممشى بحري حول خليج الدوحة، من المتاحف حتى أبراج الخليج الغربي." },
    bestFor: { en: "Sunset walks", ar: "المشي وقت الغروب" },
    fillTo: { en: "Doha Corniche", ar: "كورنيش الدوحة" },
  },
  {
    id: "lusail",
    name: { en: "Lusail", ar: "لوسيل" },
    area: { en: "North of Doha", ar: "شمال الدوحة" },
    text: { en: "Qatar's newest city: Lusail Boulevard, Place Vendôme mall and the stadium district.", ar: "أحدث مدن قطر: بوليفارد لوسيل ومجمع بلاس فاندوم ومنطقة الاستاد." },
    bestFor: { en: "Shopping & new Doha", ar: "التسوق والدوحة الحديثة" },
    fillTo: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    href: "/destinations/lusail",
  },
  {
    id: "msheireb",
    name: { en: "Msheireb Downtown", ar: "مشيرب قلب الدوحة" },
    area: { en: "City centre, next to Souq Waqif", ar: "وسط المدينة بجوار سوق واقف" },
    text: { en: "A rebuilt city-centre quarter, with the Msheireb Museums in four restored heritage houses.", ar: "حي أُعيد بناؤه في قلب المدينة، وفيه متاحف مشيرب في أربعة بيوت تراثية مُرمَّمة." },
    bestFor: { en: "Architecture", ar: "العمارة" },
    fillTo: { en: "Msheireb Downtown, Doha", ar: "مشيرب، الدوحة" },
  },
  {
    id: "inland-sea",
    name: { en: "Khor Al Adaid (Inland Sea)", ar: "خور العديد (البحر الداخلي)" },
    area: { en: "South-east Qatar, ~80 km from Doha", ar: "جنوب شرق قطر، نحو 80 كم من الدوحة" },
    text: { en: "Dunes running into the sea. No road goes there, so 4x4 tours leave from Sealine: we drive you to Sealine.", ar: "كثبان رملية تلتقي بالبحر. لا يوجد طريق معبّد إليه، فتنطلق رحلات الدفع الرباعي من سيلين: نوصلك إلى سيلين." },
    bestFor: { en: "Desert adventure", ar: "مغامرة صحراوية" },
    fillTo: { en: "Sealine, Mesaieed (Inland Sea tours)", ar: "سيلين، مسيعيد (رحلات البحر الداخلي)" },
  },
  {
    id: "zubarah",
    name: { en: "Al Zubarah Fort", ar: "قلعة الزبارة" },
    area: { en: "North-west Qatar", ar: "شمال غرب قطر" },
    text: { en: "A fort beside the ruins of an old pearling town, a UNESCO World Heritage Site since 2013.", ar: "قلعة بجوار أطلال بلدة قديمة لصيد اللؤلؤ، مدرجة في قائمة التراث العالمي لليونسكو منذ 2013." },
    bestFor: { en: "History", ar: "التاريخ" },
    fillTo: { en: "Al Zubarah Fort, Qatar", ar: "قلعة الزبارة، قطر" },
  },
];

/* ── Hotels in Doha ─────────────────────────────────────────── */

export const RD_HOTELS: { id: string; name: T; area: T; type: T }[] = [
  { id: "mandarin", name: { en: "Mandarin Oriental, Doha", ar: "ماندارين أورينتال الدوحة" }, area: { en: "Msheireb Downtown", ar: "مشيرب قلب الدوحة" }, type: { en: "City hotel", ar: "فندق في وسط المدينة" } },
  { id: "ritz", name: { en: "The Ritz-Carlton, Doha", ar: "فندق ريتز كارلتون الدوحة" }, area: { en: "West Bay Lagoon", ar: "لاغونا الخليج الغربي" }, type: { en: "Waterfront hotel", ar: "فندق على الواجهة البحرية" } },
  { id: "four-seasons", name: { en: "Four Seasons Hotel Doha", ar: "فندق فورسيزونز الدوحة" }, area: { en: "West Bay, Corniche", ar: "الخليج الغربي، الكورنيش" }, type: { en: "Waterfront hotel", ar: "فندق على الواجهة البحرية" } },
  { id: "raffles", name: { en: "Raffles Doha", ar: "رافلز الدوحة" }, area: { en: "Katara Towers, Lusail", ar: "أبراج كتارا، لوسيل" }, type: { en: "All-suite hotel", ar: "فندق أجنحة" } },
  { id: "fairmont", name: { en: "Fairmont Doha", ar: "فيرمونت الدوحة" }, area: { en: "Katara Towers, Lusail", ar: "أبراج كتارا، لوسيل" }, type: { en: "Luxury hotel", ar: "فندق فاخر" } },
  { id: "waldorf", name: { en: "Waldorf Astoria Lusail, Doha", ar: "والدورف أستوريا لوسيل" }, area: { en: "Lusail", ar: "لوسيل" }, type: { en: "Beach resort", ar: "منتجع شاطئي" } },
  { id: "kempinski", name: { en: "Marsa Malaz Kempinski, The Pearl", ar: "مرسى ملاذ كمبينسكي، اللؤلؤة" }, area: { en: "The Pearl-Qatar", ar: "اللؤلؤة - قطر" }, type: { en: "Island resort", ar: "منتجع على جزيرة" } },
  { id: "sheraton", name: { en: "Sheraton Grand Doha Resort", ar: "شيراتون جراند الدوحة" }, area: { en: "West Bay, Corniche", ar: "الخليج الغربي، الكورنيش" }, type: { en: "Resort & convention hotel", ar: "منتجع ومركز مؤتمرات" } },
];

/* ── FAQ (one line each; **bold** = key words) ──────────────── */

export const RD_FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: "How much is a taxi from Riyadh to Doha?", a: "**From 1,500 SAR per car**, one way, in a Suzuki Ertiga or Toyota Veloz; a Tahoe or Yukon is **from 2,500 SAR**." },
    { q: "Is a Riyadh to Qatar taxi priced per person?", a: "No, the **price is per car**: one fare covers everyone in the vehicle." },
    { q: "What does the price include?", a: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included." },
    { q: "How far is Riyadh from Doha by road?", a: "About **580 km**, through Al-Ahsa and the **Salwa border**." },
    { q: "How long does the drive take?", a: "**6.5–7.5 hours** door to door, including the **border** posts." },
    { q: "Which border do we cross?", a: "**Salwa** on the Saudi side, then **Abu Samra** in Qatar, a short drive apart." },
    { q: "What documents do I need?", a: "A valid **passport** (GCC citizens: **national ID**), plus a **Qatar visa** if your nationality needs one." },
    { q: "Do I need a Hayya visa?", a: "Visitors who need a visa apply on **Hayya**, Qatar's official platform; **GCC citizens** don't need one." },
    { q: "I live in Saudi Arabia. What do I need to come back?", a: "A valid **exit & re-entry visa**, issued through official channels such as Absher or Muqeem." },
    { q: "Can I book a return trip?", a: "Yes: switch on **return trip** in the form, or book a **taxi from Doha to Riyadh** separately." },
    { q: "Can you pick me up at Riyadh airport?", a: "Yes: **airport pickup** at RUH with **flight tracking**, and drop-offs at **Hamad International (DOH)**." },
    { q: "How do I pay?", a: "**Cash** to the driver, **bank transfer** or a **payment link** (+15% card / payment link fee); an **invoice** is issued." },
    { q: "Do you drive at night and on weekends?", a: "Yes, **24/7**, every day of the year." },
  ],
  ar: [
    { q: "كم سعر التاكسي من الرياض إلى الدوحة؟", a: "**من 1,500 ريال للسيارة** ذهاباً، بسيارة سوزوكي إرتيغا أو تويوتا فيلوز؛ وتاهو أو يوكن **من 2,500 ريال**." },
    { q: "هل سعر التاكسي من الرياض إلى قطر للراكب؟", a: "لا، **السعر للسيارة**: أجرة واحدة تشمل جميع الركاب." },
    { q: "ماذا يشمل السعر؟", a: "يشمل السعر الوقود ورسوم الطرق والسائق ورسوم عبور المركبة على الحدود. لا يشمل التأشيرات ورسوم الدخول الشخصية." },
    { q: "كم المسافة بين الرياض والدوحة براً؟", a: "نحو **580 كم**، عبر الأحساء و**منفذ سلوى**." },
    { q: "كم تستغرق الرحلة؟", a: "**6.5 إلى 7.5 ساعات** من الباب إلى الباب، شاملة **إجراءات الحدود**." },
    { q: "من أي منفذ نعبر؟", a: "**سلوى** على الجانب السعودي، ثم **أبو سمرة** في قطر، وبينهما مسافة قصيرة." },
    { q: "ما المستندات المطلوبة؟", a: "**جواز سفر** ساري (لمواطني الخليج: **الهوية الوطنية**)، و**تأشيرة قطر** إذا كانت جنسيتك تتطلبها." },
    { q: "هل أحتاج إلى تأشيرة هيّا؟", a: "يتقدّم الزوار الذين يحتاجون تأشيرة عبر **هيّا**، المنصة الرسمية في قطر؛ ولا يحتاجها **مواطنو دول الخليج**." },
    { q: "أنا مقيم في السعودية، ماذا أحتاج للعودة؟", a: "**تأشيرة خروج وعودة** سارية، تصدر عبر القنوات الرسمية مثل أبشر أو مقيم." },
    { q: "هل يمكن حجز رحلة العودة؟", a: "نعم: فعّل **رحلة العودة** في النموذج، أو احجز **تاكسي من الدوحة إلى الرياض** منفصلاً." },
    { q: "هل تستقبلونني من مطار الرياض؟", a: "نعم: **استقبال من مطار الملك خالد** مع **تتبّع الرحلة**، والتوصيل إلى **مطار حمد الدولي**." },
    { q: "كيف أدفع؟", a: "**نقداً** للسائق، أو **حوالة بنكية**، أو **رابط دفع** (+15% رسوم الدفع بالبطاقة أو رابط الدفع)؛ ونُصدر **فاتورة**." },
    { q: "هل تعملون ليلاً وفي عطلة نهاية الأسبوع؟", a: "نعم، **على مدار الساعة** طوال أيام السنة." },
  ],
};
