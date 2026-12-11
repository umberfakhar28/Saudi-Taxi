'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './ReviewsSection.module.css';

/**
 * Carousel behaviour for ReviewsSection. Every card is server-rendered into
 * the track (crawlable, no layout shift); this only adds:
 *  - previous / next arrows and one dot per position (native scroll-snap,
 *    so touch swipe and trackpads work without any JS),
 *  - "Read more" toggles inside cards (delegated: the buttons are in the
 *    server HTML with aria-expanded="false").
 * No autoplay. Smooth scrolling only when the visitor allows motion.
 * Cards per view (3 / 2 / 1) come from CSS; dots that can never be the
 * first visible card are hidden by CSS too (data-tail), so the dot row
 * never changes after hydration.
 */
export default function ReviewsCarousel({
  count,
  children,
  labels,
  footerStart,
  footerEnd,
}: {
  count: number;
  children: ReactNode;
  labels: { region: string; prev: string; next: string; dot: string };
  /** Rendered between the dots and the arrows on wide screens ("Write a review"). */
  footerEnd?: ReactNode;
  footerStart?: ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  useEffect(() => { activeRef.current = active; }, [active]);

  const geometry = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first.getBoundingClientRect().width + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const rtl = getComputedStyle(track).direction === 'rtl';
    return { track, step, maxIndex: Math.max(0, count - perView), rtl };
  }, [count]);

  const goTo = useCallback((index: number) => {
    const g = geometry();
    if (!g) return;
    const i = index > g.maxIndex ? 0 : index < 0 ? g.maxIndex : index;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    g.track.scrollTo({ left: (g.rtl ? -1 : 1) * i * g.step, behavior: reduce ? 'auto' : 'smooth' });
    setActive(i);
  }, [geometry]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const g = geometry();
        if (!g) return;
        setActive(Math.min(g.maxIndex, Math.round(Math.abs(track.scrollLeft) / g.step)));
      });
    };
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-readmore]');
      if (!btn) return;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = (open ? btn.dataset.less : btn.dataset.more) ?? '';
      const body = document.getElementById(btn.getAttribute('aria-controls') ?? '');
      body?.toggleAttribute('data-open', open);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('click', onClick);
    // A width change (phone rotation, window resize) moves every snap point:
    // put the card that was in front back in front.
    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        const g = geometry();
        if (!g) return;
        const i = Math.min(activeRef.current, g.maxIndex);
        track.scrollTo({ left: (g.rtl ? -1 : 1) * i * g.step, behavior: 'auto' });
        setActive(i);
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, [geometry]);

  const arrow = (dir: 'prev' | 'next') => (
    <button
      type="button"
      className={dir === 'prev' ? styles.prev : styles.next}
      aria-label={dir === 'prev' ? labels.prev : labels.next}
      onClick={() => goTo(active + (dir === 'prev' ? -1 : 1))}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
      </svg>
    </button>
  );

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={labels.region}>
      <ul ref={trackRef} className={styles.track}>
        {children}
      </ul>
      <div className={styles.controls}>
        {footerStart}
        <div className={styles.dots}>
          {Array.from({ length: count }, (_, k) => (
            <button
              key={k}
              type="button"
              className={styles.dot}
              data-tail={Math.min(count - 1 - k, 9)}
              aria-label={labels.dot.replace('{n}', String(k + 1))}
              aria-current={k === active ? 'true' : undefined}
              onClick={() => goTo(k)}
            />
          ))}
        </div>
        <div className={styles.arrows}>
          {footerEnd}
          {arrow('prev')}
          {arrow('next')}
        </div>
      </div>
    </div>
  );
}
