import Link from "next/link";
import type { ReactNode } from "react";
import FadeImage from "@/components/ui/FadeImage";
import { ArrowRightIcon } from "@/components/ui/Icons";

type Tone = "food" | "climate" | "skills" | "white";

type Props = {
  href: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
  linkLabel?: string;
  /** Soft tinted background (design programme cards). */
  tone?: Tone;
  /** Icon shown in a chip overlapping the photo edge (design). */
  icon?: ReactNode;
  /** Small pill tag above the title. */
  tag?: string;
};

const toneBg: Record<Tone, string> = {
  food: "bg-food",
  climate: "bg-climate",
  skills: "bg-skills",
  white: "bg-white",
};

/** Design "programme-card" / "story-card": photo, overlapping icon chip, title, text, underlined link. */
export default function LinkCard({
  href,
  title,
  text,
  image,
  imageAlt = "",
  linkLabel = "Learn more",
  tone = "white",
  icon,
  tag,
}: Props) {
  return (
    <Link
      href={href}
      data-reveal
      className={`group lift flex h-full flex-col overflow-hidden rounded-[20px] border border-teal-dark/12 shadow-float ${toneBg[tone]}`}
    >
      {image && (
        <div className="relative aspect-[1.65] overflow-hidden bg-[#dce8dc]">
          <FadeImage
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col items-start p-[18px] md:p-[25px]">
        {icon && (
          <span
            className={`relative z-10 grid size-[47px] place-items-center rounded-[10px] border-2 border-white bg-[#dfefe2] text-teal-dark ${
              image ? "-mt-10 md:-mt-[49px]" : ""
            }`}
          >
            {icon}
          </span>
        )}
        {tag && <span className="tag mt-1">{tag}</span>}
        <h3 className="my-3">{title}</h3>
        <p className="mb-4 text-ink-soft">{text}</p>
        <span className="text-link mt-auto">
          {linkLabel}
          <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
