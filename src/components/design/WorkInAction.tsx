import Link from "next/link";
import CountUp from "@/components/motion/CountUp";
import { HeroLines, Spark } from "@/components/design/Decor";
import FadeImage from "@/components/ui/FadeImage";
import { ArrowRightIcon, PinIcon } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, workStats, type Project } from "@/content/projects";

/** Dark band of count-up statistics (organisation-supplied figures). */
export function StatsBand({ stats = workStats }: { stats?: { value: string; label: string }[] }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-teal-dark py-14 text-white md:py-16">
      <HeroLines className="pointer-events-none absolute -bottom-12 -left-10 -z-10 w-72 opacity-50" />
      <Spark className="pointer-events-none absolute top-8 right-10 -z-10 hidden w-10 rotate-12 text-peach md:block" />
      <dl className="container-site grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="floating flex flex-col rounded-[20px] bg-white/[0.07] p-5 ring-1 ring-white/15 md:p-7"
            style={{ ["--float-delay" as string]: `${i * 0.8}s` }}
          >
            <dt className="order-2 mt-2 text-sm text-white/85 md:text-base">{s.label}</dt>
            <dd className="order-1 font-display text-5xl font-extrabold tracking-[-0.05em] text-peach md:text-6xl">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Compact project card for teasers. */
export function ProjectCard({ project }: { project: Project }) {
  const cover = project.photos[0];
  return (
    <Link
      href={`/our-work#${project.slug}`}
      data-reveal
      className="group lift flex h-full flex-col overflow-hidden rounded-[20px] border border-teal-dark/12 bg-white shadow-float"
    >
      <div className="relative aspect-[1.5] overflow-hidden bg-[#dce8dc]">
        <FadeImage
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/92 px-3 py-1 text-xs font-extrabold text-teal-dark shadow-badge">
          {project.theme}
        </span>
        {project.badge && (
          <span className="absolute right-3 bottom-3 rounded-[13px] bg-orange px-3 py-1.5 font-display text-lg font-extrabold text-button-ink shadow-badge transition-transform duration-500 group-hover:-rotate-3">
            {project.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col items-start p-5 md:p-6">
        {(project.county || project.year) && (
          <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.08em] text-orange-deep uppercase">
            <PinIcon className="size-3.5" />
            {[project.county, project.year].filter(Boolean).join(" · ")}
          </span>
        )}
        <h3 className="text-[1.35rem]">{project.title}</h3>
        <p className="mt-2 mb-4 line-clamp-3 text-ink-soft">{project.summary}</p>
        <span className="text-link mt-auto">
          See the project
          <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Home teaser: heading + three featured projects. */
export function WorkTeaser() {
  const featured = ["youth-entrepreneurship", "dryland-farming-baringo", "peanut-value-addition"]
    .map((s) => projects.find((p) => p.slug === s)!)
    .filter(Boolean);
  return (
    <section className="section bg-cream">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our work in action"
            title="Not new to"
            highlight="the work."
            intro="Before registering as an independent organisation, our people were already working alongside communities across Kenya. Here is some of that work."
          />
          <Link href="/our-work" className="btn-outline group shrink-0">
            All projects
            <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full project story with photo collage (Work in Action page). */
export function ProjectStory({ project, index }: { project: Project; index: number }) {
  const [main, ...rest] = project.photos;
  const flip = index % 2 === 1;
  return (
    <article id={project.slug} className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      {/* Photo collage */}
      <div className={`relative ${flip ? "lg:order-2" : ""}`}>
        <div data-reveal className="photo-organic relative aspect-[1.3] overflow-hidden bg-[#dce8dc] shadow-float-lg">
          <FadeImage src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.04]" />
        </div>
        {rest.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-3">
            {rest.slice(0, 3).map((ph, i) => (
              <div
                key={ph.src}
                className="floating relative aspect-square overflow-hidden rounded-2xl bg-[#dce8dc] shadow-float"
                style={{ ["--float-delay" as string]: `${i * 0.9}s` }}
              >
                <FadeImage src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover transition-transform duration-500 hover:scale-110" />
              </div>
            ))}
          </div>
        )}
        <Spark className={`absolute -top-5 w-11 rotate-12 ${flip ? "-left-3" : "-right-3"}`} />
      </div>

      {/* Story */}
      <div data-reveal>
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/programmes/${project.programme}`} className="tag hover:bg-[#d7e8d6]">
            {project.theme}
          </Link>
          {(project.county || project.year) && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-food px-2.5 py-1 text-xs font-extrabold text-orange-deep">
              <PinIcon className="size-3.5" />
              {[project.county, project.year].filter(Boolean).join(" · ")}
            </span>
          )}
        </div>
        <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.8rem)]">{project.title}</h2>
        <p className="mt-4 text-lg text-ink-soft">{project.summary}</p>
        {project.results && (
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {project.results.map((r) => (
              <div key={r.label} className="flex flex-col rounded-[20px] bg-sage p-5">
                <dt className="order-2 mt-1 text-sm text-ink-soft">{r.label}</dt>
                <dd className="order-1 font-display text-5xl font-extrabold tracking-[-0.05em] text-teal-dark">
                  <CountUp value={r.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        <Link href={`/programmes/${project.programme}`} className="text-link group mt-5">
          About this programme
          <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
