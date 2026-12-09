// Site-wide settings: navigation, contact details and social links.
// Contact/social values are `null` until the client confirms them — components
// skip anything that is null, so no placeholder data ever appears on the site.

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export const site = {
  name: "Desert Pasture",
  tagline: "Empowering Communities. Transforming Lives.",
  description:
    "A Kenyan national NGO working across all 47 counties on sustainable food systems, climate action and environmental stewardship, and social action and skills development.",
  legalNote:
    "A national Non-Governmental Organisation operating countrywide in Kenya under the Public Benefit Organisations framework.",
  inclusionNote:
    "Rooted in Christian heritage, our programmes serve all communities irrespective of religion, ethnicity, gender or disability.",

  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },

  social: {
    facebook: null as string | null,
    linkedin: null as string | null,
    instagram: null as string | null,
  },

  // Donation channels — fill in when confirmed. Until then the Donate page shows a pledge option.
  donate: {
    mpesa: null as { paybill: string; account: string } | null,
    bank: null as { bankName: string; accountName: string; accountNumber: string; branch: string; swift?: string } | null,
    /** Link to a hosted card/online giving page, if one is set up. */
    onlineUrl: null as string | null,
  },
} as const;

export const mainNav: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "Who we are, our vision, mission and values" },
      { label: "Our Strategy", href: "/about/strategy", description: "Strategic Plan 2027–2031 and theory of change" },
      { label: "Governance", href: "/about/governance", description: "Board, accountability and safeguarding" },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    children: [
      { label: "Sustainable Food Systems", href: "/what-we-do/sustainable-food-systems", description: "Farming, fisheries, markets and nutrition" },
      { label: "Climate Action", href: "/what-we-do/climate-action", description: "Restoration, waste management and green jobs" },
      { label: "Social Action & Skills", href: "/what-we-do/social-action", description: "Women in Business, youth skills and Youth4Youths" },
    ],
  },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Stories", href: "/stories" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavLink = { label: "Donate", href: "/donate" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Our Strategy", href: "/about/strategy" },
      { label: "Governance", href: "/about/governance" },
    ],
  },
  {
    title: "What We Do",
    links: [
      { label: "Sustainable Food Systems", href: "/what-we-do/sustainable-food-systems" },
      { label: "Climate Action", href: "/what-we-do/climate-action" },
      { label: "Social Action & Skills", href: "/what-we-do/social-action" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Partner With Us", href: "/get-involved#partner" },
      { label: "Volunteer", href: "/get-involved#volunteer" },
      { label: "Stories", href: "/stories" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Report a Concern", href: "/feedback" },
  { label: "Privacy", href: "/privacy" },
];
