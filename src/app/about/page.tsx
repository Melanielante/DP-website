import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Approach from "@/components/design/Approach";
import { Spark } from "@/components/design/Decor";
import { FinalCta } from "@/components/design/Sections";
import DonateBand from "@/components/ui/DonateBand";
import { ArrowRightIcon, HeartLineIcon, QuoteIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { board } from "@/content/governance";
import { approach, chairMessage, coreValues, mission, story, vision, whoWeServe } from "@/content/organisation";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who we are: Desert Pasture's story, vision, mission, values and approach to community-led development in Kenya.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Change begins when"
        highlight="communities lead."
        intro="Empowering Communities. Transforming Lives. Desert Pasture is a Kenyan national development organisation working alongside communities across all 47 counties."
        image="/images/work/dryland-women-baringo.webp"
        imageAlt="A women's group standing among crops in a dryland garden in Baringo County"
      />

      {/* Our story + vision/mission */}
      <section className="section bg-white">
        <div className="container-site grid items-start gap-[clamp(24px,6vw,90px)] lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading eyebrow="Our story" title="Kenyan. National." highlight="Community-led." />
            <ol className="relative mt-8 space-y-8 border-l-2 border-teal/20 pl-8">
              {story.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="absolute top-0.5 -left-[calc(2rem+0.8125rem)] grid size-6 place-items-center rounded-full bg-orange text-xs font-black text-button-ink">
                    {i + 1}
                  </span>
                  <h3 className="text-xl">{s.title}</h3>
                  <p className="mt-1.5 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="card-teal relative lg:sticky lg:top-28">
            <Spark className="absolute -top-4 right-6 w-10 rotate-12" />
            <span className="eyebrow">Our vision</span>
            <h3 className="mt-1">{vision}</h3>
            <span className="eyebrow mt-7">Our mission</span>
            <p className="mt-1 text-lg text-ink">{mission}</p>
          </div>
        </div>
      </section>

      {/* Values (design: heart icon cards) */}
      <section className="section bg-sage">
        <div className="container-site">
          <SectionHeading
            eyebrow="What guides us"
            title="Our core"
            highlight="values."
            intro="Rooted in our Christian heritage and our commitment to inclusive, ethical development."
          />
          <div className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {coreValues.map((v) => (
              <article key={v.title} className="card">
                <HeartLineIcon className="size-[22px] text-orange-deep" />
                <h3 className="mt-3 text-xl">{v.title}</h3>
                <p className="mt-2 text-ink-soft">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Approach />

      {/* Development philosophy in detail */}
      <section className="section bg-cream">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our approach"
            title="Principles that shape"
            highlight="every programme."
            intro="Poverty, environmental degradation and exclusion are connected, so our response is integrated, locally led and built to last."
          />
          <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <div key={a.title} className="border-t-2 border-teal/30 pt-4">
                <h3 className="text-lg">{a.title}</h3>
                <p className="mt-1.5 text-ink-soft">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Who we serve" title="People facing economic, social and" highlight="environmental barriers." />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServe.map((w) => (
              <li key={w.title} className="rounded-[20px] bg-sage p-5">
                <h3 className="text-lg">{w.title}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Chair's message */}
      <section id="chair" className="section scroll-mt-24 on-dark bg-teal-dark text-white">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <div>
            <SectionHeading dark eyebrow="Leadership" title="Message from" highlight="the Chair." />
            {/* Chair's portrait — single source of truth is the Board list in content/governance.ts */}
            {board[0]?.photo && (
              <div className="photo-organic relative mt-8 aspect-square w-44 overflow-hidden shadow-float-lg ring-4 ring-white/15">
                <Image src={board[0].photo} alt={`Portrait of ${chairMessage.name}`} fill sizes="176px" className="object-cover" />
              </div>
            )}
            <p className="mt-6 font-bold">{chairMessage.name}</p>
            <p className="text-white/80">{chairMessage.role}</p>
          </div>
          <div className="space-y-5 text-lg text-white/90 lg:col-span-2">
            {chairMessage.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <p className="flex gap-3 border-l-[3px] border-orange pl-4 font-display text-xl font-extrabold text-white">
              <QuoteIcon className="size-6 flex-none text-peach" />
              {chairMessage.pullQuote}
            </p>
          </div>
        </div>
      </section>

      {/* Governance and leadership (design) */}
      <section className="section bg-cream">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <SectionHeading
            eyebrow="Accountability"
            title="Governance and"
            highlight="leadership."
            intro="Integrity, accountability and organisational independence guide how we work. Meet our Board and read our commitments to safeguarding and financial integrity."
          />
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/about/governance" className="btn-primary group">
              Governance & Board
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-outline">Ask Us a Question</Link>
          </div>
        </div>
      </section>

      <DonateBand title="Help us turn dry places into green pastures" />
      <FinalCta />
    </>
  );
}
