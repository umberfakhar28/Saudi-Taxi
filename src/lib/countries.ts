/**
 * Countries for the admin-only Nationality field on bookings (Dec 2026
 * brief, item 8). English short names, as shown in the searchable list.
 *
 * Deliberately dependency-free so the unit tests run on plain Node.
 * Nationality is internal: it is never shown on public pages, sent to GA4
 * or printed on invoices.
 */

export const COUNTRIES: readonly string[] = [
    // Alphabetical: the list is searched by typing.
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia',
    'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
    'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
    'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad',
    'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', "Côte d'Ivoire", 'Croatia', 'Cuba', 'Cyprus',
    'Czechia', 'DR Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt',
    'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France',
    'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau',
    'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland',
    'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait', 'Kyrgyzstan',
    'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg',
    'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius',
    'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar',
    'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea',
    'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay',
    'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis',
    'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'São Tomé and Príncipe',
    'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia',
    'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan',
    'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste',
    'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine',
    'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
    'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe',
];

/** Other ways a customer writes a country or nationality → the list's name. */
const ALIASES: Record<string, string> = {
    // Gulf and Arab region
    'saudi': 'Saudi Arabia', 'saudi arabian': 'Saudi Arabia', 'ksa': 'Saudi Arabia', 'سعودي': 'Saudi Arabia', 'سعودية': 'Saudi Arabia', 'السعودية': 'Saudi Arabia',
    'emirati': 'United Arab Emirates', 'uae': 'United Arab Emirates', 'إماراتي': 'United Arab Emirates', 'اماراتي': 'United Arab Emirates', 'الإمارات': 'United Arab Emirates', 'الامارات': 'United Arab Emirates',
    'kuwaiti': 'Kuwait', 'كويتي': 'Kuwait', 'الكويت': 'Kuwait',
    'bahraini': 'Bahrain', 'بحريني': 'Bahrain', 'البحرين': 'Bahrain',
    'qatari': 'Qatar', 'قطري': 'Qatar', 'قطر': 'Qatar',
    'omani': 'Oman', 'عماني': 'Oman', 'عمان': 'Oman',
    'yemeni': 'Yemen', 'يمني': 'Yemen', 'اليمن': 'Yemen',
    'jordanian': 'Jordan', 'أردني': 'Jordan', 'اردني': 'Jordan', 'الأردن': 'Jordan',
    'egyptian': 'Egypt', 'مصري': 'Egypt', 'مصر': 'Egypt',
    'lebanese': 'Lebanon', 'لبناني': 'Lebanon', 'لبنان': 'Lebanon',
    'syrian': 'Syria', 'سوري': 'Syria', 'سوريا': 'Syria',
    'iraqi': 'Iraq', 'عراقي': 'Iraq', 'العراق': 'Iraq',
    'palestinian': 'Palestine', 'فلسطيني': 'Palestine', 'فلسطين': 'Palestine',
    'sudanese': 'Sudan', 'سوداني': 'Sudan', 'السودان': 'Sudan',
    'moroccan': 'Morocco', 'مغربي': 'Morocco', 'المغرب': 'Morocco',
    'algerian': 'Algeria', 'جزائري': 'Algeria', 'tunisian': 'Tunisia', 'تونسي': 'Tunisia', 'libyan': 'Libya', 'ليبي': 'Libya',
    'somali': 'Somalia', 'صومالي': 'Somalia', 'mauritanian': 'Mauritania',
    // South and East Asia
    'pakistani': 'Pakistan', 'باكستاني': 'Pakistan', 'باكستان': 'Pakistan',
    'indian': 'India', 'هندي': 'India', 'الهند': 'India',
    'bangladeshi': 'Bangladesh', 'بنغالي': 'Bangladesh', 'sri lankan': 'Sri Lanka', 'nepali': 'Nepal', 'nepalese': 'Nepal',
    'afghan': 'Afghanistan', 'afghani': 'Afghanistan', 'iranian': 'Iran', 'إيراني': 'Iran', 'turkish': 'Turkey', 'türkiye': 'Turkey', 'تركي': 'Turkey',
    'filipino': 'Philippines', 'filipina': 'Philippines', 'فلبيني': 'Philippines',
    'indonesian': 'Indonesia', 'إندونيسي': 'Indonesia', 'malaysian': 'Malaysia', 'chinese': 'China', 'japanese': 'Japan',
    'korean': 'South Korea', 'south korean': 'South Korea', 'thai': 'Thailand', 'vietnamese': 'Vietnam', 'singaporean': 'Singapore',
    // Europe, Americas, Africa, Oceania
    'british': 'United Kingdom', 'uk': 'United Kingdom', 'english': 'United Kingdom', 'scottish': 'United Kingdom', 'welsh': 'United Kingdom', 'great britain': 'United Kingdom', 'بريطاني': 'United Kingdom',
    'american': 'United States', 'us': 'United States', 'usa': 'United States', 'united states of america': 'United States', 'أمريكي': 'United States', 'امريكي': 'United States',
    'canadian': 'Canada', 'australian': 'Australia', 'new zealander': 'New Zealand', 'irish': 'Ireland',
    'german': 'Germany', 'french': 'France', 'italian': 'Italy', 'spanish': 'Spain', 'portuguese': 'Portugal',
    'dutch': 'Netherlands', 'holland': 'Netherlands', 'belgian': 'Belgium', 'swiss': 'Switzerland', 'austrian': 'Austria',
    'swedish': 'Sweden', 'norwegian': 'Norway', 'danish': 'Denmark', 'finnish': 'Finland', 'polish': 'Poland',
    'russian': 'Russia', 'ukrainian': 'Ukraine', 'greek': 'Greece', 'bosnian': 'Bosnia and Herzegovina',
    'nigerian': 'Nigeria', 'kenyan': 'Kenya', 'ethiopian': 'Ethiopia', 'eritrean': 'Eritrea', 'ghanaian': 'Ghana',
    'south african': 'South Africa', 'ugandan': 'Uganda', 'tanzanian': 'Tanzania', 'brazilian': 'Brazil', 'mexican': 'Mexico',
    'uzbek': 'Uzbekistan', 'kazakh': 'Kazakhstan', 'azerbaijani': 'Azerbaijan',
};

/** Case, accents, quotes and brackets ignored: "Côte d’Ivoire" = "cote divoire". */
const fold = (s: string) => s
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['‘’"“”()[\]]/g, '')
    .replace(/[.\s]+/g, ' ')
    .trim();

const BY_FOLDED: Map<string, string> = new Map([
    ...COUNTRIES.map((c) => [fold(c), c] as [string, string]),
    ...Object.entries(ALIASES).map(([k, v]) => [fold(k), v] as [string, string]),
]);

/**
 * A typed or pasted nationality ("Pakistani", "KSA", "باكستاني",
 * "saudi arabia") → the list's country name, or null when it is not
 * recognised.
 */
export function toCountry(raw: string | null | undefined): string | null {
    if (!raw) return null;
    const f = fold(String(raw));
    if (!f) return null;
    return BY_FOLDED.get(f) ?? BY_FOLDED.get(f.replace(/^the /, '')) ?? null;
}
