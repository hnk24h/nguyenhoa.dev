"use client";

import { useEffect } from "react";

export function useFtcoAnimate() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(".ftco-animate"));
    if (!els.length) return;

    // If no IntersectionObserver, reveal immediately
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => {
        const eff = el.dataset.animateEffect || "fadeInUp";
        el.classList.add(eff, "ftco-animated");
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.classList.contains("ftco-animated")) {
            io.unobserve(el);
            return;
          }
          el.classList.add("item-animate");
          setTimeout(() => {
            const items = Array.from(document.querySelectorAll<HTMLElement>(".ftco-animate.item-animate"));
            items.forEach((itm, k) => {
              setTimeout(() => {
                const effect = itm.dataset.animateEffect || "fadeInUp";
                itm.classList.add(effect, "ftco-animated");
                itm.style.visibility = "visible";
                itm.style.opacity = "1";
                itm.classList.remove("item-animate");
              }, k * 50);
            });
          }, 100);
          io.unobserve(el);
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);
}
