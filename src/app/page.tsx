import CtaBanner from "@/components/ui/CtaBanner";
import LinkCard from "@/components/ui/LinkCard";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

// Temporary component showcase for Steps 1–2 — replaced by the real Home page in Step 4.

const swatches = [
  { name: "Teal", hex: "#056060", cls: "bg-teal text-white" },
  { name: "Orange", hex: "#E97132", cls: "bg-orange text-white" },
  { name: "Orange deep", hex: "#B8501A", cls: "bg-orange-deep text-white" },
  { name: "Teal bright", hex: "#009193", cls: "bg-teal-bright text-white" },
  { name: "Navy", hex: "#172C51", cls: "bg-navy text-white" },
  { name: "Teal tint", hex: "#E3F0F0", cls: "bg-teal-tint text-ink" },
  { name: "Orange tint", hex: "#FBEADE", cls: "bg-orange-tint text-ink" },
  { name: "Ink", hex: "#1F2A2E", cls: "bg-ink text-white" },
];

export default function ComponentShowcase() {
  return (
    <>
      <PageHero
        eyebrow="Steps 1–2 · Design system & components"
        title="Empowering Communities. Transforming Lives."
        intro="A Kenyan national NGO working across all 47 counties on sustainable food systems, climate action and skills development."
        image="/images/food-systems-aquaculture.jpg"
        actions={
          <>
            <a href="#programmes" className="btn-primary">What we do</a>
            <a href="#colours" className="btn-ghost-light">Design tokens</a>
          </>
        }
      />

      <section id="programmes" className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Link cards"
            title="Three programme areas"
            intro="Economic opportunity, environmental care and social inclusion that reinforce one another."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <LinkCard
              href="/what-we-do/sustainable-food-systems"
              title="Sustainable Food Systems"
              text="Helping farming and fishing households grow more, lose less and earn more."
              image="/images/food-systems-aquaculture.jpg"
              imageAlt="Fish farmers tending floating cages on a lake"
            />
            <LinkCard
              href="/what-we-do/climate-action"
              title="Climate Action"
              text="Restoring landscapes, managing waste and creating green jobs."
              image="/images/climate-cleanup.jpg"
              imageAlt="Community members in hi-vis vests clearing waste"
            />
            <LinkCard
              href="/what-we-do/social-action"
              title="Social Action & Skills"
              text="Women in Business, youth skills, sports pathways and Youth4Youths."
              image="/images/youth-sports.jpg"
              imageAlt="Girls playing football on a red-earth pitch"
            />
          </div>
        </div>
      </section>

      <PageHero
        eyebrow="Page hero · no photo"
        title="Our Story"
        intro="The plain variant used on text-led inner pages like Governance or Contact."
      />

      <section id="colours" className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Tokens" title="Colours" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {swatches.map((s) => (
              <div key={s.name} className={`${s.cls} rounded-card border border-line p-5`}>
                <div className="font-bold">{s.name}</div>
                <div className="text-sm opacity-80">{s.hex}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <span className="btn-primary">Primary</span>
            <span className="btn-secondary">Secondary</span>
            <span className="btn-outline">Outline</span>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Walk with us"
        text="Government, development partners, the private sector and people of goodwill — together we can turn dry places into green pastures."
        primary={{ label: "Partner With Us", href: "/get-involved#partner" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
