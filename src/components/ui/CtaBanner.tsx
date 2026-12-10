import Link from "next/link";
import { HeroLines, Spark } from "@/components/design/Decor";
import { ArrowRightIcon } from "@/components/ui/Icons";

type Action = { label: string; href: string };

type Props = {
  title: string;
  /** Italic peach highlight at the end of the title. */
  highlight?: string;
  text?: string;
  primary: Action;
  secondary?: Action;
  /** "teal" (deep green, default) or "orange" (rust) for a louder close. */
  tone?: "teal" | "orange";
};

/** Closing call-to-action panel in the design's dark green. */
export default function CtaBanner({ title, highlight, text, primary, secondary, tone = "teal" }: Props) {
  const orange = tone === "orange";
  return (
    <section className="section bg-cream">
      <div className="container-site">
        <div
          data-reveal
          className={`on-dark relative isolate flex flex-col gap-8 overflow-hidden rounded-[28px] px-8 py-12 text-white shadow-float-lg md:flex-row md:items-center md:justify-between md:px-14 md:py-16 ${
            orange ? "bg-orange-deep" : "bg-teal-dark"
          }`}
        >
          <HeroLines className="pointer-events-none absolute -right-6 -bottom-10 -z-10 w-64 opacity-60" />
          <Spark className="pointer-events-none absolute top-6 right-8 -z-10 hidden w-10 rotate-12 text-peach md:block" />
          <div className="max-w-2xl">
            <h2 className="text-white">
              {title}
              {highlight && (
                <>
                  {" "}
                  <em>{highlight}</em>
                </>
              )}
            </h2>
            {text && <p className="mt-4 text-lg text-white/90">{text}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href={primary.href} className={`${orange ? "btn-white" : "btn-primary"} group`}>
              {primary.label}
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn-ghost-light">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
