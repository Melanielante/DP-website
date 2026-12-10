import Link from "next/link";
import ArchMotif from "@/components/motion/ArchMotif";
import { ArrowRightIcon, HeartIcon } from "@/components/ui/Icons";
import { donatePitch } from "@/content/donate";

/** Bold orange donate call-to-action. Uses orange-deep so white text stays at 5:1 contrast. */
export default function DonateBand({
  title = "Help communities thrive",
  text = donatePitch,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-orange-deep text-white">
      {/* Decorative glow + arch, kept away from the text */}
      {/* Glow stays bottom-right and soft so white text never sits on the lighter orange (contrast) */}
      <div className="absolute -right-32 -bottom-48 -z-10 hidden size-[26rem] rounded-full bg-orange opacity-35 blur-3xl lg:block" aria-hidden />
      <ArchMotif
        tone="light"
        animate={false}
        className="floating pointer-events-none absolute right-6 -bottom-14 -z-10 hidden w-[26rem] opacity-[0.16] lg:block"
      />
      <div className="container-site grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div data-reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-pill bg-white/15 px-4 py-1.5 text-sm font-bold tracking-wide uppercase">
            <HeartIcon className="size-4" /> Donate
          </span>
          <h2 className="text-4xl text-white md:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/90">{text}</p>
        </div>
        <div data-reveal className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/donate" className="btn-white group px-8 py-4 text-lg">
            <HeartIcon className="size-5" />
            Donate now
            <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/partnerships" className="btn-ghost-light px-8 py-4 text-lg">
            Other ways to help
          </Link>
        </div>
      </div>
    </section>
  );
}
