import Image from "next/image";
import { sdgs } from "@/content/strategy";

/**
 * Official UN Sustainable Development Goal icons (public/images/sdg), used for informational purposes
 * per the UN SDG guidelines: unaltered, not implying UN endorsement, with the disclaimer shown once.
 * Each icon already carries its goal number and name, so the name lives in the alt text.
 */
export default function SdgBadges({ goals, disclaimer = true }: { goals: number[]; disclaimer?: boolean }) {
  return (
    <div>
      <ul className="float-grid grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3 sm:grid-cols-[repeat(auto-fill,minmax(124px,1fr))] sm:gap-4">
        {goals.map((n) => (
          <li key={n} className="lift overflow-hidden rounded-xl shadow-float">
            <Image
              src={`/images/sdg/goal-${String(n).padStart(2, "0")}.webp`}
              alt={`Sustainable Development Goal ${n}: ${sdgs[n]}`}
              width={288}
              height={288}
              sizes="(min-width: 640px) 160px, 120px"
              className="block aspect-square w-full"
            />
          </li>
        ))}
      </ul>
      {disclaimer && (
        <p className="mt-4 text-xs text-ink-soft">
          SDG icons: United Nations. The content of this website has not been approved by the United Nations and does not
          reflect the views of the United Nations or its officials or Member States.
        </p>
      )}
    </div>
  );
}
