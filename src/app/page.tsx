import Link from "next/link";
import Approach from "@/components/design/Approach";
import FootprintSection from "@/components/design/FootprintSection";
import { StatsBand, WorkTeaser } from "@/components/design/WorkInAction";
import { FloatingBadge, HeroLines, OrganicPhoto, Spark } from "@/components/design/Decor";
import {
  FinalCta,
  ImpactPriorities,
  PartnerInvitation,
  Perspectives,
  ProgrammeCards,
  RoadmapSection,
} from "@/components/design/Sections";
import DonateBand from "@/components/ui/DonateBand";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  HeartIcon,
  LeafIcon,
  PeopleIcon,
  PinIcon,
  SproutIcon,
} from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { inclusionStatement, vision } from "@/content/organisation";

const strip = [
  { icon: SproutIcon, label: "Sustainable Livelihoods" },
  { icon: LeafIcon, label: "Climate Action" },
  { icon: PeopleIcon, label: "Inclusive Development" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero (design) */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_84%_24%,#f7ecd8_0%,transparent_53%)] bg-cream">
        <div className="container-site relative grid items-center gap-7 pt-8 pb-[73px] md:grid-cols-[1fr_0.96fr] md:gap-12 md:pt-12 md:pb-[83px]">
          <div className="relative z-10">
            <span className="eyebrow animate-enter rounded-[40px] bg-sand px-[13px] py-[9px] text-xs sm:text-sm">
              Community-led development in Kenya
            </span>
            <h1 className="animate-enter mt-5 mb-5 text-[clamp(2.65rem,5.35vw,5.15rem)] leading-[1.02] tracking-[-0.075em] [animation-delay:100ms]">
              Growing Stronger <br className="hidden sm:block" />
              Communities. <br />
              Building a Better <br className="hidden sm:block" />
              <em className="swoosh">Tomorrow.</em>
            </h1>
            <p className="animate-enter mt-6 mb-6 max-w-[440px] text-[17px] text-ink-soft [animation-delay:200ms]">
              We work alongside communities to create sustainable livelihoods, restore our environment and unlock
              opportunities for everyone.
            </p>
            <div className="animate-enter flex flex-wrap gap-3 [animation-delay:300ms]">
              <Link href="/programmes" className="btn-primary group">
                Explore Our Work
                <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/donate" className="btn-outline">
                <HeartIcon className="size-4 text-orange-deep" /> Donate
              </Link>
            </div>
          </div>

          <div className="animate-enter relative mx-3 min-w-0 md:mr-[18px] md:ml-0 [animation-delay:200ms]">
            <HeroLines className="absolute -right-11 -bottom-8 w-40 -rotate-3 md:-right-[68px] md:w-[225px]" />
            <Spark className="absolute -top-4 -right-4 z-10 w-[42px] rotate-12 md:-right-6 md:w-[53px]" />
            <OrganicPhoto
              src="/images/work/dryland-women-group-baringo.webp"
              alt="Women's group in green shirts and traditional beaded collars standing among maize and leafy greens on a dryland farm in Baringo County"
              shape="hero"
              preload
              position="center 45%"
              className="aspect-[1.13] md:aspect-[1.02]"
            />
            <FloatingBadge icon={<SproutIcon className="size-5" />} angle={-6} className="top-[19%] -left-2.5 md:-left-8">
              Sustainable livelihoods
            </FloatingBadge>
            <FloatingBadge
              icon={<LeafIcon className="size-5" />}
              angle={5}
              delay={-2}
              chip="bg-[#d9f0ed] text-teal-dark"
              className="top-[52%] -right-3 md:-right-6"
            >
              Environmental restoration
            </FloatingBadge>
            <FloatingBadge
              icon={<PeopleIcon className="size-5" />}
              angle={-4}
              delay={-4}
              chip="bg-[#ffe2d0] text-[#8b3618]"
              className="bottom-[5%] left-0"
            >
              Community empowerment
            </FloatingBadge>
          </div>

          <a
            href="#who-we-are"
            className="absolute bottom-5 left-5 hidden min-h-11 items-center gap-2.5 text-xs font-extrabold tracking-[0.12em] text-teal-dark md:left-9 md:flex lg:left-14"
          >
            <span className="grid size-8 place-items-center rounded-full border border-teal/40">
              <ArrowDownIcon className="size-[15px]" />
            </span>
            SCROLL TO EXPLORE
          </a>
        </div>
      </section>

      {/* Impact strip (design) */}
      <div className="bg-teal-dark text-white">
        <div className="container-site grid grid-cols-1 gap-3 py-4 text-sm font-bold sm:grid-cols-2 md:flex md:min-h-[75px] md:items-center md:justify-between md:py-0">
          <span className="flex items-center gap-2.5 md:border-r md:border-white/25 md:pr-[clamp(12px,3vw,45px)]">
            <PinIcon className="size-[19px] flex-none text-peach" /> Rooted in Kenya. Led by communities.
          </span>
          {strip.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2.5">
              <Icon className="size-5 flex-none text-peach" /> {label}
            </span>
          ))}
        </div>
      </div>

      {/* Who we are (design) */}
      <section className="section scroll-mt-24 bg-white" id="who-we-are">
        <div className="container-site grid items-center gap-[clamp(24px,6vw,90px)] md:grid-cols-2">
          <div className="relative">
            <OrganicPhoto
              src="/images/work/cassava-sah-screenhouse-visit.webp"
              alt="Visitors inspecting rows of cassava seedlings in a screenhouse in Kakamega County, part of community research using Semi Autotrophic Hydroponic technology"
              position="center 45%"
              className="aspect-[1.25]"
            />
            <Spark className="absolute -top-5 right-0 w-12" />
            <div className="absolute -right-2 bottom-3 flex -rotate-5 items-center gap-2 rounded-[13px] bg-teal px-4 py-3 font-bold text-white shadow-badge">
              <PinIcon className="size-5" /> Rooted in Kenya
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Who we are" title="Change Begins When" highlight="Communities Lead." />
            <p data-reveal className="mt-4 text-ink">
              Desert Pasture is a Kenyan national development organisation. We work alongside
              communities across all 47 counties to build on their knowledge, strengths and ambitions.
            </p>
            <blockquote data-reveal className="my-5 border-l-[3px] border-orange py-2 pl-4 font-display text-[19px] font-extrabold text-teal-dark">
              &ldquo;{vision}&rdquo;
            </blockquote>
            <p data-reveal className="text-sm text-ink-soft">{inclusionStatement}</p>
            <Link href="/about" className="btn-outline group mt-6">
              Discover Our Story
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Three pathways (design) */}
      <section className="section bg-sage">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Our strategic focus"
            title="Three Pathways."
            highlight="One Shared Vision."
            intro="Three connected programme areas for lasting, community-led development."
            className="mb-10"
          />
          <ProgrammeCards />
        </div>
      </section>

      <StatsBand />
      <WorkTeaser />
      <FootprintSection />
      <ImpactPriorities />
      <Approach />
      <Perspectives />
      <PartnerInvitation />
      <RoadmapSection />
      <DonateBand />
      <FinalCta />
    </>
  );
}
