/**
 * Arabic twin of lib/uae/places (UAE route pages, Dec 2026): the same
 * airports, sights and hotels in the same order, with the same checks
 * (Burj Al Arab and Armani Hotel Dubai left out while closed). Riyadh reuses
 * the Doha → Riyadh Arabic data, Dammam / Khobar the Arabic Eastern
 * Province lists. The chips fill the form with the Arabic name.
 */

import { DR_HOTEL_GROUPS, DR_PLACES } from "@/lib/dohaRiyadh";
import type { Pickup, SightIcon, UCity, UPlace } from "@/lib/uae/places";
import { DAMMAM_HOTELS_AR, DAMMAM_SIGHTS_AR, KHOBAR_HOTELS_AR, KHOBAR_SIGHTS_AR } from "./easternProvincePlacesAr";

/* ── أبوظبي ─────────────────────────────────────────────── */

export const ABU_DHABI_AR: UCity = {
  key: "abu-dhabi",
  name: "أبوظبي",
  short: "أبوظبي",
  destinationHref: "/destinations/abu-dhabi",
  airports: [
    { name: "مطار زايد الدولي", code: "AUH", line: "المطار الرئيسي في أبوظبي، على البر الرئيسي قرب جزيرة ياس.", fill: "مطار زايد الدولي (AUH)، أبوظبي" },
  ],
  sights: [
    { name: "جامع الشيخ زايد الكبير", line: "الجامع الأبيض الرخامي، مفتوح للزوار مع لباس محتشم.", fill: "جامع الشيخ زايد الكبير، أبوظبي", tag: "جامع", icon: "mosque" },
    { name: "متحف اللوفر أبوظبي", line: "متحف فني تحت قبة شبكية ضخمة في المنطقة الثقافية بالسعديات.", fill: "متحف اللوفر أبوظبي، جزيرة السعديات", tag: "متحف", icon: "museum" },
    { name: "قصر الوطن", line: "مجمع القصر الرئاسي المفتوح للزوار، بجوار قصر الإمارات.", fill: "قصر الوطن، أبوظبي", tag: "قصر", icon: "palace" },
    { name: "جزيرة ياس", line: "عالم فيراري وعالم وارنر براذرز وياس ووترورلد متجاورة.", fill: "جزيرة ياس، أبوظبي", tag: "مدن ترفيه", icon: "fair" },
    { name: "كورنيش أبوظبي", line: "واجهة بحرية طويلة بشواطئ وممرات مشي وحدائق.", fill: "كورنيش أبوظبي", tag: "واجهة بحرية", icon: "beach" },
    { name: "جزيرة السعديات وشاطئها", line: "منتجعات شاطئية والمنطقة الثقافية في الجزيرة.", fill: "جزيرة السعديات، أبوظبي", tag: "شاطئ", icon: "beach" },
    { name: "القرية التراثية", line: "قرية تقليدية مُعاد بناؤها على كاسر الأمواج مقابل الكورنيش.", fill: "القرية التراثية، كاسر الأمواج، أبوظبي", tag: "تراث", icon: "heritage" },
    { name: "العين (رحلة يوم)", line: "مدينة الواحة الداخلية قرب حدود عُمان، يوم كامل من أبوظبي.", fill: "العين، الإمارات", tag: "رحلة يوم", icon: "road" },
  ],
  hotels: [
    { name: "قصر الإمارات ماندارين أورينتال", line: "فندق القصر في الطرف الغربي من الكورنيش.", fill: "قصر الإمارات ماندارين أورينتال، أبوظبي", tag: "غرب الكورنيش" },
    { name: "كونراد أبوظبي أبراج الاتحاد", line: "فندق برجي على طريق الكورنيش الغربي.", fill: "كونراد أبوظبي أبراج الاتحاد", tag: "الكورنيش" },
    { name: "منتجع سانت ريجيس جزيرة السعديات", line: "منتجع شاطئي في السعديات.", fill: "منتجع سانت ريجيس جزيرة السعديات، أبوظبي", tag: "السعديات" },
    { name: "منتجع جميرا جزيرة السعديات", line: "منتجع شاطئي في شرق جزيرة السعديات.", fill: "منتجع جميرا جزيرة السعديات، أبوظبي", tag: "السعديات" },
    { name: "دبليو أبوظبي – جزيرة ياس", line: "فندق في مرسى ياس بجوار الحلبة.", fill: "دبليو أبوظبي – جزيرة ياس", tag: "جزيرة ياس" },
    { name: "روزوود أبوظبي", line: "فندق برجي في جزيرة الماريه بجوار الغاليريا.", fill: "روزوود أبوظبي، جزيرة الماريه", tag: "الماريه" },
  ],
  areas: [
    { name: "الكورنيش", fill: "الكورنيش، أبوظبي" },
    { name: "جزيرة الماريه", fill: "جزيرة الماريه، أبوظبي" },
    { name: "السعديات", fill: "جزيرة السعديات، أبوظبي" },
    { name: "جزيرة ياس", fill: "جزيرة ياس، أبوظبي" },
    { name: "مدينة خليفة", fill: "مدينة خليفة، أبوظبي" },
  ],
};

