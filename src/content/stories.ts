// Resources: editorial perspectives, stories and publications.
//
// Two kinds of item:
//  - "perspective": editorial pieces explaining our priorities (from the Figma design). They describe
//    intentions, not programme results or beneficiary accounts, and are labelled as such.
//  - "story": real stories about people/communities. These require informed consent (plan 13.3, 13.11)
//    and only appear when consentConfirmed is true. None yet.

import type { ProgrammeSlug } from "./programmes";

export type ResourceCategory =
  | "Strategic plans"
  | "Annual reports"
  | "Programme reports"
  | "Publications"
  | "Policy documents"
  | "News & updates";

export type Story = {
  slug: string;
  kind: "perspective" | "story";
  title: string;
  date: string; // ISO date
  category: string; // display label, e.g. "Agriculture & livelihoods"
  resourceCategory: ResourceCategory;
  excerpt: string;
  programme?: ProgrammeSlug;
  image?: { src: string; alt: string };
  /** Required true for "story" items with identifiable people. */
  consentConfirmed: boolean;
  body: string[];
};

export const stories: Story[] = [
  {
    slug: "beyond-the-harvest",
    kind: "perspective",
    title: "Beyond the harvest",
    date: "2026-12-01",
    category: "Agriculture & livelihoods",
    resourceCategory: "News & updates",
    excerpt: "Why the journey from farm to market matters as much as what grows in the field.",
    programme: "sustainable-food-systems",
    image: { src: "/images/design/food.webp", alt: "Illustrative scene of a Kenyan farmer harvesting leafy vegetables" },
    consentConfirmed: true,
    body: [
      "A good harvest does not automatically translate into a more secure income. Storage, transport, processing and access to buyers all shape how much value smallholder farmers and fishing households can retain.",
      "Our Sustainable Food Systems priorities connect production with value addition and market access, while keeping household nutrition and food security in view.",
    ],
  },
  {
    slug: "growing-resilience",
    kind: "perspective",
    title: "Growing resilience from the ground up",
    date: "2026-12-01",
    category: "Environmental action",
    resourceCategory: "News & updates",
    excerpt: "How community stewardship can connect healthier landscapes with more resilient livelihoods.",
    programme: "climate-action",
    image: { src: "/images/design/climate.webp", alt: "Illustrative scene of two people planting a sapling in the Kenyan countryside" },
    consentConfirmed: true,
    body: [
      "Restoration is not just about putting trees in the ground. It also depends on choosing approaches that make sense for the landscape and that communities can maintain over time.",
      "Desert Pasture's environmental priorities include agroforestry, natural resource management and opportunities for green enterprise.",
    ],
  },
  {
    slug: "skills-to-opportunity",
    kind: "perspective",
    title: "From practical skills to real opportunity",
    date: "2026-12-01",
    category: "Youth empowerment",
    resourceCategory: "News & updates",
    excerpt: "Why training, mentorship and access to markets need to work together.",
    programme: "social-action",
    image: { src: "/images/design/skills.webp", alt: "Illustrative scene of young Kenyan adults in a tailoring workshop" },
    consentConfirmed: true,
    body: [
      "Training is most useful when people can apply what they learn. Apprenticeships, mentorship and enterprise support can help bridge the gap between developing a skill and earning a livelihood.",
      "Our Social Action and Skills Development priorities focus on practical and inclusive pathways for women, young people and persons with disabilities.",
    ],
  },
];

/** Only items with confirmed consent are ever shown. Newest first. */
export const publishedStories = stories
  .filter((s) => s.consentConfirmed)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getStory = (slug: string) => publishedStories.find((s) => s.slug === slug);

export const perspectiveNote =
  "This editorial perspective outlines our strategic priorities. It is not a report of programme activity or a beneficiary account.";
