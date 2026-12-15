'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from "lucide-react";
import type { GalleryPhoto } from "./galleryData";
import styles from "./gallery.module.css";

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

/**
 * One album's photo grid plus its lightbox. Every tile, caption and link is
 * server-rendered (client components render on the server too), so the
 * page works without JS; the lightbox is an enhancement on top. Native
 * <dialog>: Escape closes it and focus returns to the tile.
 */
export default function GalleryGrid({ photos, albumTitle }: { photos: GalleryPhoto[]; albumTitle: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => { setOpen(i); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => { el.removeEventListener("keydown", onKey); el.removeEventListener("close", onClose); };
  }, [step]);

  const p = open === null ? null : photos[open];

  return (
    <>
      <ul className={styles.grid}>
        {photos.map((ph, i) => (
          <li key={ph.src} className={styles.tile}>
            <button type="button" className={styles.tileImg} onClick={() => show(i)} aria-label={`Open larger photo: ${ph.title}`}>
              <Image
                src={ph.src}
                alt={`${ph.title}: ${ph.caption}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 380px"
                style={{ objectFit: "cover", objectPosition: ph.position }}
              />
              {ph.real && <span className={styles.real}><ShieldCheck {...I} size={13} /> Real photo</span>}
              <span className={styles.zoom}><Expand {...I} size={16} /></span>
            </button>
            <div className={styles.tileText}>
              <strong>{ph.title}</strong>
              <small>{ph.caption}</small>
              <Link href={ph.href} className={styles.tileLink}>{ph.linkLabel} <ArrowRight {...I} size={14} /></Link>
            </div>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className={styles.lightbox} aria-label={`${albumTitle} photos`} onClick={(e) => { if (e.target === dialog.current) close(); }}>
        {p && (
          <div className={styles.lbInner}>
            <button type="button" className={styles.lbClose} onClick={close} aria-label="Close"><X {...I} size={22} /></button>
            <figure className={styles.lbFig}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.full} alt={`${p.title}: ${p.caption}`} decoding="async" />
              <figcaption>
                <span>
                  <strong>{p.title}</strong>
                  {p.real && <em> · Real photo</em>}
                  <small>{p.caption}</small>
                </span>
                <span className={styles.lbCount}>{(open ?? 0) + 1} / {photos.length}</span>
                <Link href={p.href} className={styles.lbLink}>{p.linkLabel} <ArrowRight {...I} size={15} /></Link>
              </figcaption>
            </figure>
            <button type="button" className={`${styles.lbNav} ${styles.lbPrev}`} onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft {...I} size={26} /></button>
            <button type="button" className={`${styles.lbNav} ${styles.lbNext}`} onClick={() => step(1)} aria-label="Next photo"><ChevronRight {...I} size={26} /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
