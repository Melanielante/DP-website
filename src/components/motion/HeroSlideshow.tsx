"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";

export type Slide = { src: string; alt: string; label: string; href: string };

const INTERVAL = 6500;

/**
 * Cross-fading background photos with a slow zoom.
 * Includes a pause control (WCAG 2.2.2) and stops automatically for reduced-motion users
 * and when the tab is hidden.
 */
export default function HeroSlideshow({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // Reduced-motion users get a still photo (the zoom is also disabled globally in CSS).
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const current = slides[active];

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt=""
              fill
              preload={i === 0}
              sizes="100vw"
              className={`object-cover ${paused ? "" : "animate-ken-burns"}`}
            />
          </div>
        ))}
      </div>

      {/* Slide caption + controls */}
      {/* Sits above the stats strip that overlaps the bottom of the home hero */}
      <div className="absolute inset-x-0 bottom-20 z-10 md:bottom-28">
        <div className="container-site flex items-center justify-end gap-4">
          <Link
            href={current.href}
            className="group hidden items-center gap-2 rounded-pill bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:inline-flex"
          >
            <span className="sr-only">Current photo: </span>
            {current.label}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}: ${s.label}`}
                aria-current={i === active}
                className="group flex h-6 items-center"
              >
                <span
                  className={`block h-1.5 rounded-pill transition-all duration-500 ${
                    i === active ? "w-8 bg-orange" : "w-3 bg-white/50 group-hover:bg-white/80"
                  }`}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="ml-1 inline-flex size-8 items-center justify-center rounded-pill bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              {paused ? (
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
