import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/forms/ContactForm";
import CheckList from "@/components/ui/CheckList";
import DonateBand from "@/components/ui/DonateBand";
import { CheckIcon, HeartIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  inKindSupport,
  individualGiving,
  partnerIntro,
  partnerPathways,
  partnershipPrinciples,
  volunteering,
} from "@/content/involvement";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Desert Pasture: government, development partners, the private sector, foundations, academic institutions, community organisations, volunteers and individual supporters.",
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Together, we can"
        highlight="do more."
        intro="Help advance community-led development through shared expertise, investment and learning."
        image="/images/work/kebs-women-in-business.webp"
        imageAlt="Women in Business participants with Kenya Bureau of Standards facilitators"
        actions={
          <>
            <a href="#enquiry" className="btn-primary">Start a partnership</a>
            <Link href="/donate" className="btn-outline">
              <HeartIcon className="size-4 text-orange-deep" /> Donate
            </Link>
          </>
        }
      />

      {/* Who we work with + enquiry form (design split) */}
      <section className="section bg-white" id="partner">
        <div className="container-site grid items-start gap-[clamp(24px,6vw,90px)] lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Collaboration" title="Who we" highlight="work with." intro={partnerIntro} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {partnerPathways.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="lift flex min-h-[64px] items-center gap-2.5 rounded-[14px] bg-sage p-3.5 font-bold text-teal-dark">
                    <CheckIcon className="size-5 flex-none" />
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div id="enquiry" className="scroll-mt-28 rounded-[20px] bg-sage p-[clamp(17px,4vw,37px)]">
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">Partnership enquiry</h2>
            <p className="mt-2 mb-6 text-ink-soft">Tell us about your organisation and what you&rsquo;d like to achieve.</p>
            <ContactForm defaultTopic="Partnership" />
          </div>
        </div>
      </section>

      {/* Pathway detail */}
      <section className="section bg-sage">
        <div className="container-site">
          <SectionHeading eyebrow="Ways to partner" title="Find your" highlight="place." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {partnerPathways.map((p) => (
              <article key={p.id} id={p.id} className="card flex scroll-mt-28 flex-col">
                <h3>{p.title}</h3>
                <p className="mt-1 text-sm font-bold text-ink-soft">{p.audience}</p>
                <p className="mt-3">{p.text}</p>
                <CheckList items={p.examples} className="mt-4 text-[0.95rem]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section on-dark bg-teal-dark text-white">
        <div className="container-site">
          <SectionHeading dark eyebrow="How we partner" title="Our partnership" highlight="principles." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipPrinciples.map((p) => (
              <div key={p.title} className="rounded-[20px] bg-white/8 p-6 ring-1 ring-white/15">
                <h3 className="text-xl text-white">{p.title}</h3>
                <p className="mt-2 text-white/85">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-kind, volunteer, individuals */}
      <section className="section bg-cream">
        <div className="container-site grid gap-4 lg:grid-cols-3 lg:gap-[22px]">
          <div className="card lg:row-span-2">
            <h2 className="text-2xl">In-kind support</h2>
            <p className="mt-2 text-ink-soft">Support doesn&rsquo;t have to be financial. We welcome:</p>
            <CheckList items={inKindSupport} className="mt-4" />
          </div>
          <div id="volunteer" className="card-solid-teal scroll-mt-28 lg:col-span-2">
            <h2 className="text-2xl">{volunteering.title}</h2>
            <p className="mt-2 text-white/90">{volunteering.text}</p>
            <Link href="/contact" className="btn-primary mt-5">Register your interest</Link>
          </div>
          <div className="card-orange lg:col-span-2">
            <h2 className="text-2xl">{individualGiving.title}</h2>
            <p className="mt-2">{individualGiving.text}</p>
            <Link href="/donate" className="btn-primary mt-5">
              <HeartIcon className="size-4" /> Donate
            </Link>
          </div>
        </div>
      </section>

      <DonateBand />
    </>
  );
}
