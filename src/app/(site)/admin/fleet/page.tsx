import { allRoutes } from '@/lib/routeData';
import { allCities } from '@/lib/cityData3';
import type { RouteOption } from '@/lib/fleetLibrary';
import FleetLibrary from './FleetLibrary';

/**
 * Admin → Fleet: private fleet & driver library (supabase/sql/014).
 *
 * A server component only to hand the client the two pick-lists (the site's
 * routes and cities) as small arrays: importing routeData/cityData into the
 * client component would ship those large data files to the browser. Access
 * control is unchanged: proxy.ts sends signed-out visitors to /admin/login,
 * admin/layout.tsx marks every admin page noindex, and the data itself is
 * readable only through the portal's RLS policies.
 */
export default function FleetPage() {
    const routeOptions: RouteOption[] = allRoutes
        .map((r) => ({ slug: r.slug, label: `${r.origin} → ${r.destination}` }))
        .sort((a, b) => a.label.localeCompare(b.label));
    const cities = [...new Set(allCities.map((c) => c.city))].sort();
    return <FleetLibrary routeOptions={routeOptions} cities={cities} />;
}