/* ── دبي ────────────────────────────────────────────────── */

export const DUBAI_AR: UCity = {
  key: "dubai",
  name: "دبي",
  short: "دبي",
  destinationHref: "/destinations/dubai",
  airports: [
    { name: "مطار دبي الدولي", code: "DXB", line: "المطار الرئيسي قرب ديرة والقرهود: المباني 1 و2 و3.", fill: "مطار دبي الدولي (DXB)" },
    { name: "مطار آل مكتوم الدولي", code: "DWC", line: "في دبي الجنوب، على جهة أبوظبي من المدينة.", fill: "مطار آل مكتوم الدولي (DWC)، دبي الجنوب" },
  ],
  sights: [
    { name: "برج خليفة ودبي مول", line: "أطول برج والمول عند قاعدته، في وسط مدينة دبي.", fill: "دبي مول، وسط مدينة دبي", tag: "وسط المدينة", icon: "tower" },
    { name: "دبي مارينا وجي بي آر", line: "أبراج على الواجهة البحرية وممشى المارينا وشاطئ جي بي آر.", fill: "دبي مارينا", tag: "واجهة بحرية", icon: "beach" },
    { name: "نخلة جميرا", line: "الجزيرة على شكل نخلة بمنتجعاتها ونواديها الشاطئية.", fill: "نخلة جميرا، دبي", tag: "جزيرة", icon: "beach" },
    { name: "متحف المستقبل", line: "المتحف الحلقي الشكل على شارع الشيخ زايد.", fill: "متحف المستقبل، دبي", tag: "متحف", icon: "museum" },
    { name: "برواز دبي", line: "إطار عملاق في حديقة زعبيل يطل على دبي القديمة والجديدة.", fill: "برواز دبي، حديقة زعبيل", tag: "معلم", icon: "tower" },
    { name: "الفهيدي والأسواق القديمة", line: "دبي القديمة على الخور: البراجيل والعبرات وسوق الذهب وسوق التوابل.", fill: "حي الفهيدي التاريخي، دبي", tag: "دبي القديمة", icon: "heritage" },
    { name: "القرية العالمية (موسمية)", line: "الموسم 31 من 14 أكتوبر 2026 حتى مايو 2027.", fill: "القرية العالمية، دبي", tag: "موسمية", icon: "fair" },
    { name: "مدينة إكسبو دبي", line: "موقع إكسبو 2020 السابق، أصبح حياً بمعالم وأنشطة.", fill: "مدينة إكسبو دبي", tag: "حي", icon: "city" },
  ],
  hotels: [
    { name: "أتلانتس ذا بالم", line: "منتجع عند طرف نخلة جميرا.", fill: "أتلانتس ذا بالم، دبي", tag: "نخلة جميرا" },
    { name: "أتلانتس ذا رويال", line: "منتجع على هلال نخلة جميرا.", fill: "أتلانتس ذا رويال، دبي", tag: "نخلة جميرا" },
    { name: "العنوان وسط المدينة", line: "فندق برجي بجوار دبي مول والنافورة.", fill: "فندق العنوان وسط المدينة، دبي", tag: "وسط المدينة" },
    { name: "فندق جميرا بيتش", line: "فندق شاطئي على شكل موجة على شارع جميرا.", fill: "فندق جميرا بيتش، دبي", tag: "جميرا" },
  ],
  areas: [
    { name: "فنادق الخليج التجاري", fill: "الخليج التجاري، دبي" },
    { name: "فنادق وسط المدينة", fill: "وسط مدينة دبي" },
    { name: "فنادق ديرة", fill: "ديرة، دبي" },
    { name: "فنادق المارينا", fill: "دبي مارينا" },
  ],
  hotelExtra: "برج العرب وفندق أرماني دبي مغلقان للتجديد حتى 2027، لذلك لم ندرجهما.",
};

/* ── الرياض (من بيانات صفحة الدوحة ← الرياض) ─────────────── */

const RIYADH_SIGHT_IDS: { id: string; icon: SightIcon; tag: string }[] = [
  { id: "diriyah", icon: "heritage", tag: "يونسكو" },
  { id: "boulevard", icon: "city", tag: "ترفيه" },
  { id: "sky-bridge", icon: "tower", tag: "إطلالات" },
  { id: "masmak", icon: "palace", tag: "تاريخ" },
  { id: "national-museum", icon: "museum", tag: "متحف" },
  { id: "edge", icon: "cliff", tag: "رحلة يوم" },
];

const RIYADH_HOTEL_IDS = ["ritz", "four-seasons", "fairmont", "mandarin"];
const drHotels = DR_HOTEL_GROUPS.flatMap((g) => g.hotels);

