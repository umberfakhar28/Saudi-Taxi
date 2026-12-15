/**
 * /our-gallery and /ar/our-gallery albums (Dec 2026). Every photo is a file
 * already on the site; every card links to the page it belongs to (an
 * English path; Arabic pages swap in the /ar twin where one exists).
 *
 * `real: true` marks photos of our own cars (number plates blurred). The
 * other photos are the destination, route and city images the site already
 * uses; they are not presented as photos of our trips.
 *
 * `src` is the grid size (≈800px or smaller), `full` the largest file, for
 * the lightbox. Text is [title, caption, link label] per language; car
 * model names stay in Latin script on the Arabic page.
 */

type Text3 = [string, string, string];

export interface GalleryPhoto {
  src: string;
  full: string;
  href: string;
  en: Text3;
  ar: Text3;
  real?: boolean;
  position?: string;
}

export interface GalleryAlbum {
  id: string;
  cover: string;
  en: { title: string; intro: string };
  ar: { title: string; intro: string };
  photos: GalleryPhoto[];
}

const F = "/images/fleet/";
const FLEET_LINK = { en: "See the fleet", ar: "شاهد الأسطول" };

const car = (file: string, name: string, en: string, ar: string, size: "800" | "full" = "800", position?: string): GalleryPhoto => ({
  src: size === "full" ? `${F}${file}.webp` : `${F}${file}-${size}.webp`,
  full: `${F}${file}.webp`,
  href: "/fleet",
  en: [name, en, FLEET_LINK.en],
  ar: [name, ar, FLEET_LINK.ar],
  real: true,
  position,
});

const pic = (src: string, full: string, href: string, en: Text3, ar: Text3, position?: string): GalleryPhoto =>
  ({ src, full, href, en, ar, position });

