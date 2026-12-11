// "Our Work in Action" — activities carried out by Desert Pasture's people.
// Source: descriptions and photos supplied by Desert Pasture leadership (Dec 2026). Consent confirmed by the
// organisation for everyone pictured. Figures are as stated by the organisation (graduation figures confirmed
// first-hand). Do not add dates, places or numbers that were not supplied.

import type { ProgrammeSlug } from "./programmes";

export type ProjectPhoto = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  programme: ProgrammeSlug;
  /** Short label for the programme pill. */
  theme: string;
  county?: string;
  year?: string;
  summary: string;
  /** Headline results, shown as stats. Only figures supplied by the organisation. */
  results?: { value: string; label: string }[];
  /** Short result badge shown on the project card photo, e.g. "35 graduates". */
  badge?: string;
  photos: ProjectPhoto[];
};

const W = "/images/work";

export const projects: Project[] = [
  {
    slug: "youth-entrepreneurship",
    title: "Youth Entrepreneurship and Innovation Training",
    programme: "social-action",
    theme: "Youth skills",
    summary:
      "Desert Pasture led a youth entrepreneurship and innovation training programme that graduated 35 young people with a Certificate in Entrepreneurship, enabling more than 10 of them to secure placements and employment opportunities.",
    results: [
      { value: "35", label: "young people graduated with a Certificate in Entrepreneurship" },
      { value: "10+", label: "graduates secured placements and employment" },
    ],
    badge: "35 graduates",
    photos: [
      { src: `${W}/youth-graduation-group.webp`, alt: "Graduates in black gowns and red sashes celebrating together outside" },
      { src: `${W}/youth-graduation-graduates.webp`, alt: "Three graduates in caps, gowns and red sashes smiling at the ceremony" },
      { src: `${W}/youth-graduation-ceremony.webp`, alt: "Graduates in gowns gathered indoors during the graduation ceremony" },
      { src: `${W}/youth-graduation-women.webp`, alt: "Three women graduates in caps and gowns" },
    ],
  },
  {
    slug: "peanut-value-addition",
    title: "Peanut value addition with women and girls",
    programme: "sustainable-food-systems",
    theme: "Value addition",
    county: "Migori County",
    summary:
      "Desert Pasture is empowering women and young girls in Migori County in peanut value addition, processing groundnuts into products such as peanut butter.",
    photos: [
      { src: `${W}/peanut-sorting-migori.webp`, alt: "Women and girls sitting on mats sorting groundnuts in Migori County" },
      { src: `${W}/peanut-butter-migori.webp`, alt: "Stacked jars of premium peanut butter" },
    ],
  },
  {
    slug: "cassava-sah-research",
    title: "Community cassava research using SAH technology",
    programme: "sustainable-food-systems",
    theme: "Agricultural innovation",
    county: "Kakamega County",
    summary:
      "Desert Pasture is supporting community research on cassava in Kakamega County using Semi-Autotrophic Hydroponics (SAH) technology.",
    photos: [
      { src: `${W}/cassava-sah-greenhouse.webp`, alt: "Rows of cassava plantlets in pots inside a greenhouse in Kakamega County" },
      { src: `${W}/cassava-sah-plantlets.webp`, alt: "Close-up of young cassava plantlets growing in black bags" },
      { src: `${W}/cassava-sah-seedlings.webp`, alt: "Cassava seedlings in pots across a greenhouse floor" },
    ],
  },
  {
    slug: "youth-for-sports",
    title: "Youth for Sports: from sport to artisanal skills",
    programme: "social-action",
    theme: "Sports & talent",
    summary:
      "Through Youth for Sports, Desert Pasture supports young people in villages to embrace their talents in sports, and builds pathways from sport into artisanal skills development.",
    photos: [
      { src: `${W}/youth-sports-games.webp`, alt: "Young people in yellow headbands taking part in field games" },
      { src: `${W}/youth-sports-team.webp`, alt: "A team of young people lined up on a grass field" },
      { src: `${W}/youth-sports-community.webp`, alt: "Young people and community members gathered for a sports day" },
    ],
  },
  {
    slug: "dryland-farming-baringo",
    title: "Dryland farming and conservation agriculture",
    programme: "climate-action",
    theme: "Climate resilience",
    county: "Baringo County",
    summary:
      "Desert Pasture is promoting dryland farming in Baringo County. Women and youth groups are supported in conservation agriculture so they can grow crops amid very harsh environmental conditions, and water-for-livelihoods interventions are yielding higher impact.",
    photos: [
      { src: `${W}/dryland-farming-baringo.webp`, alt: "Women in traditional beaded collars beside thriving vegetable plots in Baringo County" },
      { src: `${W}/dryland-women-baringo.webp`, alt: "A women's group standing among crops in a dryland garden in Baringo County" },
      { src: `${W}/dryland-field-day-baringo.webp`, alt: "Community members and visitors at a conservation agriculture field day in Baringo County" },
      { src: `${W}/dryland-water-pan-baringo.webp`, alt: "A lined water pan surrounded by greenery, storing water for crops as part of water-for-livelihoods work" },
    ],
  },
  {
    slug: "national-cassava-conference",
    title: "Kenya National Cassava Conference",
    programme: "sustainable-food-systems",
    theme: "Value chains",
    year: "2023",
    summary:
      "Desert Pasture took part in the Kenya National Cassava Conference in 2023 to promote and strengthen the competitiveness of the cassava value chain in Kenya.",
    photos: [
      { src: `${W}/cassava-conference-2023.webp`, alt: "Panel on stage at the National Cassava Conference and Expo 2023" },
      { src: `${W}/cassava-conference-speaker.webp`, alt: "A speaker at the podium during the National Cassava Conference 2023" },
    ],
  },
  {
    slug: "kebs-women-in-business",
    title: "Women in Business: voluntary standards with KEBS",
    programme: "social-action",
    theme: "Women in Business",
    summary:
      "In collaboration with the Kenya Bureau of Standards (KEBS), Desert Pasture supported Women in Business through training in the implementation of voluntary standards, enabling women to participate in domestic, cross-border and export markets with agricultural products.",
    photos: [{ src: `${W}/kebs-women-in-business.webp`, alt: "Women in Business participants with KEBS facilitators at the standards training" }],
  },
];

/** Headline stats for Home and the Work in Action page (organisation-supplied figures only). */
// Organisation-wide totals across all programmes (confirmed by Desert Pasture, Dec 2026).
// The youth entrepreneurship project above keeps its own cohort figures (35 / 10+).
export const workStats: { value: string; label: string }[] = [
  { value: "535", label: "young people graduated" },
  { value: "110+", label: "graduates into placements" },
  { value: "17", label: "initiatives featured" },
  { value: "47", label: "counties in our national mandate" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
