import Image from "next/image";
import type { ReactNode } from "react";
import ArchMotif from "@/components/motion/ArchMotif";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** Optional background photo (path under /public). Without it the hero is a calm teal-tint band. */
  image?: string;
  actions?: ReactNode;
};

/** Top-of-page hero used on every inner page. Content glides in; the logo arch draws itself in the background. */
export default function PageHero({ eyebrow, title, intro, image, actions }: Props) {
  const content = (light: boolean) => (
    <>
      {eyebrow && <span className={`eyebrow animate-enter ${light ? "text-orange-tint" : ""}`}>{eyebrow}</span>}
      <h1 className={`animate-enter [animation-delay:100ms] ${light ? "text-white" : ""}`}>{title}</h1>
      {intro && (
        <p
          className={`animate-enter mt-6 [animation-delay:220ms] ${
            light ? "text-lg text-white/90 md:text-xl" : "lead"
          }`}
        >
          {intro}
        </p>
      )}
      {actions && <div className="animate-enter mt-8 flex flex-wrap gap-3 [animation-delay:340ms]">{actions}</div>}
    </>
  );

  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-teal text-white">
        <Image src={image} alt="" fill preload sizes="100vw" className="animate-ken-burns -z-20 object-cover" />
        {/* Teal gradient keeps text readable over any photo */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-teal via-teal/85 to-teal/40" />
        <ArchMotif
          tone="light"
          className="pointer-events-none absolute -right-12 -bottom-8 -z-10 hidden w-[28rem] opacity-[0.12] md:block"
        />
        <div className="container-site py-20 md:py-28">
          <div className="max-w-2xl">{content(true)}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-teal-tint">
      <ArchMotif className="pointer-events-none absolute -right-10 -bottom-10 -z-10 hidden w-[26rem] opacity-[0.22] md:block" />
      <div className="container-site py-16 md:py-20">
        <div className="max-w-3xl">{content(false)}</div>
      </div>
    </section>
  );
}
