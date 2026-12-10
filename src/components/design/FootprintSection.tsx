import KenyaMap3D from "@/components/design/KenyaMap3D";
import CheckList from "@/components/ui/CheckList";
import SectionHeading from "@/components/ui/SectionHeading";
import { prioritisationCriteria } from "@/content/footprint";

/** "Our footprint across Kenya" — interactive 3D map of the 47 counties. */
export default function FootprintSection() {
  return (
    <section className="section bg-white" id="footprint">
      <div className="container-site">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading
            eyebrow="Our footprint"
            title="Working across"
            highlight="all 47 counties."
            intro="Our mandate is national. We grow in phases, starting where needs are greatest. Hover over a county to lift it, or click to explore our work there."
          />
          <div className="rounded-[20px] bg-sage p-5">
            <span className="text-sm font-extrabold tracking-[0.08em] text-teal-dark uppercase">How we prioritise counties</span>
            <CheckList items={prioritisationCriteria} className="mt-3 grid gap-x-5 gap-y-1.5 space-y-0 text-sm sm:grid-cols-2" />
          </div>
        </div>
        <div className="mt-10">
          <KenyaMap3D />
        </div>
      </div>
    </section>
  );
}
