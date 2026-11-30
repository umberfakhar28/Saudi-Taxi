# Event guides: how to refresh each season

Two evergreen posts (blog batch 2, Dec 2026). The URLs never change, so the
ranking they build carries over from one season to the next.

- `/blog/upcoming-events-in-uae` → `src/app/blog/upcoming-events-in-uae/page.tsx`
- `/blog/upcoming-events-in-saudi-arabia` → `src/app/blog/upcoming-events-in-saudi-arabia/page.tsx`

Layout: `TravelGuidePage` with `travel.events` and `travel.months`. Blocks
`monthFilter`, `eventTable` and `events` (one per city group) build the tabs,
the summary table and the cards from the one `events` list.

## Refresh (next: February 2027, for February–March)

1. **Pick the next two months.** Set `travel.months` labels (ids stay `m1` / `m2`).
2. **Events.** Remove past events and add the new ones. Every event needs
   an official source (organiser, Visit Abu Dhabi / Visit Dubai / Visit Saudi,
   Abu Dhabi or Dubai Media Office, WAM / SPA). If you can't verify it, leave
   it out. No prices, attendance, opening hours or quotes.
3. **Months per event:** `months: ["m1"]`, `["m2"]` or both. City groups with no
   event in a month hide themselves under that tab.
4. **Getting there:** chips link only to pages that exist; use the distance
   and time from the route page (OSRM for venues away from the city centre).
5. **Text that names the months:** metadata title (≤60 chars) and
   description, `h1`, `lead`, the section headings, the table caption, the
   quick-answer stats, FAQ answers, the `ARTICLES` entry in `lib/articles.ts`
   (title, excerpt) and the OG image line if it mentions months.
6. **Dates:** keep `published` as it is and set `updated` to the refresh day.
   Both show on the page and in the BlogPosting schema.
7. **Ship:** build, then ping IndexNow (the two posts are in
   `src/app/api/indexnow/route.ts`) and request indexing in Search Console.

Don't add Event schema: we're not the organiser and dates change.
