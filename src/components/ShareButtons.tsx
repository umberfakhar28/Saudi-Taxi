"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import s from "./TravelGuidePage.module.css";

/** One-colour brand marks (Lucide has no brand icons). */
const XMark = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-6.9L5 22H1.9l7.9-9L1.4 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" />
  </svg>
);
const FacebookMark = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2h-3.3C10.4 2 9.6 4.6 9.6 6.3v2.2H7.2V12h2.4v10H14V12h3l.4-3.5H14Z" />
  </svg>
);
const LinkedInMark = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9.5Z" />
  </svg>
);

/**
 * Share row for travel guides: X, Facebook, LinkedIn, WhatsApp, email and
 * copy link. Plain links open each network's own share page; only "copy"
 * needs script. Every link carries data-share, so the click tracker does not
 * count a WhatsApp or email share as an enquiry (WhatsAppTracking).
 */
export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: nothing to do; the address bar still has the link.
    }
  };

  const links = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, icon: <XMark /> },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <FacebookMark /> },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <LinkedInMark /> },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon size={15} /> },
    { label: "Share by email", href: `mailto:?subject=${t}&body=${u}`, icon: <Mail size={15} strokeWidth={2} aria-hidden="true" /> },
  ];

  return (
    <div className={s.share}>
      <span className={s.shareLabel}>Share:</span>
      <ul className={s.shareList}>
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className={s.shareBtn}
              data-share=""
            >
              {l.icon}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"} className={s.shareBtn}>
            {copied ? <Check size={15} strokeWidth={2.5} aria-hidden="true" /> : <Link2 size={15} strokeWidth={2} aria-hidden="true" />}
          </button>
        </li>
      </ul>
      <span className={s.srOnly} aria-live="polite">{copied ? "Link copied" : ""}</span>
    </div>
  );
}
