// Who Desert Pasture is — identity, story, values and approach.
// Source: Strategic Plan 2027–2031, Chapters 1–2 and Message from the Chair.
// Copy is condensed for the web; meaning is kept faithful to the plan (13.3.1: no exaggerated claims).

export type TitledText = { title: string; text: string };

export const vision =
  "Thriving, empowered and resilient communities living in harmony with their environment.";

// The plan's body text has a typo ("is skilling development"); Figure 1 reads "skills development".
export const mission =
  "To empower communities through sustainable livelihoods, environmental stewardship, skills development and inclusive partnerships that advance economic prosperity and social transformation.";

export const tagline = "Empowering Communities. Transforming Lives.";

/** One-paragraph summary for the home page and meta descriptions. */
export const summary =
  "Desert Pasture is a Kenyan national development organisation working with farming and fishing households, women, young people, persons with disabilities and communities facing environmental pressure. We connect livelihoods, environmental care and skills so that communities can build prosperous, inclusive and climate-resilient futures.";

/** Short facts for a stats/at-a-glance strip. All are structural facts, not impact claims. */
export const atAGlance: { value: string; label: string }[] = [
  { value: "47", label: "counties in our national mandate" },
  { value: "3", label: "integrated programme areas" },
  { value: "6", label: "strategic objectives for 2027–2031" },
  { value: "1st", label: "five-year Strategic Plan, 2027–2031" },
];

/** The "Our Story" narrative, in order. */
export const story: TitledText[] = [
  {
    title: "Born from community",
    text: "Desert Pasture grew out of the vision and community work of Desert Pasture Gospel Church, which saw that lasting transformation needs more than meeting immediate needs. It needs productive livelihoods, enterprise, environmental care, skills and strong local institutions.",
  },
  {
    title: "Not new to the work",
    text: "Although we are newly registered, our people are not new to this work. For several years our leadership and volunteers have worked alongside farming and fishing households, women entrepreneurs and young people, including through the Women in Business and Youth4Youths initiatives, in several counties across Kenya.",
  },
  {
    title: "Independent and national",
    text: "Desert Pasture has now separated from the Church and is concluding its registration as a national Non-Governmental Organisation under Kenya's Public Benefit Organisations framework. We have our own Board of Directors, governance, finances and operations, and a mandate that covers all 47 counties.",
  },
  {
    title: "Heritage that serves everyone",
    text: "We keep the Christian values of compassion, integrity, stewardship and service that shaped us. Our programmes are open to everyone, irrespective of religious affiliation, ethnicity, gender, disability or background. Participation is never conditional on faith.",
  },
];

/** Plain statement used wherever heritage is mentioned (13.3.3). */
export const inclusionStatement =
  "Desert Pasture is rooted in Christian heritage and values. Our programmes and services are open to all, and religious affiliation is never a criterion for selection, participation or access to support.";

/** The three aspirations inside the vision (2.1). */
export const visionPillars: TitledText[] = [
  {
    title: "Thriving",
    text: "Communities with productive livelihoods, economic opportunity, food security and good nutrition.",
  },
  {
    title: "Empowered and resilient",
    text: "Communities with the knowledge, skills, networks and institutions to withstand shocks and seize opportunities.",
  },
  {
    title: "In harmony with their environment",
    text: "Communities that protect, restore and sustainably use land, water, forests and biodiversity.",
  },
];

/** Seven core values (2.3). */
export const coreValues: TitledText[] = [
  {
    title: "Christian Compassion",
    text: "Meaningful development begins with recognising people's dignity and needs, and responding with empathy and practical action, without discrimination.",
  },
  {
    title: "Integrity and Accountability",
    text: "Honesty, transparency and responsible stewardship of every resource entrusted to us, and accountability to communities, partners and regulators.",
  },
  {
    title: "Human Dignity, Equality and Inclusion",
    text: "Every person has equal worth. We work to remove the barriers that keep women, young people and persons with disabilities from full participation.",
  },
  {
    title: "Environmental Stewardship",
    text: "Protecting, restoring and sustainably managing the natural resources that communities depend on.",
  },
  {
    title: "Empowerment and Self-Reliance",
    text: "Building people's skills, assets and enterprise so they can lead their own development, moving beyond dependency.",
  },
  {
    title: "Partnership and Collaboration",
    text: "Complex challenges need many hands. We work with communities, government, business and civil society on the basis of mutual respect.",
  },
  {
    title: "Excellence, Innovation and Learning",
    text: "High standards, evidence-based programming and continuous learning to improve results.",
  },
];

