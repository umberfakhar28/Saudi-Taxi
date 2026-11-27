# Riyadh to Dubai page and site footer: report

28 November 2026, branch `dev`. **Not deployed:** the owner reviews first.

The brief asked for a new branch. The site works on one `dev` branch (owner, 20 Nov), so the work is there.

---

## 1. Head and SEO

| Item | Final |
|---|---|
| URL | `/riyadh-to-dubai-taxi-service` (unchanged) |
| Title (60) | Riyadh to Dubai Taxi from 3,000 SAR \| GMC, Tahoe Car Service |
| Meta (155) | Private Riyadh to Dubai taxi, car with driver door to door via Al Batha border. GMC Yukon & Chevrolet Tahoe from 3,000 SAR per car. 24/7, book on WhatsApp. |
| H1 | Riyadh to Dubai Taxi: Private Car with Driver, Door to Door |
| Canonical | `https://gulftripservice.com/riyadh-to-dubai-taxi-service` (self, no trailing slash) |
| hreflang | None: no Arabic page exists. **Opportunity:** `/ar/riyadh-to-dubai-taxi-service` (تاكسي من الرياض إلى دبي، سيارة مع سائق من الرياض إلى دبي) |
| Breadcrumb | Home › Border Crossing › Riyadh to Dubai Taxi (BreadcrumbList) |
| Schema | Service / TaxiService (see below), FAQPage (13 questions, identical to the visible text), BreadcrumbList |
| OG image | `/images/routes/riyadh-to-dubai/riyadh-to-dubai-taxi-og.jpg`, 1200×630, made from the GMC photo; replace it with the new cover |
| Last reviewed | 28 November 2026 |

**Title:** the brief's wording ("… | GMC & Tahoe Car Service") is 61 characters. Changing "&" to "," brings it to 60 with every keyword kept.

**Service schema:**
- **areaServed:** Riyadh, Dubai, and the airports RUH, DXB, DWC, SHJ and AUH.
- **Offers:** two, GMC Yukon and Chevrolet Tahoe, each 3,000 SAR with a `PriceSpecification` `minPrice` of 3,000 SAR, the same "starting from" figure the page shows.

---

## 2. Keyword placement

| Keyword | Where it appears |
|---|---|
| riyadh to dubai taxi (primary) | Title, H1, form heading, FAQ heading, final CTA, reverse-link anchors |
| taxi from riyadh to dubai | Intro (schema description), FAQ |
| car with driver from riyadh to dubai | H1 ("Private Car with Driver"), meta, eyebrow, form subline, FAQ "Car with driver or self-drive?" |
| riyadh to dubai car service | Title |
| private driver / door to door transfer | H1, hero subline, "What's included" |
| riyadh to dubai by road / by car / land transport | Route at a glance, journey timeline, FAQ "How far … by road" |
| saudi to dubai / ksa to uae taxi | Eyebrow "Saudi Arabia to UAE", link to the Saudi Arabia to UAE page, related routes |
| GMC / Tahoe | Title, meta, fare section heading, vehicle cards, FAQ on capacity |
| RUH to DXB, DWC, SHJ, AUH | Form subline, airport section heading and cards, FAQ, stat tile, alt text |
| Al Batha / Ghuwaifat border | Meta, stat tile, timeline, border section H2, FAQ |
| Arabic keywords | Not used on the English page, where they would not read naturally. Kept for the future /ar page |

---

## 3. Sections: before → after

**Before** (old template, one long page):
- hero;
- overview paragraphs;
- "Crossing at Al Batha / Ghuwaifat" paragraphs;
- documents list;
- pickup and drop-off;
- 3 vehicles (Executive Sedan, Luxury SUV, Van);
- a stops note;
- 6 long FAQs;
- "Practical Information";
- related links;
- CTA.

**After** (the designed route layout):

