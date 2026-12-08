import type { Metadata } from "next";
import Link from "next/link";
import CheckList from "@/components/ui/CheckList";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  accountabilityCommitments,
  board,
  boardCommittees,
  boardIntro,
  functions,
  interimArrangement,
} from "@/content/governance";

export const metadata: Metadata = {
  title: "Governance",
  description:
    "Desert Pasture's Board of Directors, leadership and commitments to accountability, financial integrity and safeguarding.",
};

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

export default function GovernancePage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Governance"
        intro="A credible organisation is built from the inside. We are committed to independent governance, transparency and accountability for every resource entrusted to us."
      />

      {/* Board */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Leadership" title="Board of Directors" intro={boardIntro} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {board.map((m, i) => (
              <li key={m.name} className="card flex flex-col items-start p-6">
                <span
                  className={`inline-flex size-14 items-center justify-center rounded-pill text-lg font-black text-white ${
                    i === 0 ? "bg-orange-deep" : "bg-teal"
                  }`}
                  aria-hidden
                >
                  {initials(m.name)}
                </span>
                <h3 className="mt-4 text-lg leading-snug">{m.name}</h3>
                <p className="mt-1 font-bold text-orange-deep">{m.role}</p>
                {m.note && <p className="mt-2 text-sm text-ink-soft">{m.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interim leadership */}
      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div className="card-orange grid gap-8 lg:grid-cols-2">
            <div>
              <span className="eyebrow">Transparency</span>
              <h2 className="text-2xl md:text-3xl">{interimArrangement.title}</h2>
              <p className="mt-4">{interimArrangement.text}</p>
            </div>
            <div>
              <h3 className="text-lg">Proposed safeguards during the transition</h3>
              <CheckList items={interimArrangement.safeguards} tone="orange" className="mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Committees + structure */}
      <section className="section bg-surface">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Oversight" title="Board committees" />
            <div className="mt-8 space-y-4">
              {boardCommittees.map((c) => (
                <div key={c.title} className="card p-6">
                  <h3 className="text-lg">{c.title}</h3>
                  <p className="mt-1 text-ink-soft">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Structure" title="How we are organised" />
            <p className="mt-5 text-ink-soft">
              The Board oversees an Executive Director, who leads six core functions. In our early years, some
              functions are combined in fewer roles and grow as our programmes expand.
            </p>
            <div className="mt-6 rounded-card border border-line bg-white p-6">
              <div className="rounded-xl bg-teal px-4 py-3 text-center font-bold text-white">Board of Directors</div>
              <div className="mx-auto h-5 w-px bg-ink-soft/40" aria-hidden />
              <div className="rounded-xl bg-orange-deep px-4 py-3 text-center font-bold text-white">Executive Director</div>
              <div className="mx-auto h-5 w-px bg-ink-soft/40" aria-hidden />
              <ul className="grid gap-2 sm:grid-cols-2">
                {functions.map((f) => (
                  <li key={f} className="rounded-xl border-2 border-teal bg-teal-tint px-3 py-2 text-center text-sm font-bold text-teal">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mx-auto h-5 w-px bg-ink-soft/40" aria-hidden />
              <div className="rounded-xl border-2 border-teal px-4 py-3 text-center text-sm font-bold text-teal">
                County and field teams with implementing partners
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accountability */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Accountability"
            title="Our commitments"
            intro="We are putting in place the policies and systems that protect the people we serve and the resources entrusted to us."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {accountabilityCommitments.map((c) => (
              <div key={c.title} className="border-t-2 border-teal pt-5">
                <h3 className="text-lg">{c.title}</h3>
                <p className="mt-2 text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-ink-soft">
            Have a concern about our work or conduct?{" "}
            <Link href="/feedback" className="font-bold text-teal underline underline-offset-2">
              Report it confidentially
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBanner
        title="Partner with a transparent organisation"
        text="We welcome due diligence and are glad to share more about our governance."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Our Strategy", href: "/about/strategy" }}
      />
    </>
  );
}
