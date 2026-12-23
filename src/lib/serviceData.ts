import type { ServiceData } from "@/components/CoreServicePage";

/**
 * Core Service family data (Phase 4 standardization pass). Each entry
 * migrates a previously hand-authored, independently-built page onto the
 * shared CoreServicePage.tsx template — porting real existing content
 * (feature lists, FAQs, process steps) rather than rewriting from scratch,
 * and removing every "Check Rates"/price-badge pattern the audit found
 * (ground rule 9 — no pricing anywhere).
 *
 * /private-taxi, /corporate-transportation-services, /umrah-transport-package
 * and /ziyarat-services-in-saudi-arabia moved to ServiceLanding (Dec 2026).
 *
 * /airport-transfers and /hotel-transfers are deliberately NOT here — both
 * have genuinely richer bespoke components (BookingWidget, RoutesGrid, a
 * sticky mobile bar, etc.) that migrating onto this generic template would
 * regress, so they're enriched in place instead.
 */

export const umrahTaxiServices: ServiceData = {
  slug: "umrah-taxi-services",
  title: "Umrah Taxi Services",
  h1: "Umrah Taxi & Chauffeur Service in Makkah & Madinah",
  breadcrumbLabel: "Umrah Taxi Services",
  intro: "Trusted transportation for Umrah pilgrims. Travel between Makkah, Madinah and Jeddah Airport with comfort, safety, and peace of mind.",
  // Dec 2026 GSC recovery (4C): "private car service for umrah" (position ~21).
  overviewTitle: "Private Car Service for Umrah, Every Leg of the Trip",
  overviewParagraphs: [
    "Performing Umrah is a sacred journey, and transportation shouldn't be something you have to worry about. Our Umrah taxi services cover every leg — from the airport to the Holy Mosque and back — comfortably and without unnecessary stops.",
    "Every booking is a private car for your group alone, never a shared shuttle: an [airport transfer for Umrah](/airport-transfer-for-umrah) on arrival, rides between your hotel and the Haram, the road from Makkah to Madinah, and Ziyarat days. For your whole stay, book a [car with driver by the day](/car-with-driver-saudi-arabia).",
    "Drivers are experienced with Umrah pilgrims specifically, familiar with the sacred sites, Ihram etiquette, and prayer-time planning, not just general city driving.",
    "For city-specific detail, see our [Makkah taxi service](/services/makkah) and [Madinah taxi service](/services/madinah) pages, or book the [Makkah to Madinah taxi](/makkah-to-madinah-taxi-service) directly if that's the only leg you need.",
  ],
  quickFacts: [
    { label: "Service Type", value: "Umrah-focused private taxi" },
    { label: "Coverage", value: "Makkah, Madinah, Jeddah Airport" },
    { label: "Vehicles", value: "Sedan / SUV / Van, Ihram-friendly" },
    { label: "Cancellation", value: "Free up to 24 hours ahead" },
  ],
  benefits: [
    { icon: "🕌", title: "Ihram-Friendly Vehicles", description: "No music or entertainment systems, clean and modest interiors, and enough space to sit comfortably in Ihram clothing. Zamzam water is stored securely, separate from your luggage." },
    { icon: "♿", title: "Wheelchair-Accessible Vans", description: "Hydraulic ramps and secure anchoring for elderly pilgrims or wheelchair users — mention this when booking." },
    { icon: "🕰️", title: "Prayer-Time Awareness", description: "Drivers plan routes around prayer times rather than through them, with flexible timing around Jumu'ah." },
  ],
  audience: [
    { icon: "🕋", title: "First-Time Pilgrims", description: "Guidance and familiarity with the holy sites from experienced drivers." },
    { icon: "👨‍👩‍👧‍👦", title: "Families & Groups", description: "Spacious vehicles from sedans to large vans, child seats available." },
    { icon: "♿", title: "Elderly & Accessibility Needs", description: "Wheelchair-accessible vans and drivers trained in accessibility assistance." },
  ],
  coverage: [
    { slug: "makkah", city: "Makkah" },
    { slug: "madinah", city: "Madinah" },
    { slug: "jeddah", city: "Jeddah" },
  ],
  included: [
    "Meet & greet at Jeddah Airport",
    "Multilingual drivers (Arabic, English, Urdu)",
    "Clean, air-conditioned, Ihram-friendly vehicles",
    "24/7 customer support",
    "Transparent, agreed rates with no hidden charges",
    "Free cancellation up to 24 hours ahead",
  ],
  useCases: [
    { icon: "✈️", title: "Airport Pickup & Drop-off", description: "Seamless transfers from Jeddah KAIA to your hotel in Makkah or Madinah." },
    { icon: "🕌", title: "Makkah to Madinah Transfer", description: "Comfortable, direct transfers between the two Holy Cities." },
    { icon: "🏨", title: "Hotel to Haram Transfer", description: "Quick rides from your hotel to Masjid Al-Haram or Masjid An-Nabawi, round the clock." },
    { icon: "🗺️", title: "Ziyarat Tours", description: "Visit the sacred and historical sites around Makkah and Madinah." },
    { icon: "👨‍👩‍👧‍👦", title: "Family & Group Transport", description: "Spacious vehicles for families and groups, child seats available." },
    { icon: "🔄", title: "Multi-Day Bookings", description: "A dedicated vehicle and driver for the duration of your Umrah stay." },
  ],
  process: [
    { title: "Book Online or via WhatsApp", description: "Share your travel details and preferred vehicle." },
    { title: "Confirmation", description: "Receive your driver's details, vehicle information, and pickup time." },
    { title: "Enjoy Your Ride", description: "Your driver arrives on time and assists with luggage." },
    { title: "Arrive Safely", description: "Reach your destination relaxed, ready to continue your journey." },
  ],
  airportLinks: [
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA)" },
  ],
  routeLinks: [
    { href: "/makkah-to-madinah-taxi-service", label: "Makkah to Madinah" },
  ],
  hotelLink: { href: "/hotel-transfers", label: "Hotel Transfers" },
  tourLinks: [
    { href: "/jeddah-city-tour-services-in-saudi-arabia", label: "Jeddah City Tour" },
  ],
  practicalInfo: [
    { title: "Hajj season booking", note: "Advance booking is essential during Hajj (Dhul-Hijjah) — at least 2–4 weeks ahead, since availability during 8th–12th Dhul-Hijjah is extremely limited." },
    { title: "Solo female travelers", note: "All drivers are background-checked and GPS-tracked; a female driver or family-style vehicle can be requested subject to availability." },
  ],
  reviews: [],
  faqs: [
    { q: "Do you offer a private car service for Umrah?", a: "Yes. A private car and driver for your group only: from the airport, between your hotel and the Haram, Makkah to Madinah, and Ziyarat. Book one leg or your whole stay." },
    { q: "Can I keep one car and driver for my whole Umrah stay?", a: "Yes. Multi-day bookings give you a dedicated car and driver for the length of your stay, subject to availability." },
    { q: "Can I book a taxi during Hajj season?", a: "Yes, but advance booking is essential — at least 2–4 weeks ahead, since availability during peak Hajj days is extremely limited." },
    { q: "Do you provide separate transportation for men and women?", a: "We offer family vehicles with privacy partitions, or separate vehicles on request. Female travelers can also request a female driver, subject to availability." },
    { q: "Can your taxis accommodate wheelchair users?", a: "Yes — wheelchair-accessible vans with hydraulic ramps and secure anchoring. Mention this when booking." },
    { q: "Are your vehicles genuinely Ihram-friendly?", a: "Yes — no music or entertainment systems, clean and modest interiors, and secure Zamzam water storage separate from your luggage." },
    { q: "Is it safe for solo female travelers?", a: "Yes — drivers are background-checked and GPS-tracked, and a female driver or family-style vehicle can be requested." },
    { q: "What payment methods do you accept?", a: "Cash to your driver after drop-off, bank transfer after pickup, or card / payment link. A 15% card / payment link fee is added on top of the quoted fare for card and payment-link payments. No advance payment is required. Corporate accounts with invoiced billing are available for travel agencies and groups." },
    { q: "Can I add a Jeddah city tour before or after my Umrah?", a: "Yes — many pilgrims add a half or full day in Jeddah on the way through KAIA. See our Jeddah City Tour page for what's covered, and mention it when booking your transport." },
  ],
  relatedServices: [
    { href: "/airport-transfer-for-umrah", label: "Airport Transfer for Umrah" },
    { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat Services" },
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
  ],
  ctaText: "Start Your Umrah Journey With Us",
};

