import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  /** Final phrase shown in the design's italic rust (peach on dark) highlight. */
  highlight?: string;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  /** Light text for dark green sections. */
  dark?: boolean;
  className?: string;
};

/** Eyebrow (orange dot) + heading with italic highlight + optional intro (design). */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  intro,
  align = "left",
  as: Tag = "h2",
  dark = false,
  className = "",
}: Props) {
  const centered = align === "center";
  return (
    <div data-reveal className={`${centered ? "mx-auto text-center" : ""} max-w-[720px] ${dark ? "on-dark" : ""} ${className}`}>
      {eyebrow && <span className={`eyebrow ${dark ? "text-white" : ""}`}>{eyebrow}</span>}
      <Tag className={`mt-1 ${dark ? "text-white" : ""}`}>
        {title}
        {highlight && (
          <>
            {" "}
            <em>{highlight}</em>
          </>
        )}
      </Tag>
      {intro && (
        <p className={`mt-3.5 max-w-[620px] text-[1.0625rem] ${centered ? "mx-auto" : ""} ${dark ? "text-white/85" : "text-ink-soft"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
