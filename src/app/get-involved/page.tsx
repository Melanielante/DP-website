import type { Metadata } from "next";
import Link from "next/link";
import CheckList from "@/components/ui/CheckList";
import { HeartIcon } from "@/components/ui/Icons";
import CtaBanner from "@/components/ui/CtaBanner";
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
  title: "Get Involved",
  description:
    "Partner with Desert Pasture: government, development partners, the private sector, foundations, academic institutions, community organisations, volunteers and individual supporters.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Walk with us"
        intro="Together we can turn dry places into green pastures. Whether you represent an institution or simply want to help, there is a place for you."
        image="/images/youth-sports.jpg"
        actions={
          <>
            <Link href="/donate" className="btn-primary">
              <HeartIcon className="size-4" /> Donate
            </Link>
            <a href="#partner" className="btn-ghost-light">Partner with us</a>
            <a href="#volunteer" className="btn-ghost-light">Volunteer</a>
          </>
        }
      />

      {/* Partner pathways */}
      <section id="partner" className="section scroll-mt-20">
        <div className="container-site">
          <SectionHeading eyebrow="Partnerships" title="Ways to partner" intro={partnerIntro} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {partnerPathways.map((p, i) => (
              <article key={p.id} id={p.id} className={`flex scroll-mt-24 flex-col ${i % 2 ? "card-orange" : "card-teal"}`}>
                <h3>{p.title}</h3>
                <p className="mt-1 text-sm font-bold text-ink-soft">{p.audience}</p>
                <p className="mt-4">{p.text}</p>
                <CheckList items={p.examples} tone={i % 2 ? "orange" : "teal"} className="mt-5 flex-1 text-[0.975rem]" />
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn-primary">Start a conversation</Link>
            <p className="text-ink-soft">Tell us about your organisation and what you&rsquo;d like to achieve.</p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section bg-teal-tint">
        <div className="container-site">
          <SectionHeading eyebrow="How we partner" title="Our partnership principles" />
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipPrinciples.map((p) => (
              <div key={p.title} className="border-t-2 border-teal pt-5">
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-kind + volunteer + individuals */}
      <section className="section">
        <div className="container-site grid gap-6 lg:grid-cols-3">
          <div className="card lg:row-span-2">
            <h2 className="text-2xl">In-kind support</h2>
            <p className="mt-3 text-ink-soft">Support doesn&rsquo;t have to be financial. We welcome:</p>
            <CheckList items={inKindSupport} className="mt-5" />
          </div>
          <div id="volunteer" className="card-solid-teal floating scroll-mt-24 lg:col-span-2">
            <h2 className="text-2xl">{volunteering.title}</h2>
            <p className="mt-3 text-white/90">{volunteering.text}</p>
            <Link href="/contact" className="btn-primary mt-6">Register your interest</Link>
          </div>
          <div className="card-solid-orange floating lg:col-span-2 [--float-delay:1.5s]">
            <h2 className="text-2xl">{individualGiving.title}</h2>
            <p className="mt-3 text-white/90">{individualGiving.text}</p>
            <Link href="/donate" className="btn-white mt-6">
              <HeartIcon className="size-4" /> Donate
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to talk?"
        text="Send us a message and we'll find the right way to work together."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "What we do", href: "/what-we-do" }}
      />
    </>
  );
}
