import type { Metadata } from "next";
import { FinalCta, ProgrammeCards } from "@/components/design/Sections";
import DonateBand from "@/components/ui/DonateBand";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { integrationExamples } from "@/content/programmes";
import { crossCuttingPriorities } from "@/content/strategy";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Desert Pasture's three programme areas: Sustainable Food Systems; Climate Action and Environmental Stewardship; and Social Action and Skills Development.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our programmes"
        title="Three pathways."
        highlight="One shared vision."
        intro="Our programmes connect sustainable livelihoods, environmental stewardship and economic opportunity, so that progress in one area strengthens the others."
      />

      <section className="section bg-sage">
        <div className="container-site">
          <ProgrammeCards />
        </div>
      </section>

      {/* How the areas connect */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Better together"
            title="How our programmes"
            highlight="connect."
            intro="Where it makes sense, one intervention delivers benefits across all three areas."
          />
          <div className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {integrationExamples.map((e) => (
              <article key={e.title} className="card">
                <h3 className="text-xl">{e.title}</h3>
                <p className="mt-2 text-ink-soft">{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-cutting */}
      <section className="section bg-cream">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <SectionHeading
            eyebrow="In every programme"
            title="Cross-cutting"
            highlight="priorities."
            intro="Commitments we build into the design, delivery and monitoring of all our work."
          />
          <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-2">
            {crossCuttingPriorities.map((c) => (
              <div key={c.title} className="border-t-2 border-teal/30 pt-4">
                <h3 className="text-lg">{c.title}</h3>
                <p className="mt-1.5 text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DonateBand />
      <FinalCta />
    </>
  );
}
