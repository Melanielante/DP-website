import type { MetadataRoute } from "next";
import { programmes } from "@/content/programmes";
import { publishedStories } from "@/content/stories";
import { site } from "@/lib/site";

// Built from the content files, so new programmes and articles are included automatically.
// lastModified is omitted on purpose (optional; avoids time-based values with cacheComponents).
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });

  return [
    page("", 1, "weekly"),
    page("/about", 0.8),
    page("/about/governance", 0.6),
    page("/programmes", 0.9),
    ...programmes.map((p) => page(`/programmes/${p.slug}`, 0.8)),
    page("/our-work", 0.9, "weekly"),
    page("/impact", 0.7),
    page("/resources", 0.7, "weekly"),
    ...publishedStories.map((s) => page(`/resources/${s.slug}`, 0.5)),
    page("/partnerships", 0.8),
    page("/donate", 0.9),
    page("/contact", 0.7),
    page("/feedback", 0.4, "yearly"),
    page("/privacy", 0.2, "yearly"),
  ];
}
