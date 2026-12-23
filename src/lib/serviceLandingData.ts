import {
  BadgeCheck, Banknote, Briefcase, Building, CalendarCheck, CalendarDays, Camera, CircleCheck, Clock, Compass, Flower2,
  Hotel, Landmark, Languages, MapPin, MessageCircle, Moon, Mountain, Plane, PlaneLanding, PlaneTakeoff,
  Presentation, Receipt, Route, ShoppingBag, Signpost, Stethoscope, Timer, Undo2, UserCheck, Users, Bus, Handshake,
} from "lucide-react";
import type { ServiceLandingData } from "@/components/ServiceLanding";

/*
 * Content for the five Transport Services pages (Dec 2026 redesign).
 *
 * Facts only from the site's own pages: waiting times (60 min after landing,
 * 15 min elsewhere), payment terms, free cancellation up to 24 h before
 * pickup and the peak-season deposit come from /faqs and the car with driver
 * page; seats and bags from FLEET_VEHICLES. No prices are published for
 * these services, so every price is "Get a quote".
 */

const DEFAULT_CARS = [
  { slug: "toyota-camry", label: "Sedan" },
  { slug: "toyota-land-cruiser-prado", label: "SUV" },
  { slug: "gmc-yukon", label: "Large SUV" },
  { slug: "toyota-hiace", label: "Van" },
];

const PAY_AFTER = "Cash to your driver after drop-off, a bank transfer after pickup, or a card or payment link (+15% card / payment link fee). No advance payment.";
const PAY_FAQ = "Cash to your driver after drop-off, bank transfer after pickup, or card or payment link (+15% card / payment link fee). No advance payment is needed for a standard booking, and an invoice is issued.";

const UMRAH_ROUTES = [
  { href: "/jeddah-to-makkah-taxi-service", from: "Jeddah", to: "Makkah", tag: "Umrah" },
  { href: "/makkah-to-madinah-taxi-service", from: "Makkah", to: "Madinah", tag: "Umrah" },
  { href: "/madinah-to-makkah-taxi-service", from: "Madinah", to: "Makkah", tag: "Umrah" },
  { href: "/jeddah-airport-to-madinah-taxi-service", from: "Jeddah Airport", to: "Madinah", tag: "Airport" },
  { href: "/makkah-to-jeddah-taxi-service", from: "Makkah", to: "Jeddah", tag: "Umrah" },
  { href: "/madinah-to-jeddah-airport-taxi-service", from: "Madinah", to: "Jeddah Airport", tag: "Airport" },
];

const UMRAH_GUIDES = [
  { href: "/guides/umrah-transportation", label: "Umrah transportation guide" },
  { href: "/makkah-umrah-taxi-guide", label: "Makkah Umrah taxi guide" },
  { href: "/madinah-umrah-taxi-guide", label: "Madinah Umrah taxi guide" },
  { href: "/jeddah-airport-taxi-guide", label: "Jeddah Airport taxi guide" },
];

/* ── Hotel Transfers ─────────────────────────────────────────────── */