export const airportTransferForUmrah: ServiceData = {
  slug: "airport-transfer-for-umrah",
  title: "Airport Transfer for Umrah",
  h1: "Airport Transfer for Umrah Pilgrims — Trusted Local Drivers",
  breadcrumbLabel: "Airport Transfer for Umrah",
  intro: "Hassle-free airport transfers from Jeddah and Madinah airports. Meet & greet, flight tracking, and door-to-door service to your Umrah hotel.",
  // Dec 2026 GSC recovery (4C): "airport transfer for umrah" and "private car
  // service for umrah".
  overviewTitle: "Airport Transfer for Umrah: a Private Car from Arrivals to Your Hotel",
  overviewParagraphs: [
    "After a long international flight, the last thing you want is the stress of finding reliable transport to Makkah or Madinah. This service ensures a comfortable, pre-arranged ride is waiting the moment you step out of the airport.",
    "We serve Jeddah King Abdulaziz International Airport (KAIA) and Madinah Prince Mohammad Bin Abdulaziz Airport, with drivers trained to assist Umrah pilgrims specifically.",
    "Landing at Jeddah's Hajj and Umrah Terminal? Send the hall code on your ticket, such as B3, and your driver waits at that hall: see [Hajj Terminal pickup at Jeddah Airport](/jeddah-airport-taxi-service#hajj-terminal). From the airport it is about 1 to 1.5 hours to Makkah by [Jeddah Airport to Makkah taxi](/jeddah-to-makkah-taxi-service).",
    "The car is yours alone, never shared with other passengers. For the rest of your stay, our [private car service for Umrah](/umrah-taxi-services) covers hotel to Haram rides, Makkah to Madinah and Ziyarat.",
  ],
  quickFacts: [
    { label: "Service Type", value: "Umrah airport transfer" },
    { label: "Airports", value: "Jeddah (KAIA), Madinah (MED)" },
    { label: "Pickup", value: "Meet & greet at arrivals" },
    { label: "Availability", value: "24/7, flight tracked" },
  ],
  benefits: [
    { icon: "👋", title: "Meet & Greet Service", description: "Your driver waits at the arrivals hall with a name board — easy to find, even for first-time visitors." },
    { icon: "📡", title: "Real-Time Flight Tracking", description: "We monitor your flight status and adjust pickup timing accordingly, at no extra cost." },
    { icon: "💼", title: "Full Luggage Assistance", description: "Drivers handle your luggage from the airport exit to the car and to your hotel doorstep." },
  ],
  audience: [
    { icon: "🕋", title: "First-Time Pilgrims", description: "A pre-arranged, easy-to-find driver instead of navigating unfamiliar arrivals halls." },
    { icon: "👨‍👩‍👧‍👦", title: "Families & Groups", description: "Vehicles sized to your group, with luggage assistance for everyone." },
    { icon: "🌙", title: "Late-Night Arrivals", description: "Flights don't run 9-to-5 — this service operates around the clock." },
  ],
  coverage: [
    { slug: "jeddah", city: "Jeddah" },
    { slug: "makkah", city: "Makkah" },
    { slug: "madinah", city: "Madinah" },
  ],
  included: [
    "Meet & greet at arrivals with a name board",
    "Real-time flight tracking, adjusted at no extra cost",
    "Full luggage assistance",
    "24/7 availability",
    "Modern, air-conditioned vehicles",
  ],
  useCases: [
    { icon: "✈️", title: "Jeddah Airport to Makkah", description: "Direct transfer from KAIA arrivals to your Makkah hotel." },
    { icon: "✈️", title: "Jeddah Airport to Madinah", description: "For pilgrims following a Madinah-first itinerary." },
    { icon: "🏨", title: "Madinah Airport to Hotel", description: "The shortest airport-to-holy-site transfer of any Saudi city." },
  ],
  process: [
    { title: "Share Flight Details", description: "Flight number, arrival time, passenger count, and hotel name." },
    { title: "Get Confirmation", description: "Instant confirmation with driver name, phone number, and vehicle details." },
    { title: "Get Picked Up", description: "Your driver meets you at arrivals, helps with luggage, and drives you to your hotel." },
  ],
  airportLinks: [
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA)" },
    { href: "/madina-airport-taxi-service", label: "Madinah Airport" },
  ],
  routeLinks: [
    { href: "/jeddah-to-makkah-taxi-service", label: "Jeddah Airport to Makkah" },
    { href: "/jeddah-airport-to-madinah-taxi-service", label: "Jeddah Airport to Madinah" },
  ],
  hotelLink: { href: "/hotel-transfers", label: "Hotel Transfers" },
  reviews: [],
  faqs: [
    { q: "Which airports do you cover for Umrah arrivals?", a: "Jeddah King Abdulaziz International Airport (KAIA) and Madinah Prince Mohammad Bin Abdulaziz Airport." },
    { q: "What happens if my flight is delayed?", a: "We track your flight and adjust the pickup time automatically — no extra charge, no need to contact us." },
    { q: "How will I find my driver?", a: "Your driver waits at the arrivals hall with a name board matching your booking." },
    { q: "Can I book both my arrival and departure transfer together?", a: "Yes — many pilgrims book both legs at once so the return pickup is arranged before they even land." },
    { q: "Is it a private car or a shared shuttle?", a: "A private car for your group only, from the arrivals exit to your hotel door. It is never shared with other passengers." },
    { q: "Do you pick up at the Hajj and Umrah Terminal in Jeddah?", a: "Yes. Send the hall code on your ticket, such as B3, with your flight number, and your driver waits at that hall's arrivals exit." },
    { q: "How long is the drive from Jeddah Airport to Makkah?", a: "About 1 to 1.5 hours in normal traffic, longer in Ramadan and the weeks around Hajj." },
  ],
  relatedServices: [
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
    { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat Services" },
  ],
  ctaText: "Book Your Airport Transfer Now",
};