| # | Section | Notes |
|---|---|---|
| 1 | Hero | H1, subline, chips (Per car, not per person · 24/7 · English & Arabic drivers · Invoice issued), "Starting from 3,000 SAR", WhatsApp and Book Online |
| 2 | Booking form `#booking` | "Online Booking for Riyadh to Dubai Taxi" (banner heading); subline "Car with driver · RUH to DXB · GMC Yukon & Chevrolet Tahoe"; route pre-filled; vehicles GMC Yukon and Chevrolet Tahoe only; price note |
| 3 | Route at a glance | 6 stat tiles; bold link "Riyadh to Dubai distance by road →" |
| 4 | Fares and vehicles | **2 cards only** (GMC Yukon 1–6 passengers / 6 bags; Tahoe 1–5 / 4 bags), each "from 3,000 SAR" with a prefilled WhatsApp message. Executive Sedan and Van removed |
| 5 | Journey timeline | 7 steps: Riyadh pickup → Route 10 → stops → Al Batha → Al Ghuwaifat → E11 → Dubai drop-off. Image slot |
| 6 | Border and documents | "What your driver handles" / "What you need" cards, a "verify with official sources" callout, links |
| 7 | What's included | 8 icon cards. **Border and road fees are not mentioned until you confirm them** |
| 8 | Hotels (new) | Tabs: Dubai (6), Sharjah (5), Abu Dhabi (5). Image slot, type, area, and a "Riyadh to {Hotel}" WhatsApp button on each card |
| 9 | Malls (new) | 9 cards, "Riyadh to {Mall}" |
| 10 | Dining areas (new) | 9 areas, no restaurant names, "Drop me at {Area}" |
| 11 | UAE cities (new) | Dubai, Abu Dhabi, Sharjah and Ras Al Khaimah link to their pages; Ajman and Al Ain get a WhatsApp button |
| 12 | Airport transfers | RUH pickup; DXB, DWC, SHJ or AUH drop-off; timing advice |
| 13 | Booking steps, animated | H2 "Booking Your Riyadh to Dubai Transfer". A car drives the dotted road (across on desktop, down on phones). Icons pop in one by one, with small drawings at the first and last step. CSS plus one small script; nothing animates with reduced motion; no layout shift |
| 14 | FAQ | 13 one-line answers (19 words at most), key fact in bold gold, accordion |
| 15 | Related routes | Return-trip strip, 7 route cards, 3 service links |
| 16 | Final CTA | Price, WhatsApp, Book Online |

**Nothing was lost.** "Practical Information" and the long FAQs were merged into the sections above.

### Hotels checked (28 Nov 2026)

- **Removed from the suggested list:** Burj Al Arab (closed April 2026 for an 18-month restoration, reopening expected late 2027) and Armani Hotel Dubai (closed April 2026 for refurbishment).
- **Added:** Atlantis The Royal and Rove Downtown in Dubai, Radisson Blu Resort Sharjah.
- **Caveats in the hotel note:** JW Marriott Marquis has one tower under renovation, though the hotel is open. Centro Sharjah has reported renovation plans but no closure date.
- Every hotel card carries a note: no partnership, and check the hotel is open for your dates.

---

## 4. Internal links

**On the page:**
- 17 internal links inside the page body.
- No duplicates in body copy.
- None broken, none through a redirect.

| To | Anchor |
|---|---|
| /distance/riyadh-to-dubai | Riyadh to Dubai distance by road |
| /border-crossing | border crossings; All Border Crossings |
| /border-crossing#al-batha-ghuwaifat | Al Batha border details |
| /saudi-arabia-to-uae-taxi-service | Saudi Arabia to UAE taxi |
| /riyadh-airport-taxi-service | Riyadh Airport taxi; Riyadh Airport Taxi |
| /dubai-to-riyadh-taxi-service | taxi from Dubai to Riyadh; Dubai to Riyadh taxi |
| /destinations/dubai | Dubai private transfers |
| /destinations/abu-dhabi | Abu Dhabi transfers |
| /destinations/sharjah | Sharjah transfers |
| /destinations/ras-al-khaimah | Ras Al Khaimah transfers |
| /dammam-to-dubai-taxi-service, /dammam-to-abu-dhabi-taxi-service, /riyadh-to-bahrain-taxi-service, /riyadh-to-qatar-taxi-service, /riyadh-to-kuwait-taxi-service | Route cards |
| /services/riyadh | Riyadh Taxi Service |

**Links to this page** (the brief asked for anchor "Riyadh to Dubai taxi"):

| From | Before | Now |
|---|---|---|
| /distance/riyadh-to-dubai | "Riyadh to Dubai taxi" | unchanged |
| /dubai-to-riyadh-taxi-service | "Riyadh to Dubai Taxi" | unchanged |
| /destinations/dubai | "Riyadh to Dubai taxi service" | unchanged |
| /destinations/sharjah | "Riyadh to Dubai taxi service" | unchanged |
| /border-crossing | "Riyadh to Dubai taxi" | unchanged |
| /saudi-arabia-to-uae-taxi-service | "Riyadh → Dubai" | **"Riyadh to Dubai taxi"**; the other 5 UAE route links now read "X to Y taxi" too |
| /services/riyadh | "Book Your Ride" | **"Book Your Ride: Riyadh to Dubai taxi"**; the route name was added for screen readers and search engines, on every city page's route buttons |
| /routes | "Riyadh → Dubai" | unchanged: a hub list with arrows; not worth restyling the whole list |

**Also updated:** the distance page's FAQ "Is there a car with driver from Riyadh to Dubai?" now says "starting from 3,000 SAR". It reads the fare from this page's data, so the two can't differ.

---

## 5. GA4

