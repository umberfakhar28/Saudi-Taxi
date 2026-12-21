/**
 * Shared, route-correct border wording and booking steps for the UAE
 * pages. The posts are named exactly as people search them: "Al Batha"
 * (Saudi) and "Al Ghuwaifat" (UAE); Qatar routes add Abu Samra (Qatar) and
 * Salwa (Saudi). No promises on crossing times, no visa claims beyond
 * "check the current rules".
 */

import { CROSS_BORDER_EXCLUSIONS, CROSS_BORDER_EXCLUSIONS_AR, CROSS_BORDER_INCLUSIONS, CROSS_BORDER_INCLUSIONS_AR } from "@/lib/routePricing";
import { DAMMAM_ABU_DHABI, DAMMAM_DUBAI, DUBAI_DAMMAM, DUBAI_RIYADH, ABU_DHABI_DAMMAM } from "./pagesA";
import { RIYADH_ABU_DHABI, ABU_DHABI_RIYADH, AL_AHSA_ABU_DHABI, DOHA_DUBAI, DOHA_ABU_DHABI } from "./pagesB";
import type { UaePage } from "./types";

export const UAE_PAGES: UaePage[] = [
  DUBAI_RIYADH, DAMMAM_DUBAI, DUBAI_DAMMAM, DAMMAM_ABU_DHABI, ABU_DHABI_DAMMAM,
  RIYADH_ABU_DHABI, ABU_DHABI_RIYADH, AL_AHSA_ABU_DHABI, DOHA_DUBAI, DOHA_ABU_DHABI,
];

export const uaePage = (slug: string): UaePage => {
  const p = UAE_PAGES.find((x) => x.slug === slug);
  if (!p) throw new Error(`uae: no page "${slug}"`);
  return p;
};

export type BorderStep = { post: string; side: string; text: string };

export function borderSteps(p: UaePage): BorderStep[] {
  const dest = p.destination;
  if (p.locale === "ar") return borderStepsAr(p);
  if (p.borderKind === "qatarToUae") {
    return [
      { post: "Abu Samra", side: "Qatar exit", text: "Passports are stamped out of Qatar; the driver presents the car's papers." },
      { post: "Salwa", side: "Saudi entry", text: "Saudi passport control and customs. Every passenger must be eligible to enter or transit Saudi Arabia." },
      { post: "Al Batha", side: "Saudi exit", text: "About 135 km later, passports are stamped out of Saudi Arabia." },
      { post: "Al Ghuwaifat", side: "UAE entry", text: `UAE passport control and customs, then the E11 to ${dest}.` },
    ];
  }
  if (p.borderKind === "toUae") {
    return [
      { post: "Al Batha", side: "Saudi exit", text: "Passports are stamped out of Saudi Arabia; the driver presents the car's papers." },
      { post: "Al Ghuwaifat", side: "UAE entry", text: "UAE passport control and customs a short drive on, in the same car." },
      { post: dest, side: "Drop-off", text: `Back on the E11 to your address in ${dest}.` },
    ];
  }
  return [
    { post: "Al Ghuwaifat", side: "UAE exit", text: "Passports are stamped out of the UAE; the driver presents the car's papers." },
    { post: "Al Batha", side: "Saudi entry", text: "Saudi passport control and customs a short drive on, in the same car." },
    { post: dest, side: "Drop-off", text: `On through Saudi Arabia to your address in ${dest}.` },
  ];
}