export const weddingTransportation: ServiceData = {
  slug: "wedding-transportation",
  title: "Wedding Transportation",
  h1: "Wedding Car & Chauffeur Transportation Service",
  breadcrumbLabel: "Wedding Transportation",
  intro: "Elegant and reliable transport for your special day. From luxury bridal cars to guest shuttles, we handle the logistics with care.",
  overviewTitle: "Luxury Transport for Unforgettable Weddings",
  overviewParagraphs: [
    "Every detail matters on your wedding day. [Gulf Trip Service](/about-us) provides premium wedding transportation that combines elegance with reliability, so you and your guests arrive in comfort and on time.",
    "Our fleet of premium sedans and SUVs suits bridal parties, while vans and buses move larger groups of guests between hotels and venues.",
    "The same coordinated large-group planning carries over to corporate transportation and school transport, so if your event needs regular group logistics beyond the wedding day itself, we already have the fleet for it.",
  ],
  quickFacts: [
    { label: "Service Type", value: "Bridal car & guest shuttle" },
    { label: "Vehicles", value: "Executive Sedan / Luxury SUV / Van" },
    { label: "Coverage", value: "Major Saudi cities" },
    { label: "Booking", value: "Custom packages by request" },
  ],
  benefits: [
    { icon: "⭐", title: "Luxury Bridal Cars", description: "A range of high-end executive sedans and SUVs for a grand entrance." },
    { icon: "👥", title: "Guest Logistics", description: "Coordinated shuttle services to move guests safely between locations." },
    { icon: "🚗", title: "Honeymoon Transfers", description: "Door-to-airport transfers in premium comfort for the newlyweds." },
  ],
  audience: [
    { icon: "💍", title: "Brides & Grooms", description: "A dedicated luxury vehicle for the wedding party." },
    { icon: "👥", title: "Wedding Guests", description: "Coordinated shuttles between hotels and the venue." },
    { icon: "✈️", title: "Newlyweds", description: "A comfortable honeymoon airport transfer to start the trip right." },
  ],
  coverage: [
    { slug: "riyadh", city: "Riyadh" },
    { slug: "jeddah", city: "Jeddah" },
    { slug: "dammam", city: "Dammam" },
    { slug: "makkah", city: "Makkah" },
    { slug: "madinah", city: "Madinah" },
  ],
  included: [
    "Premium bridal car (sedan or SUV)",
    "Coordinated guest shuttle scheduling",
    "Professional, well-presented driver",
    "Honeymoon airport transfer",
  ],
  useCases: [
    { icon: "⭐", title: "Bridal Party Transport", description: "A luxury vehicle for the couple's arrival and departure." },
    { icon: "👥", title: "Guest Shuttles", description: "Coordinated transport between hotels and the venue for larger guest lists." },
    { icon: "✈️", title: "Honeymoon Departure", description: "Door-to-airport transfer for the newlyweds after the celebration." },
  ],
  hotelLink: { href: "/hotel-transfers", label: "Hotel Transfers" },
  practicalInfo: [
    { title: "Bespoke packages", note: "Packages are tailored to your specific schedule, guest count, and venue requirements — share these details for an accurate plan." },
    { title: "Book ahead for peak wedding season", note: "Popular wedding dates and venues get booked up — reach out as early as possible once your date is confirmed." },
  ],
  reviews: [],
  faqs: [
    { q: "How far in advance should I book wedding transportation?", a: "As early as possible once your date and venue are confirmed — popular dates fill up." },
    { q: "Can you manage guest shuttles for a large wedding?", a: "Yes — we coordinate multi-vehicle shuttle schedules between hotels and the venue based on your guest count." },
    { q: "Is a honeymoon airport transfer included?", a: "It can be added as part of your package — let us know if you need a post-wedding airport transfer." },
    { q: "Can we request a specific vehicle for the bridal car?", a: "Yes, subject to availability — mention your preference when requesting a quote." },
  ],
  relatedServices: [
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
    { href: "/school-buses-services", label: "School Bus Services" },
    { href: "/private-taxi", label: "Private Taxi" },
  ],
  ctaText: "Let Us Handle the Wedding Logistics",
};

