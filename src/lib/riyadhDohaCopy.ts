/**
 * Section copy for RiyadhDohaPage, English and Arabic. Facts and their
 * sources: see the header of lib/riyadhDoha.ts. [text](/path) and **bold**
 * render through rich(); Arabic links only point at Arabic pages that exist
 * (or at English pages where no Arabic twin exists, marked "EN").
 */
import type { Lang } from "./riyadhDoha";

export type RdCopy = typeof EN;

const EN = {
  breadcrumb: ["Home", "Routes", "Riyadh to Doha"],
  breadcrumbHrefs: ["/", "/routes"],
  eyebrow: "Saudi Arabia → Qatar · via the Salwa border",
  h1: "Riyadh to Doha Taxi: Private Car with Driver, Door to Door 24/7",
  sub: "A private taxi from Riyadh to Doha: one car and one driver from your door in Riyadh to your address in Doha, about 580 km through the Salwa border.",
  chips: ["Per car, not per person", "24/7", "English & Arabic speaking drivers", "Door to door", "Invoice issued"],
  fromBadge: (p: string) => `Starting from ${p}`,
  bookHeading: "Book your Riyadh to Doha taxi",
  from: "Riyadh",
  to: "Doha",

  introTitle: "Your Riyadh to Qatar Taxi, Door to Door",
  intro: [
    "Our Riyadh to Qatar taxi is a private car booked for your group alone. One driver picks you up at your home, hotel or [Riyadh airport (RUH)](/riyadh-airport-taxi-service) and drives you all the way to your address in Doha: no shared seats, no changing cars at the border, and **one price per car**.",
    "The [Riyadh to Doha distance by road](/distance/doha-to-riyadh) is about 580 km, and the trip takes 6.5–7.5 hours with the border. Starting somewhere else in the Kingdom? See our [Saudi Arabia to Qatar taxi](/saudi-arabia-to-qatar-taxi-service), or browse [all our GCC border crossings](/border-crossing).",
  ],

  routeTitle: "How the Riyadh to Doha Road Trip Works",
  routeIntro: "Five stops, one car, one driver. Distances and times between stops are approximate.",
  routeTotal: "Total: about **580 km** · **6.5–7.5 hours** door to door, with the border",
  routeNote: "Traffic, prayer stops and border queues change the timing; weekends, holidays and big events in Doha can add time at the border. Our rest stop is near [Al-Ahsa](/services/al-ahsa).",

  // Restored Dec 2026: the pre-redesign page answered "how far / how long"
  // and "taxi or flight" with these two tables (routeData riyadhToQatar).
  timeTitle: "Riyadh to Doha Distance and Travel Time",
  timeIntro: "Riyadh is about 580 km from Doha by road. Most of the drive is Saudi highway; the border and the last run into Doha take about two hours between them.",
  timeHead: ["Part of the journey", "Typical time"],
  timeRows: [
    ["Riyadh to the Salwa border, via Al-Ahsa", "About 5 hours, with a rest stop"],
    ["Salwa and Abu Samra border posts", "30–60 minutes outside peak times"],
    ["Abu Samra to central Doha", "About 1 hour"],
    ["Whole trip, door to door (about 580 km)", "6.5–7.5 hours"],
  ],
  timeMore: "Full breakdown and the best times to set off: [Riyadh to Doha distance by road](/distance/doha-to-riyadh).",
  vsTitle: "Riyadh to Doha Taxi vs Flight",
  vsIntro: "Flying is quicker for one person with light bags. A taxi from Riyadh to Doha usually wins for families, groups and heavy luggage: one fare covers the whole car, door to door.",
  vsHead: ["", "Private taxi", "Flight"],
  vsRows: [
    ["Door-to-door time", "6.5–7.5 hours", "Under 2 hours in the air, plus getting to RUH, check-in, security and the ride from DOH"],
    ["Check-in", "None: the trip starts at your door", "Arrive well before departure"],
    ["Luggage", "Set by the vehicle: up to 6 large bags in a GMC Yukon", "Set by your airline fare; extra bags cost more"],
    ["Cost for a group", "One fare for the whole car", "One ticket per person"],
    ["Departure time", "Whenever you choose, day or night", "The airline's schedule"],
  ],
  mapLabel: "Map of the road from Riyadh through Al-Ahsa and the Salwa / Abu Samra border to Doha",
  mapBorder: "Salwa · Abu Samra",
  mapSea: "Arabian Gulf",
  mapCountries: { ksa: "SAUDI ARABIA", qatar: "QATAR", bahrain: "BAHRAIN" },

  pricesTitle: "Riyadh to Qatar Taxi Prices by Vehicle",
  pricesIntro: "Three classes of car, one fixed price per vehicle. Pick the one that fits your group and your bags.",
  onRequest: "On request",
  fromPrice: (p: string) => `From ${p}`,
  bookWa: "Book on WhatsApp",
  quoteWa: "Get a quote on WhatsApp",
  select: "Select this vehicle",
  bagsLabel: (n: number) => `${n} bags`,
  photoSoon: "Photo coming soon",
  priceNotes: [
    "Prices are per vehicle, one way. Prices may vary by date and availability.",
    "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included.",
    "Meals, extra stops and extra waiting time are not included either.",
  ],
  // Small link to the NADEC ↔ Doha section of the Doha to Riyadh page (7 Dec 2026).
  nadecTeaser: { text: "Travelling from NADEC to Doha Airport?", href: "/qatar-to-riyadh-taxi-service#nadec" },

  includedTitle: "What's Included, and How You Pay",
  included: [
    { icon: "car", title: "Private car", text: "Booked for your group only, never shared." },
    { icon: "user", title: "One driver all the way", text: "Licensed driver from Riyadh to Doha, border included." },
    { icon: "fuel", title: "Fuel & tolls", text: "Fuel and road tolls for the whole route." },
    { icon: "shield", title: "Border fees & insurance", text: "The vehicle's border fees and insurance for the crossing." },
    { icon: "clock", title: "Free waiting", text: "60 minutes at airports, 15 minutes at other pickups." },
    { icon: "coffee", title: "Rest stop", text: "A planned break near Al-Ahsa, more on request." },
  ],
  payTitle: "Payment",
  pay: [
    "**Cash** to your driver after drop-off",
    "**Bank transfer** after pickup",
    "**Payment link** by card (+15% card / payment link fee)",
  ],
  payNote: "No advance payment. An **invoice is issued** for every trip.",
  airportTitle: "Airports",
  airport: "Flying into Riyadh? We **track your flight** into RUH and wait 60 minutes free after landing. Catching a flight from **Hamad International (DOH)**? Leave Riyadh at least 10 hours before departure.",

  placesTitle: "Top Places to Visit in Qatar",
  placesIntro: "Doha's sights are spread out, so a car helps. Pick a place and we'll put it in the booking form.",
  placesTip: "**Best weather:** roughly November to March; December to February is the coolest. May to September is very hot.",
  placesMore: "Planning more? Read our [Doha city guide](/destinations/doha) and our [Doha travel guide for visitors from Riyadh](/blog/doha-travel-guide-from-riyadh).",
  bestFor: "Best for",
  rideTo: (p: string) => `Ride to ${p}`,
  orWa: "or WhatsApp",
  guideLink: "Guide",
  placeWa: (p: string) => `Hi, I want to book Riyadh to ${p}`,

  hotelsTitle: "Popular Hotels in Doha",
  hotelsIntro: "Staying at a hotel? Pick it and we'll drop you at the door. We are not affiliated with these hotels; book your room with them directly.",
  rideHotel: (h: string) => `Riyadh to ${h}`,
  hotelFill: (h: string) => `${h}, Doha`,
  hotelWa: (h: string) => `Hi, I want to book Riyadh to ${h}, Doha`,

  visaTitle: "Visa & Entry Information for Qatar",
  visaIntro: "Your documents are your part of the trip. A short guide to what usually applies:",
  visaCards: [
    { title: "Visitors: Hayya", text: "Qatar issues visitor entry visas through **Hayya** (hayya.qa and the Hayya app), its official visa platform. Check the category for your nationality and apply before you travel." },
    { title: "GCC citizens", text: "Citizens of GCC countries **don't need a visa** for Qatar and can usually enter with their **national ID card**." },
    { title: "GCC residents", text: "Residents of GCC countries can apply for the **GCC resident visa on Hayya**. Your residence permit must be valid; check the conditions on Hayya." },
    { title: "Leaving Saudi Arabia", text: "Residents of Saudi Arabia need a valid **exit & re-entry visa** to leave and come back. See below." },
  ],
  linksTitle: "Official and tourism sources",
  links: [
    { href: "https://hayya.qa/en", label: "Hayya", note: "Qatar's official visa platform" },
    { href: "https://visitqatar.com/", label: "Visit Qatar", note: "Qatar Tourism's official site" },
    { href: "https://www.discoverqatar.qa/", label: "Discover Qatar", note: "Qatar Airways' tours and stopovers company" },
  ],
  linksNote: "Links only; we are not partners of these organisations.",
  disclaimer: "This information is for general guidance only. Entry rules can change. Please check your documents and visa requirements with the official authorities before you travel.",

  exitTitle: "Exit & Re-entry for Saudi Residents",
  exitText: [
    "If you live in Saudi Arabia on an iqama, you need a valid **exit & re-entry visa** to leave the Kingdom and come back. It is issued through official channels such as **Absher** or **Muqeem**, by you or your employer.",
    "We don't issue visas and we aren't a government service. We can guide you on what to check before you go, and we provide the **ride**: a private car from Riyadh to the Qatar border at Salwa / Abu Samra **and back**, with one driver for the whole trip.",
  ],
  exitCta: "Ask about exit & re-entry on WhatsApp",
  exitWa: "Hi, I need help with exit & re-entry for a Riyadh to Doha trip",

  faqTitle: "Riyadh to Doha Taxi: Quick Answers",

  returnTitle: "Coming back?",
  returnText: "Book a [taxi from Doha to Riyadh](/qatar-to-riyadh-taxi-service): same prices, same border, the other way.",
  relatedTitle: "Related Routes",
  related: [
    { href: "/qatar-to-riyadh-taxi-service", label: "Doha to Riyadh" },
    { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport to Qatar" },
    { href: "/qatar-to-dammam-taxi-service", label: "Doha to Dammam" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar" },
    { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain" },
    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai" },
    { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait" },
  ],
  alsoUseful: "Need a car around Riyadh before you leave? Hire a [car with driver by the hour or day](/car-with-driver-saudi-arabia) or see our [taxi service in Riyadh](/services/riyadh).",

  ctaTitle: "Ready for Doha?",
  ctaText: "Book online in two steps, or send us your date on WhatsApp. One price per car, 24/7.",
  ctaBook: "Book your car",
  ctaWa: "WhatsApp us",
  ctaWaMessage: "Hi, I want to book a taxi from Riyadh to Doha",
};

const AR: RdCopy = {
  breadcrumb: ["الرئيسية", "الوجهات", "الرياض إلى الدوحة"],
  breadcrumbHrefs: ["/ar", "/ar/border-crossing"],
  eyebrow: "السعودية ← قطر · عبر منفذ سلوى",
  h1: "تاكسي من الرياض إلى الدوحة: احجز سيارة خاصة مع سائق أونلاين، على مدار الساعة من الباب إلى الباب",
  sub: "سيارة واحدة وسائق واحد من باب منزلك في الرياض إلى عنوانك في الدوحة: نحو 580 كم عبر منفذ سلوى.",
  chips: ["السعر للسيارة لا للراكب", "على مدار الساعة", "سائقون يتحدثون العربية والإنجليزية", "من الباب إلى الباب", "فاتورة لكل رحلة"],
  fromBadge: (p: string) => `ابتداءً من ${p}`,
  bookHeading: "احجز تاكسي من الرياض إلى الدوحة",
  from: "الرياض",
  to: "الدوحة",

  introTitle: "تاكسي من الرياض إلى قطر من الباب إلى الباب",
  intro: [
    "التاكسي من الرياض إلى قطر سيارة خاصة لمجموعتك وحدها. يستقبلك سائق واحد من منزلك أو فندقك أو مطار الملك خالد بالرياض، ويوصلك حتى عنوانك في الدوحة: لا مقاعد مشتركة، ولا تغيير للسيارة عند الحدود، و**سعر واحد للسيارة**.",
    "المسافة من الرياض إلى الدوحة براً نحو 580 كم، وتستغرق الرحلة 6.5 إلى 7.5 ساعات مع الحدود. تنطلق من مدينة أخرى؟ اطّلع على [جميع رحلات عبور الحدود](/ar/border-crossing) أو [مطار الدمام إلى قطر](/ar/dammam-airport-to-qatar-taxi-service).",
  ],

  routeTitle: "كيف تسير الرحلة البرية من الرياض إلى الدوحة",
  routeIntro: "خمس محطات، سيارة واحدة، سائق واحد. المسافات والأوقات بين المحطات تقريبية.",
  routeTotal: "الإجمالي: نحو **580 كم** · **6.5 إلى 7.5 ساعات** من الباب إلى الباب، شاملة الحدود",
  timeTitle: "المسافة من الرياض إلى الدوحة ومدة الرحلة",
  timeIntro: "تبعد الرياض عن الدوحة نحو 580 كم براً. معظم الطريق طرق سريعة داخل السعودية، ويستغرق المنفذان والجزء الأخير إلى الدوحة نحو ساعتين.",
  timeHead: ["مرحلة الرحلة", "الوقت المعتاد"],
  timeRows: [
    ["من الرياض إلى منفذ سلوى مروراً بالأحساء", "نحو 5 ساعات مع استراحة"],
    ["منفذا سلوى وأبو سمرة", "من 30 إلى 60 دقيقة خارج أوقات الذروة"],
    ["من أبو سمرة إلى وسط الدوحة", "نحو ساعة"],
    ["الرحلة كاملة من الباب إلى الباب (نحو 580 كم)", "من 6.5 إلى 7.5 ساعات"],
  ],
  timeMore: "المراحل والمستندات ونصائح الطريق: [من الرياض إلى قطر بالسيارة، كم ساعة](/ar/blog/riyadh-to-qatar-by-car).",
  vsTitle: "التاكسي أم الطيران من الرياض إلى الدوحة؟",
  vsIntro: "الطيران أسرع لمسافر واحد بحقيبة خفيفة. أما العائلات والمجموعات وأصحاب الأمتعة الكثيرة فالتاكسي أنسب غالباً: أجرة واحدة للسيارة كلها، من الباب إلى الباب.",
  vsHead: ["", "تاكسي خاص", "الطيران"],
  vsRows: [
    ["الوقت من الباب إلى الباب", "من 6.5 إلى 7.5 ساعات", "أقل من ساعتين في الجو، يضاف إليها الذهاب إلى مطار الرياض وإجراءات السفر والانتقال من مطار حمد"],
    ["إجراءات المطار", "لا شيء: تبدأ الرحلة من بابك", "الحضور قبل الإقلاع بوقت كافٍ"],
    ["الأمتعة", "حسب السيارة: حتى 6 حقائب كبيرة في جي إم سي يوكن", "حسب تذكرة الطيران، والحقائب الإضافية بتكلفة"],
    ["التكلفة للمجموعة", "أجرة واحدة للسيارة كلها", "تذكرة لكل شخص"],
    ["وقت الانطلاق", "في أي وقت تختاره ليلاً أو نهاراً", "حسب جدول شركة الطيران"],
  ],
  routeNote: "يتغيّر الوقت حسب الزحام والتوقف للصلاة وطوابير المنفذ؛ وقد تطول إجراءات الحدود في عطلات نهاية الأسبوع والمناسبات الكبرى في الدوحة. استراحتنا قرب الأحساء.",
  mapLabel: "خريطة الطريق من الرياض عبر الأحساء ومنفذ سلوى / أبو سمرة إلى الدوحة",
  mapBorder: "سلوى · أبو سمرة",
  mapSea: "الخليج العربي",
  mapCountries: { ksa: "السعودية", qatar: "قطر", bahrain: "البحرين" },

  pricesTitle: "أسعار التاكسي من الرياض إلى قطر حسب السيارة",
  pricesIntro: "ثلاث فئات من السيارات، وسعر ثابت لكل سيارة. اختر ما يناسب مجموعتك وأمتعتك.",
  onRequest: "حسب الطلب",
  fromPrice: (p: string) => `من ${p}`,
  bookWa: "احجز عبر واتساب",
  quoteWa: "اطلب السعر عبر واتساب",
  select: "اختر هذه السيارة",
  bagsLabel: (n: number) => `${n} حقائب`,
  photoSoon: "الصورة قريباً",
  priceNotes: [
    "الأسعار للسيارة، ذهاباً فقط. قد تختلف الأسعار حسب التاريخ والتوفر.",
    "يشمل السعر الوقود ورسوم الطرق والسائق ورسوم عبور المركبة على الحدود. لا يشمل التأشيرات ورسوم الدخول الشخصية.",
    "ولا تشمل كذلك الوجبات والتوقفات الإضافية ووقت الانتظار الإضافي.",
  ],
  nadecTeaser: { text: "مسافر من نادك إلى مطار الدوحة؟", href: "/ar/qatar-to-riyadh-taxi-service#nadec" },

  includedTitle: "ما تشمله الأجرة وطرق الدفع",
  included: [
    { icon: "car", title: "سيارة خاصة", text: "لمجموعتك وحدها، غير مشتركة أبداً." },
    { icon: "user", title: "سائق واحد طوال الطريق", text: "سائق مرخّص من الرياض إلى الدوحة، شاملاً عبور الحدود." },
    { icon: "fuel", title: "الوقود ورسوم الطرق", text: "الوقود ورسوم الطرق لكامل المسار." },
    { icon: "shield", title: "رسوم الحدود والتأمين", text: "رسوم عبور المركبة وتأمينها على الحدود." },
    { icon: "clock", title: "انتظار مجاني", text: "60 دقيقة في المطارات و15 دقيقة في المواقع الأخرى." },
    { icon: "coffee", title: "استراحة", text: "توقف مجدول قرب الأحساء، ومزيد حسب طلبك." },
  ],
  payTitle: "الدفع",
  pay: [
    "**نقداً** للسائق بعد الوصول",
    "**حوالة بنكية** بعد الانطلاق",
    "**رابط دفع** بالبطاقة (+15% رسوم الدفع بالبطاقة أو رابط الدفع)",
  ],
  payNote: "لا يلزم أي دفع مُقدَّم. **نُصدر فاتورة** لكل رحلة.",
  airportTitle: "المطارات",
  airport: "قادم جواً إلى الرياض؟ **نتتبّع رحلتك** إلى مطار الملك خالد وننتظرك 60 دقيقة مجاناً بعد الهبوط. مسافر من **مطار حمد الدولي**؟ انطلق من الرياض قبل موعد الإقلاع بعشر ساعات على الأقل.",

  placesTitle: "أجمل الأماكن لزيارتها في قطر",
  placesIntro: "معالم الدوحة متباعدة، فالسيارة تسهّل الزيارة. اختر المكان وسنضعه في نموذج الحجز.",
  placesTip: "**أفضل طقس:** تقريباً من نوفمبر إلى مارس، وأبرد الأشهر من ديسمبر إلى فبراير. الطقس حار جداً من مايو إلى سبتمبر.",
  placesMore: "",
  bestFor: "مناسب لـ",
  rideTo: (p: string) => `رحلة إلى ${p}`,
  orWa: "أو واتساب",
  guideLink: "الدليل",
  placeWa: (p: string) => `مرحباً، أريد حجز رحلة من الرياض إلى ${p}`,

  hotelsTitle: "فنادق مشهورة في الدوحة",
  hotelsIntro: "تقيم في فندق؟ اختره ونوصلك إلى بابه. لسنا شركاء لهذه الفنادق؛ احجز غرفتك معها مباشرة.",
  rideHotel: (h: string) => `الرياض إلى ${h}`,
  hotelFill: (h: string) => `${h}، الدوحة`,
  hotelWa: (h: string) => `مرحباً، أريد حجز رحلة من الرياض إلى ${h}، الدوحة`,

  visaTitle: "معلومات التأشيرة والدخول إلى قطر",
  visaIntro: "مستنداتك الشخصية مسؤوليتك. دليل مختصر لما ينطبق عادةً:",
  visaCards: [
    { title: "الزوار: منصة هيّا", text: "تُصدر قطر تأشيرات دخول الزوار عبر **هيّا** (hayya.qa وتطبيق هيّا)، منصتها الرسمية للتأشيرات. تحقّق من الفئة المناسبة لجنسيتك وقدّم قبل السفر." },
    { title: "مواطنو دول الخليج", text: "مواطنو دول مجلس التعاون **لا يحتاجون إلى تأشيرة** لدخول قطر، ويمكنهم عادةً الدخول **بالهوية الوطنية**." },
    { title: "المقيمون في دول الخليج", text: "يمكن للمقيمين في دول الخليج التقديم على **تأشيرة المقيمين في دول الخليج عبر هيّا**. يجب أن تكون الإقامة سارية؛ تحقّق من الشروط في هيّا." },
    { title: "المغادرة من السعودية", text: "يحتاج المقيمون في السعودية إلى **تأشيرة خروج وعودة** سارية للمغادرة والعودة. التفاصيل أدناه." },
  ],
  linksTitle: "مصادر رسمية وسياحية",
  links: [
    { href: "https://hayya.qa/ar", label: "هيّا", note: "منصة التأشيرات الرسمية في قطر" },
    { href: "https://visitqatar.com/", label: "زوروا قطر", note: "الموقع الرسمي لقطر للسياحة" },
    { href: "https://www.discoverqatar.qa/", label: "ديسكفر قطر", note: "شركة الجولات والتوقف التابعة للخطوط الجوية القطرية" },
  ],
  linksNote: "روابط فقط؛ لسنا شركاء لهذه الجهات.",
  disclaimer: "هذه المعلومات للإرشاد العام فقط، وقد تتغيّر أنظمة الدخول. يرجى التحقق من مستنداتك ومتطلبات التأشيرة لدى الجهات الرسمية قبل السفر.",

  exitTitle: "الخروج والعودة للمقيمين في السعودية",
  exitText: [
    "إذا كنت مقيماً في السعودية، فأنت بحاجة إلى **تأشيرة خروج وعودة** سارية لمغادرة المملكة والعودة إليها. تصدر عبر القنوات الرسمية مثل **أبشر** أو **مقيم**، منك أو من صاحب العمل.",
    "لا نُصدر التأشيرات ولسنا جهة حكومية. نرشدك إلى ما يجب التحقق منه قبل السفر، ونوفّر **التوصيل**: سيارة خاصة من الرياض إلى الحدود القطرية عند سلوى / أبو سمرة **والعودة**، مع سائق واحد طوال الرحلة.",
  ],
  exitCta: "اسأل عن الخروج والعودة عبر واتساب",
  exitWa: "مرحباً، أحتاج مساعدة بخصوص الخروج والعودة لرحلة من الرياض إلى الدوحة",

  faqTitle: "تاكسي الرياض إلى الدوحة: إجابات سريعة",

  returnTitle: "رحلة العودة؟",
  returnText: "احجز [تاكسي من الدوحة إلى الرياض](/ar/qatar-to-riyadh-taxi-service): الأسعار نفسها والمنفذ نفسه في الاتجاه المعاكس.",
  relatedTitle: "رحلات ذات صلة",
  related: [
    { href: "/ar/qatar-to-riyadh-taxi-service", label: "الدوحة إلى الرياض" },
    { href: "/ar/dammam-airport-to-qatar-taxi-service", label: "مطار الدمام إلى قطر" },
    { href: "/ar/riyadh-to-bahrain-taxi-service", label: "الرياض إلى البحرين" },
    { href: "/ar/riyadh-to-kuwait-taxi-service", label: "الرياض إلى الكويت" },
    { href: "/ar/border-crossing", label: "جميع رحلات عبور الحدود" },
  ],
  alsoUseful: "",

  ctaTitle: "جاهز للدوحة؟",
  ctaText: "احجز أونلاين بخطوتين، أو أرسل لنا موعدك عبر واتساب. سعر واحد للسيارة، على مدار الساعة.",
  ctaBook: "احجز سيارتك",
  ctaWa: "راسلنا عبر واتساب",
  ctaWaMessage: "مرحباً، أريد حجز تاكسي من الرياض إلى الدوحة",
};

export const RD_COPY: Record<Lang, RdCopy> = { en: EN, ar: AR };