export const HOTEL_TRANSFERS: ServiceLandingData = {
  path: "/hotel-transfers",
  name: "Hotel Transfers",
  description: "Door-to-door hotel transfers in Makkah, Madinah, Jeddah and Riyadh: lobby pickup, airport meet and greet, a fixed price per car. Book on WhatsApp.",
  waGeneric: "Hi, I'd like to book a hotel transfer.",
  hero: {
    eyebrow: "Lobby to lobby",
    title: "Hotel Transfers in Saudi Arabia",
    lead: "A private car between your hotel and the airport, the Haram, another hotel or another city. Your driver meets you in the lobby or at arrivals, helps with the bags and drives you straight there.",
    chips: [
      { icon: Clock, label: "24/7" },
      { icon: Hotel, label: "Lobby pickup" },
      { icon: Plane, label: "Flight tracking" },
      { icon: Banknote, label: "Pay after the ride" },
      { icon: Undo2, label: "Free cancellation 24 h ahead" },
    ],
    priceBadge: "Fixed price per car before you book",
    priceNote: "Sedan, SUV or van · any hotel · day or night",
    image: { src: "/images/chauffeur.jpg", alt: "Chauffeur holding the rear door of a black sedan for a guest outside a hotel", width: 1600, height: 1068 },
  },
  booking: { mode: "transfers", heading: "Book a hotel transfer", formLocation: "hotel_transfers" },
  steps: {
    title: "How a Hotel Transfer Works",
    items: [
      { icon: MessageCircle, title: "Send your hotel", body: "On WhatsApp or the form: the hotel, where you are going, the date and the time or your flight number." },
      { icon: BadgeCheck, title: "Get a fixed price", body: "We confirm the car and the price per car before you book. No meter, nothing paid in advance." },
      { icon: MapPin, title: "Meet your driver", body: "In the hotel lobby, or in the arrivals hall with a name board if you are landing." },
      { icon: Banknote, title: "Ride, then pay", body: "Straight to the door at the other end. Pay the driver, by transfer, or by card or link." },
    ],
  },
  options: {
    eyebrow: "Transfers",
    title: "Airport, Hotel and City to City",
    intro: "Every transfer is a private car for your group alone, priced per car and confirmed before you book.",
    items: [
      {
        icon: PlaneLanding, title: "Airport to hotel, and back", body: "Met at arrivals and driven to your hotel; on the way home, picked up from the lobby with time to spare for check-in.",
        includes: ["Flight tracked for delays", "60 minutes' free waiting after landing", "Help with luggage"],
        message: "Hi, I'd like an airport transfer to my hotel.",
      },
      {
        icon: Route, title: "Hotel to hotel, city to city", body: "Makkah to Madinah, Jeddah to Makkah, Riyadh to Dammam: from one lobby to the next in one car.",
        includes: ["One car the whole way", "Rest stops when you want them", "Bahrain, Qatar, UAE and Kuwait too"],
        message: "Hi, I'd like a transfer from my hotel to a hotel in another city.",
      },
      {
        icon: Building, title: "Around the city", body: "From your hotel to the Haram, a meeting, a mall or dinner, and back when you are ready. Several stops? Book a [car with driver](/car-with-driver-saudi-arabia) by the hour.",
        includes: ["One way or return", "15 minutes' free waiting at the hotel", "Any time of day or night"],
        message: "Hi, I'd like a ride from my hotel in the city.",
      },
    ],
  },
  hotels: {
    eyebrow: "Hotels",
    title: "Hotels We Often Drive To",
    intro: "A few of the hotels our guests stay at most. We pick up from any hotel, serviced apartment or home address.",
    items: [
      { name: "Fairmont Makkah Clock Royal Tower", city: "Makkah" },
      { name: "Swissôtel Al Maqam Makkah", city: "Makkah" },
      { name: "Hilton Makkah Convention Hotel", city: "Makkah" },
      { name: "Conrad Makkah", city: "Makkah" },
      { name: "Mövenpick Hotel & Residences Hajar Tower", city: "Makkah" },
      { name: "Anwar Al Madinah Mövenpick", city: "Madinah" },
      { name: "Pullman Zamzam Madina", city: "Madinah" },
      { name: "InterContinental Dar Al Iman Madinah", city: "Madinah" },
      { name: "The Ritz-Carlton, Riyadh", city: "Riyadh", href: "/hotels/riyadh/the-ritz-carlton-riyadh" },
    ],
    messageFor: (hotel, city) => `Hi, I'd like a transfer to or from ${hotel}, ${city}.`,
    note: "Choosing where to stay in Makkah? See [hotels near Masjid al-Haram](/blog/hotels-near-masjid-al-haram), or [where to stay in Riyadh](/blog/where-to-stay-in-riyadh).",
  },
  vehicles: { items: DEFAULT_CARS, messageFor: (name) => `Hi, I'd like a hotel transfer in a ${name}.` },
  cities: {
    eyebrow: "Where",
    title: "Hotel Transfers by City",
    intro: "Pickups at any hotel in these cities, and on the roads between them.",
    items: [
      { name: "Makkah", blurb: "Hotels around the Haram and in Aziziyah, to Jeddah Airport and Madinah.", href: "/services/makkah", anchor: "Makkah taxi service" },
      { name: "Madinah", blurb: "Hotels near Masjid an-Nabawi, to Madinah Airport, Makkah and Jeddah.", href: "/services/madinah", anchor: "Madinah taxi service" },
      { name: "Jeddah", blurb: "The Corniche and city hotels, King Abdulaziz Airport and the road to Makkah.", href: "/services/jeddah", anchor: "Jeddah taxi service" },
      { name: "Riyadh", blurb: "Olaya, KAFD and the Diplomatic Quarter, and King Khalid Airport.", href: "/services/riyadh", anchor: "Riyadh taxi service" },
      { name: "Dammam & Al Khobar", blurb: "Corniche hotels, Dammam Airport and the King Fahd Causeway to Bahrain.", href: "/services/dammam", anchor: "Dammam taxi service" },
      { name: "Taif", blurb: "Mountain hotels and day trips from Makkah or Jeddah.", href: "/services/taif", anchor: "Taif taxi service" },
    ],
  },
  audiences: {
    title: "Who Books a Hotel Transfer",
    items: [
      { icon: Moon, tag: "Umrah", title: "Pilgrims", body: "Airport to your Makkah hotel, then on to Madinah, without waiting in taxi queues.", href: "/umrah-taxi-services" },
      { icon: Users, tag: "Families", title: "Families with bags", body: "SUVs and vans sized to your group and luggage, child seats on request.", href: "/fleet" },
      { icon: Briefcase, tag: "Business", title: "Business visitors", body: "Lobby to meeting and back, with an invoice for your company.", href: "/corporate-transportation-services" },
      { icon: Camera, tag: "Tourists", title: "Sightseeing days", body: "From the hotel to the old town, the Corniche or a day trip out of the city.", href: "/jeddah-city-tour-services-in-saudi-arabia" },
    ],
  },
  goodToKnow: {
    title: "Waiting, Payment and Cancelling",
    items: [
      { icon: Timer, title: "Free waiting", body: "60 minutes after your flight lands, and 15 minutes at the hotel or any other pickup." },
      { icon: Banknote, title: "Pay after the ride", body: PAY_AFTER },
      { icon: Undo2, title: "Free cancellation", body: "Change or cancel free of charge up to 24 hours before pickup." },
    ],
  },
  faqTitle: "Hotel Transfers: Your Questions Answered",
  faqs: [
    { q: "Can you pick me up from my hotel lobby?", a: "Yes, door to door is how every transfer works. Send the hotel name and we confirm the exact pickup point." },
    { q: "Which cities do you cover?", a: "Makkah, Madinah and Jeddah most often, and Riyadh, Dammam, Al Khobar, Taif and other Saudi cities too, plus trips between them and across the borders." },
    { q: "Can I book a hotel-to-airport transfer for my departure?", a: "Yes. The same service works both ways, with the pickup time planned around your flight." },
    { q: "How much is a hotel transfer?", a: "It depends on the cities, the car and the time. Send your trip on WhatsApp and we confirm a fixed price per car before you book." },
    { q: "What size of car can I book?", a: "Sedans for one to three people, SUVs for families, and vans and minibuses for groups. Tell us how many people and bags when you book. See the [fleet](/fleet)." },
    { q: "How long will the driver wait?", a: "60 minutes free after your flight lands, and 15 minutes at a hotel or any other pickup." },
    { q: "Can I cancel or change my booking?", a: "Yes, free of charge up to 24 hours before pickup." },
    { q: "How do I pay?", a: PAY_FAQ },
    { q: "Are child seats available?", a: "Yes, on request when you book." },
  ],
  callout: "Need the car for the whole day, not one ride? Book a [car with driver](/car-with-driver-saudi-arabia) by the hour or the day.",
  related: {
    title: "Popular Hotel Transfer Routes",
    routes: UMRAH_ROUTES,
    guides: [
      { href: "/blog/hotels-near-masjid-al-haram", label: "Hotels near Masjid al-Haram" },
      { href: "/blog/where-to-stay-in-riyadh", label: "Where to stay in Riyadh" },
      { href: "/blog/family-saudi-destinations", label: "Family travel in Saudi Arabia" },
      { href: "/jeddah-airport-taxi-guide", label: "Jeddah Airport taxi guide" },
    ],
    services: [
      { href: "/airport-transfers", label: "Airport Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/umrah-transport-package", label: "Umrah Transport Package" },
      { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA)" },
      { href: "/madina-airport-taxi-service", label: "Madinah Airport" },
    ],
  },
  final: { eyebrow: "Hotel transfers", title: "Book Your Hotel Transfer", body: "Send the hotel, where you are going and when. We reply with the car and a fixed price." },
  areaServed: ["Makkah", "Madinah", "Jeddah", "Riyadh", "Dammam", "Al Khobar", "Taif"],
};

/* ── Private Taxi ────────────────────────────────────────────────── */

