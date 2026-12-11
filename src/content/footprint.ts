// Operational footprint for the county map.
// The Strategic Plan gives a national mandate across all 47 counties with phased, needs-based expansion
// (4.10), but does not name the counties where work is active. Add them here when confirmed — the map
// highlights them automatically. Nothing is shown as "active" until it is listed here.

import type { ProgrammeSlug } from "./programmes";

export type ActiveCounty = {
  /** ISO 3166-2 code, e.g. "KE-17" (see kenyaCounties.ts for each county's code). */
  iso: string;
  programmes: ProgrammeSlug[];
  /** Optional short note shown in the tooltip, e.g. "Women in Business groups". */
  note?: string;
};

export const activeCounties: ActiveCounty[] = [];

/**
 * Number of counties with featured projects, as confirmed by Desert Pasture (Dec 2026).
 * Shown on the map panel. Only counties named in content/projects.ts get an orange project pin.
 */
export const featuredCountyTotal = 17;

/** How priority areas are chosen (plan 4.10.2), condensed. */
export const prioritisationCriteria = [
  "Poverty and economic vulnerability",
  "Food insecurity and livelihood challenges",
  "Climate vulnerability and environmental degradation",
  "Youth unemployment and skills gaps",
  "Gender and social exclusion",
  "Peace and social cohesion needs",
];
