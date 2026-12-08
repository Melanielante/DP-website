import { sdgs } from "@/content/strategy";

/** Compact SDG chips. Uses brand colours rather than official SDG artwork (which has usage rules). */
export default function SdgBadges({ goals }: { goals: number[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {goals.map((n) => (
        <li
          key={n}
          className="inline-flex items-center gap-2 rounded-pill border border-line bg-white py-1.5 pr-4 pl-1.5 text-sm"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-pill bg-teal text-xs font-black text-white">
            {n}
          </span>
          <span className="font-bold text-ink">{sdgs[n]}</span>
        </li>
      ))}
    </ul>
  );
}
