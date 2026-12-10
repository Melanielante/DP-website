// The three programme areas, their components and flagship platforms.
// Source: Strategic Plan 2027–2031, Chapters 2.6, 3, 4.5, 6 and 13.7.

export type ProgrammeSlug = "sustainable-food-systems" | "climate-action" | "social-action";

export type Component = {
  title: string;
  summary: string;
  activities: string[];
  /** Set when the component is one of the plan's flagship platforms (13.7.4). */
  flagship?: boolean;
};

export type ContextStat = {
  value: string;
  label: string;
  source: string;
};

export type Programme = {
  slug: ProgrammeSlug;
  number: 1 | 2 | 3;
  title: string;
  shortTitle: string;
  tone: "teal" | "orange";
  /** Card background tint and icon from the Figma design. */
  cardTone: "food" | "climate" | "skills";
  icon: "sprout" | "leaf" | "people";
  /** One line for cards and menus. */
  tagline: string;
  /** Hero intro on the programme page. */
  intro: string;
  image: { src: string; alt: string };
  whyItMatters: string;
  objective: string;
  strategicObjectives: string[];
  components: Component[];
  whoWeWorkWith: string[];
  outcomes: string[];
  context: ContextStat[];
  sdgs: number[];
};

export const programmes: Programme[] = [
  {
    slug: "sustainable-food-systems",
    number: 1,
    title: "Sustainable Food Systems",
    shortTitle: "Food Systems",
    tone: "teal",
    cardTone: "food",
    icon: "sprout",
    tagline: "Helping farming and fishing households grow more, lose less and earn more.",
    intro:
      "We support smallholder farmers and fishing communities to move beyond subsistence towards productive, profitable and resilient livelihoods, with better food and nutrition at home.",
    image: {
      src: "/images/work/peanut-sorting-migori.webp",
      alt: "Women and girls sorting groundnuts for peanut value addition in Migori County",
    },
    whyItMatters:
      "Agriculture, forestry and fishing make up more than a fifth of Kenya's economy, yet many smallholder farmers and fishers capture little of the value they produce. They face low productivity, weak market links, post-harvest losses and a changing climate. Growing more food is not enough on its own. Households also need markets, value addition and better nutrition.",
    objective:
      "To strengthen the productivity, profitability, sustainability and resilience of smallholder farming and fishing households through improved production, agribusiness, fisheries and aquaculture, value addition and market access.",
    strategicObjectives: ["SO1: Sustainable and profitable food systems"],
    components: [
      {
        title: "Smallholder Agriculture & Agribusiness",
        summary: "Helping farmers raise productivity and run their farms as businesses.",
        activities: [
          "Training in improved, climate-smart farming practices",
          "Soil fertility and water-efficient production",
          "Access to quality seed, planting materials and technology",
          "Strengthening farmer groups and producer organisations",
          "Farm business planning and collective marketing",
        ],
      },
      {
        title: "Fisheries & Aquaculture",
        summary: "Building sustainable, profitable fishing and fish-farming enterprises.",
        activities: [
          "Responsible and sustainable fisheries practices",
          "Fish farming and appropriate aquaculture technology",
          "Access to quality fingerlings, feed and technical advice",
          "Better fish handling, hygiene, storage and transport",
          "Fisheries enterprises led by women and young people",
        ],
      },
      {
        title: "Value Addition & Market Access",
        summary: "Helping producers capture more of the final market value.",
        activities: [
          "Market assessments and value chain analysis",
          "Aggregation and collective marketing",
          "Storage, processing and packaging",
          "Links with processors, retailers and institutional buyers",
          "Quality standards and financial literacy",
        ],
      },
      {
        title: "Food Security & Nutrition",
        summary: "Turning better harvests and incomes into better diets at home.",
        activities: [
          "Diversified household food production and kitchen gardens",
          "Nutrition-sensitive agriculture and fisheries",
          "Food preservation, storage and safety",
          "Nutrition awareness for households",
          "Links with nutrition and public health partners",
        ],
      },
    ],
    whoWeWorkWith: [
      "Smallholder farming households",
      "Small-scale fishers and fishing communities",
      "Fish farmers and aquaculture enterprises",
      "Farmer groups and producer organisations",
      "Agribusinesses and aggregators",
      "Women and youth in agricultural and fisheries value chains",
    ],
    outcomes: [
      "Higher farm and fisheries productivity",
      "Increased household income from farming and fishing",
      "Better access to markets and value chains",
      "Fewer post-harvest losses and more value addition",
      "Improved household food security and nutrition",
      "Stronger farmer, fisher and agribusiness organisations",
    ],
    context: [
      {
        value: "1/5+",
        label: "of Kenya's economy comes from agriculture, forestry and fishing",
        source: "Kenya National Bureau of Statistics, 2025",
      },
      {
        value: "1.2M",
        label: "people supported directly and indirectly by Kenya's fisheries sector",
        source: "Fisheries Statistical Bulletin, 2024",
      },
      {
        value: "76.4%",
        label: "of national aquaculture production comes from cage culture, centred on Lake Victoria",
        source: "Fisheries Statistical Bulletin, 2024",
      },
    ],
    sdgs: [1, 2, 8, 12],
  },
  {
    slug: "climate-action",
    number: 2,
    title: "Climate Action & Environmental Stewardship",
    shortTitle: "Climate Action",
    tone: "orange",
    cardTone: "climate",
    icon: "leaf",
    tagline: "Restoring landscapes, managing waste and creating green jobs.",
    intro:
      "We work with communities to restore and protect their environment, build resilience to climate shocks and turn environmental care into income through green enterprise.",
    image: {
      src: "/images/work/dryland-farming-baringo.webp",
      alt: "Women beside thriving vegetable plots on dryland in Baringo County",
    },
    whyItMatters:
      "Kenya's average temperature has risen by about 0.88°C since 1960, with more variable rainfall, heat extremes, floods and droughts. Deforestation, soil degradation and poorly managed waste add to the pressure on the land, water and public spaces that livelihoods depend on. Restoration and good waste management can also create jobs and enterprise.",
    objective:
      "To strengthen community resilience and environmental sustainability through ecosystem restoration, climate-resilient livelihoods, improved waste management, sustainable natural resource management and green enterprise.",
    strategicObjectives: ["SO2: Climate action, ecosystem restoration and green enterprise"],
    components: [
      {
        title: "Environmental Restoration & Agroforestry",
        summary: "Community-led tree growing and restoration of degraded land.",
        activities: [
          "Community and institutional tree nurseries",
          "Tree planting with long-term aftercare and survival monitoring",
          "Agroforestry and sustainable land management",
          "Indigenous and locally suitable species",
          "Protection of water catchments and critical ecosystems",
        ],
      },
      {
        title: "Climate Resilience & Natural Resource Management",
        summary: "Helping communities understand climate risks and adapt.",
        activities: [
          "Climate-smart farming and livelihood practices",
          "Soil and water conservation",
          "Climate information and preparedness",
          "Efficient water use and water resource management",
          "Community participation in local environmental planning",
        ],
      },
      {
        title: "Waste Management & Circular Economy",
        summary: "Cleaner towns and public spaces, and income from waste.",
        activities: [
          "Waste segregation and responsible disposal",
          "Community-based waste collection",
          "Recycling, reuse and composting",
          "Clean-ups of markets, trading centres and public spaces",
          "Partnerships with county governments and licensed providers",
        ],
      },
      {
        title: "Green Enterprise & Environmental Livelihoods",
        summary: "Linking environmental protection with jobs and businesses.",
        activities: [
          "Tree nursery and agroforestry enterprises",
          "Recycling and waste-recovery businesses",
          "Business training for green entrepreneurs",
          "Market links for green products and services",
          "Green enterprises led by women and young people",
        ],
      },
    ],
    whoWeWorkWith: [
      "Environmentally vulnerable communities",
      "Smallholder farmers and pastoralist households",
      "Communities dependent on forests and water resources",
      "Women and youth in green enterprise",
      "Community environmental and waste management groups",
      "Schools, local authorities and community institutions",
    ],
    outcomes: [
      "More community participation in restoration",
      "Wider adoption of climate-resilient practices",
      "Better protection of natural resources and tree cover",
      "Stronger community waste management systems",
      "More green enterprises and jobs",
      "Greater resilience to climate-related shocks",
    ],
    context: [
      {
        value: "+0.88°C",
        label: "rise in Kenya's average temperature since 1960",
        source: "Kenya Meteorological Department, State of the Climate 2025",
      },
    ],
    sdgs: [6, 11, 13, 15],
  },
  {
    slug: "social-action",
    number: 3,
    title: "Social Action & Skills Development",
    shortTitle: "Social Action & Skills",
    tone: "teal",
    cardTone: "skills",
    icon: "people",
    tagline: "Women in Business, youth skills, sports pathways and Youth4Youths.",
    intro:
      "We open pathways for women, young people and persons with disabilities through enterprise, practical skills, mentorship, sports and talent, and we build youth leadership for peaceful, cohesive communities.",
    image: {
      src: "/images/work/youth-graduation-group.webp",
      alt: "Youth entrepreneurship graduates celebrating in gowns and red sashes",
    },
    whyItMatters:
      "Informal work makes up 87.2% of recorded employment in Kenya. Young people face skills mismatches and limited routes into work, women-owned businesses struggle to access finance and markets, and persons with disabilities meet barriers to training and employment. Talent is everywhere, but the pathways that connect skills, sports, enterprise and livelihoods are often broken.",
    objective:
      "To expand inclusive economic and social opportunities for women, young people and persons with disabilities through enterprise development, relevant skills, mentorship, sports and talent development, apprenticeship pathways, peacebuilding and social cohesion.",
    strategicObjectives: [
      "SO3: Women's economic empowerment and inclusive enterprise development",
      "SO4: Youth skills, talent development and livelihood pathways",
    ],
    components: [
      {
        title: "Women in Business",
        summary: "Our flagship platform for women's economic empowerment and enterprise growth.",
        flagship: true,
        activities: [
          "Entrepreneurship and business management training",
          "Business development services and mentorship",
          "Financial literacy and links to appropriate finance",
          "Business planning and formalisation",
          "Access to markets, networks and digital tools",
          "Inclusive support for women with disabilities",
        ],
      },
      {
        title: "Youth Skills & Employability",
        summary: "Practical, market-relevant skills that lead to jobs and enterprise.",
        activities: [
          "Vocational and technical training with accredited TVET partners",
          "Digital, entrepreneurial and practical livelihood skills",
          "Career guidance and mentorship",
          "Internships, work placements and apprenticeships",
          "Support for youth-led start-ups",
          "Tracking graduates' transitions into work",
        ],
      },
      {
        title: "Sports, Talent & Apprenticeship Pathways",
        summary: "Using sports and talent as entry points into skills, mentorship and livelihoods.",
        flagship: true,
        activities: [
          "Community sports and talent development",
          "Teamwork, discipline and leadership",
          "Mentorship for talented and vulnerable young people",
          "Routes from sport into vocational skills and apprenticeships",
          "Inclusive participation of girls and young persons with disabilities",
        ],
      },
      {
        title: "Youth4Youths",
        summary: "Our flagship youth platform for leadership, peacebuilding and social cohesion.",
        flagship: true,
        activities: [
          "Youth leadership and community participation",
          "Dialogue among young people from different backgrounds",
          "Community peacebuilding initiatives",
          "Volunteerism and positive citizenship",
          "Youth networks and peer mentorship",
          "Youth-led environmental and social action",
        ],
      },
    ],
    whoWeWorkWith: [
      "Women entrepreneurs and women-led enterprises",
      "Young women and men",
      "Unemployed and underemployed young people",
      "Young people with sports and other talents",
      "Persons with disabilities",
      "Youth groups and community organisations",
    ],
    outcomes: [
      "More women-led enterprises established and growing",
      "Better access to markets and financial services",
      "More young people with relevant, marketable skills",
      "More young people moving into jobs, apprenticeships or enterprise",
      "Stronger links between sports, talent and livelihoods",
      "Stronger youth leadership, peace and social cohesion",
    ],
    context: [
      {
        value: "87.2%",
        label: "of recorded employment in Kenya is in the informal sector",
        source: "KNBS Economic Survey 2026",
      },
    ],
    sdgs: [4, 5, 8, 10, 16],
  },
];

export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug);

/** How the three areas reinforce each other (6.6). */
export const integrationExamples: { title: string; text: string }[] = [
  {
    title: "Farms that restore the land",
    text: "Farmers supported on productivity also adopt agroforestry and soil conservation, while women and youth start businesses in processing and marketing.",
  },
  {
    title: "Fish, youth and enterprise",
    text: "Fishing communities improve production and market access as young people gain skills in fish farming, processing and transport.",
  },
  {
    title: "Waste into work",
    text: "Community waste management becomes a source of green businesses for young people and women.",
  },
  {
    title: "Sport as a starting point",
    text: "Sports programmes lead young people into peacebuilding, environmental action, mentorship and apprenticeships.",
  },
];

/** Flagship platforms to feature prominently (13.7.4). */
export const flagshipPlatforms = programmes
  .flatMap((p) => p.components.filter((c) => c.flagship).map((c) => ({ ...c, programme: p.slug })));
