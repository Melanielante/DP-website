import Image from "next/image";
import FadeImage from "@/components/ui/FadeImage";
import type { CSSProperties, ReactNode } from "react";

/** Orange eight-point starburst accent (design). */
export function Spark({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 66 66" fill="none" aria-hidden className={`text-orange ${className}`} style={style}>
      <path d="M33 0v66M0 33h66M10 10l46 46M56 10 10 56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Five parallel curved lines that sit behind the hero photo (design). */
export function HeroLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 250 195" fill="none" aria-hidden className={className}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          transform={`translate(${i * 9} ${i * 9})`}
          d="M3 159C58 189 123 144 124 92c1-44 38-78 89-82"
          stroke="#bd633c"
          strokeWidth="1"
          opacity="0.53"
        />
      ))}
    </svg>
  );
}

/** Photo in the design's organic cut-corner frame. */
export function OrganicPhoto({
  src,
  alt,
  shape = "organic",
  className = "",
  preload = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  position,
}: {
  src: string;
  alt: string;
  shape?: "hero" | "organic";
  className?: string;
  preload?: boolean;
  sizes?: string;
  position?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#dce8dc] shadow-float-lg ${shape === "hero" ? "photo-hero" : "photo-organic"} ${className}`}
    >
      {preload ? (
        <Image src={src} alt={alt} fill preload sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      ) : (
        <FadeImage src={src} alt={alt} fill sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      )}
    </div>
  );
}

/** Tilted floating label pinned over a photo (design "hero-badge"). */
export function FloatingBadge({
  icon,
  children,
  angle,
  delay = 0,
  className = "",
  chip = "bg-[#dfefe2] text-teal-dark",
}: {
  icon: ReactNode;
  children: ReactNode;
  angle: number;
  delay?: number;
  className?: string;
  chip?: string;
}) {
  return (
    <div
      className={`badge-float absolute z-10 flex items-center gap-2 rounded-[13px] bg-[#fffcf7] py-1.5 pr-3 pl-1.5 text-xs font-extrabold text-teal-dark shadow-badge sm:gap-2.5 sm:py-[7px] sm:pr-[13px] sm:pl-[7px] sm:text-sm ${className}`}
      style={{ "--angle": `${angle}deg`, animationDelay: `${delay}s` } as CSSProperties}
    >
      <span className={`grid size-[29px] flex-none place-items-center rounded-[10px] sm:size-[37px] ${chip}`}>{icon}</span>
      {children}
    </div>
  );
}
