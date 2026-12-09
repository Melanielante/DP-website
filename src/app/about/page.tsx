import type { Metadata } from "next";
import CtaBanner from "@/components/ui/CtaBanner";
import DonateBand from "@/components/ui/DonateBand";
import LinkCard from "@/components/ui/LinkCard";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  approach,
  chairMessage,
  coreValues,
  mission,
  story,
  vision,
  visionPillars,
  whoWeServe,
} from "@/content/organisation";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Who we are: Desert Pasture's story, vision, mission, values and approach to community-led development in Kenya.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Our Story"
        intro="A new organisation in law, but not new to the work. We are a Kenyan national NGO helping communities build prosperous, inclusive and climate-resilient livelihoods."
      />

      {/* Story */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <SectionHeading eyebrow="Our journey" title="From community roots to a national mandate" />
          <ol className="relative space-y-10 border-l-2 border-teal-tint pl-8 lg:col-span-2">
            {story.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute top-0 -left-[calc(2rem+0.8125rem)] inline-flex size-6 items-center justify-center rounded-pill bg-teal text-xs font-black text-white">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p className="mt-2 text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section bg-surface">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-solid-teal floating md:p-10">
              <span className="text-sm font-bold tracking-[0.14em] text-white/80 uppercase">Our vision</span>
              <p className="mt-4 text-2xl leading-snug font-bold md:text-3xl">{vision}</p>
            </div>
            <div className="card-solid-orange floating md:p-10 [--float-delay:1.5s]">
              <span className="text-sm font-bold tracking-[0.14em] text-white/85 uppercase">Our mission</span>
              <p className="mt-4 text-xl leading-relaxed">{mission}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {visionPillars.map((p) => (
              <div key={p.title} className="card">
                <h3 className="text-xl">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-site">
          {/* Heading sits in the first grid cell so heading + 7 values fill a clean 4×2 grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SectionHeading
              eyebrow="Our values"
              title="Seven values guide everything we do"
              intro="Rooted in our Christian heritage and our commitment to inclusive, ethical development."
              className="mb-4 sm:col-span-2 lg:col-span-1 lg:mb-0 [&_.lead]:text-lg"
            />
            {coreValues.map((v, i) => (
              <div key={v.title} className={`${i % 2 === 0 ? "card-teal" : "card-orange"}`}>
                <span className="text-sm font-black text-teal">0{i + 1}</span>
                <h3 className="mt-1 text-xl">{v.title}</h3>
                <p className="mt-2">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section bg-teal-tint">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our approach"
            title="How we work"
            intro="Poverty, environmental degradation and exclusion are connected, so our response is integrated, locally led and built to last."
          />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <div key={a.title} className="border-t-2 border-teal pt-5">
                <h3 className="text-lg">{a.title}</h3>
                <p className="mt-2 text-ink-soft">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Who we serve"
            title="People facing economic, social and environmental barriers"
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServe.map((w) => (
              <li key={w.title} className="bg-white p-6">
                <h3 className="text-lg">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Chair's message */}
      <section id="chair" className="section scroll-mt-24 bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="Leadership" title="Message from the Chair" />
            <p className="mt-6 font-bold text-ink">{chairMessage.name}</p>
            <p className="text-ink-soft">{chairMessage.role}</p>
          </div>
          <div className="space-y-5 text-lg lg:col-span-2">
            {chairMessage.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <p className="border-l-4 border-orange pl-5 text-xl font-bold text-teal">
              {chairMessage.pullQuote}
            </p>
          </div>
        </div>
      </section>

      {/* Explore further */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Learn more" title="Explore further" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <LinkCard
              href="/about/strategy"
              title="Our Strategy"
              text="Our Strategic Plan 2027–2031: objectives, theory of change and roadmap."
            />
            <LinkCard
              href="/about/governance"
              title="Governance"
              text="Our Board, leadership and commitments to accountability and safeguarding."
              tone="orange"
            />
            <LinkCard
              href="/what-we-do"
              title="What We Do"
              text="Our three programme areas and the communities we work with."
            />
          </div>
        </div>
      </section>

      <DonateBand title="Help us turn dry places into green pastures" />

      <CtaBanner
        title="Partner with us"
        text="Government, development partners, businesses and community organisations: let's work together."
        primary={{ label: "Get Involved", href: "/get-involved" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
