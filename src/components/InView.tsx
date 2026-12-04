'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A div that carries data-inview while it is on screen. Looping CSS
 * animations key off it (animation-play-state), so nothing keeps repainting
 * once it has scrolled away (Riyadh to Doha route dots, Dec 2026).
 */
export default function InView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.setAttribute('data-inview', '');
      else el.removeAttribute('data-inview');
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
