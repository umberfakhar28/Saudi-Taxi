/**
 * Dammam and Al Khobar places for the Dec 2026 page redesigns.
 *
 * Hotels are listed by name with one neutral line each, as pickup and
 * drop-off references only: Gulf Trip Service is not affiliated with any of
 * them. Every name was checked against the hotel's own site or a major
 * booking site on 15 Dec 2026:
 * - "Rotana Corniche" in Dammam trades as Dana Rayhaan by Rotana (Rotana's
 *   own site); both names are given.
 * - InterContinental Al Khobar is the hotel open since 2008, not the
 *   InterContinental Al Khobar Dana Bay project, whose opening could not be
 *   confirmed.
 * - Hilton Al Khobar King Fahd Causeway opened in 2024.
 *
 * Attractions (Bahrain → Dammam page only, so Qatar → Dammam does not repeat
 * the guide): Dolphin Village and the Taybeen Museum are left out, as the
 * owner asked, because their current opening could not be confirmed.
 */

export type Place = { name: string; line: string; fill: string };

export const DAMMAM_HOTELS: Place[] = [
  { name: "Dana Rayhaan by Rotana (Rotana Corniche)", line: "Five-star Rotana hotel on the Dammam corniche.", fill: "Dana Rayhaan by Rotana, Dammam" },
  { name: "Sheraton Dammam Hotel & Convention Centre", line: "Business hotel with its own convention centre.", fill: "Sheraton Dammam Hotel & Convention Centre, Dammam" },
  { name: "Park Inn by Radisson Dammam", line: "Mid-range hotel in the city.", fill: "Park Inn by Radisson Dammam" },
  { name: "Novotel Dammam Business Park", line: "Hotel in the Dammam Business Park area.", fill: "Novotel Dammam Business Park, Dammam" },
];

export const KHOBAR_HOTELS: Place[] = [
  { name: "Le Méridien Al Khobar", line: "Hotel in central Al Khobar.", fill: "Le Méridien Al Khobar" },
  { name: "Sofitel Al Khobar The Corniche", line: "Hotel on the Al Khobar corniche.", fill: "Sofitel Al Khobar The Corniche" },
  { name: "Grand Hyatt Al Khobar Hotel & Residences", line: "Linked by a bridge to Al Rashid Mall.", fill: "Grand Hyatt Al Khobar" },
  { name: "Kempinski Al Othman Hotel Al Khobar", line: "Resort-style hotel with gardens and pools.", fill: "Kempinski Al Othman Hotel, Al Khobar" },
  { name: "Mövenpick Hotel Al Khobar", line: "Business hotel in Al Khobar.", fill: "Mövenpick Hotel Al Khobar" },
  { name: "InterContinental Al Khobar", line: "Business hotel near the commercial centre.", fill: "InterContinental Al Khobar" },
  { name: "Hilton Al Khobar King Fahd Causeway", line: "Gulf-facing hotel on King Fahd Road, near the causeway.", fill: "Hilton Al Khobar King Fahd Causeway" },
];

export const DAMMAM_SIGHTS: Place[] = [
  { name: "Dammam Corniche", line: "Long seafront promenade with parks, walkways and cafés.", fill: "Dammam Corniche" },
  { name: "Marjan (Murjan) Island", line: "Park island off the corniche, reached by a short bridge.", fill: "Marjan Island, Dammam" },
  { name: "Heritage Village", line: "Traditional-style complex on the corniche with a restaurant and old crafts.", fill: "Heritage Village, Dammam Corniche" },
  { name: "King Abdullah Park", line: "Large family park with lawns and play areas.", fill: "King Abdullah Park, Dammam" },
  { name: "Half Moon Bay", line: "Crescent-shaped beach bay south of Al Khobar.", fill: "Half Moon Bay" },
  { name: "Ithra, Dhahran", line: "King Abdulaziz Center for World Culture: museum, library, cinema and exhibitions.", fill: "Ithra (King Abdulaziz Center for World Culture), Dhahran" },
];

export const KHOBAR_SIGHTS: Place[] = [
  { name: "Al Khobar Corniche", line: "Waterfront promenade with walkways, play areas and cafés.", fill: "Al Khobar Corniche" },
  { name: "Al Khobar Water Tower", line: "The city's landmark tower on the corniche.", fill: "Al Khobar Water Tower" },
  { name: "Ajdan Walk", line: "Seafront walk lined with restaurants and cafés.", fill: "Ajdan Walk, Al Khobar" },
  { name: "SCITECH", line: "Sultan bin Abdulaziz Science & Technology Center, a hands-on science museum.", fill: "SCITECH, Al Khobar" },
  { name: "Al Rashid Mall", line: "Large shopping mall in central Al Khobar.", fill: "Al Rashid Mall, Al Khobar" },
];

export const HOTEL_NOTE = "Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels.";
