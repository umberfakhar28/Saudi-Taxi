'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import s from "./FleetShowcase.module.css";

export type LightboxVehicle = {
  slug: string;
  name: string;
  images: { src: string; srcSet: string; alt: string; w: number; h: number }[];
};

/**
 * The interactive layer over FleetShowcase's server-rendered cards:
 *
 * - Filter pills: set data-filter on the grid; CSS hides the other cards.
 *   The visible cards fade in again, staggered (opacity/transform only).
 * - Fade-in on scroll: only when the grid starts below the screen, so
 *   nothing already visible blinks; never with prefers-reduced-motion.
 *   Without JavaScript every card is simply shown.
 * - Gallery: each photo strip is a CSS scroll-snap row (swipe on phones);
 *   the arrows and dots scroll it, and the dots follow the scroll.
 * - Lightbox (variant "full"): a native <dialog> (Esc and focus handled by
 *   the browser), arrow keys, swipe, and the alt text as the caption.
 *
 * Everything works by delegation on the grid, so the cards stay server
 * components.
 */
export default function FleetGrid({
  children, variant, gridClass, pillsClass, pillClass, filters, filterLabel, lightbox, text, dir,
}: {
  children: React.ReactNode;
  variant: "home" | "full";
  gridClass: string;
  pillsClass: string;
  pillClass: string;
  filters: { key: string; label: string }[];
  filterLabel: string;
  lightbox: LightboxVehicle[];
  text: { close: string; prev: string; next: string; of: string };
  dir: "ltr" | "rtl";
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState("all");
  const [box, setBox] = useState<{ v: number; i: number } | null>(null);
  const touchX = useRef<number | null>(null);
  const rtl = dir === "rtl";

  // Fade-in on scroll.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (grid.getBoundingClientRect().top < window.innerHeight) return;
    grid.dataset.reveal = "pending";
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      grid.dataset.reveal = "in";
      io.disconnect();
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  function pick(key: string) {
    setFilter(key);
    const grid = gridRef.current;
    if (!grid) return;
    grid.dataset.filter = key;
    let i = 0;
    grid.querySelectorAll<HTMLElement>("[data-cat]").forEach((card) => {
      if (key === "all" || card.dataset.cat === key) card.style.setProperty("--i", String(i++));
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    grid.dataset.reveal = "";
    void grid.offsetWidth; // restart the fade
    grid.dataset.reveal = "filter";
    if (variant === "home") grid.scrollTo({ left: 0 });
  }

  // Gallery arrows / dots, lightbox buttons (delegated).
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const step = (track: HTMLElement, to: number) => {
      const w = track.clientWidth;
      track.scrollTo({ left: (rtl ? -1 : 1) * to * w, behavior: "smooth" });
    };
    const indexOf = (track: HTMLElement) => Math.round(Math.abs(track.scrollLeft) / Math.max(1, track.clientWidth));
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-gal-dir],[data-gal-to],[data-lightbox]");
      if (!el || !grid.contains(el)) return;
      if (el.dataset.lightbox !== undefined) {
        const v = lightbox.findIndex((x) => x.slug === el.dataset.lightbox);
        if (v >= 0) setBox({ v, i: Number(el.dataset.index ?? 0) });
        return;
      }
      const track = el.closest("[data-gallery]")?.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      const count = track.children.length;
      const target = el.dataset.galTo !== undefined
        ? Number(el.dataset.galTo)
        : (indexOf(track) + Number(el.dataset.galDir) + count) % count;
      step(track, target);
    };
    const onScroll = (e: Event) => {
      const track = e.target as HTMLElement;
      if (!(track instanceof HTMLElement) || track.dataset.track === undefined) return;
      const i = indexOf(track);
      track.parentElement?.querySelectorAll("[data-gal-to]").forEach((d, k) => {
        if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
    };
    grid.addEventListener("click", onClick);
    grid.addEventListener("scroll", onScroll, true);
    return () => {
      grid.removeEventListener("click", onClick);
      grid.removeEventListener("scroll", onScroll, true);
    };
  }, [lightbox, rtl]);

  // Lightbox open/close.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (box && !d.open) d.showModal();
    if (!box && d.open) d.close();
  }, [box]);

  const move = useCallback((delta: number) => {
    setBox((b) => {
      if (!b) return b;
      const n = lightbox[b.v].images.length;
      return { v: b.v, i: (b.i + delta + n) % n };
    });
  }, [lightbox]);

  const current = box ? lightbox[box.v] : null;
  const photo = current && box ? current.images[box.i] : null;
  const many = !!current && current.images.length > 1;

  return (
    <>
      <div className={pillsClass} role="group" aria-label={filterLabel}>
        {filters.map((f) => (
          <button key={f.key} type="button" className={pillClass} aria-pressed={filter === f.key} onClick={() => pick(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      <div ref={gridRef} className={gridClass} data-filter="all">
        {children}
      </div>

      {variant === "full" && (
        <dialog
          ref={dialogRef}
          className={s.lightbox}
          dir={dir}
          aria-label={current?.name}
          onClose={() => setBox(null)}
          onClick={(e) => { if (e.target === e.currentTarget) setBox(null); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(rtl ? -1 : 1);
            if (e.key === "ArrowLeft") move(rtl ? 1 : -1);
          }}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) move((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
          }}
        >
          {photo && current && (
            <figure className={s.lbFigure}>
              {/* eslint-disable-next-line @next/next/no-img-element -- own srcset, no image transformations */}
              <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 1000px) 960px, 100vw" width={photo.w} height={photo.h} alt={photo.alt} className={s.lbImg} />
              <figcaption className={s.lbCaption}>
                <strong>{current.name}</strong>
                {many && <span> · {box!.i + 1} {text.of} {current.images.length}</span>}
                <span className={s.lbAlt}>{photo.alt}</span>
              </figcaption>
            </figure>
          )}
          <button type="button" className={s.lbClose} onClick={() => setBox(null)} aria-label={text.close} autoFocus>×</button>
          {many && (
            <>
              <button type="button" className={`${s.lbNav} ${s.lbPrev}`} onClick={() => move(-1)} aria-label={text.prev}><span aria-hidden="true">‹</span></button>
              <button type="button" className={`${s.lbNav} ${s.lbNext}`} onClick={() => move(1)} aria-label={text.next}><span aria-hidden="true">›</span></button>
            </>
          )}
        </dialog>
      )}
    </>
  );
}
