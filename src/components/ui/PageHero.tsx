import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** Optional background photo (path under /public). Without it the hero is a calm teal-tint band. */
  image?: string;
  actions?: ReactNode;
};

/** Top-of-page hero used on every inner page. */
export default function PageHero({ eyebrow, title, intro, image, actions }: Props) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-teal text-white">
        <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        {/* Teal gradient keeps text readable over any photo */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-teal via-teal/85 to-teal/40" />
        <div className="container-site py-20 md:py-28">
          <div className="max-w-2xl">
            {eyebrow && <span className="eyebrow text-orange-tint">{eyebrow}</span>}
            <h1 className="text-white">{title}</h1>
            {intro && <p className="mt-6 text-lg text-white/90 md:text-xl">{intro}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-line bg-teal-tint">
      <div className="container-site py-16 md:py-20">
        <div className="max-w-3xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {intro && <p className="lead mt-6">{intro}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