export const ALBUMS: GalleryAlbum[] = [
  {
    id: "our-cars",
    cover: `${F}chevrolet-tahoe-gmc-yukon-lineup-800.webp`,
    en: { title: "Our cars", intro: "Real photos of cars from our fleet, from city sedans to big SUVs, vans and buses. Number plates are blurred." },
    ar: { title: "سياراتنا", intro: "صور حقيقية لسيارات من أسطولنا، من سيارات السيدان إلى سيارات الدفع الرباعي الكبيرة والفانات والحافلات. أرقام اللوحات مخفية." },
    photos: [
      car("chevrolet-tahoe-gmc-yukon-lineup", "Tahoe & Yukon", "Full-size SUVs ready for a group transfer", "سيارات دفع رباعي كبيرة جاهزة لنقل مجموعة"),
      car("chevrolet-suburban-exterior", "Chevrolet Suburban", "Full-size SUV for families and long trips", "دفع رباعي كبيرة للعائلات والرحلات الطويلة"),
      car("gmc-yukon-xl-exterior", "GMC Yukon XL", "Extra luggage room for cross-border trips", "مساحة إضافية للحقائب في الرحلات عبر الحدود"),
      car("gmc-yukon-exterior-rear", "GMC Yukon", "Premium SUV, black", "دفع رباعي فاخرة باللون الأسود"),
      car("premium-suvs-lineup-night", "Premium SUVs", "SUVs lined up for an evening job", "سيارات دفع رباعي مصطفة لرحلة مسائية", "800", "center 65%"),
      car("ford-expedition-exterior", "Ford Expedition", "Large SUV for families", "دفع رباعي كبيرة للعائلات"),
      car("toyota-land-cruiser-prado-exterior-riyadh-to-kuwait", "Toyota Land Cruiser Prado", "Mid-size SUV for the Kuwait road", "دفع رباعي متوسطة لطريق الكويت"),
      car("chevrolet-suburban-exterior-rear", "Chevrolet Suburban", "Big boot for suitcases", "صندوق خلفي واسع للحقائب"),
      car("lexus-ls-exterior", "Lexus LS", "Executive sedan", "سيدان لرجال الأعمال"),
      car("lexus-es-exterior", "Lexus ES", "Business sedan", "سيدان مريحة لرحلات العمل"),
      car("ford-taurus-exterior", "Ford Taurus", "Comfortable sedan for intercity trips", "سيدان مريحة للرحلات بين المدن"),
      car("hyundai-sonata-exterior", "Hyundai Sonata", "Sedan, white", "سيدان باللون الأبيض"),
      car("toyota-camry-exterior", "Toyota Camry", "Our everyday sedan", "سيارة السيدان اليومية لدينا"),
      car("toyota-corolla-exterior", "Toyota Corolla", "Compact sedan", "سيدان صغيرة"),
      car("kia-k5-exterior-kuwait-to-khafji", "Kia K5", "Sedan used on the Kuwait to Khafji route", "سيدان على مسار الكويت إلى الخفجي", "full"),
      car("kia-sportage-exterior", "Kia Sportage", "Compact SUV", "دفع رباعي صغيرة"),
      car("chery-tiggo-exterior", "Chery Tiggo", "Compact SUV", "دفع رباعي صغيرة"),
      car("toyota-veloz-exterior", "Toyota Veloz", "Family car with seven seats", "سيارة عائلية بسبعة مقاعد"),
      car("suzuki-ertiga-exterior", "Suzuki Ertiga", "Family car with seven seats", "سيارة عائلية بسبعة مقاعد", "full"),
      car("family-mpv-exterior-night", "Family MPV", "Sliding doors and room for the family", "أبواب منزلقة ومساحة للعائلة"),
      car("hyundai-staria-exterior", "Hyundai Staria", "Modern van for families and small groups", "فان حديثة للعائلات والمجموعات الصغيرة", "full"),
      car("force-urbania-exterior-qatar-to-riyadh", "Force Urbania", "Van for groups on the Qatar road", "فان للمجموعات على طريق قطر"),
      car("toyota-coaster-exterior", "Toyota Coaster", "Minibus for larger groups", "حافلة صغيرة للمجموعات الكبيرة"),
    ],
  },
  {
    id: "borders-and-roads",
    cover: "/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway-768.webp",
    en: { title: "Borders and roads", intro: "The crossings and highways our drivers know well: King Fahd Causeway, Salwa, Al Khafji and the long desert roads." },
    ar: { title: "المنافذ والطرق", intro: "المنافذ والطرق السريعة التي يعرفها سائقونا جيداً: جسر الملك فهد وسلوى والخفجي والطرق الصحراوية الطويلة." },
    photos: [
      pic("/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp", "/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp", "/riyadh-to-bahrain-taxi-service",
        ["King Fahd Causeway", "The bridge between Saudi Arabia and Bahrain", "Riyadh to Bahrain"], ["جسر الملك فهد", "الجسر بين السعودية والبحرين", "من الرياض إلى البحرين"]),
      pic("/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-800.webp", "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp", "/bahrain-to-dammam-taxi-service",
        ["Causeway at sunset", "Bahrain to Dammam, door to door", "Bahrain to Dammam"], ["الجسر عند الغروب", "من البحرين إلى الدمام، من الباب إلى الباب", "من البحرين إلى الدمام"]),
      pic("/images/routes/dammam-to-bahrain/dammam-to-bahrain-taxi-king-fahd-causeway-768.webp", "/images/routes/dammam-to-bahrain/dammam-to-bahrain-taxi-king-fahd-causeway.webp", "/dammam-to-bahrain-taxi-service",
        ["Dammam to Bahrain", "Heading for the causeway", "Dammam to Bahrain"], ["من الدمام إلى البحرين", "في الطريق إلى الجسر", "من الدمام إلى البحرين"]),
      pic("/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp", "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp", "/qatar-to-dammam-taxi-service",
        ["Salwa border", "The Saudi–Qatar crossing", "Qatar to Dammam"], ["منفذ سلوى", "المنفذ بين السعودية وقطر", "من قطر إلى الدمام"]),
      pic("/images/home/routes/riyadh-to-qatar-route-600.webp", "/images/home/routes/riyadh-to-qatar-route.webp", "/riyadh-to-qatar-taxi-service",
        ["Road to Doha", "Riyadh to Doha by private car", "Riyadh to Doha"], ["الطريق إلى الدوحة", "من الرياض إلى الدوحة بسيارة خاصة", "من الرياض إلى الدوحة"]),
      pic("/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp", "/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp", "/riyadh-to-kuwait-taxi-service",
        ["Al Khafji – Nuwaiseeb", "The coastal crossing into Kuwait", "Riyadh to Kuwait"], ["الخفجي – النويصيب", "المنفذ الساحلي إلى الكويت", "من الرياض إلى الكويت"]),
      pic("/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-768.webp", "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road.webp", "/riyadh-to-kuwait-taxi-service",
        ["Riyadh to Kuwait by road", "Kuwait City towers at the end of the drive", "Riyadh to Kuwait"], ["من الرياض إلى الكويت براً", "أبراج الكويت في نهاية الطريق", "من الرياض إلى الكويت"]),
      pic("/images/home/routes/khafji-to-kuwait-route-600.webp", "/images/home/routes/khafji-to-kuwait-route.webp", "/khafji-to-kuwait-taxi-service",
        ["Khafji to Kuwait", "A short hop over the border", "Khafji to Kuwait"], ["من الخفجي إلى الكويت", "رحلة قصيرة عبر الحدود", "من الخفجي إلى الكويت"]),
      pic("/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway-800.webp", "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp", "/riyadh-to-dubai-taxi-service",
        ["Into Dubai", "The last stretch of the Riyadh to Dubai drive", "Riyadh to Dubai"], ["الوصول إلى دبي", "آخر جزء من الطريق بين الرياض ودبي", "من الرياض إلى دبي"]),
      pic("/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway-768.webp", "/images/routes/riyadh-to-bahrain/sunset-suv-desert-causeway.webp", "/riyadh-to-bahrain-taxi-service",
        ["Desert road", "Eastern Province, on the way to the coast", "Riyadh to Bahrain"], ["طريق صحراوي", "المنطقة الشرقية في الطريق إلى الساحل", "من الرياض إلى البحرين"]),
      pic("/images/routes/jubail-to-bahrain/jubail-to-bahrain-taxi-768.webp", "/images/routes/jubail-to-bahrain/jubail-to-bahrain-taxi.webp", "/jubail-to-bahrain-taxi-service",
        ["Jubail to Bahrain", "The coast road from Jubail", "Jubail to Bahrain"], ["من الجبيل إلى البحرين", "الطريق الساحلي من الجبيل", "من الجبيل إلى البحرين"]),
      pic("/images/home/routes/riyadh-to-kuwait-route-600.webp", "/images/home/routes/riyadh-to-kuwait-route.webp", "/routes",
        ["Open desert highway", "Long, straight Saudi roads", "All routes"], ["طريق صحراوي مفتوح", "طرق سعودية طويلة ومستقيمة", "كل المسارات"]),
    ],
  },
  {
    id: "gcc-cities",
    cover: "/destinations/doha-corniche-skyline.webp",
    en: { title: "GCC cities", intro: "Where our cross-border trips end: Doha, Dubai, Abu Dhabi, Kuwait City, Manama and more." },
    ar: { title: "مدن الخليج", intro: "حيث تنتهي رحلاتنا عبر الحدود: الدوحة ودبي وأبوظبي ومدينة الكويت والمنامة وغيرها." },
    photos: [
      pic("/destinations/doha-corniche-skyline.webp", "/destinations/doha-corniche-skyline.webp", "/destinations/doha",
        ["Doha, Qatar", "The Corniche skyline at dusk", "Doha guide"], ["الدوحة، قطر", "أفق الكورنيش عند الغروب", "دليل الدوحة"]),
      pic("/destinations/dubai-skyline-burj-khalifa.webp", "/destinations/dubai-skyline-burj-khalifa.webp", "/destinations/dubai",
        ["Dubai, UAE", "Burj Khalifa and Downtown", "Dubai guide"], ["دبي، الإمارات", "برج خليفة ووسط المدينة", "دليل دبي"]),
      pic("/images/routes/riyadh-to-dubai/riyadh-to-dubai-hero.webp", "/images/routes/riyadh-to-dubai/riyadh-to-dubai-hero.webp", "/riyadh-to-dubai-taxi-service",
        ["Arriving in Dubai", "Door to door from Riyadh", "Riyadh to Dubai"], ["الوصول إلى دبي", "من الباب إلى الباب انطلاقاً من الرياض", "من الرياض إلى دبي"]),
      pic("/destinations/abu-dhabi-louvre.webp", "/destinations/abu-dhabi-louvre.webp", "/destinations/abu-dhabi",
        ["Abu Dhabi, UAE", "Louvre Abu Dhabi on Saadiyat Island", "Abu Dhabi guide"], ["أبوظبي، الإمارات", "متحف اللوفر أبوظبي في جزيرة السعديات", "دليل أبوظبي"]),
      pic("/destinations/kuwait-city-towers-skyline-800.webp", "/destinations/kuwait-city-towers-skyline-1200.webp", "/destinations/kuwait-city",
        ["Kuwait City", "The Kuwait Towers at sunset", "Kuwait City guide"], ["مدينة الكويت", "أبراج الكويت عند الغروب", "دليل مدينة الكويت"]),
      pic("/destinations/manama-skyline-world-trade-center.webp", "/destinations/manama-skyline-world-trade-center.webp", "/destinations/manama",
        ["Manama, Bahrain", "Bahrain World Trade Center", "Manama guide"], ["المنامة، البحرين", "مركز البحرين التجاري العالمي", "دليل المنامة"]),
      pic("/destinations/sharjah-waterfront-mosque.webp", "/destinations/sharjah-waterfront-mosque.webp", "/destinations/sharjah",
        ["Sharjah, UAE", "The waterfront and its mosque", "Sharjah guide"], ["الشارقة، الإمارات", "الواجهة البحرية والمسجد", "دليل الشارقة"]),
      pic("/destinations/muscat-mutrah-corniche.webp", "/destinations/muscat-mutrah-corniche.webp", "/destinations/muscat",
        ["Muscat, Oman", "Mutrah Corniche and the mountains", "Muscat guide"], ["مسقط، عُمان", "كورنيش مطرح والجبال", "دليل مسقط"]),
    ],
  },
  {
    id: "saudi-cities",
    cover: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
    en: { title: "Saudi cities", intro: "Riyadh, our hub, and the cities we drive between across the Kingdom." },
    ar: { title: "مدن السعودية", intro: "الرياض مركزنا، والمدن التي نتنقل بينها في كل أنحاء المملكة." },
    photos: [
      pic("/images/doha-to-riyadh/kingdom-centre-riyadh.webp", "/images/doha-to-riyadh/kingdom-centre-riyadh.webp", "/services/riyadh",
        ["Riyadh", "Kingdom Centre: Riyadh is our hub", "Car with driver in Riyadh"], ["الرياض", "برج المملكة: الرياض مركزنا", "سيارة مع سائق في الرياض"]),
      pic("/images/doha-to-riyadh/boulevard-city-riyadh.webp", "/images/doha-to-riyadh/boulevard-city-riyadh.webp", "/services/riyadh",
        ["Boulevard City, Riyadh", "Evenings out in the capital", "Car with driver in Riyadh"], ["بوليفارد سيتي، الرياض", "أمسيات العاصمة", "سيارة مع سائق في الرياض"]),
      pic("/destinations/riyadh-skyline-night.webp", "/destinations/riyadh-skyline-night.webp", "/riyadh-airport-taxi-service",
        ["Riyadh at night", "The skyline after dark", "Riyadh airport transfers"], ["الرياض ليلاً", "أفق المدينة بعد الغروب", "التوصيل من مطار الرياض"]),
      pic("/destinations/jeddah-corniche-skyline.webp", "/destinations/jeddah-corniche-skyline.webp", "/services/jeddah",
        ["Jeddah", "The Corniche and King Fahd's Fountain", "Car with driver in Jeddah"], ["جدة", "الكورنيش ونافورة الملك فهد", "سيارة مع سائق في جدة"]),
      pic("/destinations/dammam-eastern-province-skyline.webp", "/destinations/dammam-eastern-province-skyline.webp", "/services/dammam",
        ["Dammam", "The Eastern Province coast", "Car with driver in Dammam"], ["الدمام", "ساحل المنطقة الشرقية", "سيارة مع سائق في الدمام"]),
      pic("/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp", "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-1200.webp", "/services/khobar",
        ["Al Khobar", "The Water Tower and the promenade", "Car with driver in Al Khobar"], ["الخبر", "برج المياه والممشى", "سيارة مع سائق في الخبر"]),
      pic("/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-800.webp", "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp", "/services/al-ahsa",
        ["Al-Ahsa", "Palm oasis and heritage", "Car with driver in Al-Ahsa"], ["الأحساء", "واحة النخيل والتراث", "سيارة مع سائق في الأحساء"], "center 70%"),
      pic("/images/jubail/jubail-coastal-road-industrial-skyline-800.webp", "/images/jubail/jubail-coastal-road-industrial-skyline-1200.webp", "/services/jubail",
        ["Jubail", "The coast road", "Car with driver in Jubail"], ["الجبيل", "الطريق الساحلي", "سيارة مع سائق في الجبيل"]),
      pic("/destinations/taif-mountain-city-view.webp", "/destinations/taif-mountain-city-view.webp", "/services/taif",
        ["Taif", "The mountain road above Makkah", "Car with driver in Taif"], ["الطائف", "الطريق الجبلي فوق مكة المكرمة", "سيارة مع سائق في الطائف"]),
      pic("/destinations/abha-asir-mountains-view.webp", "/destinations/abha-asir-mountains-view.webp", "/services/abha",
        ["Abha", "The green Asir mountains", "Car with driver in Abha"], ["أبها", "جبال عسير الخضراء", "سيارة مع سائق في أبها"]),
    ],
  },
  {
    id: "makkah-madinah",
    cover: "/images/images-gulf/madinah-attractions.webp",
    en: { title: "Makkah and Madinah", intro: "Umrah and Ziyarat trips between Jeddah, Makkah, Madinah and Taif, with help at every stop." },
    ar: { title: "مكة المكرمة والمدينة المنورة", intro: "رحلات العمرة والزيارة بين جدة ومكة المكرمة والمدينة المنورة والطائف، مع المساعدة في كل محطة." },
    photos: [
      pic("/images/images-gulf/makkah-attractions.webp", "/images/images-gulf/makkah-attractions.webp", "/services/makkah",
        ["Makkah", "The Holy City and the Clock Tower", "Car with driver in Makkah"], ["مكة المكرمة", "المدينة المقدسة وبرج الساعة", "سيارة مع سائق في مكة"]),
      pic("/images/distance/makkah.webp", "/images/distance/makkah.webp", "/jeddah-to-makkah-taxi-service",
        ["Masjid al-Haram", "The Grand Mosque", "Jeddah to Makkah"], ["المسجد الحرام", "الحرم المكي الشريف", "من جدة إلى مكة"]),
      pic("/images/images-gulf/madinah-attractions.webp", "/images/images-gulf/madinah-attractions.webp", "/services/madinah",
        ["Madinah", "Al-Masjid an-Nabawi", "Car with driver in Madinah"], ["المدينة المنورة", "المسجد النبوي الشريف", "سيارة مع سائق في المدينة"]),
      pic("/images/distance/madinah.webp", "/images/distance/madinah.webp", "/makkah-to-madinah-taxi-service",
        ["The Green Dome", "Al-Masjid an-Nabawi at sunrise", "Makkah to Madinah"], ["القبة الخضراء", "المسجد النبوي عند الشروق", "من مكة إلى المدينة"]),
      pic("/images/home/routes/makkah-to-madinah-route-600.webp", "/images/home/routes/makkah-to-madinah-route.webp", "/makkah-to-madinah-taxi-service",
        ["On the road to Madinah", "Dates and Arabic coffee on the way", "Makkah to Madinah"], ["في الطريق إلى المدينة", "تمر وقهوة عربية في الطريق", "من مكة إلى المدينة"]),
      pic("/images/home/routes/jeddah-to-makkah-route-600.webp", "/images/home/routes/jeddah-to-makkah-route.webp", "/jeddah-to-makkah-taxi-service",
        ["Jeddah to Makkah", "The Clock Tower comes into view", "Jeddah to Makkah"], ["من جدة إلى مكة", "برج الساعة يظهر في الأفق", "من جدة إلى مكة"]),
      pic("/images/home/routes/madinah-airport-taxi-600.webp", "/images/home/routes/madinah-airport-taxi.webp", "/madina-airport-taxi-service",
        ["Madinah airport pickup", "Met at the terminal", "Madinah airport transfers"], ["الاستقبال من مطار المدينة", "نستقبلك عند صالة الوصول", "التوصيل من مطار المدينة"]),
      pic("/images/private-chauffeur-luggage-assistance-madinah.webp", "/images/private-chauffeur-luggage-assistance-madinah.webp", "/umrah-taxi-services",
        ["Help with the bags", "Door to door for pilgrims", "Umrah transport"], ["المساعدة في الحقائب", "من الباب إلى الباب للمعتمرين", "نقل المعتمرين"]),
    ],
  },
];
