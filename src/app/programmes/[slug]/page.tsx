import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CountUp from "@/components/motion/CountUp";
import NamedIcon from "@/components/design/NamedIcon";
import { FinalCta } from "@/components/design/Sections";
import CheckList from "@/components/ui/CheckList";
import DonateBand from "@/components/ui/DonateBand";
import { ArrowUpRightIcon, HeartIcon } from "@/components/ui/Icons";
import LinkCard from "@/components/ui/LinkCard";
import PageHero from "@/components/ui/PageHero";
import SdgBadges from "@/components/ui/SdgBadges";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProgramme, programmes } from "@/content/programmes";

// The whole page depends on the slug, so it can't share an App Shell across links.
// Pages are prerendered via generateStaticParams, so blocking on navigation is still fast.
// See node_modules/next/dist/docs/messages/instant-shell-url-data.md ("Allow blocking route").
export const instant = false;

// One template, three statically generated pages.
export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.intro,
    openGraph: { images: [{ url: p.image.src, alt: p.image.alt }] },
  };
}

const toneBg = { food: "bg-food", climate: "bg-climate", skills: "bg-skills" } as const;

export default async function ProgrammePage({ params }: PageProps<"/programmes/[slug]">) {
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
        imageAlt={p.image.alt}
        actions={
          <>
            <Link href="/donate" className="btn-primary">
              <HeartIcon className="size-4" /> Support this work
            </Link>
            <Link href="/partnerships" className="btn-outline">
              Partner with us <ArrowUpRightIcon className="size-[18px]" />
            </Link>
          </>
        }
      />

      {/* Why it matters + sourced statistics */}
      <section className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <Link className="text-link mb-4" href="/programmes">
              ← All programmes
            </Link>
            <SectionHeading eyebrow="The challenge" title="Why it" highlight="matters." />
            <p data-reveal className="mt-4 text-lg text-ink-soft">{p.whyItMatters}</p>
          </div>
          <div className="grid content-start gap-4">
            {p.context.map((c, i) => (
              <div
                key={c.label}
                className={`floating rounded-[20px] p-7 shadow-float ${toneBg[p.cardTone]}`}
                style={{ ["--float-delay" as string]: `${i * 1.3}s` }}
              >
                <p className="font-display text-5xl font-extrabold tracking-[-0.05em] text-teal-dark md:text-6xl">
                  <CountUp value={c.value} />
                </p>
                <p className="mt-2 text-lg text-ink">{c.label}</p>
                <p className="mt-2 text-xs text-ink-soft">Source: {c.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objective (dark) */}
      <section className="section on-dark bg-teal-dark text-white">
        <div className="container-site">
          <span className="eyebrow text-white">Our objective</span>
          <p data-reveal className="mt-2 max-w-4xl font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-tight font-extrabold tracking-[-0.03em]">
            {p.objective}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.strategicObjectives.map((so) => (
              <li key={so} className="rounded-full bg-white/12 px-4 py-1.5 text-sm font-bold">
                {so}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Components */}
      <section className="section bg-sage">
        <div className="container-site">
          <SectionHeading
            eyebrow="Objectives and interventions"
            title="What we"
            highlight="focus on."
            intro="Four connected components, adapted to local needs, markets and conditions."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-[22px]">
            {p.components.map((c) => (
              <article key={c.title} className="card flex flex-col">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="icon-chip">
                    <NamedIcon name={p.icon} className="size-5" />
                  </span>
                  {c.flagship && <span className="tag bg-orange-tint text-orange-deep">Flagship platform</span>}
                </div>
                <h3 className="mt-3">{c.title}</h3>
                <p className="mt-1.5 text-ink-soft">{c.summary}</p>
                <CheckList items={c.activities} className="mt-5 text-[0.95rem]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficiaries + outcomes (design side card) */}
      <section className="section bg-white">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div className="card-teal">
            <span className="eyebrow">Who we work with</span>
            <CheckList items={p.whoWeWorkWith} className="mt-3" />
          </div>
          <div className="card-orange">
            <span className="eyebrow">Expected outcomes by 2031</span>
            <CheckList items={p.outcomes} tone="orange" className="mt-3" />
          </div>
        </div>
        <div className="container-site mt-10">
          <span className="eyebrow">Contributing to the Sustainable Development Goals</span>
          <div className="mt-3">
            <SdgBadges goals={p.sdgs} />
          </div>
        </div>
      </section>

      {/* Other programmes */}
      <section className="section bg-cream">
        <div className="container-site">
          <SectionHeading eyebrow="More of our work" title="Other programme" highlight="areas." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-[22px]">
            {others.map((o) => (
              <LinkCard
                key={o.slug}
                href={`/programmes/${o.slug}`}
                title={o.title}
                text={o.tagline}
                image={o.image.src}
                imageAlt={o.image.alt}
                tone={o.cardTone}
                icon={<NamedIcon name={o.icon} className="size-[22px]" />}
                linkLabel="Explore Programme"
              />
            ))}
          </div>
        </div>
      </section>

      <DonateBand title={`Support ${p.shortTitle}`} text="Your gift helps us bring this work to more communities across Kenya." />
      <FinalCta />
    </>
  );
}
