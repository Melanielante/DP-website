"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import FadeImage from "@/components/ui/FadeImage";
import { ArrowRightIcon, FileIcon, SearchIcon } from "@/components/ui/Icons";

export type ResourceItem = {
  id: string;
  title: string;
  text: string;
  category: string;
  tag: string;
  href: string;
  cta: string;
  image?: { src: string; alt: string };
};

const CATEGORIES = [
  "All resources",
  "Strategic plans",
  "Annual reports",
  "Programme reports",
  "Publications",
  "Policy documents",
  "News & updates",
];

/** Search + filters only appear once there's enough to search through. */
const SEARCH_THRESHOLD = 6;

/** Filterable resource grid (design "resource library"). */
export default function ResourceLibrary({ items }: { items: ResourceItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const showTools = items.length >= SEARCH_THRESHOLD;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (r) =>
        (category === CATEGORIES[0] || r.category === category) &&
        (!q || `${r.title} ${r.text} ${r.tag}`.toLowerCase().includes(q)),
    );
  }, [items, query, category]);

  // Only offer categories that actually contain something.
  const usedCategories = CATEGORIES.filter((c) => c === CATEGORIES[0] || items.some((r) => r.category === c));

  return (
    <div>
      {showTools && (
        <>
          <label className="flex max-w-[520px] items-center gap-2.5 rounded-xl border border-teal/40 bg-white px-3 text-teal-dark">
            <SearchIcon className="size-5" />
            <span className="sr-only">Search resources</span>
            <input
              type="search"
              placeholder="Search resources…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-h-[46px] min-w-0 flex-1 bg-transparent focus:outline-none"
            />
          </label>
          <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Filter resources">
            {usedCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
                className={`min-h-11 rounded-full border px-3.5 text-sm font-bold transition-colors ${
                  c === category ? "border-teal bg-teal text-white" : "border-teal/40 text-teal-dark hover:bg-teal-tint"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mb-5 text-sm text-ink-soft" aria-live="polite">
            {results.length} {results.length === 1 ? "resource" : "resources"}
          </p>
        </>
      )}

      <div className="float-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
        {results.map((r) => (
          <Link key={r.id} href={r.href} className="group lift card flex flex-col p-5 md:p-6">
            {r.image ? (
              <div className="relative mb-3.5 aspect-[1.9] overflow-hidden rounded-xl bg-[#dce8dc]">
                <FadeImage src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.045]" />
              </div>
            ) : (
              <div className="mb-3.5 grid aspect-[1.9] place-items-center rounded-xl bg-teal-tint text-teal">
                <FileIcon className="size-14" />
              </div>
            )}
            <span className="tag self-start">{r.tag}</span>
            <h3 className="mt-3 mb-2">{r.title}</h3>
            <p className="mb-4 text-ink-soft">{r.text}</p>
            <span className="text-link mt-auto">
              {r.cta}
              <ArrowRightIcon className="size-[18px] transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      {results.length === 0 && (
        <div className="mt-6 rounded-2xl bg-teal-tint p-5 text-teal-dark">
          <p>No matching resources. Try another search or category.</p>
          <button type="button" className="btn-outline mt-4" onClick={() => { setQuery(""); setCategory(CATEGORIES[0]); }}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
