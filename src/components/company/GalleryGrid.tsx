'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from "lucide-react";
import { localizedPath } from "@/lib/bilingualPages";
import type { GalleryPhoto } from "@/lib/galleryData";
import type { GalleryContent, Lang } from "@/lib/companyPages";
import styles from "./gallery.module.css";

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

/**
 * One album's photo grid plus its lightbox. Every tile, caption and link is
 * server-rendered (client components render on the server too), so the
 * page works without JS; the lightbox is an enhancement on top. Native
 * <dialog>: Escape closes it and focus returns to the tile. On /ar the
 * arrow keys follow reading direction (← is "next").
 */
export default function GalleryGrid({
  photos, dialogLabel, locale, t,
}: { photos: GalleryPhoto[]; dialogLabel: string; locale: Lang; t: Omit<GalleryContent["grid"], "dialog"> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const rtl = locale === "ar";
  const Fwd = rtl ? ArrowLeft : ArrowRight;

  const show = (i: number) => { setOpen(i); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => { el.removeEventListener("keydown", onKey); el.removeEventListener("close", onClose); };
  }, [step, rtl]);

  const p = open === null ? null : photos[open];
  const txt = (ph: GalleryPhoto) => ph[locale];

  return (
    <>
      <ul className={styles.grid}>
        {photos.map((ph, i) => {
          const [title, caption, link] = txt(ph);
          return (
            <li key={ph.src} className={styles.tile}>
              <button type="button" className={styles.tileImg} onClick={() => show(i)} aria-label={`${t.open} ${title}`}>
                <Image
                  src={ph.src}
                  alt={`${title}: ${caption}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 380px"
                  style={{ objectFit: "cover", objectPosition: ph.position }}
                />
                {ph.real && <span className={styles.real}><ShieldCheck {...I} size={13} /> {t.real}</span>}
                <span className={styles.zoom}><Expand {...I} size={16} /></span>
              </button>
              <div className={styles.tileText}>
                <strong>{title}</strong>
                <small>{caption}</small>
                <Link href={localizedPath(ph.href, locale)} className={styles.tileLink}>{link} <Fwd {...I} size={14} /></Link>
              </div>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialog} className={styles.lightbox} aria-label={dialogLabel} onClick={(e) => { if (e.target === dialog.current) close(); }}>
        {p && (
          <div className={styles.lbInner}>
            <button type="button" className={styles.lbClose} onClick={close} aria-label={t.close}><X {...I} size={22} /></button>
            <figure className={styles.lbFig}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.full} alt={`${txt(p)[0]}: ${txt(p)[1]}`} decoding="async" />
              <figcaption>
                <span>
                  <strong>{txt(p)[0]}</strong>
                  {p.real && <em> · {t.real}</em>}
                  <small>{txt(p)[1]}</small>
                </span>
                <span className={styles.lbCount} dir="ltr">{(open ?? 0) + 1} / {photos.length}</span>
                <Link href={localizedPath(p.href, locale)} className={styles.lbLink}>{txt(p)[2]} <Fwd {...I} size={15} /></Link>
              </figcaption>
            </figure>
            {/* Physical sides: the "back" button sits where the reader came from. */}
            <button type="button" className={`${styles.lbNav} ${styles.lbPrev}`} onClick={() => step(rtl ? 1 : -1)} aria-label={rtl ? t.next : t.prev}><ChevronLeft {...I} size={26} /></button>
            <button type="button" className={`${styles.lbNav} ${styles.lbNext}`} onClick={() => step(rtl ? -1 : 1)} aria-label={rtl ? t.prev : t.next}><ChevronRight {...I} size={26} /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
