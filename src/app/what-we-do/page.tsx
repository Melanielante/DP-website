import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBanner from "@/components/ui/CtaBanner";
import DonateBand from "@/components/ui/DonateBand";
import { ArrowRightIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { integrationExamples, programmes } from "@/content/programmes";
import { crossCuttingPriorities } from "@/content/strategy";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Desert Pasture's three programme areas: Sustainable Food Systems; Climate Action and Environmental Stewardship; and Social Action and Skills Development.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Three programme areas, one integrated approach"
        intro="Communities thrive when livelihoods, the environment and inclusion move forward together. Our programmes are designed to reinforce one another."
      />

      {/* Programme rows */}
      <section className="section">
        <div className="container-site space-y-20 md:space-y-28">
          {programmes.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-card ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="eyebrow">Programme area {p.number}</span>
                <h2>{p.title}</h2>
                <p className="lead mt-5">{p.intro}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {p.components.map((c) => (
                    <li key={c.title} className="flex items-start gap-2 font-bold text-teal">
                      <span
                        className={`mt-2.5 size-2 shrink-0 rounded-pill ${p.tone === "orange" ? "bg-orange" : "bg-teal"}`}
                      />
                      {c.title}
                    </li>
                  ))}
                </ul>
                <Link href={`/what-we-do/${p.slug}`} className="btn-secondary mt-8">
                  Explore {p.shortTitle} <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Integration */}
      <section className="section bg-teal-tint">
        <div className="container-site">
          <SectionHeading
            eyebrow="Better together"
            title="How our programmes connect"
            intro="Where it makes sense, one intervention delivers benefits across all three areas."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {integrationExamples.map((e) => (
              <div key={e.title} className="card">
                <h3 className="text-lg">{e.title}</h3>
                <p className="mt-2 text-ink-soft">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-cutting */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-3">
          <SectionHeading
            eyebrow="In every programme"
            title="Cross-cutting priorities"
            intro="Commitments we build into the design, delivery and monitoring of all our work."
          />
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-2">
            {crossCuttingPriorities.map((c) => (
              <div key={c.title} className="border-t-2 border-teal pt-5">
                <h3 className="text-lg">{c.title}</h3>
                <p className="mt-2 text-ink-soft">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DonateBand />

      <CtaBanner
        title="Partner on a programme"
        text="We work with government, donors, the private sector and community organisations to deliver and scale what works."
        primary={{ label: "Partner With Us", href: "/get-involved#partner" }}
        secondary={{ label: "Our Strategy", href: "/about/strategy" }}
      />
    </>
  );
}
