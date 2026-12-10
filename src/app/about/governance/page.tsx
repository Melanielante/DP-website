import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import ArchMotif from "@/components/motion/ArchMotif";
import CheckList from "@/components/ui/CheckList";
import CtaBanner from "@/components/ui/CtaBanner";
import {
  ArrowRightIcon,
  BanknoteIcon,
  ChartIcon,
  DocumentIcon,
  LockIcon,
  MessageIcon,
  ShieldIcon,
} from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import StatStrip from "@/components/ui/StatStrip";
import {
  accountabilityCommitments,
  board,
  boardCommittees,
  boardIntro,
  functions,
  interimArrangement,
  type BoardMember,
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

// Structural facts from the plan (Table 6, 5.4.3, Figure 3) — not impact claims.
const governanceFacts = [
  { value: "5", label: "independent Board members" },
  { value: "3", label: "women on the Board" },
  { value: "3", label: "Board committees" },
  { value: "6", label: "core organisational functions" },
];

// One icon per accountability commitment, in the same order as content/governance.ts.
const commitmentIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [
  BanknoteIcon,
  ShieldIcon,
  MessageIcon,
  ChartIcon,
  LockIcon,
  DocumentIcon,
];

const delay = (i: number, step = 1.1) => ({ "--float-delay": `${i * step}s` }) as CSSProperties;

export default function GovernancePage() {
  const [chair, ...members] = board;

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Governance and"
        highlight="leadership."
        intro="A credible organisation is built from the inside. We are committed to independent governance, transparency and accountability for every resource entrusted to us."
        actions={
          <>
            <a href="#board" className="btn-secondary">Meet the Board</a>
            <Link href="/feedback" className="btn-outline">Report a concern</Link>
          </>
        }
      />

      {/* Key facts, floating over the hero edge */}
      <section className="relative z-10 -mt-10 md:-mt-12">
        <div className="container-site">
          <div className="floating">
            <StatStrip stats={governanceFacts} className="shadow-float-lg" />
          </div>
        </div>
      </section>

      {/* Board */}
      <section id="board" className="section scroll-mt-20">
        <div className="container-site">
          <SectionHeading eyebrow="Leadership" title="Board of" highlight="Directors." intro={boardIntro} />
          {/* Chair — featured, wide */}
          <article className="card-solid-teal relative isolate mt-12 grid items-center gap-8 overflow-hidden md:grid-cols-[minmax(0,320px)_1fr] md:p-10">
            <ArchMotif
              tone="light"
              animate={false}
              className="pointer-events-none absolute -right-10 -bottom-12 -z-10 w-72 opacity-[0.12]"
            />
            <Portrait member={chair} tint="bg-[#0b7a74]" className="photo-organic aspect-[4/5] w-full max-w-[320px]" large />
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide uppercase">
                {chair.role}
              </span>
              <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)]">{chair.name}</h3>
              {chair.note && <p className="mt-3 text-lg text-white/90">{chair.note}</p>}
              <Link
                href="/about#chair"
                className="group mt-6 inline-flex items-center gap-2 font-bold text-peach hover:text-white"
              >
                Read the Chair&rsquo;s message
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>

          {/* Other members — portrait cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
            {members.map((m, i) => (
              <article key={m.name} className="group lift overflow-hidden rounded-[20px] border border-teal-dark/12 bg-white shadow-float">
                <Portrait
                  member={m}
                  tint={i % 2 ? "bg-orange-tint text-orange-deep" : "bg-[#dfefe2] text-teal-dark"}
                  className="aspect-[4/5] w-full"
                />
                <div className="p-5">
                  <h3 className="text-lg leading-snug tracking-[-0.02em]">{m.name}</h3>
                  <p className="mt-1 font-bold text-orange-deep">{m.role}</p>
                  {m.note && <p className="mt-2 text-sm text-ink-soft">{m.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interim leadership — bold orange */}
      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div data-reveal className="card-solid-orange relative isolate grid gap-10 overflow-hidden md:p-12 lg:grid-cols-2">
            <ArchMotif
              tone="light"
              animate={false}
              className="floating pointer-events-none absolute -right-12 -bottom-16 -z-10 w-80 opacity-[0.12]"
            />
            <div>
              <span className="mb-3 inline-block rounded-pill bg-white/15 px-3 py-1 text-xs font-bold tracking-wide uppercase">
                Transparency
              </span>
              <h2 className="text-3xl md:text-4xl">{interimArrangement.title}</h2>
              <p className="mt-4 text-lg text-white/95">{interimArrangement.text}</p>
            </div>
            <div className="rounded-card bg-white/10 p-6 ring-1 ring-white/20 md:p-8">
              <h3 className="text-xl">Proposed safeguards during the transition</h3>
              <CheckList items={interimArrangement.safeguards} tone="white" className="mt-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Committees */}
      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Oversight"
            title="Board" highlight="committees."
            intro="Lean committees, with independent experts co-opted where needed, strengthen the Board's oversight."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {boardCommittees.map((c, i) => (
              <div
                key={c.title}
                className={`lift floating ${i === 1 ? "card-solid-orange" : "card-solid-teal"}`}
                style={delay(i)}
              >
                <span className="text-5xl font-black text-white/30" aria-hidden>0{i + 1}</span>
                <h3 className="mt-2 text-xl">{c.title}</h3>
                <p className="mt-2 text-white/90">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structure — animated org chart */}
      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="Structure"
              title="How we are" highlight="organised."
              intro="The Board oversees an Executive Director, who leads six core functions. In our early years some functions are combined in fewer roles, and they grow as our programmes expand."
            />
          </div>
          <div data-reveal className="card relative">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm rounded-xl bg-teal px-4 py-3 text-center font-bold text-white shadow-float">
                Board of Directors
              </div>
              <OrgLine />
              <div className="w-full max-w-sm rounded-xl bg-orange-deep px-4 py-3 text-center font-bold text-white shadow-float">
                Executive Director
              </div>
              <OrgLine />
              <ul className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {functions.map((f) => (
                  <li
                    key={f}
                    className="lift flex items-center justify-center rounded-xl border-2 border-teal bg-teal-tint px-3 py-3 text-center text-sm font-bold text-teal"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <OrgLine />
              <div className="w-full rounded-xl border-2 border-dashed border-orange px-4 py-3 text-center text-sm font-bold text-orange-deep">
                County and field teams with implementing partners
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitments — dark teal with icons */}
      <section className="section relative isolate overflow-hidden bg-teal-dark text-white">
        <div className="absolute -right-40 -bottom-48 -z-10 hidden size-[32rem] rounded-full bg-teal-bright opacity-20 blur-3xl md:block" aria-hidden />
        <div className="container-site">
          <SectionHeading
            eyebrow="Accountability"
            title="Our" highlight="commitments."
            intro="We are putting in place the policies and systems that protect the people we serve and the resources entrusted to us."
            className="[&_.eyebrow]:text-orange-tint [&_.lead]:text-white/80 [&_h2]:text-white"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {accountabilityCommitments.map((c, i) => {
              const Icon = commitmentIcons[i] ?? ShieldIcon;
              return (
                <div
                  key={c.title}
                  className="group lift rounded-card bg-white/[0.06] p-7 ring-1 ring-white/15 hover:bg-white/10"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-orange-deep text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl text-white">{c.title}</h3>
                  <p className="mt-2 text-white/80">{c.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        tone="orange"
        title="Have a concern about our work?"
        text="Anyone can report feedback, complaints, safeguarding or fraud concerns, confidentially and without fear of retaliation."
        primary={{ label: "Report a concern", href: "/feedback" }}
        secondary={{ label: "Partner With Us", href: "/partnerships" }}
      />
    </>
  );
}

/** Board member portrait: photo when provided, otherwise large initials on a soft tint. */
function Portrait({
  member,
  tint,
  className = "",
  large = false,
}: {
  member: BoardMember;
  tint: string;
  className?: string;
  large?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}, ${member.role}`}
          fill
          sizes={large ? "320px" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className={`grid h-full place-items-center ${tint}`} aria-hidden>
          <span className={`font-display font-extrabold tracking-[-0.04em] ${large ? "text-7xl text-white/90" : "text-5xl"}`}>
            {initials(member.name)}
          </span>
        </div>
      )}
    </div>
  );
}

/** Vertical connector in the org chart; draws downward when revealed. */
function OrgLine() {
  return (
    <svg viewBox="0 0 2 32" className="h-8 w-0.5 overflow-visible" aria-hidden>
      <line
        x1="1"
        y1="0"
        x2="1"
        y2="32"
        stroke="#72A5A5"
        strokeWidth="2"
        pathLength={1}
        strokeDasharray={1}
        className="org-line"
      />
    </svg>
  );
}
