import Link from "next/link";
import NamedIcon from "@/components/design/NamedIcon";
import PlanCover from "@/components/design/PlanCover";
import { OrganicPhoto } from "@/components/design/Decor";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, HeartIcon } from "@/components/ui/Icons";
import LinkCard from "@/components/ui/LinkCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { partnerPathways } from "@/content/involvement";
import { programmes } from "@/content/programmes";
import { impactNote, impactPriorities } from "@/content/strategy";
import { publishedStories } from "@/content/stories";

/** The three programme cards (design "Three Pathways"). */
export function ProgrammeCards() {
  return (
    <div className="float-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
      {programmes.map((p) => (
        <LinkCard
          key={p.slug}
          href={`/programmes/${p.slug}`}
          title={p.title}
          text={p.tagline}
          image={p.image.src}
          imageAlt={p.image.alt}
          tone={p.cardTone}
          icon={<NamedIcon name={p.icon} className="size-[22px]" />}
          linkLabel="Explore Programme"
        />
      ))}
    </div>
  );
}

/** "Creating Change That Lasts" priorities (design). */
export function ImpactPriorities({ cta = true }: { cta?: boolean }) {
  return (
    <section className="section bg-cream">
      <div className="container-site">
        <SectionHeading eyebrow="Our impact" title="Creating Change" highlight="That Lasts." intro={impactNote} />
        <div className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {impactPriorities.map((p) => (
            <article key={p.title} className="card">
              <span className="icon-chip">
                <NamedIcon name={p.icon} className="size-[22px]" />
              </span>
              <h3 className="my-3">{p.title}</h3>
              <p className="text-ink-soft">{p.text}</p>
            </article>
          ))}
        </div>
        {cta && (
          <div className="mt-8">
            <Link href="/impact" className="btn-outline group">
              Explore Our Impact
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/** "Every Community Has a Story" perspective cards (design). */
export function Perspectives({ heading = true }: { heading?: boolean }) {
  if (publishedStories.length === 0) return null;
  return (
    <section className="section bg-sage">
      <div className="container-site">
        {heading && (
          <SectionHeading
            eyebrow="Perspectives"
            title="Every Community"
            highlight="Has a Story."
            intro="Editorial insights into the opportunities and challenges behind our programme priorities."
          />
        )}
        <div className="float-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {publishedStories.slice(0, 3).map((s) => (
            <LinkCard
              key={s.slug}
              href={`/resources/${s.slug}`}
              title={s.title}
              text={s.excerpt}
              image={s.image?.src}
              imageAlt={s.image?.alt}
              tag={s.category}
              linkLabel="Read Story"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Together, We Can Do More" partner invitation (design). */
export function PartnerInvitation() {
  return (
    <section className="section bg-white">
      <div className="container-site grid items-center gap-[clamp(24px,6vw,90px)] md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Partnerships"
            title="Together, We"
            highlight="Can Do More."
            intro="We welcome collaboration with organisations that share our commitment to inclusive, community-led development."
          />
          <Link href="/partnerships" className="btn-primary group mt-6">
            Become a Partner
            <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {partnerPathways.map((p) => (
            <li key={p.id}>
              <Link
                href={`/partnerships#${p.id}`}
                className="lift flex min-h-[64px] items-center gap-2.5 rounded-[14px] bg-sage p-3.5 font-bold text-teal-dark"
              >
                <CheckIcon className="size-5 flex-none" />
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Dark "Our Roadmap for Transforming Communities" section with the plan cover (design). */
export function RoadmapSection() {
  return (
    <section className="section on-dark bg-teal-dark text-white" id="strategic-plan">
      <div className="container-site grid items-center gap-[clamp(24px,6vw,90px)] md:grid-cols-2">
        <div>
          <SectionHeading
            dark
            eyebrow="Strategic Plan · 2027–2031"
            title="Our Roadmap for"
            highlight="Transforming Communities."
            intro="Discover the vision, priorities and commitments guiding our work from 2027 to 2031."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/impact" className="btn-primary group">
              Explore Strategic Priorities
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              Request the full plan
            </Link>
          </div>
        </div>
        <PlanCover />
      </div>
    </section>
  );
}

/** "Be Part of the Change" closing section with photo (design) — now leads with Donate. */
export function FinalCta() {
  return (
    <section className="section bg-cream">
      <div className="container-site grid items-center gap-[clamp(24px,6vw,90px)] md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Get involved"
            title="Be Part of"
            highlight="the Change."
            intro="Whether you are a community member, development partner, institution or individual who shares our vision, there is a place for you in this journey."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/donate" className="btn-primary">
              <HeartIcon className="size-4" /> Donate
            </Link>
            <Link href="/partnerships" className="btn-outline">
              Partner With Us <ArrowUpRightIcon className="size-[18px]" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Get In Touch
            </Link>
          </div>
        </div>
        <OrganicPhoto
          src="/images/work/youth-graduation-graduates.webp"
          alt="Three youth entrepreneurship graduates smiling at their graduation"
          className="aspect-[1.25]"
        />
      </div>
    </section>
  );
}