export const PRIVATE_TAXI: ServiceLandingData = {
  path: "/private-taxi",
  name: "Private Taxi",
  description: "Private taxi across Saudi Arabia: your own car and driver, never shared, door to door. Airport, city and intercity trips at a fixed fare per car. WhatsApp.",
  waGeneric: "Hi, I'd like to book a private taxi.",
  hero: {
    eyebrow: "Never shared",
    title: "Private Taxi in Saudi Arabia: Your Own Car and Driver",
    lead: "A car and driver for you and your group only, from door to door. No meter and no strangers: a fixed fare per car for airport runs, trips across town and journeys between cities.",
    chips: [
      { icon: Clock, label: "24/7" },
      { icon: BadgeCheck, label: "Fixed fare per car" },
      { icon: Languages, label: "English & Arabic drivers" },
      { icon: Banknote, label: "Pay after the ride" },
      { icon: Undo2, label: "Free cancellation 24 h ahead" },
    ],
    priceBadge: "Fixed fare per car, not per seat",
    priceNote: "Sedan, SUV or van · any address · any city",
    image: { src: "/images/images-gulf/makkah-taxi-service.webp", alt: "Black sedan on the mountain road into Makkah at sunset, the Clock Tower in the distance", width: 1672, height: 941 },
  },
  booking: { mode: "transfers", heading: "Book a private taxi", formLocation: "private_taxi" },
  steps: {
    title: "How Booking a Private Taxi Works",
    items: [
      { icon: MessageCircle, title: "Tell us the trip", body: "On WhatsApp or the form: from where, to where, the date and time, and how many people." },
      { icon: BadgeCheck, title: "Get a fixed fare", body: "One price for the car, confirmed before you book. Nothing is paid in advance." },
      { icon: MapPin, title: "Meet your driver", body: "At your door, your hotel lobby or the airport arrivals hall, at the agreed time." },
      { icon: Banknote, title: "Ride, then pay", body: "Cash to the driver after drop-off, a bank transfer after pickup, or a card or payment link." },
    ],
  },
  options: {
    eyebrow: "Trips",
    title: "Where a Private Taxi Takes You",
    intro: "Short or long, the car is yours alone from pickup to drop-off.",
    items: [
      {
        icon: PlaneLanding, title: "Airport transfers", body: "Met in arrivals with a name board and driven straight to your door. See [airport transfers](/airport-transfers) for each airport.",
        includes: ["Flight tracked for delays", "60 minutes' free waiting after landing", "Help with luggage"],
        message: "Hi, I'd like a private taxi from the airport.",
      },
      {
        icon: Building, title: "Across town", body: "Meetings, clinic visits, malls, dinner or a friend's house, one way or return.",
        includes: ["Door to door", "15 minutes' free waiting", "Return trip on request"],
        message: "Hi, I'd like a private taxi in the city.",
      },
      {
        icon: Route, title: "City to city", body: "Riyadh to Dammam, Jeddah to Makkah, Makkah to Madinah: one car from your door to theirs.",
        includes: ["One car the whole way", "Rest stops when you want them", "No changing cars"],
        message: "Hi, I'd like a private taxi between cities.",
      },
      {
        icon: Signpost, title: "Across the border", body: "To Bahrain, Qatar, the UAE and Kuwait in the same car. See [border crossing](/border-crossing) trips.",
        includes: ["Same car through the border", "Drivers who know the crossings", "Door to door both sides"],
        message: "Hi, I'd like a private taxi across the border.",
      },
      {
        icon: Moon, title: "Umrah rides", body: "Airport to your Makkah hotel, the road to Madinah, and Ziyarat days. See [Umrah taxi services](/umrah-taxi-services).",
        includes: ["A car for your group only", "Room for bags and Zamzam", "Arabic, English and Urdu"],
        message: "Hi, I'd like a private taxi for Umrah.",
      },
      {
        icon: Compass, title: "Smaller cities", body: "Abha, Yanbu, Tabuk, NEOM and more, booked the same way as Riyadh or Jeddah.",
        includes: ["Airport pickups there too", "Day trips out of town", "Same fixed-fare booking"],
        message: "Hi, I'd like a private taxi outside the big cities.",
      },
    ],
  },
  vehicles: { items: DEFAULT_CARS, messageFor: (name) => `Hi, I'd like to book a private taxi in a ${name}.` },
  compare: {
    eyebrow: "Compare",
    title: "Private Taxi or a Street Taxi and App?",
    cols: ["Private taxi", "Street taxi or app"],
    rows: [
      { row: "Price", ours: "Fixed fare per car, agreed first", other: "Meter or app price on the day" },
      { row: "Booking ahead", ours: "Yes, for a set time", other: "Usually on the spot" },
      { row: "At the airport", ours: "Met in arrivals with a name board", other: "You find the car" },
      { row: "Car size", ours: "You choose: sedan, SUV or van", other: "Whatever arrives" },
      { row: "City to city and borders", ours: "Door to door", other: "Not usually" },
    ],
    note: "Renting a car or hiring a driver instead? See [rent a car, taxi or private driver compared](/guides/rent-a-car-vs-private-driver).",
  },
  cities: {
    eyebrow: "Where",
    title: "Private Taxi Across Saudi Arabia",
    intro: "Pickups at any address, hotel or airport in these cities, and on the roads between them.",
    items: [
      { name: "Riyadh", blurb: "Olaya, KAFD, the Diplomatic Quarter and King Khalid Airport.", href: "/services/riyadh", anchor: "Riyadh taxi service" },
      { name: "Jeddah", blurb: "The Corniche, Al Balad and King Abdulaziz Airport.", href: "/services/jeddah", anchor: "Jeddah taxi service" },
      { name: "Makkah", blurb: "Hotels near the Haram, Ziyarat stops and the road to Jeddah.", href: "/services/makkah", anchor: "Makkah taxi service" },
      { name: "Madinah", blurb: "Masjid an-Nabawi hotels, Quba, Uhud and Madinah Airport.", href: "/services/madinah", anchor: "Madinah taxi service" },
      { name: "Dammam & Al Khobar", blurb: "Offices, compounds, Dhahran and the causeway to Bahrain.", href: "/services/dammam", anchor: "Dammam taxi service" },
      { name: "Abha", blurb: "The Asir mountains, Abha Airport and Khamis Mushait.", href: "/services/abha", anchor: "Abha taxi service" },
    ],
  },
  audiences: {
    title: "Who Books a Private Taxi",
    items: [
      { icon: ShoppingBag, tag: "Errands", title: "Shopping and errands", body: "Malls and souqs at your own pace. Several stops? Keep a car with driver by the hour.", href: "/car-with-driver-saudi-arabia" },
      { icon: Stethoscope, tag: "Appointments", title: "Clinic and hospital visits", body: "On time to the appointment, and a pickup when you are done.", href: "/car-with-driver-saudi-arabia" },
      { icon: Briefcase, tag: "Business", title: "Business travellers", body: "Airport to meeting to hotel, with an invoice for your company.", href: "/corporate-transportation-services" },
      { icon: Users, tag: "Families", title: "Families", body: "SUVs and vans with room for everyone, child seats on request.", href: "/fleet" },
    ],
  },
  goodToKnow: {
    title: "Waiting, Payment and Cancelling",
    items: [
      { icon: Timer, title: "Free waiting", body: "60 minutes after your flight lands, and 15 minutes at any other pickup." },
      { icon: Banknote, title: "Pay after the ride", body: PAY_AFTER },
      { icon: Undo2, title: "Free cancellation", body: "Change or cancel free of charge up to 24 hours before pickup." },
    ],
  },
  faqTitle: "Private Taxi: Your Questions Answered",
  faqs: [
    { q: "What is a private taxi?", a: "A car and driver booked for you and your group only, from your pickup to your drop-off. Nobody else rides with you, and the fare is fixed before you book." },
    { q: "How is a private taxi different from a car with driver?", a: "A private taxi is one trip from A to B. A [car with driver](/car-with-driver-saudi-arabia) stays with you for hours or days, so you can make several stops." },
    { q: "How much does a private taxi cost?", a: "It depends on the distance, the car and the time. Send your trip on WhatsApp and we confirm a fixed fare per car before you book." },
    { q: "Is a private taxi available outside the big cities?", a: "Yes, including Abha, Yanbu, Tabuk and NEOM, booked the same way as Riyadh or Jeddah." },
    { q: "Can a private taxi take me to another city or country?", a: "Yes. Door to door between Saudi cities, and across the borders to [Bahrain, Qatar, the UAE and Kuwait](/border-crossing)." },
    { q: "Do the drivers speak English?", a: "Yes. Our drivers speak Arabic and English, and many also speak Urdu. Tell us your language when you book." },
    { q: "Can I cancel or change my booking?", a: "Yes, free of charge up to 24 hours before pickup." },
    { q: "How do I pay?", a: PAY_FAQ },
    { q: "Are child seats available?", a: "Yes, on request when you book." },
  ],
  callout: "Want the car to wait while you shop or meet people? Book a [car with driver](/car-with-driver-saudi-arabia) by the hour instead.",
  related: {
    title: "Popular Private Taxi Trips",
    routes: [
      { href: "/jeddah-to-makkah-taxi-service", from: "Jeddah", to: "Makkah", tag: "Intercity" },
      { href: "/makkah-to-madinah-taxi-service", from: "Makkah", to: "Madinah", tag: "Intercity" },
      { href: "/riyadh-to-dammam-airport-taxi-service", from: "Riyadh", to: "Dammam Airport", tag: "Intercity" },
      { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
      { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Cross-border" },
      { href: "/dammam-to-dubai-taxi-service", from: "Dammam", to: "Dubai", tag: "Cross-border" },
    ],
    guides: [
      { href: "/guides/rent-a-car-vs-private-driver", label: "Rent a car, taxi or driver? Compared" },
      { href: "/guides/long-distance-private-transfers", label: "Long-distance private transfers" },
      { href: "/blog/getting-around-riyadh", label: "Getting around Riyadh" },
      { href: "/jeddah-airport-taxi-guide", label: "Jeddah Airport taxi guide" },
    ],
    services: [
      { href: "/car-with-driver-saudi-arabia", label: "Car with Driver" },
      { href: "/airport-transfers", label: "Airport Transfers" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
      { href: "/corporate-transportation-services", label: "Corporate Transportation" },
    ],
  },
  final: { eyebrow: "Private taxi", title: "Book Your Private Taxi", body: "Send where from, where to and when. We reply with the car and a fixed fare." },
  areaServed: ["Riyadh", "Jeddah", "Makkah", "Madinah", "Dammam", "Al Khobar", "Abha", "Yanbu", "Tabuk", "NEOM"],
};

/* ── Umrah Transport Package ─────────────────────────────────────── */

export const UMRAH_PACKAGE: ServiceLandingData = {
  path: "/umrah-transport-package",
  name: "Umrah Transport Package",
  description: "Complete Umrah transport package: airport pickup, Makkah and Madinah hotel transfers, Ziyarat days. Licensed drivers, 24/7. Reserve on WhatsApp.",
  waGeneric: "Hi, I'd like an Umrah transport package.",
  hero: {
    eyebrow: "Arrival to departure",
    title: "Umrah Transport Package: One Booking for Every Ride",
    lead: "Airport pickup, hotel transfers, the road between Makkah and Madinah, your Ziyarat days and the drive back to the airport, planned together for your group. Built around your dates, not a fixed itinerary.",
    chips: [
      { icon: Clock, label: "24/7 on WhatsApp" },
      { icon: Plane, label: "Flight tracking" },
      { icon: Languages, label: "Arabic, English & Urdu" },
      { icon: Users, label: "Sedan to minibus" },
      { icon: CircleCheck, label: "Child seats on request" },
    ],
    priceBadge: "One fixed price for the whole trip",
    priceNote: "Jeddah or Madinah airport · any hotel · your dates",
    image: { src: "/images/images-gulf/madinah-airport-transfer.webp", alt: "Driver loading a pilgrim family's suitcases into a sedan outside Madinah airport", width: 1672, height: 941 },
  },
  booking: { mode: "transfers", heading: "Book Umrah transport", formLocation: "umrah_package" },
  steps: {
    title: "How the Umrah Package Works",
    items: [
      { icon: CalendarDays, title: "Send your dates", body: "Arrival and departure dates, the airports, and how many people and bags." },
      { icon: Hotel, title: "Share your hotels", body: "Your Makkah and Madinah hotels, and the Ziyarat you would like to do." },
      { icon: BadgeCheck, title: "Get the plan and price", body: "Every ride listed with one fixed price. Your driver's details come before you fly." },
      { icon: Moon, title: "Focus on your Umrah", body: "Your driver handles each ride on the plan. Flight changes? We adjust." },
    ],
  },
  options: {
    eyebrow: "What's included",
    title: "Every Leg of Your Umrah, in One Plan",
    intro: "Pick the legs you need. Each one is a private car for your group, on the day and time you choose.",
    items: [
      {
        icon: PlaneLanding, title: "Arrival", body: "From Jeddah (KAIA) or Madinah airport to your hotel. See [airport transfer for Umrah](/airport-transfer-for-umrah).",
        includes: ["Name board in arrivals", "Flight tracked for delays", "60 minutes' free waiting"],
        message: "Hi, I'd like Umrah transport from the airport to my hotel.",
      },
      {
        icon: Route, title: "Makkah and Madinah", body: "Hotel to hotel between the two Holy Cities, in either direction. See [Makkah to Madinah](/makkah-to-madinah-taxi-service).",
        includes: ["Door to door, hotel to hotel", "Rest stops on the way", "Room for bags and Zamzam"],
        message: "Hi, I'd like a Makkah to Madinah transfer in an Umrah package.",
      },
      {
        icon: Landmark, title: "Ziyarat days", body: "The historic sites of Makkah and Madinah at your own pace. See [Ziyarat services](/ziyarat-services-in-saudi-arabia).",
        includes: ["Stops in the order you choose", "The driver waits at each stop", "Taif can be added"],
        message: "Hi, I'd like Ziyarat days in an Umrah package.",
      },
      {
        icon: Hotel, title: "Rides in the city", body: "Between your hotel and the Haram, shopping or a meal, on the days you need them.",
        includes: ["Booked ahead or on the day", "Day or night", "Same car where we can"],
        message: "Hi, I'd like rides in Makkah and Madinah in an Umrah package.",
      },
      {
        icon: PlaneTakeoff, title: "Departure", body: "From your hotel to Jeddah or Madinah airport, timed around your flight.",
        includes: ["Pickup planned for check-in", "Help with luggage", "15 minutes' free waiting"],
        message: "Hi, I'd like a departure transfer in an Umrah package.",
      },
      {
        icon: Users, title: "Groups", body: "Families and groups in SUVs, vans and minibuses, or several cars together.",
        includes: ["Vans up to 12 seats", "Minibuses up to 22 seats", "Child seats on request"],
        message: "Hi, I'd like Umrah transport for a group.",
      },
    ],
  },
  vehicles: {
    items: DEFAULT_CARS,
    intro: "Seats and bags as on our [fleet page](/fleet). Larger groups take a Coaster minibus or two cars.",
    messageFor: (name) => `Hi, I'd like an Umrah transport package in a ${name}.`,
  },
  compare: {
    eyebrow: "Compare",
    title: "A Package or Booking Each Ride?",
    cols: ["Umrah package", "Booking each ride"],
    rows: [
      { row: "Bookings", ours: "One plan for the whole trip", other: "A new booking for every ride" },
      { row: "Price", ours: "One fixed price, agreed first", other: "Each ride priced on the day" },
      { row: "Driver", ours: "The same driver where we can", other: "A different driver each time" },
      { row: "Flight changes", ours: "We track the flight and adjust", other: "You rebook" },
      { row: "Ziyarat", ours: "In the plan", other: "Arranged separately" },
    ],
    note: "Only need one ride? Book the [Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service) or the [Makkah to Madinah taxi](/makkah-to-madinah-taxi-service) on its own.",
  },
  cities: {
    eyebrow: "Where",
    title: "Makkah, Madinah, Jeddah and Taif",
    items: [
      { name: "Makkah", blurb: "Hotels near the Haram and in Aziziyah, and the Ziyarat sites around the city.", href: "/services/makkah", anchor: "Makkah taxi service" },
      { name: "Madinah", blurb: "Hotels near Masjid an-Nabawi, Quba, Uhud and Madinah Airport.", href: "/services/madinah", anchor: "Madinah taxi service" },
      { name: "Jeddah", blurb: "King Abdulaziz Airport, and a day in the city before or after Umrah.", href: "/services/jeddah", anchor: "Jeddah taxi service" },
      { name: "Taif", blurb: "A day in the mountains from Makkah, with its own Ziyarat sites.", href: "/taif-ziyarat-taxi-service", anchor: "Taif Ziyarat tour" },
      { name: "Jeddah Airport", blurb: "Arrivals at KAIA, met with a name board and driven to Makkah or Madinah.", href: "/jeddah-airport-taxi-service", anchor: "Jeddah Airport taxi" },
      { name: "Madinah Airport", blurb: "Arrivals at Prince Mohammad bin Abdulaziz Airport, to your Madinah hotel.", href: "/madina-airport-taxi-service", anchor: "Madinah Airport taxi" },
    ],
  },
  audiences: {
    title: "Who Books an Umrah Package",
    items: [
      { icon: Moon, tag: "First Umrah", title: "First-time pilgrims", body: "Every ride planned before you fly, so there is nothing to arrange on arrival.", href: "/guides/umrah-transportation" },
      { icon: Users, tag: "Families", title: "Families and groups", body: "One car or van for everyone and the bags, all the way through.", href: "/fleet" },
      { icon: UserCheck, tag: "Elderly", title: "Older pilgrims", body: "A calm pace, help with bags and door-to-door rides. Tell us about wheelchairs when you book.", href: "/umrah-taxi-services" },
      { icon: Route, tag: "Two cities", title: "Makkah and Madinah", body: "Both Holy Cities in one trip, with the road between them included.", href: "/makkah-to-madinah-taxi-service" },
    ],
  },
  goodToKnow: {
    title: "Payment, Cancelling and Busy Seasons",
    items: [
      { icon: Banknote, title: "Payment", body: "Cash to your driver, a bank transfer, or a card or payment link (+15% card / payment link fee). Multi-day packages may need a small deposit, usually 20%." },
      { icon: Undo2, title: "Free cancellation", body: "Change or cancel free of charge up to 24 hours before the first pickup; a deposit is refunded in full." },
      { icon: CalendarCheck, title: "Book early for Ramadan", body: "Ramadan and the Hajj season are the busiest weeks of the year, so book as early as you can." },
    ],
  },
  faqTitle: "Umrah Transport Package: Your Questions Answered",
  faqs: [
    { q: "What does the Umrah transport package include?", a: "The rides you choose: airport pickup, Makkah and Madinah hotel transfers, the road between the two cities, Ziyarat days, rides in the city and the drive back to the airport." },
    { q: "Can the package be customised?", a: "Yes. It is built around your dates, hotels, group size and the Ziyarat you want, not a fixed itinerary." },
    { q: "How many people does the package cover?", a: "A sedan takes up to 4, SUVs up to 6, vans up to 12 and Coaster minibuses up to 22. Larger groups take several cars. See the [fleet](/fleet)." },
    { q: "What if my flight is delayed?", a: "We track your flight and move the pickup to match, at no extra charge." },
    { q: "Which airports do you pick up from?", a: "Jeddah (King Abdulaziz International) and Madinah (Prince Mohammad bin Abdulaziz), for arrivals and departures." },
    { q: "Can I add Taif or a Jeddah city tour?", a: "Yes. Add a [Taif Ziyarat day](/taif-ziyarat-taxi-service) from Makkah or a [Jeddah city tour](/jeddah-city-tour-services-in-saudi-arabia) before or after your Umrah." },
    { q: "Do you provide child seats?", a: "Yes, on request. Mention it when you book." },
    { q: "How do I pay?", a: "Cash to your driver, bank transfer, or card or payment link (+15% card / payment link fee). Multi-day packages and bookings in the peak Umrah and Hajj season may need a small deposit, usually 20%, refunded in full if you cancel at least 24 hours before pickup." },
  ],
  callout: "Only need the airport pickup? Book an [airport transfer for Umrah](/airport-transfer-for-umrah) on its own.",
  related: { title: "Umrah Routes", routes: UMRAH_ROUTES, guides: UMRAH_GUIDES, services: [
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
    { href: "/airport-transfer-for-umrah", label: "Airport Transfer for Umrah" },
    { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat Services" },
    { href: "/hotel-transfers", label: "Hotel Transfers" },
  ] },
  final: { eyebrow: "Umrah transport", title: "Plan Your Umrah Transport", body: "Send your dates, airports, hotels and group size. We reply with the plan and one fixed price." },
  areaServed: ["Makkah", "Madinah", "Jeddah", "Taif"],
};

/* ── Ziyarat ─────────────────────────────────────────────────────── */

export const ZIYARAT: ServiceLandingData = {
  path: "/ziyarat-services-in-saudi-arabia",
  name: "Ziyarat Services",
  description: "Ziyarat taxi service to the holy and historical sites of Makkah and Madinah. Experienced drivers, flexible itineraries, 24/7. Book on WhatsApp today.",
  waGeneric: "Hi, I'd like to book a Ziyarat trip.",
  hero: {
    eyebrow: "Makkah, Madinah and Taif",
    title: "Ziyarat Taxi Service in Makkah and Madinah",
    lead: "A private car and driver for your Ziyarat: the mountains, mosques and historic places around Makkah and Madinah, in the order you choose and at your own pace. The driver waits at each stop.",
    chips: [
      { icon: Users, label: "Private car for your group" },
      { icon: Timer, label: "Driver waits at each stop" },
      { icon: Languages, label: "Arabic, English & Urdu" },
      { icon: Banknote, label: "Pay after the ride" },
    ],
    priceBadge: "Fixed price per car before you book",
    priceNote: "Sedan, SUV or van · from your hotel · day or evening",
    image: { src: "/images/images-gulf/madinah-attractions.webp", alt: "Masjid an-Nabawi in Madinah with its green dome and minarets", width: 1672, height: 941 },
  },
  booking: { mode: "hourly", heading: "Book a Ziyarat trip", formLocation: "ziyarat" },
  steps: {
    title: "How a Ziyarat Trip Works",
    items: [
      { icon: MessageCircle, title: "Choose the sites", body: "Tell us the city, the date and the places you want to visit, or ask us for the usual list." },
      { icon: BadgeCheck, title: "Get a fixed price", body: "We confirm the car and the price for the trip before you book." },
      { icon: Hotel, title: "Pickup at your hotel", body: "Your driver meets you in the lobby at the agreed time." },
      { icon: Landmark, title: "Visit at your pace", body: "The driver waits at each stop and brings you back to the hotel." },
    ],
  },
  options: {
    eyebrow: "Trips",
    title: "Makkah, Madinah or Taif Ziyarat",
    intro: "Each trip starts and ends at your hotel. Stay as long as you like at each place.",
    items: [
      {
        icon: Mountain, title: "Makkah Ziyarat", body: "Jabal al-Nour, Jabal Thawr, Jannat al-Mu'alla, Mina, Muzdalifah and Arafat.",
        includes: ["Pickup at your Makkah hotel", "Stops in the order you choose", "Back in time for prayer"],
        message: "Hi, I'd like a Makkah Ziyarat trip.",
      },
      {
        icon: Landmark, title: "Madinah Ziyarat", body: "Masjid Quba, Masjid al-Qiblatayn, Mount Uhud, the Seven Mosques and more.",
        includes: ["Pickup at your Madinah hotel", "The driver waits at each stop", "Morning or afternoon"],
        message: "Hi, I'd like a Madinah Ziyarat trip.",
      },
      {
        icon: Flower2, title: "Taif day trip", body: "A day in the mountains from Makkah, with Taif's own historic mosques. See the [Taif Ziyarat tour](/taif-ziyarat-taxi-service).",
        includes: ["Mountain road via Al Hada", "Rose farms in season", "Back to Makkah the same day"],
        message: "Hi, I'd like a Taif Ziyarat day trip from Makkah.",
      },
    ],
  },
  places: {
    eyebrow: "Sites",
    title: "Ziyarat Sites in Makkah and Madinah",
    intro: "The places most pilgrims ask for. Add or skip any of them.",
    groups: [
      {
        title: "Makkah",
        items: [
          { name: "Jabal al-Nour", body: "The Mountain of Light, with the Cave of Hira where the first revelation came." },
          { name: "Jabal Thawr", body: "The mountain where the Prophet ﷺ and Abu Bakr sheltered during the Hijra." },
          { name: "Jannat al-Mu'alla", body: "Makkah's historic cemetery, resting place of Khadijah and other family of the Prophet ﷺ." },
          { name: "Mina", body: "The valley of tents where pilgrims stay during Hajj, and the Jamarat." },
          { name: "Muzdalifah", body: "The open plain between Mina and Arafat where pilgrims spend the night during Hajj." },
          { name: "Arafat and Jabal al-Rahmah", body: "The plain where pilgrims stand on the 9th of Dhul Hijjah, and the Mount of Mercy." },
        ],
      },
      {
        title: "Madinah",
        items: [
          { name: "Masjid Quba", body: "The first mosque built in Islam. Prayer here is rewarded like an Umrah." },
          { name: "Masjid al-Qiblatayn", body: "The Mosque of the Two Qiblas, where the direction of prayer changed to Makkah." },
          { name: "Mount Uhud", body: "Site of the Battle of Uhud and the graves of its martyrs, including Hamza." },
          { name: "The Seven Mosques", body: "Small mosques at the site of the Battle of the Trench (al-Khandaq)." },
          { name: "Jannat al-Baqi", body: "Madinah's main cemetery beside Masjid an-Nabawi, where many Companions rest." },
          { name: "Masjid al-Jumu'ah", body: "Where the Prophet ﷺ led the first Friday prayer on the way into Madinah." },
        ],
      },
    ],
    note: "Access to Mina, Muzdalifah and Arafat is restricted around the Hajj days, so ask us before you book. More in our guide to [historic Ziyarat places in Makkah](/blog/historic-ziyarat-places-in-makkah) and [places to visit in Madinah](/blog/places-to-visit-in-madinah).",
  },
  vehicles: { items: DEFAULT_CARS, messageFor: (name) => `Hi, I'd like a Ziyarat trip in a ${name}.` },
  cities: {
    eyebrow: "Where",
    title: "Ziyarat Cities",
    items: [
      { name: "Makkah", blurb: "Pickup at any Makkah hotel, for the mountains, Mina and Arafat.", href: "/services/makkah", anchor: "Makkah taxi service" },
      { name: "Madinah", blurb: "Pickup near Masjid an-Nabawi, for Quba, Uhud and the historic mosques.", href: "/services/madinah", anchor: "Madinah taxi service" },
      { name: "Taif", blurb: "A mountain day out from Makkah or Jeddah, with its own Ziyarat sites.", href: "/services/taif", anchor: "Taif taxi service" },
    ],
  },
  audiences: {
    title: "Who Books a Ziyarat Trip",
    items: [
      { icon: Moon, tag: "Umrah", title: "Umrah pilgrims", body: "A Ziyarat morning or day added to your stay in Makkah or Madinah.", href: "/umrah-taxi-services" },
      { icon: Users, tag: "Families", title: "Families and groups", body: "One car or van for everyone, visiting together at a relaxed pace.", href: "/fleet" },
      { icon: UserCheck, tag: "Elderly", title: "Older pilgrims", body: "Short walks, no rush, and the car close by at every stop.", href: "/umrah-transport-package" },
      { icon: Compass, tag: "History", title: "History lovers", body: "More time at each place, and sites beyond the usual list.", href: "/blog/historic-ziyarat-places-in-makkah" },
    ],
  },
  goodToKnow: {
    title: "Timing, Payment and Cancelling",
    items: [
      { icon: Clock, title: "Around prayer times", body: "We plan the stops around prayer times, so you are back at the Haram when you want to be." },
      { icon: Banknote, title: "Pay after the ride", body: PAY_AFTER },
      { icon: Undo2, title: "Free cancellation", body: "Change or cancel free of charge up to 24 hours before pickup." },
    ],
  },
  faqTitle: "Ziyarat Taxi: Your Questions Answered",
  faqs: [
    { q: "Can I choose which Ziyarat sites to visit?", a: "Yes. Pick from the usual sites or add your own, in any order, in Makkah or Madinah." },
    { q: "How long does a Ziyarat trip take?", a: "It depends on how many sites you visit and how long you stay at each. Send us your list and we suggest the time to book." },
    { q: "Can I do Makkah and Madinah Ziyarat on one trip?", a: "Yes. Many pilgrims do one in each city, with the [Makkah to Madinah taxi](/makkah-to-madinah-taxi-service) between them." },
    { q: "Is the driver a tour guide?", a: "Our drivers know the sites and the way between them, and share what they know, but they are drivers rather than tour guides." },
    { q: "Is Taif worth adding?", a: "If you have a spare day, yes: mountain roads, cooler air and Taif's own historic mosques. See the [Taif Ziyarat tour](/taif-ziyarat-taxi-service)." },
    { q: "How much is a Ziyarat taxi?", a: "It depends on the city, the car and the time. Send your plan on WhatsApp and we confirm a fixed price per car before you book." },
    { q: "Can I cancel or change my booking?", a: "Yes, free of charge up to 24 hours before pickup." },
    { q: "How do I pay?", a: PAY_FAQ },
  ],
  callout: "Doing your whole Umrah with us? The [Umrah transport package](/umrah-transport-package) includes Ziyarat days.",
  related: { title: "Umrah Routes", routes: UMRAH_ROUTES, guides: [
    { href: "/blog/historic-ziyarat-places-in-makkah", label: "Historic Ziyarat places in Makkah" },
    { href: "/blog/places-to-visit-in-madinah", label: "Places to visit in Madinah" },
    { href: "/guides/umrah-transportation", label: "Umrah transportation guide" },
    { href: "/guides/hajj-transportation", label: "Hajj transportation guide" },
  ], services: [
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
    { href: "/airport-transfer-for-umrah", label: "Airport Transfer for Umrah" },
    { href: "/taif-ziyarat-taxi-service", label: "Taif Ziyarat Tour" },
  ] },
  final: { eyebrow: "Ziyarat", title: "Book Your Ziyarat Trip", body: "Send the city, the date and the sites you want to see. We reply with the car and a fixed price." },
  areaServed: ["Makkah", "Madinah", "Taif"],
};

/* ── Corporate ───────────────────────────────────────────────────── */

export const CORPORATE: ServiceLandingData = {
  path: "/corporate-transportation-services",
  name: "Corporate Transportation",
  description: "Corporate transportation service in Saudi Arabia: executive transfers, staff shuttles, event transport. Professional drivers, 24/7. Reserve on WhatsApp.",
  waGeneric: "Hi, I'd like to ask about corporate transportation.",
  hero: {
    eyebrow: "For companies and their guests",
    title: "Corporate Transportation in Saudi Arabia",
    lead: "Airport pickups for visiting executives, a driver for a day of meetings, staff transport and cars for events. In Riyadh, Jeddah and the Eastern Province, and across the border to Bahrain, Qatar, the UAE and Kuwait.",
    chips: [
      { icon: Clock, label: "24/7" },
      { icon: Receipt, label: "Invoice for every booking" },
      { icon: UserCheck, label: "Licensed drivers" },
      { icon: Languages, label: "English & Arabic" },
      { icon: CalendarCheck, label: "Monthly billing for regular clients" },
    ],
    priceBadge: "Fixed price, quoted before you book",
    priceNote: "Sedan, SUV or van · one trip or regular",
    image: { src: "/images/fleet-suv.jpg", alt: "Chauffeur in a suit standing beside a black SUV", width: 1600, height: 898 },
  },
  booking: { mode: "hourly", heading: "Book corporate transport", formLocation: "corporate" },
  steps: {
    title: "How Corporate Bookings Work",
    items: [
      { icon: MessageCircle, title: "Send the brief", body: "Who is travelling, where, when, and how many people and bags." },
      { icon: BadgeCheck, title: "Get a fixed quote", body: "The cars and one price, confirmed in writing before you book." },
      { icon: UserCheck, title: "Driver details ahead", body: "The driver's name and number sent before the pickup, so you can pass them to your guest." },
      { icon: Receipt, title: "Invoice after", body: "An invoice for every booking, or one a month for regular clients." },
    ],
  },
  options: {
    eyebrow: "Services",
    title: "Transport for Your Team and Guests",
    intro: "Every booking is a private car with its own driver, quoted before you book.",
    items: [
      {
        icon: PlaneLanding, title: "Executive airport pickups", body: "Visiting executives met in arrivals with a name board and taken to the hotel or the office.",
        includes: ["Flight tracked for delays", "60 minutes' free waiting", "Premium sedans and SUVs"],
        message: "Hi, I'd like an executive airport pickup.",
      },
      {
        icon: CalendarCheck, title: "A driver for the day", body: "Meetings, site visits and client dinners with one car on call. See [car with driver](/car-with-driver-saudi-arabia).",
        includes: ["Booked from 2 hours", "Driver waits between stops", "Change plans as you go"],
        message: "Hi, I'd like a car with driver for a business day.",
      },
      {
        icon: Bus, title: "Staff transport", body: "Regular rides for employees between homes, offices and sites, on a set schedule.",
        includes: ["Vans and minibuses", "Fixed schedule", "Monthly invoice"],
        message: "Hi, I'd like to ask about staff transport.",
      },
      {
        icon: Presentation, title: "Events and conferences", body: "Several cars for guests between hotels, venues and the airport.",
        includes: ["Share numbers and times early", "Cars planned per session", "One contact on WhatsApp"],
        message: "Hi, I'd like transport for an event.",
      },
      {
        icon: Handshake, title: "Guests and delegations", body: "Visitors looked after from arrival to departure, with the same driver where we can.",
        includes: ["Booked by your office", "Guest name on the board", "Hotel, office and dinners"],
        message: "Hi, I'd like transport for visiting guests.",
      },
      {
        icon: Signpost, title: "Cross-border trips", body: "Bahrain, Qatar, the UAE and Kuwait by road, in the same car. See [border crossing](/border-crossing).",
        includes: ["Door to door both sides", "Drivers who know the crossings", "Return the same day or later"],
        message: "Hi, I'd like a business trip across the border.",
      },
    ],
  },
  vehicles: {
    items: [
      { slug: "toyota-camry", label: "Sedan" },
      { slug: "lexus-es", label: "Premium sedan" },
      { slug: "gmc-yukon", label: "Large SUV" },
      { slug: "toyota-hiace", label: "Van" },
    ],
    intro: "Seats and bags as on our [fleet page](/fleet), which also lists executive sedans, Sprinter vans and Coaster minibuses.",
    messageFor: (name) => `Hi, I'd like corporate transport in a ${name}.`,
  },
  cities: {
    eyebrow: "Where",
    title: "Business Cities We Cover",
    intro: "Offices, hotels and airports in these cities, and the roads between them.",
    items: [
      { name: "Riyadh", blurb: "KAFD, Olaya, the Diplomatic Quarter and King Khalid Airport.", href: "/services/riyadh", anchor: "Riyadh taxi service" },
      { name: "Jeddah", blurb: "Business districts, the Corniche hotels and King Abdulaziz Airport.", href: "/services/jeddah", anchor: "Jeddah taxi service" },
      { name: "Dammam", blurb: "Offices, Dammam Airport and the road to Bahrain.", href: "/services/dammam", anchor: "Dammam taxi service" },
      { name: "Al Khobar", blurb: "Corporate offices, compounds and Corniche hotels.", href: "/services/khobar", anchor: "Al Khobar taxi service" },
      { name: "Dhahran", blurb: "Offices and compounds, and the airport road.", href: "/services/dhahran", anchor: "Dhahran taxi service" },
      { name: "Jubail", blurb: "The industrial city, with staff and site transport.", href: "/services/jubail", anchor: "Jubail taxi service" },
    ],
  },
  audiences: {
    title: "Who Books Corporate Transport",
    items: [
      { icon: Briefcase, tag: "Executives", title: "Executives and visitors", body: "Airport pickups and meeting days for senior staff and clients.", href: "/guides/business-travel" },
      { icon: Users, tag: "HR & admin", title: "HR and office teams", body: "Staff transport and new-joiner pickups, billed to the company.", href: "/contact-us" },
      { icon: Presentation, tag: "Events", title: "Event organisers", body: "Guest transport for conferences, launches and exhibitions.", href: "/blog/upcoming-events-in-saudi-arabia" },
      { icon: Route, tag: "Commuters", title: "Bahrain commuters", body: "Regular trips across the King Fahd Causeway for work.", href: "/guides/bahrain-saudi-commuter-guide" },
    ],
  },
  goodToKnow: {
    title: "Invoices, Payment and Drivers",
    items: [
      { icon: Receipt, title: "Invoices and monthly billing", body: "An invoice for every booking. Regular clients can have one monthly invoice and priority booking." },
      { icon: Banknote, title: "Payment", body: "Bank transfer, card or payment link (+15% card / payment link fee), or cash to the driver. No advance payment for standard bookings." },
      { icon: Languages, title: "Drivers", body: "Licensed, professional drivers who speak Arabic and English and know the business districts." },
    ],
  },
  faqTitle: "Corporate Transportation: Your Questions Answered",
  faqs: [
    { q: "Do you offer corporate accounts with invoiced billing?", a: "Yes. Every booking gets an invoice, and companies with regular transport can have one monthly invoice and a single contact on WhatsApp." },
    { q: "Can my office book a car for a visiting guest?", a: "Yes. Send the guest's name and flight; the driver meets them in arrivals with a name board, and we send you the driver's details first." },
    { q: "Can you handle transport for a conference or event?", a: "Yes. Send the guest numbers and the schedule early so we can plan the cars for each session." },
    { q: "What cars do you use for executives?", a: "Premium sedans and SUVs for executives, and vans and minibuses for staff and groups. See the [fleet](/fleet)." },
    { q: "Do you provide regular staff transport?", a: "Yes, on a set schedule with vans or minibuses, billed monthly." },
    { q: "Do you cover business trips to Bahrain and other GCC countries?", a: "Yes. Door to door to [Bahrain, Qatar, the UAE and Kuwait](/border-crossing) by road." },
    { q: "How do we pay?", a: "Bank transfer, card or payment link (+15% card / payment link fee), or cash to the driver. An invoice is issued for every booking." },
  ],
  callout: "Planning a work trip to Saudi Arabia? Read our [business travel guide](/guides/business-travel).",
  related: {
    title: "Popular Business Routes",
    routes: [
      { href: "/riyadh-to-dammam-airport-taxi-service", from: "Riyadh", to: "Dammam Airport", tag: "Intercity" },
      { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
      { href: "/dammam-to-bahrain-taxi-service", from: "Dammam", to: "Bahrain", tag: "Cross-border" },
      { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Cross-border" },
      { href: "/riyadh-to-dubai-taxi-service", from: "Riyadh", to: "Dubai", tag: "Cross-border" },
      { href: "/riyadh-to-kuwait-taxi-service", from: "Riyadh", to: "Kuwait", tag: "Cross-border" },
    ],
    guides: [
      { href: "/guides/business-travel", label: "Business travel in Saudi Arabia" },
      { href: "/guides/bahrain-saudi-commuter-guide", label: "Bahrain–Saudi commuter guide" },
      { href: "/blog/getting-around-riyadh", label: "Getting around Riyadh" },
      { href: "/blog/upcoming-events-in-saudi-arabia", label: "Upcoming events in Saudi Arabia" },
    ],
    services: [
      { href: "/car-with-driver-saudi-arabia", label: "Car with Driver" },
      { href: "/airport-transfers", label: "Airport Transfers" },
      { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport" },
      { href: "/wedding-transportation", label: "Wedding Transportation" },
      { href: "/educational-tours-transport", label: "Educational Tours Transport" },
    ],
  },
  final: { eyebrow: "Corporate transportation", title: "Talk to Us About Your Company's Transport", body: "Send who, where and when, or ask about monthly billing. We reply with the cars and a fixed quote." },
  areaServed: ["Riyadh", "Jeddah", "Dammam", "Al Khobar", "Dhahran", "Jubail"],
};
