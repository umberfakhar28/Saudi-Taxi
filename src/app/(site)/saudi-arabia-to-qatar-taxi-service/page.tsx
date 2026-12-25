import CountryHub from "@/components/hub/CountryHub";
import { QATAR_HUB as P, hubMetadata } from "@/lib/hubs";

// Country hub (Cross Border → By Country, Dec 2026 brief): hero concept,
// section order and copy in lib/hubs/qatar.ts.
export const metadata = hubMetadata(P);

export default function Page() {
  return <CountryHub p={P} />;
}