export const RIYADH_AR: UCity = {
  key: "riyadh",
  name: "الرياض",
  short: "الرياض",
  airports: [
    { name: "مطار الملك خالد الدولي", code: "RUH", line: "شمال المدينة؛ الصالات من 1 إلى 5.", fill: "مطار الملك خالد الدولي (RUH)، الرياض" },
  ],
  sights: [
    ...RIYADH_SIGHT_IDS.map(({ id, icon, tag }) => {
      const p = DR_PLACES.find((x) => x.id === id);
      if (!p) throw new Error(`uaePlacesAr: no Riyadh place "${id}"`);
      return { name: p.name.ar, line: p.text.ar, fill: p.fillTo.ar, icon, tag };
    }),
    { name: "فيا رياض", line: "حي منخفض المباني فيه مطاعم ومتاجر وسينما قرب الحي الدبلوماسي.", fill: "فيا رياض", icon: "shopping", tag: "مطاعم" },
  ],
  hotels: RIYADH_HOTEL_IDS.map((id) => {
    const h = drHotels.find((x) => x.id === id);
    if (!h) throw new Error(`uaePlacesAr: no Riyadh hotel "${id}"`);
    return { name: h.name.ar, line: h.area.ar, fill: h.name.ar, tag: h.area.ar.split("،")[0] };
  }),
  areas: [
    { name: "العليا", fill: "العليا، الرياض" },
    { name: "كافد", fill: "مركز الملك عبدالله المالي (كافد)، الرياض" },
    { name: "الحي الدبلوماسي", fill: "الحي الدبلوماسي، الرياض" },
    { name: "الدرعية", fill: "الدرعية، الرياض" },
  ],
};

/* ── الدمام والخبر ───────────────────────────────────────── */

const tagSights = (xs: { name: string; line: string; fill: string }[], tag: string, icons: SightIcon[]): UPlace[] =>
  xs.map((p, i) => ({ ...p, tag, icon: icons[i] ?? "park" }));

export const EASTERN_AR: UCity = {
  key: "eastern",
  name: "الدمام والخبر",
  short: "الدمام والخبر",
  airports: [
    { name: "مطار الملك فهد الدولي", code: "DMM", line: "شمال غرب الدمام، ويخدم الدمام والخبر والظهران.", fill: "مطار الملك فهد الدولي (DMM)، الدمام" },
  ],
  sights: [
    ...tagSights(DAMMAM_SIGHTS_AR, "الدمام", ["beach", "park", "heritage", "park", "beach", "museum"]),
    ...tagSights(KHOBAR_SIGHTS_AR, "الخبر", ["beach", "tower", "beach", "museum", "shopping"]),
  ],
  hotels: [
    ...DAMMAM_HOTELS_AR.map((h) => ({ ...h, tag: "الدمام" })),
    ...KHOBAR_HOTELS_AR.map((h) => ({ ...h, tag: "الخبر" })),
  ],
  areas: [
    { name: "الدمام", fill: "الدمام" },
    { name: "الخبر", fill: "الخبر" },
    { name: "الظهران", fill: "الظهران" },
    { name: "القطيف", fill: "القطيف" },
  ],
};

/* ── أماكن الاستلام ─────────────────────────────────────── */

export const PICKUPS_AR: Record<string, Pickup[]> = {
  doha: [
    { name: "الخليج الغربي", fill: "الخليج الغربي، الدوحة" },
    { name: "اللؤلؤة", fill: "اللؤلؤة، الدوحة" },
    { name: "لوسيل", fill: "لوسيل، قطر" },
    { name: "مطار حمد الدولي", fill: "مطار حمد الدولي (DOH)، الدوحة", airport: true },
  ],
  "al-ahsa": [
    { name: "الهفوف", fill: "الهفوف، الأحساء" },
    { name: "المبرز", fill: "المبرز، الأحساء" },
    { name: "إنتركونتيننتال الأحساء", fill: "فندق إنتركونتيننتال الأحساء، الهفوف" },
  ],
  riyadh: [
    { name: "مطار الملك خالد (RUH)", fill: "مطار الملك خالد الدولي (RUH)، الرياض", airport: true },
    { name: "العليا", fill: "العليا، الرياض" },
    { name: "كافد", fill: "مركز الملك عبدالله المالي (كافد)، الرياض" },
  ],
  "abu-dhabi": [
    { name: "مطار زايد (AUH)", fill: "مطار زايد الدولي (AUH)، أبوظبي", airport: true },
    { name: "الكورنيش", fill: "الكورنيش، أبوظبي" },
    { name: "جزيرة ياس", fill: "جزيرة ياس، أبوظبي" },
  ],
  dubai: [
    { name: "مطار دبي (DXB)", fill: "مطار دبي الدولي (DXB)", airport: true },
    { name: "وسط المدينة", fill: "وسط مدينة دبي" },
    { name: "دبي مارينا", fill: "دبي مارينا" },
    { name: "ديرة", fill: "ديرة، دبي" },
  ],
  dammam: [
    { name: "الدمام", fill: "الدمام" },
    { name: "الخبر", fill: "الخبر" },
    { name: "الظهران", fill: "الظهران" },
    { name: "مطار الدمام (DMM)", fill: "مطار الملك فهد الدولي (DMM)، الدمام", airport: true },
  ],
};
