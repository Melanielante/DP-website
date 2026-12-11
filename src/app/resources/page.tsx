import type { Metadata } from "next";
import Link from "next/link";
import ResourceLibrary, { type ResourceItem } from "@/components/design/ResourceLibrary";
import { FinalCta } from "@/components/design/Sections";
import PlanRequestForm from "@/components/forms/PlanRequestForm";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/ui/PageHero";
import { publishedStories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Desert Pasture's resource library: our Strategic Plan overview, editorial perspectives, and reports and publications as they become available.",
};

// Documents. Add annual reports, briefs and policies here as they are approved for publication.
const documents: ResourceItem[] = [
  {
    id: "strategic-plan",
    title: "Strategic Plan 2027–2031",
    text: "An overview of our vision, strategic objectives, theory of change and five-year roadmap. The full plan is available on request.",
    category: "Strategic plans",
    tag: "Strategic plans",
    href: "#request-plan",
    cta: "Request a copy",
  },
];

const items: ResourceItem[] = [
  ...documents,
  ...publishedStories.map((s) => ({
    id: s.slug,
    title: s.title,
    text: s.excerpt,
    category: s.resourceCategory,
    tag: s.kind === "perspective" ? "Editorial perspective" : s.category,
    href: `/resources/${s.slug}`,
    cta: s.kind === "perspective" ? "Read article" : "Read story",
    image: s.image,
  })),
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="The resource"
        highlight="library."
        intro="Find our strategic overview and editorial perspectives. Annual reports, programme reports and policy documents will be listed here as they are published."
      />
      <section className="section bg-sage">
        <div className="container-site">
          <ResourceLibrary items={items} />
          <div className="mt-8 rounded-2xl bg-white p-5 text-teal-dark shadow-float md:p-6">
            <strong>Looking for something specific?</strong>
            <p className="mt-1 text-ink-soft">
              Our full Strategic Plan is available on request <a href="#request-plan" className="font-bold text-teal underline underline-offset-4">using the form below</a>. For our organisational profile or anything else,{" "}
              <Link href="/contact" className="font-bold text-teal underline underline-offset-4">
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      {/* Request the full Strategic Plan (emailed to the organisation's inbox) */}
      <section id="request-plan" className="section scroll-mt-24 bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Strategic Plan 2027–2031"
              title="Request a copy of"
              highlight="the full plan."
              intro="Tell us where to send it and we'll email you the full Strategic Plan. You can also read the overview of our objectives, theory of change and roadmap now."
            />
            <Link href="/impact" className="mt-6 inline-flex items-center gap-2 font-bold text-orange-deep hover:text-teal">
              Read the overview on Our Impact →
            </Link>
          </div>
          <div className="card shadow-float-lg">
            <PlanRequestForm />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
