// Donate page and donate prompts.
// Source: Strategic Plan 7.6–7.8 (individual donations, in-kind, corporate) and 5.7 / 9.8 (financial accountability).
// No "KSh X buys Y" figures: the plan requires communication to be accurate and evidence-based (13.3.1, 13.3.7),
// and no costed unit figures exist yet. Add them only once programmes are costed.

export const donateHeadline = "Your gift helps turn dry places into green pastures";

export const donateIntro =
  "Desert Pasture relies on the generosity of individuals, businesses and institutions. Your support helps farming and fishing families, women entrepreneurs and young people across Kenya build livelihoods that last.";

/** Short pitch for donate bands on other pages. */
export const donatePitch =
  "Every contribution, large or small, helps communities grow more food, restore their environment and open new opportunities for women and young people.";

/** What support makes possible — tied to the three programme areas, without invented unit costs. */
export const whatYourGiftSupports = [
  {
    title: "Food on the table, income in the pocket",
    text: "Training, inputs and market links that help farming and fishing households grow more, lose less and earn more.",
    programme: "sustainable-food-systems",
  },
  {
    title: "Greener, cleaner communities",
    text: "Tree nurseries, restoration and community waste management that protect the environment and create green jobs.",
    programme: "climate-action",
  },
  {
    title: "Opportunity for women and youth",
    text: "Enterprise support through Women in Business, practical skills, apprenticeships and youth leadership through Youth4Youths.",
    programme: "social-action",
  },
] as const;

/**
 * Commitments to donors. Worded as commitments, not current facts: per Annex 3, dual-signatory
 * accounts are a 2027 milestone and the first external audit is due in 2028.
 */
export const donorPromises = [
  "Record every gift and use it only for our public-benefit purposes",
  "Require two signatories on all our bank accounts",
  "Have our accounts independently audited every year",
  "Use restricted gifts only for the purpose you choose",
  "Report openly on how resources are used",
];

export const otherWaysToGive = [
  {
    title: "Give in kind",
    text: "Equipment, training venues, transport, professional skills or agricultural inputs.",
    href: "/partnerships#volunteer",
    cta: "See what we need",
  },
  {
    title: "Partner as a business",
    text: "Corporate social investment, sponsorships, apprenticeships and market partnerships.",
    href: "/partnerships#private-sector",
    cta: "Corporate partnerships",
  },
  {
    title: "Give your time",
    text: "Share your skills and local knowledge as a volunteer.",
    href: "/partnerships#volunteer",
    cta: "Volunteer with us",
  },
] as const;
