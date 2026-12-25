import { NextResponse } from "next/server";

/** Hard stop for a stuck call (docs/perf/perf-report.md, fix F4). */
export const maxDuration = 15;

const INDEXNOW_KEY = "995aadf700384f5c8ef4ad71bc79ab65";
const HOST = "gulftripservice.com";
const BASE_URL = `https://${HOST}`;

// All public URLs to submit to Bing IndexNow
const ALL_URLS = [
  BASE_URL,
  `${BASE_URL}/about-us`,
  `${BASE_URL}/contact-us`,
  `${BASE_URL}/our-services`,
  `${BASE_URL}/fleet`,
  `${BASE_URL}/faqs`,
  `${BASE_URL}/testimonials`,
  `${BASE_URL}/our-gallery`,
  `${BASE_URL}/prices`,
  `${BASE_URL}/privacy-policy`,
  `${BASE_URL}/book-online`,
  // Airport transfers
  `${BASE_URL}/airport-transfers`,
  `${BASE_URL}/jeddah-airport-taxi-service`,
  `${BASE_URL}/riyadh-airport-taxi-service`,
  `${BASE_URL}/madina-airport-taxi-service`,
  `${BASE_URL}/abha-airport-taxi-service`,
  `${BASE_URL}/dammam-airport-taxi-service`,
  `${BASE_URL}/taif-airport-taxi-service`,
  `${BASE_URL}/airport-transfer-for-umrah`,
  // Services
  `${BASE_URL}/umrah-taxi-services`,
  `${BASE_URL}/umrah-transport-package`,
  `${BASE_URL}/hotel-transfers`,
  `${BASE_URL}/private-taxi`,
  `${BASE_URL}/corporate-transportation-services`,
  `${BASE_URL}/wedding-transportation`,
  `${BASE_URL}/school-buses-services`,
  `${BASE_URL}/educational-tours-transport`,
  // Border crossings
  `${BASE_URL}/border-crossing`,
  `${BASE_URL}/saudi-arabia-to-bahrain-taxi-service`,
  `${BASE_URL}/saudi-arabia-to-qatar-taxi-service`,
  `${BASE_URL}/saudi-arabia-to-uae-taxi-service`,
  `${BASE_URL}/saudi-arabia-to-jordan-land-transfer`,
  `${BASE_URL}/saudi-arabia-to-kuwait-taxi-service`,
  // Phase A route pages (20 Nov 2026) and the pages whose figures or links changed with them
  `${BASE_URL}/jubail-to-bahrain-taxi-service`,
  `${BASE_URL}/dammam-to-bahrain-taxi-service`,
  `${BASE_URL}/ar/dammam-to-bahrain-taxi-service`,
  `${BASE_URL}/bahrain-to-jubail-taxi-service`,
  `${BASE_URL}/bahrain-to-dammam-taxi-service`,
  `${BASE_URL}/ar/bahrain-to-dammam-taxi-service`,
  // Arabic UAE route twins (Dec 2026)
  `${BASE_URL}/ar/dubai-to-riyadh-taxi-service`,
  `${BASE_URL}/ar/dammam-to-dubai-taxi-service`,
  `${BASE_URL}/ar/dubai-to-dammam-taxi-service`,
  `${BASE_URL}/ar/dammam-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/ar/abu-dhabi-to-dammam-taxi-service`,
  `${BASE_URL}/ar/riyadh-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/ar/abu-dhabi-to-riyadh-taxi-service`,
  `${BASE_URL}/ar/al-ahsa-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/ar/doha-to-dubai-taxi-service`,
  `${BASE_URL}/ar/doha-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/dammam-airport-to-bahrain-taxi-service`,
  `${BASE_URL}/distance/bahrain-to-jubail`,
  `${BASE_URL}/distance/bahrain-to-dammam`,
  // Blog and guides, wave 1 (20 Nov 2026): the indexes, the rewritten posts,
  // the new post, and the service pages whose content changed with them.
  `${BASE_URL}/blog`,
  `${BASE_URL}/guides`,
  `${BASE_URL}/blog/bahrain-to-dammam-travel-options`,
  `${BASE_URL}/blog/family-saudi-destinations`,
  `${BASE_URL}/blog/abha-vs-taif-summer-family-trip`,
  `${BASE_URL}/blog/places-to-visit-in-madinah`,
  `${BASE_URL}/blog/historic-ziyarat-places-in-makkah`,
  `${BASE_URL}/blog/hotels-near-masjid-al-haram`,
  `${BASE_URL}/blog/bahrain-weekend-trip-from-saudi-arabia`,
  `${BASE_URL}/blog/doha-travel-guide-from-riyadh`,
  // Blog batch 2: event guides, and the pages that now link to them (Dec 2026).
  `${BASE_URL}/blog/upcoming-events-in-uae`,
  `${BASE_URL}/blog/upcoming-events-in-saudi-arabia`,
  // Riyadh blogs (3 Dec 2026).
  `${BASE_URL}/blog/riyadh-metro-guide`,
  `${BASE_URL}/blog/getting-around-riyadh`,
  `${BASE_URL}/blog/where-to-stay-in-riyadh`,
  `${BASE_URL}/blog/best-time-to-visit-riyadh`,
  // UAE routes + road guides (21 Dec 2026).
  `${BASE_URL}/blog/riyadh-to-abu-dhabi-by-road`,
  `${BASE_URL}/blog/doha-to-dubai-abu-dhabi-by-road`,
  `${BASE_URL}/blog/fly-or-drive-saudi-to-uae`,
  `${BASE_URL}/riyadh-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/abu-dhabi-to-riyadh-taxi-service`,
  `${BASE_URL}/al-ahsa-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/doha-to-dubai-taxi-service`,
  `${BASE_URL}/doha-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/dubai-to-riyadh-taxi-service`,
  `${BASE_URL}/dammam-to-dubai-taxi-service`,
  `${BASE_URL}/dubai-to-dammam-taxi-service`,
  `${BASE_URL}/abu-dhabi-to-dammam-taxi-service`,
  `${BASE_URL}/riyadh-to-dubai-taxi-service`,
  `${BASE_URL}/dammam-to-abu-dhabi-taxi-service`,
  `${BASE_URL}/services/riyadh`,
  `${BASE_URL}/services/khobar`,
  // Pages that now link to the blog batch 1 guides (Dec 2026).
  `${BASE_URL}/jeddah-airport-to-madinah-taxi-service`,
  `${BASE_URL}/madinah-to-jeddah-airport-taxi-service`,
  `${BASE_URL}/riyadh-to-bahrain-taxi-service`,
  `${BASE_URL}/bahrain-to-riyadh-taxi-service`,
  `${BASE_URL}/riyadh-to-qatar-taxi-service`,
  `${BASE_URL}/qatar-to-riyadh-taxi-service`,
  `${BASE_URL}/dammam-airport-to-qatar-taxi-service`,
  `${BASE_URL}/qatar-to-dammam-taxi-service`,
  `${BASE_URL}/destinations/doha`,
  `${BASE_URL}/guides/rent-a-car-vs-private-driver`,
  `${BASE_URL}/guides/red-sea-coast-travel`,
  `${BASE_URL}/guides/bahrain-saudi-commuter-guide`,
  `${BASE_URL}/guides/king-khalid-airport`,
  `${BASE_URL}/guides/king-abdulaziz-airport`,
  // Riyadh to Dubai redesign (28 Nov 2026) and the pages whose links changed with it.
  `${BASE_URL}/riyadh-to-dubai-taxi-service`,
  `${BASE_URL}/distance/riyadh-to-dubai`,
  `${BASE_URL}/saudi-arabia-to-uae-taxi-service`,
  // City tours
  `${BASE_URL}/jeddah-city-tour-services-in-saudi-arabia`,
  `${BASE_URL}/jeddah-to-makkah-taxi-service`,
  `${BASE_URL}/makkah-to-madinah-taxi-service`,
  `${BASE_URL}/taif-ziyarat-taxi-service`,
  `${BASE_URL}/ziyarat-services-in-saudi-arabia`,
  `${BASE_URL}/reliable-alula-tour-taxi-service-in-saudi-arabia`,
];

export async function POST() {
  try {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${BASE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: ALL_URLS,
      }),
    });

    if (response.ok || response.status === 202) {
      return NextResponse.json({
        success: true,
        message: `Successfully submitted ${ALL_URLS.length} URLs to Bing IndexNow`,
        urlCount: ALL_URLS.length,
        status: response.status,
      });
    }

    const errorText = await response.text();
    return NextResponse.json(
      {
        success: false,
        message: "IndexNow submission failed",
        status: response.status,
        error: errorText,
      },
      { status: 500 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to reach IndexNow API",
        error: String(error),
      },
      { status: 500 }
    );
  }
}

// GET to check current status
export async function GET() {
  return NextResponse.json({
    message: "IndexNow submission endpoint",
    urlCount: ALL_URLS.length,
    host: HOST,
    usage: "Send a POST request to this endpoint to submit all URLs to Bing IndexNow",
  });
}