| Event | Detail |
|---|---|
| `whatsapp_click` | `button_location` is one of `hero`, `form`, `vehicle_card`, `hotel_card`, `mall_card`, `dining_card`, `city_card`, `airport`, `in_page` (booking steps) or `final_cta`. `route` is "Riyadh-Dubai" |
| Form | `form_start` on the first field; `generate_lead` when /book-online saves the booking |
| `book_online_click` | Book Online buttons (added 20 Nov) |

---

## 6. Site-wide footer (EN and AR)

This is a design change only. **Every existing link keeps its URL and anchor text.**

| Footer | Links before | Links after | Missing | Added (as the brief asked) |
|---|---|---|---|---|
| English | 41 | 43 | 0 | WhatsApp card "Book on WhatsApp"; language link "العربية" |
| Arabic | 20 | 22 | 0 | WhatsApp card "احجز عبر واتساب"; language link "English" |

**Same count?** The brief asked for the same link count. All 41 / 20 existing links are kept, and the only extras are the WhatsApp card and the language switch, both requested by the brief. In the switch, the current language is plain text, not a link.

**Layout:**
- **Top row:** logo, one-line description, Makkah address, social icons, and the "Go anywhere. WhatsApp booking makes it easy." card.
- **Link columns:** in a grid of 5 (Arabic: 3), 3 on tablet, 2 at 768 px.
- **Bottom bar:** © 2026 · English | العربية · the existing bottom links · Cookie Settings.
- **Language switch:** links to the page's own translation where one exists (the same mapping as the header).
- **Contact:** WhatsApp with a 24/7 badge, and email. No phone or call links.

**Phones:**
- Each column is an accordion (`<details>`). It arrives open in the HTML, so every link is in the page source; a small script closes the columns on screens narrower than 641 px.
- **Footer height at 390 px:** 2,038 → 976 px.
- At 1440 px it is 632 → 775 px, because of the new top row.

**Prefetch:** links use IntentLink (prefetch on hover, focus or touch).

---

## 7. QA (production build, 28 Nov)

**Build:** clean, with no errors or warnings in the log. `/riyadh-to-dubai-taxi-service` is static (○).

**Responsive (360, 390, 768, 1024 and 1440 px):**
- no horizontal scroll;
- tabs switch by click and keyboard;
- hotel and mall names wrap inside their buttons;
- the animation runs;
- footer accordions are closed on phones and open on larger screens;
- no console errors.

**Accessibility:** with reduced motion, nothing is hidden and nothing moves.

**Lighthouse (mobile), on this machine:**

| Category | Score |
|---|---|
| Performance | 49–51 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |

CLS was 0.001.

**Performance needs re-checking after deployment.** This machine gives 51 for the existing Riyadh to Bahrain page (same layout, same build) and 45 for the *live* Bahrain page, so the low figure comes from the test machine, not from this page.

**Accessibility notes:**
- **Fixed:** the footer heading order (h4 → h3).
- **Not changed, both site-wide:**
  - WhatsApp-green buttons with white text (contrast 1.98:1, a brand decision);
  - the logo link's accessible name, in header and footer.

**Similarity and facts:**
- distance and time match the distance page (~1,000 km, 10–11 h driving, 11–12.5 h with the border);
- capacities match the Riyadh to Bahrain page;
- no invented prices, reviews or statistics.

---

## 8. Needs owner input

1. **What the fare includes:** are border, toll and road fees inside the 3,000 SAR? The page says nothing about it until you confirm.
2. **Payment:** cash, bank transfer and payment link are listed. Does 15% VAT on card and payment-link payments apply here, as on the Kuwait page?
3. **Hotel list:** edit freely. Burj Al Arab and Armani were left out because both are closed.
4. **Ajman and Al Ain:** confirm you drive there from Riyadh; the cards offer a WhatsApp quote.
5. **Images** (the slots are in place; send them and I'll add them):
   - **hero cover:** 1600×900 or larger, GMC or Tahoe, ideally with a Dubai or highway backdrop; it also becomes the 1200×630 OG image;
   - **journey image:** 1600×900, SUV on the E11 or desert highway;
   - **hotel photos:** 16, 1200×800 (only photos you have the rights to). File names follow the hotel name, e.g. `atlantis-the-palm.jpg`;
   - **optional:** new GMC Yukon and Chevrolet Tahoe photos (the Bahrain set is used now).
6. **Arabic page:** `/ar/riyadh-to-dubai-taxi-service` is the next opportunity.

---

## 9. Deploying (when approved)

1. Merge `dev` into `main` and push. Vercel deploys automatically.
2. POST `/api/indexnow`. The Dubai page, its distance page and the Saudi Arabia to UAE page are already on its list.
3. In Search Console, request indexing for `/riyadh-to-dubai-taxi-service`.
4. Run PageSpeed Insights on the live page.
