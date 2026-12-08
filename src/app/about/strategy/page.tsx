import type { Metadata } from "next";
import Link from "next/link";
import BudgetRangeChart from "@/components/charts/BudgetRangeChart";
import CtaBanner from "@/components/ui/CtaBanner";
import { ArrowRightIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SdgBadges from "@/components/ui/SdgBadges";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  alignedFrameworks,
  budgetNote,
  planPeriod,
  roadmap,
  sdgs,
  strategicObjectives,
  theoryOfChange,
} from "@/content/strategy";

export const metadata: Metadata = {
  title: "Our Strategy",
  description:
    "Desert Pasture's Strategic Plan 2027–2031: six strategic objectives, our theory of change, five-year roadmap and alignment with the Sustainable Development Goals.",
};

export default function StrategyPage() {
  const programmeObjectives = strategicObjectives.filter((o) => o.group === "programme");
  const enablers = strategicObjectives.filter((o) => o.group === "enabler");

  return (
    <>
      <PageHero
        eyebrow={`Strategic Plan ${planPeriod}`}
        title="Our Strategy"
        intro="Our first five-year Strategic Plan sets out how we will grow our programmes, build a credible institution and expand our reach across Kenya."
      />

      {/* Objectives */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Six strategic objectives"
            title="What we will achieve by 2031"
            intro="Four objectives deliver our programmes; two build the institution that makes them possible."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {programmeObjectives.map((o, i) => (
              <div key={o.code} className={i % 2 === 0 ? "card-teal" : "card-orange"}>
                <span className="text-sm font-black text-teal">{o.code}</span>
                <h3 className="mt-1 text-xl">{o.title}</h3>
                <p className="mt-2">{o.summary}</p>
                {o.programme && (
                  <Link
                    href={`/what-we-do/${o.programme}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal hover:text-orange-deep"
                  >
                    See the programme <ArrowRightIcon className="size-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-card bg-teal p-6 text-white md:p-8">
            <span className="text-sm font-bold tracking-[0.14em] text-white/80 uppercase">Institutional enablers</span>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {enablers.map((o) => (
                <div key={o.code}>
                  <h3 className="text-xl text-white">
                    <span className="mr-2 text-orange-tint">{o.code}</span>
                    {o.title}
                  </h3>
                  <p className="mt-2 text-white/85">{o.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Theory of change */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading eyebrow="Theory of change" title="How change happens" intro={theoryOfChange.statement} />
          <p className="mt-8 rounded-card border border-line bg-white px-6 py-4 text-center text-lg">
            <strong className="text-teal">IF</strong> {theoryOfChange.ifThen.if}{" "}
            <span aria-hidden className="mx-1 text-orange">→</span>
            <strong className="text-teal">THEN</strong> {theoryOfChange.ifThen.then}
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {theoryOfChange.stages.map((stage, i) => {
              const orange = i % 2 === 1;
              const last = i === theoryOfChange.stages.length - 1;
              return (
                <li key={stage.title} className="flex flex-col">
                  <div
                    className={`rounded-t-card px-4 py-3 text-center font-bold tracking-wide text-white uppercase ${
                      orange ? "bg-orange-deep" : "bg-teal"
                    }`}
                  >
                    {stage.title}
                  </div>
                  <ul
                    className={`flex flex-1 flex-col gap-2 rounded-b-card border-2 border-t-0 p-4 ${
                      orange ? "border-orange bg-orange-tint" : "border-teal bg-teal-tint"
                    } ${last ? "justify-center text-center" : ""}`}
                  >
                    {stage.items.map((item) => (
                      <li key={item} className={last ? "text-lg font-bold text-teal" : "text-sm"}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 rounded-card border border-line bg-white p-6">
            <h3 className="text-base tracking-wide uppercase">Key assumptions</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {theoryOfChange.assumptions.map((a) => (
                <li key={a} className="rounded-pill bg-surface px-3 py-1.5 text-sm text-ink-soft">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Roadmap"
            title={`Five phases, ${planPeriod}`}
            intro="Institutional foundations first, then programme growth, review, scale and results."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {roadmap.map((r, i) => (
              <li key={r.year} className="relative border-t-4 pt-5" style={{ borderColor: i % 2 ? "#E97132" : "#056060" }}>
                <span className="text-3xl font-black text-teal">{r.year}</span>
                <h3 className="mt-2 text-base">{r.phase}</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Budget */}
      <section className="section bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <SectionHeading
            eyebrow="Financing"
            title="Where resources go"
            intro="Our three programme areas receive the largest share of annual budgets."
          />
          <div className="rounded-card border border-line bg-white p-6 md:p-8 lg:col-span-2">
            <BudgetRangeChart />
            <p className="mt-6 border-t border-line pt-4 text-sm text-ink-soft">{budgetNote}</p>
          </div>
        </div>
      </section>

      {/* SDGs & frameworks */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Alignment"
            title="Part of national and global commitments"
            intro="Our work contributes to Kenya's development priorities and to the UN Sustainable Development Goals."
          />
          <div className="mt-8">
            <SdgBadges goals={Object.keys(sdgs).map(Number)} />
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {alignedFrameworks.map((f) => (
              <li key={f} className="flex items-center gap-2 font-bold text-teal">
                <span className="size-2 rounded-pill bg-orange" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Help us deliver this plan"
        text="We are building partnerships with government, development partners, the private sector and communities to make this strategy a reality."
        primary={{ label: "Partner With Us", href: "/get-involved#partner" }}
        secondary={{ label: "Request the full plan", href: "/contact" }}
      />
    </>
  );
}
