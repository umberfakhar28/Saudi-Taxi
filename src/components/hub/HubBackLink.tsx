import Link from "@/components/IntentLink";
import { ArrowRight, MapPinned } from "lucide-react";
import { hubForRoute } from "@/lib/hubs/common";
import s from "./HubBackLink.module.css";

/**
 * "All routes to {country}" strip at the foot of every cross-border route
 * page, back to its country hub (Dec 2026 hub brief). English only: an
 * Arabic path ("/ar/…") never matches a hub, so it renders nothing there.
 */
export default function HubBackLink({ path }: { path: string }) {
  const hub = hubForRoute(path);
  if (!hub) return null;
  return (
    <aside className={s.strip} aria-label={`All routes to ${hub.short}`}>
      <div className={s.inner}>
        <MapPinned size={20} aria-hidden="true" className={s.ico} />
        <span className={s.text}>Going from another city? Every route, border step and price in one place.</span>
        <Link href={hub.href} className={s.link}>
          All routes to {hub.short} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
