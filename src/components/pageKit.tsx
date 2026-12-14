import Link from "@/components/IntentLink";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";

/**
 * Small helpers shared by the Dec 2026 bespoke pages (Bahrain → Dammam,
 * Qatar → Dammam, Al-Ahsa, Umluj, Jubail). Layout and styling stay in each
 * page's own CSS module; only text handling and the WhatsApp link live here.
 */

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** "**bold**" and "[anchor](/path)" inside copy → <strong> and intent links. */
export function rich(text: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(m[1] !== undefined ? <strong key={at}>{m[1]}</strong> : <Link key={at} href={m[3]}>{m[2]}</Link>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The same text without markup, for JSON-LD. */
export const plain = (text: string) => text.replace(INLINE, (_, b, a) => b ?? a);

/** WhatsApp button with a prefilled message. `compact` shows the icon only. */
export function Wa({
  text, cta, label, className, compact,
}: { text: string; cta: string; label: string; className: string; compact?: boolean }) {
  return (
    <a href={waLink(text)} data-wa-cta={cta} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon size={17} />
      {compact ? <span className="sr-only">{label}</span> : <span>{label}</span>}
    </a>
  );
}
