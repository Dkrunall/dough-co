"use client";

import { useEffect } from "react";

const PENDING = "[data-reveal]:not([data-shown])";

/**
 * Fades elements marked `data-reveal` up into place as they scroll into view.
 *
 * Two triggers, so nothing can stay hidden:
 *  - an IntersectionObserver for the smooth, on-time reveal;
 *  - a scroll check that reveals anything on screen or already scrolled past. The observer
 *    alone can miss elements when the page scrolls fast or jumps (End key, anchor links).
 *
 * Also watches for new elements (e.g. switching shop category) and leaves anything already on
 * screen at load visible, so nothing flickers.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-shown", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    /** Reveal everything whose top is above the bottom edge of the screen. */
    const sweep = () => {
      const limit = window.innerHeight * 0.95;
      document.querySelectorAll(PENDING).forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
          show(el);
          io.unobserve(el);
        }
      });
    };

    const watch = (initial: boolean) => {
      document.querySelectorAll(`${PENDING}:not([data-watched])`).forEach((el) => {
        el.setAttribute("data-watched", "");
        if (initial && el.getBoundingClientRect().top < window.innerHeight) show(el);
        else io.observe(el);
      });
    };

    watch(true);
    document.documentElement.classList.add("reveal-ready");

    // Runs directly on scroll (at most every 100ms, plus once after scrolling stops) rather than
    // on the next animation frame, so it still works when the browser is skipping paints.
    let last = 0;
    let trailing: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      const now = performance.now();
      if (now - last >= 100) {
        last = now;
        sweep();
      }
      clearTimeout(trailing);
      trailing = setTimeout(sweep, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const mo = new MutationObserver(() => {
      watch(false);
      onScroll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(trailing);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
