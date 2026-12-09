import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

/** Eyebrow label + heading + optional intro paragraph. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  className = "",
}: Props) {
  const centered = align === "center";
  return (
    <div data-reveal className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag>{title}</Tag>
      {intro && <p className="lead mt-5">{intro}</p>}
    </div>
  );
}
