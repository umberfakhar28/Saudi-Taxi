/**
 * The only pages that currently exist in both English and Arabic.
 * Used by the language switcher (EN <-> AR) and by generatePageMetadata's
 * hreflangPath param. Keep in sync with src/app/ar/* — do not add an entry
 * here until the actual Arabic page route exists.
 */
export const BILINGUAL_PAGES: { en: string; ar: string; labelEn: string; labelAr: string }[] = [
  { en: "/", ar: "/ar", labelEn: "Home", labelAr: "الرئيسية" },
  { en: "/border-crossing", ar: "/ar/border-crossing", labelEn: "Border Crossing", labelAr: "عبور الحدود" },
  { en: "/dammam-airport-to-bahrain-taxi-service", ar: "/ar/dammam-airport-to-bahrain-taxi-service", labelEn: "Dammam Airport to Bahrain", labelAr: "مطار الدمام إلى البحرين" },
  { en: "/dammam-airport-to-qatar-taxi-service", ar: "/ar/dammam-airport-to-qatar-taxi-service", labelEn: "Dammam Airport to Qatar", labelAr: "مطار الدمام إلى قطر" },
  { en: "/contact-us", ar: "/ar/contact-us", labelEn: "Contact Us", labelAr: "تواصل معنا" },
  { en: "/book-online", ar: "/ar/book-online", labelEn: "Book Online", labelAr: "الحجز عبر الإنترنت" },
  { en: "/bahrain-to-dammam-taxi-service", ar: "/ar/bahrain-to-dammam-taxi-service", labelEn: "Bahrain to Dammam", labelAr: "البحرين إلى الدمام" },
  { en: "/dammam-to-bahrain-taxi-service", ar: "/ar/dammam-to-bahrain-taxi-service", labelEn: "Dammam to Bahrain", labelAr: "الدمام إلى البحرين" },
  { en: "/riyadh-to-qatar-taxi-service", ar: "/ar/riyadh-to-qatar-taxi-service", labelEn: "Riyadh to Doha", labelAr: "الرياض إلى الدوحة" },
  { en: "/riyadh-to-kuwait-taxi-service", ar: "/ar/riyadh-to-kuwait-taxi-service", labelEn: "Riyadh to Kuwait", labelAr: "الرياض إلى الكويت" },
  { en: "/riyadh-to-bahrain-taxi-service", ar: "/ar/riyadh-to-bahrain-taxi-service", labelEn: "Riyadh to Bahrain", labelAr: "الرياض إلى البحرين" },
  { en: "/fleet", ar: "/ar/fleet", labelEn: "Our Fleet", labelAr: "أسطولنا" },
  { en: "/qatar-to-dammam-taxi-service", ar: "/ar/qatar-to-dammam-taxi-service", labelEn: "Qatar to Dammam", labelAr: "قطر إلى الدمام" },
  { en: "/services/al-ahsa", ar: "/ar/services/al-ahsa", labelEn: "Al-Ahsa", labelAr: "الأحساء" },
  { en: "/services/umluj", ar: "/ar/services/umluj", labelEn: "Umluj", labelAr: "أملج" },
  { en: "/services/jubail", ar: "/ar/services/jubail", labelEn: "Jubail", labelAr: "الجبيل" },
  { en: "/qatar-to-riyadh-taxi-service", ar: "/ar/qatar-to-riyadh-taxi-service", labelEn: "Doha to Riyadh", labelAr: "الدوحة إلى الرياض" },
  // Company pages, Dec 2026
  { en: "/about-us", ar: "/ar/about-us", labelEn: "About Us", labelAr: "من نحن" },
  { en: "/testimonials", ar: "/ar/testimonials", labelEn: "Testimonials", labelAr: "آراء العملاء" },
  { en: "/our-gallery", ar: "/ar/our-gallery", labelEn: "Gallery", labelAr: "معرض الصور" },
  { en: "/hotel-transfers", ar: "/ar/hotel-transfers", labelEn: "Hotel Transfers", labelAr: "التوصيل الفندقي" },
  { en: "/private-taxi", ar: "/ar/private-taxi", labelEn: "Private Taxi", labelAr: "تاكسي خاص" },
  { en: "/umrah-transport-package", ar: "/ar/umrah-transport-package", labelEn: "Umrah Transport Package", labelAr: "باقة نقل العمرة" },
  { en: "/ziyarat-services-in-saudi-arabia", ar: "/ar/ziyarat-services-in-saudi-arabia", labelEn: "Ziyarat Services", labelAr: "خدمات الزيارة" },
  { en: "/corporate-transportation-services", ar: "/ar/corporate-transportation-services", labelEn: "Corporate Transportation", labelAr: "نقل الشركات" },
];

export function arabicPathFor(englishPath: string): string {
  const match = BILINGUAL_PAGES.find((p) => p.en === englishPath);
  return match ? match.ar : "/ar";
}

export function englishPathFor(arabicPath: string): string {
  const match = BILINGUAL_PAGES.find((p) => p.ar === arabicPath);
  return match ? match.en : "/";
}

/**
 * A link written as an English path, for a page in `locale`: on Arabic
 * pages it becomes the /ar twin when one exists, and stays English
 * otherwise (never /ar, unlike arabicPathFor). Hash fragments are kept.
 */
export function localizedPath(englishPath: string, locale: "en" | "ar"): string {
  if (locale === "en") return englishPath;
  const [path, hash] = englishPath.split("#");
  const match = BILINGUAL_PAGES.find((p) => p.en === path);
  return (match ? match.ar : path) + (hash ? `#${hash}` : "");
}
