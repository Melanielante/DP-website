// Ways to partner, support and get involved.
// Source: Strategic Plan Chapter 7 (partnerships and resource mobilisation) and 13.5.

export type PartnerPathway = {
  id: string;
  title: string;
  audience: string;
  text: string;
  examples: string[];
};

export const partnerIntro =
  "No single organisation can tackle these challenges alone. We work with partners at national, county and community level, and every partnership is guided by shared goals, transparency, due diligence and measurable benefit to communities.";

export const partnerPathways: PartnerPathway[] = [
  {
    id: "government",
    title: "Government",
    audience: "National ministries and county governments",
    text: "Align programmes with national and county priorities, identify priority communities and implement jointly.",
    examples: [
      "Agriculture, livestock and fisheries",
      "Environment, climate and waste management",
      "Youth, gender and vocational training",
      "Sports and talent development",
    ],
  },
  {
    id: "donors",
    title: "Development Partners & Donors",
    audience: "Bilateral and multilateral agencies, UN agencies, international NGOs and climate funds",
    text: "Finance and co-design programmes across our three areas, through grants, consortia or multi-year partnerships.",
    examples: [
      "Programme grants",
      "Consortium and sub-granting partnerships",
      "Core and institutional support",
      "Technical assistance",
    ],
  },
  {
    id: "private-sector",
    title: "Private Sector",
    audience: "Agribusiness, fisheries, finance, telecoms, recycling, renewable energy and employers",
    text: "Build market access, enterprise, innovation and jobs through investment, expertise and corporate social investment.",
    examples: [
      "Value chain and market linkages",
      "Apprenticeship and employment partnerships",
      "Business mentorship",
      "Corporate social investment",
    ],
  },
  {
    id: "foundations",
    title: "Foundations & Philanthropy",
    audience: "Foundations, charitable trusts and individual philanthropists",
    text: "Support community development, women's empowerment, youth skills, restoration and inclusion.",
    examples: [
      "Women's economic empowerment",
      "Youth skills and employment",
      "Environmental restoration",
      "Disability inclusion",
    ],
  },
  {
    id: "academic",
    title: "Academic & Technical Institutions",
    audience: "Universities, research institutions and TVET colleges",
    text: "Strengthen programme quality through research, training, technology transfer and evaluation.",
    examples: [
      "Agricultural and fisheries research",
      "Accredited skills training",
      "Monitoring and impact evaluation",
      "Enterprise incubation",
    ],
  },
  {
    id: "civil-society",
    title: "Civil Society & Community Organisations",
    audience: "CBOs, cooperatives, faith-based organisations and grassroots groups",
    text: "Extend our reach and community ownership through local implementation partnerships.",
    examples: [
      "Joint implementation",
      "Community mobilisation",
      "Shared learning",
      "Joint advocacy",
    ],
  },
];

/** Non-financial support we welcome (7.6.6). */
export const inKindSupport = [
  "Land or facilities for community initiatives",
  "Training venues and equipment",
  "Technical expertise and professional services",
  "Agricultural inputs and production technology",
  "Digital platforms and software",
  "Transport and logistics",
  "Research and technical assistance",
  "Equipment for environmental initiatives",
];

export const volunteering = {
  title: "Volunteer with us",
  text: "Volunteers have been part of Desert Pasture from the beginning. If you have skills, time or local knowledge to share, in agriculture, environment, business, youth work, communications or anything else, we'd love to hear from you.",
};

export const individualGiving = {
  title: "Support as an individual",
  text: "Individual supporters help us reach more communities. Get in touch to find out how you can support a programme you care about.",
};

/** Partnership principles shown on the Get Involved page (7.3). */
export const partnershipPrinciples = [
  { title: "Aligned", text: "Every partnership advances our vision, mission and strategic objectives." },
  { title: "Mutual value", text: "Clear value for partners and, above all, for communities." },
  { title: "Transparent", text: "Resources managed under clear agreements, policies and reporting." },
  { title: "Independent", text: "We never compromise our integrity or inclusive mandate for funding." },
];
