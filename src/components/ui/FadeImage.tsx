"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Lazy-loaded image (next/image defaults to loading="lazy") with a shimmer placeholder
 * that fades into the photo once it has loaded.
 *
 * - Use with `fill` inside a positioned parent (relative/absolute).
 * - Hydration-safe: server and first client render are identical; the "loaded" class is
 *   only added by state after hydration.
 * - No-JS safe: the image is only hidden while loading when scripting is enabled
 *   (@media (scripting: enabled) in globals.css).
 * - Cached images: if the image finished loading before React attached, we detect
 *   `complete` on mount so it never stays hidden.
 */
export default function FadeImage({ className = "", onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) {
      const id = requestAnimationFrame(() => setLoaded(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  return (
    <>
      {!loaded && <span aria-hidden className="img-loading absolute inset-0" />}
      <Image
        {...props}
        alt={alt}
        ref={ref}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`fade-img ${loaded ? "is-loaded" : ""} ${className}`}
      />
    </>
  );
}
