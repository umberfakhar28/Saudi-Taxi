/**
 * "Switch car" option, Riyadh ↔ Kuwait only (owner, 12 Dec 2026): the
 * passenger changes cars at the Al Khafji–Al Nuwaiseeb border instead of
 * one car going all the way, and the trip costs less. Starting from
 * 2,500 SAR one way, in a Toyota RAV4. Door to door, no walking on the
 * road, both cars arranged by us; the only change is the car switch at the
 * border. Shown on /riyadh-to-kuwait-taxi-service (EN + AR) and
 * /kuwait-to-riyadh-taxi-service. React-free so route data can import it.
 */

export const SWITCH_CAR_FARE = { currency: "SAR" as const, amount: 2500 };

export type SwitchCarData = {
  locale: "en" | "ar";
  eyebrow: string;
  heading: string;
  /** May carry **bold**. */
  intro: string;
  points: string[];
  steps: { title: string; body: string }[];
  car: {
    name: string;
    passengers: string;
    /** Absent: the card shows a slot instead. */
    image?: { src: string; srcSet: string; width: number; height: number; alt: string };
  };
  priceLabel: string;
  priceUnit: string;
  waLabel: string;
  waText: string;
  note: string;
  /** GA4 route, e.g. "Riyadh-Kuwait". */
  gaRoute: string;
};

/** The owner's RAV4 photo (12 Dec 2026), plate covered. Only 259 × 194 as
 *  received (a WhatsApp preview); swap in the full-size original when it
 *  arrives and add wider files to srcSet. */
const RAV4_IMG = { src: "/images/routes/riyadh-to-kuwait/toyota-rav4-switch-car.webp", width: 259, height: 194 };

const fareEn = `${SWITCH_CAR_FARE.amount.toLocaleString("en-US")} SAR`;
const fareAr = `${SWITCH_CAR_FARE.amount.toLocaleString("en-US")} ريال`;

function en(from: string, to: string, fromSide: string, toSide: string): SwitchCarData {
  return {
    locale: "en",
    eyebrow: "Pay less",
    heading: "Switch Car with Less Cost",
    intro: `Happy to change cars at the border? Your ${from} to ${to} trip costs less: **starting from ${fareEn}** per trip, one way. Still door to door, still private.`,
    points: ["Door-to-door service", "No walking on the road", "Both cars arranged by us", "Just a car switch at the border"],
    steps: [
      { title: `Pickup in ${from}`, body: `Our first car collects you at your door in ${fromSide} and drives you to the border.` },
      { title: "Switch at the border", body: "Our second car is waiting for you at the Al Khafji–Al Nuwaiseeb border. You change cars there, with your bags." },
      { title: `Drop-off in ${to}`, body: `The second car takes you to your address in ${toSide}.` },
    ],
    car: { name: "Toyota RAV4", passengers: "1–4 passengers", image: { ...RAV4_IMG, srcSet: `${RAV4_IMG.src} ${RAV4_IMG.width}w`, alt: "White Toyota RAV4 for the car switch at the Kuwait border" } },
    priceLabel: `Starting from ${fareEn}`,
    priceUnit: "per trip, one way",
    waLabel: "Book the car-switch option",
    waText: `Hi, I want ${from} to ${to} with a car switch at the border (from ${fareEn})`,
    note: `Only on Riyadh ↔ Kuwait. Prices may vary by date and availability; your final fare is confirmed on WhatsApp before you book.`,
    gaRoute: `${from}-${to}`,
  };
}

export const SWITCH_CAR = {
  riyadhKuwait: en("Riyadh", "Kuwait", "Riyadh", "Kuwait"),
  kuwaitRiyadh: en("Kuwait", "Riyadh", "Kuwait", "Riyadh"),
  riyadhKuwaitAr: {
    locale: "ar",
    eyebrow: "وفّر أكثر",
    heading: "بدّل السيارة بتكلفة أقل",
    intro: `هل يناسبك تبديل السيارة عند الحدود؟ تصبح رحلتك من الرياض إلى الكويت أقل تكلفة: **يبدأ من ${fareAr}** للرحلة في اتجاه واحد. ما زالت من الباب إلى الباب وخاصة بك.`,
    points: ["خدمة من الباب إلى الباب", "لا مشي على الطريق", "السيارتان من ترتيبنا", "فقط تبديل السيارة عند الحدود"],
    steps: [
      { title: "الانطلاق من الرياض", body: "تستقبلك سيارتنا الأولى عند بابك في الرياض وتوصلك إلى الحدود." },
      { title: "التبديل عند الحدود", body: "سيارتنا الثانية بانتظارك عند منفذ الخفجي والنويصيب. تنتقل إليها هناك مع حقائبك." },
      { title: "الوصول إلى الكويت", body: "توصلك السيارة الثانية إلى عنوانك في الكويت." },
    ],
    car: { name: "تويوتا راف 4", passengers: "1–4 ركاب", image: { ...RAV4_IMG, srcSet: `${RAV4_IMG.src} ${RAV4_IMG.width}w`, alt: "تويوتا راف 4 بيضاء لتبديل السيارة عند حدود الكويت" } },
    priceLabel: `يبدأ من ${fareAr}`,
    priceUnit: "للرحلة، اتجاه واحد",
    waLabel: "احجز خيار تبديل السيارة",
    waText: `مرحباً، أريد رحلة من الرياض إلى الكويت مع تبديل السيارة عند الحدود (من ${fareAr})`,
    note: "متاح فقط بين الرياض والكويت. قد تختلف الأسعار حسب التاريخ والتوفر، ونؤكد لك السعر النهائي عبر واتساب قبل الحجز.",
    gaRoute: "Riyadh-Kuwait",
  } satisfies SwitchCarData,
};
