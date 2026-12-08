import { CheckIcon } from "@/components/ui/Icons";

/** Bulleted list with brand check marks. */
export default function CheckList({
  items,
  tone = "teal",
  className = "",
}: {
  items: string[];
  tone?: "teal" | "orange";
  className?: string;
}) {
  const icon = tone === "orange" ? "bg-orange-tint text-orange-deep" : "bg-teal-tint text-teal";
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-pill ${icon}`}>
            <CheckIcon className="size-4" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
