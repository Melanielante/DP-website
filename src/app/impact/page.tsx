import type { Metadata } from "next";
import Link from "next/link";
import BudgetRangeChart from "@/components/charts/BudgetRangeChart";
import FootprintSection from "@/components/design/FootprintSection";
import PlanCover from "@/components/design/PlanCover";
import { FinalCta, ImpactPriorities, Perspectives } from "@/components/design/Sections";
import { ArrowRightIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SdgBadges from "@/components/ui/SdgBadges";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  alignedFrameworks,
  budgetNote,
  intendedChanges,
  planPeriod,
  roadmap,
  sdgs,
  strategicObjectives,
  theoryOfChange,
} from "@/content/strategy";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "The change Desert Pasture is working towards by 2031: our theory of change, six strategic objectives, five-year roadmap and alignment with the Sustainable Development Goals.",
};

export default function ImpactPage() {
  const programmeObjectives = strategicObjectives.filter((o) => o.group === "programme");
  const enablers = strategicObjectives.filter((o) => o.group === "enabler");

  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Creating change"
        highlight="that lasts."
        intro="Our intended outcomes connect better livelihoods, healthier environments and greater inclusion. This is the change we are working towards under our first Strategic Plan."
      />

      <ImpactPriorities cta={false} />
      <FootprintSection />

      {/* Intended changes by 2031 */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow={`By the end of ${planPeriod}`}
            title="Six changes we are"
            highlight="working towards."
          />
          <ol className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {intendedChanges.map((c, i) => (
              <li key={c} className="card relative overflow-hidden">
                <span className="font-display text-5xl font-extrabold tracking-[-0.05em] text-orange/40" aria-hidden>
                  0{i + 1}
                </span>
                <p className="mt-2 text-ink">{c}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Strategic objectives */}
      <section className="section bg-sage">
        <div className="container-site">
          <SectionHeading
            eyebrow="Six strategic objectives"
            title="How we will"
            highlight="get there."
            intro="Four objectives deliver our programmes; two build the institution that makes them possible."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:gap-[22px]">
            {programmeObjectives.map((o) => (
              <article key={o.code} className="card">
                <span className="tag">{o.code}</span>
                <h3 className="mt-3 text-xl">{o.title}</h3>
                <p className="mt-2 text-ink-soft">{o.summary}</p>
                {o.programme && (
                  <Link href={`/programmes/${o.programme}`} className="text-link group mt-2">
                    See the programme
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </article>
            ))}
          </div>
          <div className="card-solid-teal mt-4 lg:mt-[22px]">
            <span className="eyebrow text-white">Institutional enablers</span>
            <div className="mt-3 grid gap-6 md:grid-cols-2">
              {enablers.map((o) => (
                <div key={o.code}>
                  <h3 className="text-xl">
                    <span className="mr-2 text-peach">{o.code}</span>
                    {o.title}
                  </h3>
                  <p className="mt-2 text-white/85">{o.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Theory of change (dark) */}
      <section className="section on-dark bg-teal-dark text-white">
        <div className="container-site">
          <SectionHeading dark eyebrow="Theory of change" title="How change" highlight="happens." intro={theoryOfChange.statement} />
          <p data-reveal className="mt-8 rounded-[20px] bg-white/8 px-6 py-4 text-center text-lg ring-1 ring-white/15">
            <strong className="text-peach">IF</strong> {theoryOfChange.ifThen.if}
            <span aria-hidden className="mx-2 text-peach">→</span>
            <strong className="text-peach">THEN</strong> {theoryOfChange.ifThen.then}
          </p>
          <ol className="mt-6 grid gap-3 md:grid-cols-5">
            {theoryOfChange.stages.map((stage, i) => {
              const last = i === theoryOfChange.stages.length - 1;
              return (
                <li key={stage.title} className="flex flex-col overflow-hidden rounded-[20px] bg-white text-ink">
                  <div className={`px-4 py-3 text-center text-sm font-extrabold tracking-[0.08em] uppercase ${i % 2 ? "bg-orange text-button-ink" : "bg-teal text-white"}`}>
                    {stage.title}
                  </div>
                  <ul className={`flex flex-1 flex-col gap-2 p-4 ${last ? "justify-center text-center" : ""}`}>
                    {stage.items.map((item) => (
                      <li key={item} className={last ? "font-display text-lg font-extrabold text-teal-dark" : "text-sm"}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          <div className="mt-6">
            <span className="text-sm font-extrabold tracking-[0.08em] text-white/80 uppercase">Key assumptions</span>
            <ul className="mt-3 flex flex-wrap gap-2">
              {theoryOfChange.assumptions.map((a) => (
                <li key={a} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/90">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section bg-white" id="roadmap">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeading
            eyebrow={`Roadmap · ${planPeriod}`}
            title="Our Roadmap for"
            highlight="Transforming Communities."
            intro="Institutional foundations first, then programme growth, review, scale and results."
          />
          <div className="hidden lg:block lg:w-64">
            <PlanCover />
          </div>
        </div>
        <ol className="container-site mt-10 grid gap-4 md:grid-cols-5">
          {roadmap.map((r, i) => (
            <li key={r.year} className={`rounded-[20px] p-5 ${i % 2 ? "bg-food" : "bg-sage"}`}>
              <span className="font-display text-3xl font-extrabold tracking-[-0.04em] text-teal-dark">{r.year}</span>
              <h3 className="mt-2 text-base tracking-[-0.02em]">{r.phase}</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Budget */}
      <section className="section bg-cream">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <SectionHeading
            eyebrow="Financing"
            title="Where resources"
            highlight="go."
            intro="Our three programme areas receive the largest share of annual budgets."
          />
          <div className="card lg:col-span-2">
            <BudgetRangeChart />
            <p className="mt-6 border-t border-line pt-4 text-sm text-ink-soft">{budgetNote}</p>
          </div>
        </div>
      </section>

      {/* SDGs */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Alignment"
            title="Part of national and"
            highlight="global commitments."
            intro="Our work contributes to Kenya's development priorities and to the UN Sustainable Development Goals."
          />
          <div className="mt-8">
            <SdgBadges goals={Object.keys(sdgs).map(Number)} />
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {alignedFrameworks.map((f) => (
              <li key={f} className="flex items-center gap-2 font-bold text-teal-dark">
                <span className="size-2 rounded-full bg-orange" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Perspectives />
      <FinalCta />
    </>
  );
}
