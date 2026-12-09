import Link from "next/link";
import ArchMotif from "@/components/motion/ArchMotif";
import { ArrowRightIcon } from "@/components/ui/Icons";

type Action = { label: string; href: string };

type Props = {
  title: string;
  text?: string;
  primary: Action;
  secondary?: Action;
  /** "teal" (default) or "orange" for a louder close. */
  tone?: "teal" | "orange";
};

/** The "one clear next step" block that closes most pages. */
export default function CtaBanner({ title, text, primary, secondary, tone = "teal" }: Props) {
  const orange = tone === "orange";
  return (
    <section className="section">
      <div className="container-site">
        <div
          data-reveal
          className={`relative isolate flex flex-col gap-8 overflow-hidden rounded-card px-8 py-12 text-white shadow-float-lg md:flex-row md:items-center md:justify-between md:px-14 md:py-16 ${
            orange ? "bg-orange-deep" : "bg-teal"
          }`}
        >
          {/* Soft glow kept bottom-right, away from body text, to protect contrast */}
          <div
            className={`absolute -right-24 -bottom-32 -z-10 hidden size-80 rounded-full blur-3xl md:block ${orange ? "bg-orange opacity-30" : "bg-teal-bright opacity-30"}`}
            aria-hidden
          />
          <ArchMotif
            tone="light"
            animate={false}
            className="floating pointer-events-none absolute -right-10 -bottom-16 -z-10 w-80 opacity-[0.12]"
          />
          <div className="max-w-2xl">
            <h2 className="text-white">{title}</h2>
            {text && <p className="mt-4 text-lg text-white/90">{text}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href={primary.href} className={`${orange ? "btn-white" : "btn-primary"} group`}>
              {primary.label}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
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
