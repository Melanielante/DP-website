// Strategic Plan 2027–2031: objectives, theory of change, roadmap, SDGs and financing.
// Source: Strategic Plan Chapters 4, 10, 12 and Annex 3.

import type { ProgrammeSlug } from "./programmes";

export const planPeriod = "2027–2031";

export type StrategicObjective = {
  code: string;
  title: string;
  summary: string;
  group: "programme" | "enabler";
  programme?: ProgrammeSlug;
};

export const strategicObjectives: StrategicObjective[] = [
  {
    code: "SO1",
    title: "Sustainable and Profitable Food Systems",
    summary: "Increase the productivity, profitability and resilience of smallholder farming and fishing households.",
    group: "programme",
    programme: "sustainable-food-systems",
  },
  {
    code: "SO2",
    title: "Climate Action, Ecosystem Restoration and Green Enterprise",
    summary: "Strengthen resilience through restoration, natural resource management, waste management and green enterprise.",
    group: "programme",
    programme: "climate-action",
  },
  {
    code: "SO3",
    title: "Women's Economic Empowerment and Inclusive Enterprise",
    summary: "Expand economic opportunities for women and persons with disabilities through skills, enterprise support, markets and finance.",
    group: "programme",
    programme: "social-action",
  },
  {
    code: "SO4",
    title: "Youth Skills, Talent Development and Livelihood Pathways",
    summary: "Connect young people's talent, sports and skills to apprenticeships, employment and enterprise.",
    group: "programme",
    programme: "social-action",
  },
  {
    code: "SO5",
    title: "Strong Governance, Institutional Capacity and Sustainability",
    summary: "Build the governance, financial, safeguarding and accountability systems to deliver our mandate.",
    group: "enabler",
  },
  {
    code: "SO6",
    title: "Strategic Partnerships, Resource Mobilisation and National Reach",
    summary: "Diversify our resources, build partnerships and expand progressively across Kenya.",
    group: "enabler",
  },
];

/** Three headline priorities for "Creating change that lasts" (Figma design; matches plan outcomes). */
export const impactPriorities: { title: string; text: string; icon: "sprout" | "leaf" | "people" }[] = [
  {
    title: "Stronger livelihoods",
    text: "Improve farming and fishing livelihoods, food security and access to markets.",
    icon: "sprout",
  },
  {
    title: "Healthier ecosystems",
    text: "Support community-led restoration and resilience to a changing climate.",
    icon: "leaf",
  },
  {
    title: "More inclusive opportunities",
    text: "Expand access to skills, enterprise and employment pathways for women, young people and persons with disabilities.",
    icon: "people",
  },
];

export const impactNote =
  "These are the changes we are working towards, not claims of results already achieved. Verified results will be published here as our monitoring framework reports them, starting with the 2029 mid-term review.";

/** Intended changes by 2031 (plan 4.4.2), condensed. */
export const intendedChanges: string[] = [
  "Farming and fishing households have stronger productive capacity, market participation and enterprise performance, and capture more value from their resources.",
  "Communities are better able to protect, restore and sustainably manage natural resources while developing viable green economic opportunities.",
  "Women, young people and persons with disabilities have better access to relevant skills, enterprise support, employment pathways and economic participation.",
  "Young people have clearer pathways connecting sports and talent development to skills, mentorship, apprenticeship and livelihoods.",
  "Communities and local institutions show stronger collaboration, peaceful coexistence, environmental responsibility and locally led development.",
  "Desert Pasture has the governance, systems, partnerships, financial capacity and credibility to deliver its mandate sustainably.",
];

/** Theory of Change (4.3, Figure 2). */
export const theoryOfChange = {
  statement:
    "Desert Pasture believes that communities can achieve more prosperous, inclusive and resilient livelihoods when they have the knowledge, skills, productive resources, technologies, market opportunities and institutional support required to make effective use of their economic and environmental assets.",
  ifThen: {
    if: "communities gain knowledge, skills, resources, markets and strong institutions",
    then: "incomes, resilience and inclusion improve",
  },
  stages: [
    {
      title: "Inputs",
      items: ["Finance", "People & expertise", "Partnerships", "Technology", "Community leadership", "Governance systems"],
    },
    {
      title: "Interventions",
      items: [
        "Sustainable food systems",
        "Climate action & environmental stewardship",
        "Social action & skills development",
        "Institutional strengthening",
      ],
    },
    {
      title: "Outputs",
      items: [
        "Farmers & fishers trained",
        "Enterprises strengthened",
        "Ecosystems restored",
        "Skills developed",
        "Pathways opened",
        "Institutions strengthened",
      ],
    },
    {
      title: "Outcomes",
      items: [
        "Higher household incomes",
        "Food & nutrition security",
        "Climate resilience",
        "Environmental sustainability",
        "Inclusive economic participation",
        "Social cohesion",
      ],
    },
    {
      title: "Impact",
      items: ["Thriving, empowered and resilient communities living in harmony with their environment"],
    },
  ],
  assumptions: [
    "Stable policy and security environment",
    "Collaboration from partners and county governments",
    "Active community participation",
    "Adequate and timely funding",
    "Markets responsive to improved production",
    "Climate shocks within manageable limits",
  ],
};

