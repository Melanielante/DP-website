import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/design/Sections";
import { ProjectStory, StatsBand } from "@/components/design/WorkInAction";
import DonateBand from "@/components/ui/DonateBand";
import { HeartIcon } from "@/components/ui/Icons";
import PageHero from "@/components/ui/PageHero";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Our Work in Action",
  description:
    "Projects by Desert Pasture: youth entrepreneurship training, peanut value addition in Migori, cassava SAH research in Kakamega, dryland farming in Baringo, Youth for Sports and Women in Business standards training with KEBS.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work in action"
        title="Not new to"
        highlight="the work."
        intro="A new organisation in law, but our people have been working alongside young people, women, farmers and communities across Kenya for years. Here is some of that work."
        image="/images/work/youth-graduation-group-2.webp"
        imageAlt="Youth entrepreneurship graduates in gowns and red sashes celebrating together"
        actions={
          <>
            <a href="#projects" className="btn-primary">Explore the projects</a>
            <Link href="/donate" className="btn-outline">
              <HeartIcon className="size-4 text-orange-deep" /> Support this work
            </Link>
          </>
        }
      />

      <StatsBand />

      {/* Jump links */}
      <nav aria-label="Projects on this page" className="border-b border-line bg-white">
        <ul className="container-site flex gap-2 overflow-x-auto py-4">
          {projects.map((p) => (
            <li key={p.slug} className="shrink-0">
              <a href={`#${p.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-teal/30 px-4 text-sm font-bold text-teal-dark transition-colors hover:bg-sage">
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="projects" className="section scroll-mt-20 bg-white">
        <div className="container-site space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <ProjectStory key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <DonateBand title="Help us reach more communities" text="Every gift helps us bring this work to more young people, women and farmers across Kenya." />
      <FinalCta />
    </>
  );
}