/** How we work — development philosophy (2.4). */
export const approach: TitledText[] = [
  {
    title: "Community-led",
    text: "Communities identify priorities, shape programmes and take part in decisions. Local knowledge and institutions are assets.",
  },
  {
    title: "Market-oriented",
    text: "We go beyond training to create real pathways into enterprise, finance, markets and sustainable incomes.",
  },
  {
    title: "Climate-smart",
    text: "Every programme considers environmental sustainability and climate resilience.",
  },
  {
    title: "Inclusive",
    text: "We actively reach women, young people and persons with disabilities, and serve all without discrimination.",
  },
  {
    title: "Skills that lead somewhere",
    text: "Training is connected to certification, apprenticeships, jobs and enterprise. It doesn't end at graduation.",
  },
  {
    title: "Partnership-driven",
    text: "We strengthen existing institutions and market systems rather than creating parallel ones.",
  },
  {
    title: "Evidence-based",
    text: "Research, community feedback and monitoring data guide what we do, and we adapt as we learn.",
  },
  {
    title: "Built to last",
    text: "Programmes are designed from day one for local ownership and sustainability beyond project funding.",
  },
];

/** "How we work" accordion on Home and About (Figma design; consistent with plan 2.4). */
export const approaches: { title: string; text: string; icon: "people" | "sun" | "leaf" | "heart" }[] = [
  {
    title: "Community-led development",
    text: "Communities define their priorities and shape decisions from the start. Local knowledge and leadership guide what we do.",
    icon: "people",
  },
  {
    title: "Economic empowerment",
    text: "Skills, enterprise and market opportunities help people build more secure livelihoods on their own terms.",
    icon: "sun",
  },
  {
    title: "Environmental sustainability",
    text: "We connect livelihoods with the long-term health of the ecosystems that support them.",
    icon: "leaf",
  },
  {
    title: "Inclusive partnerships",
    text: "We bring community, institutional and private-sector perspectives together while making space for those often left out.",
    icon: "heart",
  },
];

/** What makes Desert Pasture distinctive (2.8). */
export const whatMakesUsDifferent: TitledText[] = [
  {
    title: "Integrated development",
    text: "We connect livelihoods, environment and social inclusion instead of tackling them in isolation.",
  },
  {
    title: "Focused on real economic outcomes",
    text: "Participation should translate into measurable gains in income, enterprise and employment.",
  },
  {
    title: "Environment as opportunity",
    text: "Restoration and waste management create green jobs as well as healthier ecosystems.",
  },
  {
    title: "Innovative youth pathways",
    text: "Sports and talent become entry points into skills, mentorship and apprenticeships.",
  },
];

/** Who we serve (2.5). */
export const whoWeServe: TitledText[] = [
  { title: "Smallholder farming households", text: "Improving productivity, market access, value addition and nutrition." },
  { title: "Fishing and aquaculture communities", text: "Strengthening sustainable fisheries, fish farming and fish value chains." },
  { title: "Women and women-led enterprises", text: "Enterprise development, finance, markets and mentorship through Women in Business." },
  { title: "Young people", text: "Skills, apprenticeships, enterprise, sports and talent pathways, and leadership through Youth4Youths." },
  { title: "Persons with disabilities", text: "Accessible training, enterprise support and economic inclusion." },
  { title: "Environmentally vulnerable communities", text: "Restoration, waste management, climate resilience and green enterprise." },
  { title: "Community-based organisations", text: "Cooperatives, producer groups, youth and women's groups as partners in delivery." },
  { title: "Economically vulnerable households", text: "Transparent, needs-based targeting of those facing poverty and exclusion." },
];

/**
 * Message from the Chair — WEBSITE DRAFT, written for the site and awaiting the Chair's edits.
 * It draws on the themes of the Strategic Plan's message but is not a quotation from it.
 * Replace or edit the paragraphs below; `pullQuote` is shown large on the Home page.
 */
export const chairMessage = {
  draft: true,
  name: "Dr. Peter Ouma Okoth Aluoch",
  role: "Chair, Board of Directors and Acting Executive Director",
  paragraphs: [
    "Welcome to Desert Pasture. Our name carries a simple conviction: that dry places can become green pastures when people have the knowledge, skills, resources and support to transform them.",
    "We are a new organisation in law, but not new to the work. For years, the people behind Desert Pasture have walked alongside farming and fishing families, women entrepreneurs and young people across Kenya. What we have learned is that lasting change comes when livelihoods, care for the environment and inclusion move forward together.",
    "Our first Strategic Plan, for 2027 to 2031, sets out how we will do this: through sustainable food systems, climate action and environmental stewardship, and social action and skills development. Just as importantly, it commits us to building an organisation that is accountable for every shilling entrusted to it and safe for every person it serves.",
    "We carry forward the values of compassion, integrity and service that shaped us, and we serve every community, whatever their faith or background.",
    "I invite government, development partners, the private sector, community organisations and all people of goodwill to walk with us.",
  ],
  pullQuote: "Together, we can turn dry places into green pastures and empower communities to transform their own lives.",
};
