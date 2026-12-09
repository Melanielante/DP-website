"use client";

import { useEffect, useRef, useState } from "react";

// Counts a stat up from zero when it scrolls into view, keeping any prefix/suffix
// ("+0.88°C", "87.2%", "1.2M"). Server HTML always contains the final value, so search
// engines and no-JS visitors see the real number. Values below 2 ("1st", "1/5+") are left as-is.

const DURATION = 1600;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^\d]*)([\d.]+)(.*)$/);
    const el = ref.current;
    if (!match || !el) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    if (!(target >= 2) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setDisplay(format(target * easeOut(t)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {/* Screen readers get the real value once, not every animation frame */}
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
