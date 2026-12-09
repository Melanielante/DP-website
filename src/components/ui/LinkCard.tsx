import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";

type Props = {
  href: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
  linkLabel?: string;
  tone?: "teal" | "orange";
  /** Set to make the card bob gently (seconds of delay, to stagger a row). */
  floatDelay?: number;
};

/** Clickable card with optional photo — used for programmes, stories and pathways. */
export default function LinkCard({
  href,
  title,
  text,
  image,
  imageAlt = "",
  linkLabel = "Learn more",
  tone = "teal",
  floatDelay,
}: Props) {
  const accent = tone === "orange" ? "bg-orange" : "bg-teal";
  const floating = floatDelay !== undefined;
  return (
    <div className={floating ? "floating" : undefined} style={floating ? ({ "--float-delay": `${floatDelay}s` } as CSSProperties) : undefined}>
      <Link
        href={href}
        className="group lift flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-float"
      >
        {image ? (
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Colour bar slides in on hover */}
            <span
              className={`absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${accent}`}
              aria-hidden
            />
          </div>
        ) : (
          <div className={`h-1.5 ${accent}`} />
        )}
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <h3>{title}</h3>
          <p className="mt-3 flex-1 text-ink-soft">{text}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-bold text-orange-deep group-hover:text-teal">
            {linkLabel}
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </div>
  );
}
