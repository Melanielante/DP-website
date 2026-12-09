"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades content up as it scrolls into view, across every page, without per-page wiring.
// Targets: anything with [data-reveal], plus grid items, list items in <ol>, and <article>s inside <main>.
// Grid siblings get a small cascading delay. Anything already on screen at load is left alone,
// and nothing happens for users who prefer reduced motion.

const SELECTOR = [
  "main [data-reveal]",
  "main section .grid > *",
  "main section ol > li",
  "main section article",
].join(",");

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const all = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.closest("form") && !el.closest("[data-no-reveal]") && !el.dataset.revealed,
    );
    // Avoid double animation: skip elements nested inside another target.
    const set = new Set(all);
    const targets = all.filter((el) => {
      let p = el.parentElement;
      while (p && p.tagName !== "MAIN") {
        if (set.has(p)) return false;
        p = p.parentElement;
      }
      return true;
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("reveal-in");
          el.classList.remove("reveal-pending");
          io.unobserve(el);
          // Clean up after the transition so hover transforms aren't delayed.
          window.setTimeout(() => {
            el.classList.remove("reveal-in");
            el.style.removeProperty("--reveal-delay");
          }, 1400);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const fold = window.innerHeight * 0.9;
    for (const el of targets) {
      el.dataset.revealed = "1";
      if (el.getBoundingClientRect().top < fold) continue; // already visible: don't hide it
      const parent = el.parentElement;
      if (parent && getComputedStyle(parent).display === "grid") {
        const index = Array.prototype.indexOf.call(parent.children, el) % 6;
        el.style.setProperty("--reveal-delay", `${index * 90}ms`);
      }
      el.classList.add("reveal-pending");
      io.observe(el);
    }

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
