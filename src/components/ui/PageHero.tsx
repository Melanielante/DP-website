import type { ReactNode } from "react";
import { OrganicPhoto, Spark } from "@/components/design/Decor";

type Props = {
  eyebrow?: string;
  title: string;
  /** Final phrase in italic rust (design). */
  highlight?: string;
  intro?: ReactNode;
  /** Optional photo shown beside the text in the design's cut-corner frame. */
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
};

/** Cream page hero used on inner pages (design "page-hero"). */
export default function PageHero({ eyebrow, title, highlight, intro, image, imageAlt = "", actions }: Props) {
  return (
    <section className="relative overflow-hidden bg-cream py-[clamp(55px,8vw,110px)]">
      <div className={`container-site ${image ? "grid items-center gap-10 md:grid-cols-2 lg:gap-20" : ""}`}>
        <div className="max-w-3xl">
          {eyebrow && <span className="eyebrow animate-enter">{eyebrow}</span>}
          <h1 className="animate-enter mt-3 [animation-delay:100ms]">
            {title}
            {highlight && (
              <>
                {" "}
                <em>{highlight}</em>
              </>
            )}
          </h1>
          {intro && <p className="animate-enter mt-4 max-w-[620px] text-lg text-ink-soft [animation-delay:200ms]">{intro}</p>}
          {actions && <div className="animate-enter mt-8 flex flex-wrap gap-3 [animation-delay:300ms]">{actions}</div>}
        </div>
        {image && (
          <div className="animate-enter relative [animation-delay:200ms]">
            <Spark className="absolute -top-4 right-2 z-10 w-12 rotate-12" />
            <OrganicPhoto src={image} alt={imageAlt} preload className="aspect-[1.3]" />
          </div>
        )}
      </div>
    </section>
  );
}