function borderStepsAr(p: UaePage): BorderStep[] {
  const dest = p.destination;
  if (p.borderKind === "qatarToUae") {
    return [
      { post: "أبو سمرة", side: "الخروج من قطر", text: "ختم الخروج من قطر، ويقدّم السائق أوراق السيارة." },
      { post: "سلوى", side: "الدخول إلى السعودية", text: "الجوازات والجمارك السعودية. يجب أن يكون كل راكب مؤهلاً لدخول السعودية أو العبور منها." },
      { post: "البطحاء", side: "الخروج من السعودية", text: "بعد نحو 135 كم، ختم الخروج من السعودية." },
      { post: "الغويفات", side: "الدخول إلى الإمارات", text: `الجوازات والجمارك الإماراتية، ثم طريق E11 إلى ${dest}.` },
    ];
  }
  if (p.borderKind === "toUae") {
    return [
      { post: "البطحاء", side: "الخروج من السعودية", text: "ختم الخروج من السعودية، ويقدّم السائق أوراق السيارة." },
      { post: "الغويفات", side: "الدخول إلى الإمارات", text: "الجوازات والجمارك الإماراتية بعد مسافة قصيرة، في السيارة نفسها." },
      { post: dest, side: "التوصيل", text: `ثم طريق E11 حتى عنوانك في ${dest}.` },
    ];
  }
  return [
    { post: "الغويفات", side: "الخروج من الإمارات", text: "ختم الخروج من الإمارات، ويقدّم السائق أوراق السيارة." },
    { post: "البطحاء", side: "الدخول إلى السعودية", text: "الجوازات والجمارك السعودية بعد مسافة قصيرة، في السيارة نفسها." },
    { post: dest, side: "التوصيل", text: `ثم عبر السعودية حتى عنوانك في ${dest}.` },
  ];
}

export function documents(p: UaePage): string[] {
  if (p.locale === "ar") {
    const visa =
      p.borderKind === "toUae"
        ? "دخول الإمارات: تأشيرة، أو أهلية التأشيرة عند الوصول، لكل راكب"
        : p.borderKind === "toSaudi"
          ? "دخول السعودية: تأشيرة سعودية أو إقامة أو هوية خليجية لكل راكب"
          : "أهلية دخول السعودية أو العبور منها لكل راكب، ودخول الإمارات (تأشيرة أو تأشيرة عند الوصول)";
    return ["جواز سفر صالح لأكثر من 6 أشهر (أو هوية خليجية)", visa, "نسخة من حجز الفندق أو العنوان الذي تتجه إليه"];
  }
  const visa =
    p.borderKind === "toUae"
      ? "UAE entry: a visa, or eligibility for a visa on arrival, for each passenger"
      : p.borderKind === "toSaudi"
        ? "Saudi entry: a Saudi visa, Iqama or GCC national ID for each passenger"
        : "Saudi entry or transit eligibility for each passenger, and UAE entry (visa or visa on arrival)";
  return [
    "Passport valid for 6+ months (or GCC national ID)",
    visa,
    "A copy of your hotel booking or the address you are going to",
  ];
}

export const BORDER_TIMES_NOTE = "Times at the border vary with the day, the hour and the queue; check the current rules for your passport before you travel.";
export const BORDER_TIMES_NOTE_AR = "يختلف وقت الحدود حسب اليوم والساعة والازدحام؛ تحقّق من القواعد الحالية لجوازك قبل السفر.";

export const INCLUDED = CROSS_BORDER_INCLUSIONS;
export const EXCLUDED = CROSS_BORDER_EXCLUSIONS;
export const INCLUDED_AR = CROSS_BORDER_INCLUSIONS_AR;
export const EXCLUDED_AR = CROSS_BORDER_EXCLUSIONS_AR;

export const HOW_STEPS = [
  { title: "Send the trip", text: "Pickup, drop-off, date and passengers, by the form or WhatsApp." },
  { title: "Get the fare", text: "We confirm the car and the price per car, one way." },
  { title: "Confirm", text: "You confirm on WhatsApp and we send the booking details." },
  { title: "Travel", text: "Your driver meets you at the pickup and stays with you to the door." },
];

export const HOW_STEPS_AR = [
  { title: "أرسل الرحلة", text: "مكان الاستلام والتوصيل والتاريخ وعدد الركاب، عبر النموذج أو واتساب." },
  { title: "استلم السعر", text: "نؤكد السيارة والسعر للسيارة، اتجاه واحد." },
  { title: "أكّد الحجز", text: "تؤكد عبر واتساب ونرسل لك تفاصيل الحجز." },
  { title: "انطلق", text: "يقابلك السائق عند الاستلام ويبقى معك حتى الباب." },
];
