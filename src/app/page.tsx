import Image from "next/image";
import Link from "next/link";
import CtaBanner from "@/components/ui/CtaBanner";
import { ArrowRightIcon, QuoteIcon } from "@/components/ui/Icons";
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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-teal text-white">
        <Image
          src="/images/food-systems-aquaculture.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-teal via-teal/90 to-teal/30" />
        <div className="container-site py-24 md:py-36">
          <div className="max-w-2xl">
            <span className="eyebrow text-orange-tint">National NGO · Kenya</span>
            <h1 className="text-white">{tagline}</h1>
            <p className="mt-6 text-lg text-white/90 md:text-xl">
              We work with farming and fishing households, women, young people and communities facing
              environmental pressure to build prosperous, inclusive and climate-resilient futures.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/what-we-do" className="btn-primary">
                Explore our work
              </Link>
              <Link href="/about" className="btn-ghost-light">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="relative z-10 -mt-12 md:-mt-16">
        <div className="container-site">
          <StatStrip stats={atAGlance} className="shadow-lg" />
        </div>
      </section>

      {/* Who we are + vision/mission */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Who we are" title="Rooted in community, working nationwide" />
            <p className="lead mt-5">{summary}</p>
            <p className="mt-5 text-ink-soft">{inclusionStatement}</p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal"
            >
              Read our story <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <div className="grid gap-5">
            <div className="rounded-card bg-teal p-8 text-white">
              <span className="text-sm font-bold tracking-[0.14em] text-white/80 uppercase">Our vision</span>
              <p className="mt-3 text-xl leading-snug font-bold md:text-2xl">{vision}</p>
            </div>
            <div className="rounded-card bg-orange-tint p-8">
              <span className="text-sm font-bold tracking-[0.14em] text-orange-deep uppercase">Our mission</span>
              <p className="mt-3 text-lg leading-relaxed text-ink">{mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programme areas */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we do"
            title="Three programme areas, one integrated approach"
            intro="Economic opportunity, environmental care and social inclusion reinforce one another, so we design programmes that deliver all three."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {programmes.map((p) => (
              <LinkCard
                key={p.slug}
                href={`/what-we-do/${p.slug}`}
                title={p.title}
                text={p.tagline}
                image={p.image.src}
                imageAlt={p.image.alt}
                tone={p.tone}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Flagship platforms */}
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
                className={`group flex flex-col rounded-card p-8 transition-shadow hover:shadow-lg ${
                  i === 1 ? "card-orange" : "card-teal"
                }`}
              >
                <h3>{f.title}</h3>
                <p className="mt-3 flex-1 text-ink-soft">{f.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-orange-deep group-hover:text-teal">
                  Learn more
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="section bg-teal-tint">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <SectionHeading
            eyebrow="How we work"
            title="What makes us different"
            intro="Practical, inclusive development that connects people to real opportunity."
          />
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-2">
            {whatMakesUsDifferent.map((item, i) => (
              <div key={item.title} className="border-t-2 border-teal pt-5">
                <span className="text-sm font-black text-orange-deep">0{i + 1}</span>
                <h3 className="mt-1 text-xl">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chair quote */}
      <section className="section">
        <div className="container-site">
          <figure className="mx-auto max-w-3xl text-center">
            <QuoteIcon className="mx-auto size-12 text-orange" />
            <blockquote className="mt-6 text-2xl leading-snug font-bold text-teal md:text-3xl">
              &ldquo;{chairMessage.pullQuote}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <span className="block font-bold text-ink">{chairMessage.name}</span>
              <span className="text-ink-soft">{chairMessage.role}</span>
            </figcaption>
            <Link
              href="/about#chair"
              className="mt-6 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal"
            >
              Read the Chair&rsquo;s message <ArrowRightIcon className="size-4" />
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
