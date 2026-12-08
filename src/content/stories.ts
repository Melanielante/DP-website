// Stories & news.
// Intentionally empty: the Strategic Plan contains no real stories, and the plan requires that
// published stories be accurate, verified and use images only with informed consent (13.3, 13.11).
// Add real items here as they are gathered — the Stories page shows a "coming soon" state until then.

import type { ProgrammeSlug } from "./programmes";

export type Story = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2027-03-15"
  excerpt: string;
  programme?: ProgrammeSlug;
  image?: { src: string; alt: string };
  /** Must be true before any story with identifiable people is published. */
  consentConfirmed: boolean;
  body: string[]; // paragraphs
};

export const stories: Story[] = [];

/** Only stories with confirmed consent are ever shown. */
export const publishedStories = stories
  .filter((s) => s.consentConfirmed)
  .sort((a, b) => b.date.localeCompare(a.date));