export const schoolBusesServices: ServiceData = {
  slug: "school-buses-services",
  title: "School Bus Services",
  h1: "School Bus & Student Transport Service",
  breadcrumbLabel: "School Bus Services",
  intro: "Safe, reliable student transportation across Saudi Arabia — prioritizing safety, punctuality, and comfort.",
  overviewTitle: "Our Commitment to Student Safety",
  overviewParagraphs: [
    "[Gulf Trip Service](/about-us) provides school bus services that parents and educational institutions can trust. Student transportation is a serious responsibility, and we hold our dedicated school fleet to high safety standards.",
    "Every vehicle in our school fleet undergoes regular inspections and is operated by experienced, background-checked drivers specifically briefed for student transport.",
    "For one-off trips beyond the daily school run, the same vetted drivers and fleet cover educational tour transport, and the same reliability standard applies across our other group services, including [wedding transportation](/wedding-transportation).",
  ],
  quickFacts: [
    { label: "Service Type", value: "Daily student transport" },
    { label: "Fleet", value: "Dedicated school vehicles" },
    { label: "Drivers", value: "Background-checked, student-transport briefed" },
    { label: "Booking", value: "Institutional contracts" },
  ],
  benefits: [
    { icon: "📍", title: "Monitored Routes", description: "School buses run on planned, monitored routes for predictable pickup and drop-off." },
    { icon: "🧑‍✈️", title: "Trained Drivers", description: "Professional drivers with specific briefing on student safety and care." },
    { icon: "⏰", title: "Strict Punctuality", description: "Reliable pickup and drop-off times so students don't miss class." },
  ],
  audience: [
    { icon: "🏫", title: "Schools & Institutions", description: "Contracted daily transport for student populations of any size." },
    { icon: "👨‍👩‍👧", title: "Parents", description: "Peace of mind from a dedicated, background-checked school fleet." },
    { icon: "🎒", title: "Daily Commuting Students", description: "Consistent, predictable pickup and drop-off times." },
  ],
  coverage: [
    { slug: "riyadh", city: "Riyadh" },
    { slug: "jeddah", city: "Jeddah" },
    { slug: "dammam", city: "Dammam" },
    { slug: "makkah", city: "Makkah" },
    { slug: "madinah", city: "Madinah" },
  ],
  included: [
    "Dedicated school fleet, regularly inspected",
    "Background-checked drivers briefed for student transport",
    "Planned, monitored routes",
    "Reliable, punctual pickup and drop-off",
  ],
  useCases: [
    { icon: "🎒", title: "Daily School Run", description: "Consistent morning and afternoon student transport." },
    { icon: "🏛️", title: "Field Trips", description: "One-off trips covered by our educational tours transport service." },
    { icon: "⚽", title: "After-School Activities", description: "Transport coordination for sports, clubs and other scheduled activities." },
  ],
  practicalInfo: [
    { title: "Institutional contracts", note: "Route planning and specialized fleet options are set up directly with your institution — contact us to discuss requirements." },
  ],
  reviews: [],
  faqs: [
    { q: "How are routes planned for a school contract?", a: "Our logistics team works with your institution to plan efficient routes and pickup schedules across the relevant locations." },
    { q: "Are drivers specifically vetted for student transport?", a: "Yes — background-checked and specifically briefed for student safety and care, not just general driving." },
    { q: "Can the same fleet handle field trips as well as daily routes?", a: "Yes — for one-off trips beyond the daily run, see our educational tours transport service, using the same vetted drivers and fleet." },
    { q: "Do you serve institutions outside major cities?", a: "Coverage depends on the specific institution's location — contact us to confirm availability for your area." },
  ],
  relatedServices: [
    { href: "/educational-tours-transport", label: "Educational Tours Transport" },
    { href: "/wedding-transportation", label: "Wedding Transportation" },
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
  ],
  ctaText: "Reliable Transport for Educational Institutions",
};

