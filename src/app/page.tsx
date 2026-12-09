import Link from "next/link";
import ArchMotif from "@/components/motion/ArchMotif";
import HeroSlideshow from "@/components/motion/HeroSlideshow";
import Marquee from "@/components/motion/Marquee";
import CtaBanner from "@/components/ui/CtaBanner";
import DonateBand from "@/components/ui/DonateBand";
import { ArrowRightIcon, HeartIcon, QuoteIcon } from "@/components/ui/Icons";
import LinkCard from "@/components/ui/LinkCard";
import SectionHeading from "@/components/ui/SectionHeading";
import StatStrip from "@/components/ui/StatStrip";
import {
  atAGlance,
  chairMessage,
  inclusionStatement,
  mission,
  summary,
  tagline,
  vision,
  whatMakesUsDifferent,
} from "@/content/organisation";
import { flagshipPlatforms, programmes } from "@/content/programmes";

const marqueeItems = [
  "Sustainable Food Systems",
  "Fisheries & Aquaculture",
  "Climate Action",
  "Tree Nurseries",
  "Waste to Wealth",
  "Women in Business",
  "Youth Skills",
  "Sports & Talent",
  "Youth4Youths",
  "47 Counties",
];

// Strong, alternating colours for the flagship cards (white text passes AA on both).
const flagshipTones = ["card-solid-teal", "card-solid-orange", "card-solid-teal"];

