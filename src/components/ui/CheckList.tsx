import { CheckIcon } from "@/components/ui/Icons";

const toneClass = {
  teal: "bg-teal-tint text-teal",
  orange: "bg-orange-tint text-orange-deep",
  /** For use on solid teal/orange backgrounds */
  white: "bg-white/20 text-white",
} as const;

/** Bulleted list with brand check marks. */
export default function CheckList({
  items,
  tone = "teal",
  className = "",
}: {
  items: string[];
  tone?: keyof typeof toneClass;
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-pill ${toneClass[tone]}`}>
            <CheckIcon className="size-4" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