/** Five-year phased roadmap (10.3, Figure 5, Annex 3). */
export const roadmap: { year: number; phase: string; highlights: string[] }[] = [
  {
    year: 2027,
    phase: "Institutional foundation & strategic positioning",
    highlights: [
      "Registration completed and governance policies adopted",
      "Baseline assessment and monitoring framework",
      "Resource mobilisation strategy and brand identity",
    ],
  },
  {
    year: 2028,
    phase: "Programme development & partnership expansion",
    highlights: [
      "Substantive Executive Director recruited",
      "Effective interventions expanded in priority locations",
      "First multi-year partnership agreements",
    ],
  },
  {
    year: 2029,
    phase: "Consolidation & mid-term review",
    highlights: [
      "Formal mid-term review of the Strategic Plan",
      "Successful models replicated in additional counties",
      "Organisational reserve established",
    ],
  },
  {
    year: 2030,
    phase: "Scaling effective models & sustainability",
    highlights: [
      "Proven programme models scaled",
      "Diversified funding base",
      "Stronger evidence, policy engagement and knowledge sharing",
    ],
  },
  {
    year: 2031,
    phase: "Results assessment & future positioning",
    highlights: [
      "End-of-plan evaluation and results report",
      "Lessons and effective models documented",
      "Strategic Plan 2032–2036 developed",
    ],
  },
];

/** Cross-cutting priorities applied across every programme (4.7). */
export const crossCuttingPriorities: { title: string; text: string }[] = [
  { title: "Gender equality", text: "Equal opportunities for women and men to take part in and benefit from every programme." },
  { title: "Disability inclusion", text: "Accessible design, reasonable accommodation and meaningful participation of persons with disabilities." },
  { title: "Youth participation", text: "Young people as leaders and innovators, not just beneficiaries." },
  { title: "Climate & environment", text: "Environmental sustainability built into design, procurement and delivery." },
  { title: "Peace & social cohesion", text: "Dialogue and collaboration across social, cultural and economic differences." },
  { title: "Safeguarding & do no harm", text: "Protecting the dignity, safety and rights of every participant." },
];

/** UN Sustainable Development Goals the plan contributes to (2.7.3). */
export const sdgs: Record<number, string> = {
  1: "No Poverty",
  2: "Zero Hunger",
  4: "Quality Education",
  5: "Gender Equality",
  6: "Clean Water and Sanitation",
  8: "Decent Work and Economic Growth",
  10: "Reduced Inequalities",
  11: "Sustainable Cities and Communities",
  12: "Responsible Consumption and Production",
  13: "Climate Action",
  14: "Life Below Water",
  15: "Life on Land",
  16: "Peace, Justice and Strong Institutions",
  17: "Partnerships for the Goals",
};

/** Other frameworks the plan aligns with (2.7). */
export const alignedFrameworks = [
  "Kenya Vision 2030",
  "Constitution of Kenya, 2010",
  "UN Sustainable Development Goals",
  "African Union Agenda 2063",
  "Paris Agreement on climate change",
];

/** Indicative budget allocation ranges — planning guidance, not commitments (12.5, Table 32). */
export const budgetAllocation: { category: string; range: [number, number]; type: "programme" | "support" }[] = [
  { category: "Sustainable Food Systems", range: [25, 35], type: "programme" },
  { category: "Social Action & Skills Development", range: [20, 30], type: "programme" },
  { category: "Climate Action & Environmental Stewardship", range: [15, 25], type: "programme" },
  { category: "Institutional development & governance", range: [10, 15], type: "support" },
  { category: "Shared programme support & operations", range: [5, 10], type: "support" },
  { category: "Strategic investment & reserves", range: [0, 5], type: "support" },
];

export const budgetNote =
  "Indicative ranges used to guide annual budgets. They are not fixed allocations and are reviewed as programmes are costed and funding is secured.";