export const educationalToursTransport: ServiceData = {
  slug: "educational-tours-transport",
  title: "Educational Tours Transport",
  h1: "Educational Tour & Group Transport Service",
  breadcrumbLabel: "Educational Tours",
  intro: "Safe and inspiring journeys for students — professional group transport for educational trips across Saudi Arabia.",
  overviewTitle: "Coordinated Transport for Learning",
  overviewParagraphs: [
    "Educational tours are vital for student growth, and a reliable transportation partner is essential for a successful trip. We provide safe, coordinated transport for schools, colleges, and universities visiting historic and educational sites across the Kingdom.",
    "We manage the logistics of moving large groups of students and faculty, keeping everyone together, on schedule, and safe throughout the tour.",
    "Schools running regular routes alongside occasional trips can also use our daily school bus service, and for institutional or business events we offer the same coordinated planning through corporate transportation.",
  ],
  quickFacts: [
    { label: "Service Type", value: "Group educational tour transport" },
    { label: "Vehicles", value: "Large-capacity buses & vans" },
    { label: "Coordination", value: "Multi-vehicle convoy support" },
    { label: "Booking", value: "Institutional / group bookings" },
  ],
  benefits: [
    { icon: "🏛️", title: "Historic Site Visits", description: "Safe transfers to museums, cultural centers, and archaeological landmarks." },
    { icon: "🧭", title: "Guided Group Logistics", description: "Expert handling of large-capacity buses and coordinated multi-vehicle convoys." },
    { icon: "🛡️", title: "Highest Safety Standards", description: "Background-checked drivers and vehicles with modern safety features." },
  ],
  audience: [
    { icon: "🏫", title: "Schools, Colleges & Universities", description: "Group transport for field trips and academic excursions." },
    { icon: "🏛️", title: "Museum & Heritage Tour Groups", description: "Coordinated visits to cultural and archaeological sites." },
    { icon: "🧑‍🏫", title: "Tour Coordinators", description: "A logistics partner that plans routes around your itinerary." },
  ],
  coverage: [
    { slug: "riyadh", city: "Riyadh" },
    { slug: "jeddah", city: "Jeddah" },
    { slug: "makkah", city: "Makkah" },
    { slug: "madinah", city: "Madinah" },
    { slug: "taif", city: "Taif" },
    { slug: "abha", city: "Abha" },
  ],
  included: [
    "Large-capacity buses and vans",
    "Background-checked, safety-trained drivers",
    "Multi-vehicle convoy coordination",
    "Route planning with your tour coordinators",
  ],
  useCases: [
    { icon: "🏛️", title: "Museum & Heritage Visits", description: "Safe transfers to cultural centers and archaeological landmarks." },
    { icon: "🗺️", title: "Multi-Location Tours", description: "Coordinated pickups and stops across several sites in one trip." },
    { icon: "🚌", title: "Large-Group Convoys", description: "Multiple vehicles coordinated together for bigger student groups." },
  ],
  practicalInfo: [
    { title: "Tour coordination", note: "Our logistics team works with educational coordinators to plan efficient routes and schedule pickups across multiple locations if required." },
  ],
  reviews: [],
  faqs: [
    { q: "Can you handle multi-location tours in one trip?", a: "Yes — our logistics team plans routes and pickup scheduling across multiple sites as needed." },
    { q: "What vehicles are used for large student groups?", a: "Large-capacity buses and vans, with multi-vehicle convoys coordinated for bigger groups." },
    { q: "Are drivers vetted for working with students?", a: "Yes — background-checked and briefed on student safety, the same standard as our school bus service." },
    { q: "Do you cover heritage sites outside the major cities?", a: "Yes, including Taif and Abha — contact us to confirm coverage for your specific itinerary." },
  ],
  relatedServices: [
    { href: "/school-buses-services", label: "School Bus Services" },
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
    { href: "/wedding-transportation", label: "Wedding Transportation" },
  ],
  ctaText: "Plan Your Next Educational Tour",
};

export const allCoreServices: ServiceData[] = [
  umrahTaxiServices,
  airportTransferForUmrah,
  weddingTransportation,
  schoolBusesServices,
  educationalToursTransport,
];
