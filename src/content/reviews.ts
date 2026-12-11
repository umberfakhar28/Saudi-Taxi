/**
 * Customer reviews shown on the site — copied from the public Trustpilot
 * profile (https://www.trustpilot.com/review/gulftripservice.com).
 *
 * RULES (owner, 11 Dec 2026):
 *  - Every title and text is copied EXACTLY as the customer wrote it on
 *    Trustpilot, spelling mistakes included. Never edit, shorten, correct
 *    or translate a review. Arabic pages show the same English text.
 *  - Never add, remove or reword a review here except to mirror Trustpilot.
 *    New reviews go in this same list — the bad ones too.
 *  - Two titles (TOM'S TOYS, Duncan Selbie) end in "…" because Trustpilot
 *    itself shows them cut off, on the listing and on the review page.
 *  - Plain HTML only: no Review / AggregateRating structured data.
 *  - Order: newest date of experience first (the section keeps this order,
 *    except that a route page can pin its matching review to the front).
 *
 * Fields that are OURS, not the customer's: `route` (the chip under the
 * text) and `initials`. Everything else comes from Trustpilot.
 */

export type ReviewRoute = 'riyadh-doha' | 'doha-riyadh' | 'cross-border';

export interface CustomerReview {
  /** Trustpilot review id — the end of the review page URL. */
  id: string;
  name: string;
  /** Avatar letters (we don't show the Trustpilot profile photo). */
  initials: string;
  /** ISO country code as Trustpilot shows it. */
  country: 'QA' | 'SA' | 'DK' | 'GB' | 'SE';
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  /** Paragraphs, verbatim. Empty when the review has a title only. */
  text: string[];
  /** Date of experience, ISO (YYYY-MM-DD). */
  date: string;
  route?: ReviewRoute;
  /** Trustpilot's own label. All current reviews are "Unprompted"; nothing is "Verified". */
  label: 'unprompted';
}

export const TRUSTPILOT_PROFILE_URL = 'https://www.trustpilot.com/review/gulftripservice.com';
export const TRUSTPILOT_WRITE_URL = 'https://www.trustpilot.com/evaluate/gulftripservice.com';
export const trustpilotReviewUrl = (id: string) => `https://www.trustpilot.com/reviews/${id}`;

export const REVIEWS: CustomerReview[] = [
  {
    id: '6b1bcc9b9eed9177c7f38a0d',
    name: "TOM'S TOYS",
    initials: 'TT',
    country: 'QA',
    rating: 5,
    title: 'Fantastic service very easy to book and…',
    text: ['Fantastic service very easy to book and great communication. Driver was great'],
    date: '2026-12-10',
    label: 'unprompted',
  },
  {
    id: '6b1713280d1401430737eb9a',
    name: 'Mike',
    initials: 'M',
    country: 'QA',
    rating: 5,
    title: 'Professional and timely - good value',
    text: ['Professional and timely door to door experience. It was a seamless trip from Riyadh to Doha at a price that beat competitors.'],
    date: '2026-12-07',
    route: 'riyadh-doha',
    label: 'unprompted',
  },
  {
    id: '6b1a82ddc0b007387e5570b4',
    name: 'Muhammad Bisalat',
    initials: 'MB',
    country: 'SA',
    rating: 5,
    title: 'Great Experience',
    text: ['Great Experience, They assigned me a driver according to my nationality, even driver help me with Immigration things at border as well. Really satisfied.'],
    date: '2026-11-28',
    route: 'cross-border',
    label: 'unprompted',
  },
  {
    id: '6b02a64b9ed11453de73d50e',
    name: 'Tommy Larsen',
    initials: 'TL',
    country: 'DK',
    rating: 5,
    title: 'Easy planning easy ride',
    text: ['Easy planning easy ridd'],
    date: '2026-11-22',
    label: 'unprompted',
  },
  {
    id: '6b007d3da5b4bb869b08d45b',
    name: 'David',
    initials: 'D',
    country: 'QA',
    rating: 5,
    title: 'Highly Recommended for a professional and affordable service!',
    text: [
      'The entire process was very easy and the team was extremely responsive from the moment I inquired about a quote. They assigned a very professional driver with a clean and nice vehicle. They took care of all the border crossing details and made everything go smoothly. The communication was wonderful-checking in to see if my driver had reached out yet, to the follow-up to ensure I was satisfied with the ride.  ',
      'I would highly recommend Gulf Trip Service to anyone needing an affordable, professional, and comfortable ride and will utilize them in the future.',
    ],
    date: '2026-11-20',
    route: 'cross-border',
    label: 'unprompted',
  },
  {
    id: '6aefaa67c2283d94c77de2cc',
    name: 'Noor Khalifa',
    initials: 'NK',
    country: 'SE',
    rating: 5,
    title: 'Save draiving',
    text: [],
    date: '2026-11-06',
    label: 'unprompted',
  },
  {
    id: '6ad1dca3c85c0255d712d084',
    name: 'Duncan Selbie',
    initials: 'DS',
    country: 'GB',
    rating: 5,
    title: 'A very professional experience from…',
    text: ['A very professional experience from Doha to Riyadh, six hours door to door, five star driver Minhaj.'],
    date: '2026-10-15',
    route: 'doha-riyadh',
    label: 'unprompted',
  },
];

/** Real counts only — computed from the list, never typed in. No average
 *  score is shown: Trustpilot's own TrustScore (4.2 on 11 Dec 2026) is a
 *  weighted figure, and a "5.0" next to it would contradict it. */
export const REVIEW_COUNT = REVIEWS.length;
export const ALL_FIVE_STAR = REVIEWS.every((r) => r.rating === 5);