export default function HomePage() {
  const [taglineA, taglineB] = tagline.split(". ");
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-teal text-white">
        <HeroSlideshow
          slides={programmes.map((p) => ({
            src: p.image.src,
            alt: p.image.alt,
            label: p.title,
            href: `/what-we-do/${p.slug}`,
          }))}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-teal via-teal/85 to-teal/20" />
        <ArchMotif
          tone="light"
          className="pointer-events-none absolute -right-16 bottom-10 -z-10 hidden w-[36rem] opacity-[0.14] md:block"
        />
        <div className="container-site pt-24 pb-36 md:pt-36 md:pb-48">
          <div className="max-w-3xl">
            <span className="eyebrow animate-enter text-orange-tint">National NGO · Kenya · 47 counties</span>
            <h1 className="animate-enter text-5xl text-white [animation-delay:120ms] md:text-6xl lg:text-7xl">
              {taglineA}.{" "}
              <span className="relative inline-block">
                {taglineB}
                {/* Orange swoosh drawn under the second line, echoing the logo */}
                <svg
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  aria-hidden
                  className="absolute -bottom-2 left-0 h-3 w-full md:-bottom-3 md:h-4"
                >
                  <path
                    d="M4 15 Q 150 -2 296 12"
                    fill="none"
                    stroke="#E97132"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1}
                    className="animate-draw [animation-delay:700ms]"
                  />
                </svg>
              </span>
            </h1>
            <p className="animate-enter mt-8 max-w-2xl text-lg text-white/90 [animation-delay:260ms] md:text-xl">
              We work with farming and fishing households, women, young people and communities facing
              environmental pressure to build prosperous, inclusive and climate-resilient futures.
            </p>
            <div className="animate-enter mt-9 flex flex-wrap gap-3 [animation-delay:400ms]">
              <Link href="/donate" className="btn-primary group px-7 py-3.5 text-lg">
                <HeartIcon className="size-5" />
                Donate now
              </Link>
              <Link href="/what-we-do" className="btn-ghost-light group px-7 py-3.5 text-lg">
                Explore our work
                <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance — floating over the hero edge */}
      <section className="relative z-10 -mt-20 md:-mt-24">
        <div className="container-site">
          <div className="floating">
            <StatStrip stats={atAGlance} className="shadow-float-lg" />
          </div>
        </div>
      </section>

      {/* Scrolling programme band */}
      {/* Clipped wrapper so the tilted band never causes sideways scrolling */}
      <div className="mt-8 overflow-hidden py-6 md:mt-12" data-no-reveal>
        <div className="-mx-8 -rotate-1 bg-orange-deep text-white shadow-float">
          <Marquee items={marqueeItems} />
        </div>
      </div>

      {/* Who we are + vision/mission */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Who we are" title="Rooted in community, working nationwide" />
            <p data-reveal className="lead mt-5">{summary}</p>
            <p data-reveal className="mt-5 text-ink-soft">{inclusionStatement}</p>
            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal"
            >
              Read our story <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-5">
            <div className="card-solid-teal floating md:p-10">
              <span className="text-sm font-bold tracking-[0.14em] text-white/80 uppercase">Our vision</span>
              <p className="mt-3 text-2xl leading-snug font-bold md:text-3xl">{vision}</p>
            </div>
            <div className="card-solid-orange floating md:p-10 [--float-delay:1.5s]">
              <span className="text-sm font-bold tracking-[0.14em] text-white/85 uppercase">Our mission</span>
              <p className="mt-3 text-lg leading-relaxed">{mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programme areas */}
      <section className="section bg-surface">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="What we do"
              title="Three programme areas, one integrated approach"
              intro="Economic opportunity, environmental care and social inclusion reinforce one another, so we design programmes that deliver all three."
            />
            <Link href="/what-we-do" className="btn-outline group shrink-0">
              All programmes
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {programmes.map((p, i) => (
              <LinkCard
                key={p.slug}
                href={`/what-we-do/${p.slug}`}
                title={p.title}
                text={p.tagline}
                image={p.image.src}
                imageAlt={p.image.alt}
                tone={p.tone}
                floatDelay={i * 1.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flagship platforms — strong colour */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Flagship platforms"
            title="Building on work already under way"
            intro="Before registering as an independent organisation, our people were already running these initiatives in communities across Kenya."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {flagshipPlatforms.map((f, i) => (
              <Link
                key={f.title}
                href={`/what-we-do/${f.programme}`}
                className={`group lift relative isolate flex flex-col overflow-hidden md:p-9 ${flagshipTones[i]}`}
              >
                <ArchMotif
                  tone="light"
                  animate={false}
                  className="pointer-events-none absolute -right-8 -bottom-10 -z-10 w-48 opacity-[0.15] transition-transform duration-700 group-hover:scale-110"
                />
                <span className="text-sm font-bold tracking-[0.14em] text-white/80 uppercase">Flagship</span>
                <h3 className="mt-2 text-2xl">{f.title}</h3>
                <p className="mt-3 flex-1 text-white/90">{f.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-bold">
                  Learn more
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different — dark teal block */}
      <section className="section relative isolate overflow-hidden bg-teal-dark text-white">
        <div className="absolute -right-40 -bottom-48 -z-10 hidden size-[32rem] rounded-full bg-teal-bright opacity-20 blur-3xl md:block" aria-hidden />
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <SectionHeading
            eyebrow="How we work"
            title="What makes us different"
            intro="Practical, inclusive development that connects people to real opportunity."
            className="[&_.eyebrow]:text-orange-tint [&_.lead]:text-white/80 [&_h2]:text-white"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {whatMakesUsDifferent.map((item, i) => (
              <div
                key={item.title}
                className="lift rounded-card bg-white/[0.06] p-7 ring-1 ring-white/15 hover:bg-white/10"
              >
                <span className="text-4xl font-black text-orange" aria-hidden>0{i + 1}</span>
                <h3 className="mt-2 text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-white/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate */}
      <DonateBand />

      {/* Chair quote */}
      <section className="section">
        <div className="container-site">
          <figure data-reveal className="relative mx-auto max-w-4xl text-center">
            <QuoteIcon className="floating mx-auto size-14 text-orange" />
            <blockquote className="mt-6 text-2xl leading-snug font-bold text-teal md:text-4xl">
              &ldquo;{chairMessage.pullQuote}&rdquo;
            </blockquote>
            <figcaption className="mt-8">
              <span className="block font-bold text-ink">{chairMessage.name}</span>
              <span className="text-ink-soft">{chairMessage.role}</span>
            </figcaption>
            <Link
              href="/about#chair"
              className="group mt-6 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal"
            >
              Read the Chair&rsquo;s message <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </figure>
        </div>
      </section>

      <CtaBanner
        title="Walk with us"
        text="We invite government, development partners, the private sector, community organisations and all people of goodwill to partner with us."
        primary={{ label: "Partner With Us", href: "/get-involved#partner" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
