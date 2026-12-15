"use client";

import { useEffect } from "react";

/**
 * Fades elements marked `data-reveal` up into place as they scroll into view.
 * Watches for new ones too (e.g. switching shop category), and leaves anything
 * already on screen visible so nothing flickers on load.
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

    const watch = (initial: boolean) => {
      document.querySelectorAll("[data-reveal]:not([data-shown]):not([data-watched])").forEach((el) => {
        el.setAttribute("data-watched", "");
        if (initial && el.getBoundingClientRect().top < window.innerHeight) show(el);
        else io.observe(el);
      });
    };

    watch(true);
    document.documentElement.classList.add("reveal-ready");

    const mo = new MutationObserver(() => watch(false));
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
