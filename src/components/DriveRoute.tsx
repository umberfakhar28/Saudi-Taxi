"use client";

import { useEffect, useRef } from "react";

/**
 * The animated "how booking works" road (RouteLanding, howToBook.animated).
 *
 * Measures the first and last step icons and lays the dotted road exactly
 * between them: across on wide screens, down the side on phones (whichever
 * way the icons are laid out). The car starts on the first icon and, once
 * the section scrolls into view, drives (a transform, nothing else moves) to
 * just before the last one. Positions come from offsetLeft/offsetTop, which
 * ignore the steps' own fade-up transform.
 *
 * Like Reveal: content is never hidden without this script, and nothing
 * animates when the visitor prefers reduced motion.
 */
export default function DriveRoute({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const line = el.querySelector<HTMLElement>("[data-drive-line]");
    const car = el.querySelector<HTMLElement>("[data-drive-car]");
    const icons = el.querySelectorAll<HTMLElement>("[data-drive-icon]");
    if (!line || !car || icons.length < 2) return;

    /** Centre of a node in the container's coordinates. */
    const centre = (node: HTMLElement) => {
      let x = node.offsetWidth / 2;
      let y = node.offsetHeight / 2;
      let n: HTMLElement | null = node;
      while (n && n !== el) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return { x, y };
    };

    const layout = () => {
      const a = centre(icons[0]);
      const b = centre(icons[icons.length - 1]);
      const vertical = Math.abs(b.y - a.y) > Math.abs(b.x - a.x);
      const len = vertical ? b.y - a.y : b.x - a.x;
      el.dataset.axis = vertical ? "y" : "x";
      // inset first: it resets left/right, so it must not come after them.
      Object.assign(line.style, {
        inset: "auto",
        left: `${Math.min(a.x, b.x)}px`,
        top: `${Math.min(a.y, b.y)}px`,
        width: vertical ? "0px" : `${Math.abs(len)}px`,
        height: vertical ? `${Math.abs(len)}px` : "0px",
      });
      // The car starts just past the first icon and stops just short of the
      // last, so it never covers a step.
      const gap = 44 * Math.sign(len);
      Object.assign(car.style, {
        inset: "auto",
        left: `${vertical ? a.x : a.x + gap}px`,
        top: `${vertical ? a.y + gap : a.y}px`,
      });
      el.style.setProperty("--drive-travel", `${Math.sign(len) * Math.max(0, Math.abs(len) - 88)}px`);
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => ro.disconnect();
    }
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
