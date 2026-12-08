import Image from "next/image";

// Temporary style-guide page for Step 1 — replaced by the real Home page in Step 4.

const swatches = [
  { name: "Teal", token: "teal", hex: "#056060", text: "text-white" },
  { name: "Orange", token: "orange", hex: "#E97132", text: "text-white" },
  { name: "Orange deep", token: "orange-deep", hex: "#B8501A", text: "text-white" },
  { name: "Teal bright", token: "teal-bright", hex: "#009193", text: "text-white" },
  { name: "Navy", token: "navy", hex: "#172C51", text: "text-white" },
  { name: "Teal tint", token: "teal-tint", hex: "#E3F0F0", text: "text-ink" },
  { name: "Orange tint", token: "orange-tint", hex: "#FBEADE", text: "text-ink" },
  { name: "Ink", token: "ink", hex: "#1F2A2E", text: "text-white" },
];

const swatchBg: Record<string, string> = {
  teal: "bg-teal",
  orange: "bg-orange",
  "orange-deep": "bg-orange-deep",
  "teal-bright": "bg-teal-bright",
  navy: "bg-navy",
  "teal-tint": "bg-teal-tint",
  "orange-tint": "bg-orange-tint",
  ink: "bg-ink",
};

export default function StyleGuide() {
  return (
    <main className="flex-1">
      <section className="section border-b border-line">
        <div className="container-site">
          <Image
            src="/brand/logo.png"
            alt="Desert Pasture — Empowering Communities. Transforming Lives."
            width={412}
            height={234}
            preload
            className="h-auto w-56"
          />
          <span className="eyebrow mt-10">Step 1 · Design system</span>
          <h1>Empowering Communities. Transforming Lives.</h1>
          <p className="lead mt-6 max-w-2xl">
            A Kenyan national NGO working across all 47 counties on sustainable
            food systems, climate action and skills development.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#" className="btn-primary">Partner with us</a>
            <a href="#" className="btn-secondary">What we do</a>
            <a href="#" className="btn-outline">Our story</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <h2>Colours</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {swatches.map((s) => (
              <div
                key={s.token}
                className={`${swatchBg[s.token]} ${s.text} rounded-card border border-line p-5`}
              >
                <div className="font-bold">{s.name}</div>
                <div className="text-sm opacity-80">{s.hex}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-teal-tint">
        <div className="container-site">
          <h2>Typography</h2>
          <div className="mt-8 space-y-4">
            <h1>Heading 1</h1>
            <h2>Heading 2</h2>
            <h3>Heading 3</h3>
            <p className="lead">Lead paragraph for page intros.</p>
            <p className="max-w-2xl">
              Body text in Lato. Desert Pasture believes communities can achieve
              more prosperous, inclusive and resilient livelihoods when they have
              the knowledge, skills, resources and markets they need.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-6 md:grid-cols-3">
          <div className="card-teal">
            <h3>Sustainable Food Systems</h3>
            <p className="mt-3">Farming, fisheries, value addition and nutrition.</p>
          </div>
          <div className="card-orange">
            <h3>Climate Action</h3>
            <p className="mt-3">Restoration, waste management and green enterprise.</p>
          </div>
          <div className="card-teal">
            <h3>Social Action &amp; Skills</h3>
            <p className="mt-3">Women in Business, youth skills, sports and Youth4Youths.</p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-teal py-24 text-white">
        <Image
          src="/images/climate-cleanup.jpg"
          alt=""
          fill
          className="-z-10 object-cover opacity-25"
        />
        <div className="container-site">
          <h2 className="text-white">Photo section</h2>
          <p className="mt-4 max-w-xl text-white/90">
            Full-width photo with a teal overlay — used sparingly for page heroes.
          </p>
          <a href="#" className="btn-ghost-light mt-8">Get involved</a>
        </div>
      </section>
    </main>
  );
}
