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
  /** Canonical website address (from the organisation's email domain). Used for SEO, sitemap and link previews. */
  url: "https://desertpasture.org",
  tagline: "Empowering Communities. Transforming Lives.",
  /** Home hero headline (chosen by the client over the plan's proposed tagline). */
  headline: "Growing Stronger Communities. Building a Better Tomorrow.",
  description:
    "A Kenyan national NGO working across all 47 counties on sustainable food systems, climate action and environmental stewardship, and social action and skills development.",
  legalNote:
    "A national Non-Governmental Organisation operating countrywide in Kenya under the Public Benefit Organisations framework.",
  inclusionNote:
    "Rooted in Christian heritage, our programmes serve all communities irrespective of religion, ethnicity, gender or disability.",

  contact: {
    email: "info@desertpasture.org" as string | null,
    phone: "0702 727 151" as string | null,
    address: null as string | null,
  },

  social: {
    facebook: null as string | null,
    linkedin: null as string | null,
    instagram: null as string | null,
  },

  // Donation channels — fill in when confirmed. Until then the Donate page shows a pledge option.
  donate: {
    mpesa: { paybill: "522522", account: "1265238286" } as { paybill: string; account: string } | null,
    bank: {
      bankName: "Kenya Commercial Bank (KCB)",
      accountName: "Desert Pasture",
      accountNumber: "1265238286",
      swift: "KCBLKENX",
    } as { bankName: string; accountName: string; accountNumber: string; branch?: string; swift?: string } | null,
    /** Link to a hosted card/online giving page, if one is set up. */
    onlineUrl: null as string | null,
  },
} as const;

/** Turn a Kenyan phone number as displayed ("0702 727 151") into an international tel: link (+254702727151). */
export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("254")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+254${digits.slice(1)}`;
  return `tel:${digits}`;
}

// Main menu — the Figma design's items, with hover dropdowns for About Us and Our Programmes.
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "Who we are, our vision, mission and values" },
      { label: "Governance", href: "/about/governance", description: "Our Board, leadership and accountability" },
    ],
  },
  {
    label: "Our Programmes",
    href: "/programmes",
    children: [
      { label: "Sustainable Food Systems", href: "/programmes/sustainable-food-systems", description: "Farming, fisheries, markets and nutrition" },
      { label: "Climate Action & Environmental Stewardship", href: "/programmes/climate-action", description: "Restoration, waste management and green jobs" },
      { label: "Social Action & Skills Development", href: "/programmes/social-action", description: "Women in Business, youth skills and Youth4Youths" },
      { label: "Our Work in Action", href: "/our-work", description: "Projects, photos and results from the field" },
    ],
  },
  { label: "Our Impact", href: "/impact" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavLink = { label: "Donate", href: "/donate" };
export const partnerCta: NavLink = { label: "Partner With Us", href: "/partnerships" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Governance", href: "/about/governance" },
      { label: "Our Programmes", href: "/programmes" },
      { label: "Our Work in Action", href: "/our-work" },
      { label: "Our Impact", href: "/impact" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Our programmes",
    links: [
      { label: "Sustainable Food Systems", href: "/programmes/sustainable-food-systems" },
      { label: "Climate Action & Environmental Stewardship", href: "/programmes/climate-action" },
      { label: "Social Action & Skills Development", href: "/programmes/social-action" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Partner With Us", href: "/partnerships" },
      { label: "Volunteer", href: "/partnerships#volunteer" },
      { label: "Report a Concern", href: "/feedback" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Report a Concern", href: "/feedback" },
  { label: "Privacy", href: "/privacy" },
];
