import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CheckList from "@/components/ui/CheckList";
import { HeartIcon } from "@/components/ui/Icons";
import CtaBanner from "@/components/ui/CtaBanner";
import LinkCard from "@/components/ui/LinkCard";
import PageHero from "@/components/ui/PageHero";
import SdgBadges from "@/components/ui/SdgBadges";
import SectionHeading from "@/components/ui/SectionHeading";
import ArchMotif from "@/components/motion/ArchMotif";
import CountUp from "@/components/motion/CountUp";
import DonateBand from "@/components/ui/DonateBand";
import { getProgramme, programmes } from "@/content/programmes";

// One template, three statically generated pages.
export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/what-we-do/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.intro,
    openGraph: { images: [{ url: p.image.src, alt: p.image.alt }] },
  };
}

export default async function ProgrammePage({ params }: PageProps<"/what-we-do/[slug]">) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  const others = programmes.filter((o) => o.slug !== p.slug);

  return (
    <>
      <PageHero
        eyebrow={`Programme area ${p.number}`}
        title={p.title}
        intro={p.intro}
        image={p.image.src}
        actions={
          <>
            <Link href="/donate" className="btn-primary">
              <HeartIcon className="size-4" /> Support this work
            </Link>
            <Link href="/get-involved#partner" className="btn-ghost-light">
              Partner with us
            </Link>
          </>
        }
      />

      {/* Why it matters */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="The challenge" title="Why it matters" />
            <p className="lead mt-5">{p.whyItMatters}</p>
          </div>
          {/* Key statistics as bold, floating orange cards */}
          <div className="grid gap-5">
            {p.context.map((c, i) => (
              <div
                key={c.label}
                className="card-solid-orange floating"
                style={{ ["--float-delay" as string]: `${i * 1.3}s` }}
              >
                <p className="text-5xl font-black tracking-tight md:text-6xl">
                  <CountUp value={c.value} />
                </p>
                <p className="mt-3 text-lg text-white/95">{c.label}</p>
                <p className="mt-3 text-xs text-white/75">Source: {c.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objective */}
      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div data-reveal className="card-solid-teal relative isolate overflow-hidden md:p-12">
            <ArchMotif
              tone="light"
              animate={false}
              className="pointer-events-none absolute -right-10 -bottom-14 -z-10 w-72 opacity-[0.12]"
            />
            <span className="eyebrow text-orange-tint">Our objective</span>
            <p className="max-w-4xl text-xl leading-relaxed font-bold md:text-2xl">{p.objective}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.strategicObjectives.map((so) => (
                <li key={so} className="rounded-pill bg-white/15 px-4 py-1.5 text-sm font-bold text-white">
                  {so}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our work"
            title="What we do in this area"
            intro="Four connected components, adapted to local needs, markets and conditions."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {p.components.map((c) => (
              <article key={c.title} className="card flex flex-col">
                <div className="flex flex-wrap items-center gap-3">
                  <h3>{c.title}</h3>
                  {c.flagship && (
                    <span className="rounded-pill bg-orange-tint px-3 py-1 text-xs font-bold tracking-wide text-orange-deep uppercase">
                      Flagship
                    </span>
                  )}
                </div>
                <p className="mt-2 text-ink-soft">{c.summary}</p>
                <CheckList items={c.activities} tone={p.tone} className="mt-6 text-[0.975rem]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who + outcomes */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we work with" title="Communities and partners" />
            <CheckList items={p.whoWeWorkWith} className="mt-8" />
          </div>
          <div>
            <SectionHeading eyebrow="By 2031" title="The change we're working towards" />
            <CheckList items={p.outcomes} tone="orange" className="mt-8" />
          </div>
        </div>
      </section>

      {/* SDGs */}
      <section className="section bg-teal-tint">
        <div className="container-site">
          <SectionHeading
            eyebrow="Global goals"
            title="Contributing to the Sustainable Development Goals"
          />
          <div className="mt-8">
            <SdgBadges goals={p.sdgs} />
          </div>
        </div>
      </section>

      {/* Other programmes */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="More of our work" title="Other programme areas" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((o, i) => (
              <LinkCard
                floatDelay={i * 1.2}
                key={o.slug}
                href={`/what-we-do/${o.slug}`}
                title={o.title}
                text={o.tagline}
                image={o.image.src}
                imageAlt={o.image.alt}
              />
            ))}
          </div>
        </div>
      </section>

      <DonateBand
        title={`Support ${p.shortTitle}`}
        text="Your gift helps us bring this work to more communities across Kenya."
      />

      <CtaBanner
        title="Partner on this programme"
        text="Work with us to design, fund or deliver this programme in communities across Kenya."
        primary={{ label: "Partner With Us", href: "/get-involved#partner" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
