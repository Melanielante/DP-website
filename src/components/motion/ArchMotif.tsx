// Decorative line-art version of the logo mark: a teal arch over two orange swooshes.
// Draws itself in on load. Purely decorative (aria-hidden).

type Props = {
  className?: string;
  /** Colour scheme: "brand" (teal + orange) or "light" (white, for dark backgrounds). */
  tone?: "brand" | "light";
  animate?: boolean;
};

export default function ArchMotif({ className = "", tone = "brand", animate = true }: Props) {
  const arch = tone === "light" ? "#ffffff" : "#056060";
  const band = tone === "light" ? "#ffffff" : "#E97132";
  const draw = animate ? "animate-draw" : "";
  const common = {
    fill: "none",
    strokeLinecap: "round" as const,
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: animate ? 1 : 0,
  };
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true" focusable="false" className={className}>
      <path d="M60 238 C 60 40, 340 40, 340 238" stroke={arch} strokeWidth={30} {...common} className={draw} />
      <path
        d="M18 178 Q 200 104 382 178"
        stroke={band}
        strokeWidth={14}
        {...common}
        className={draw}
        style={{ animationDelay: "0.35s" }}
      />
      <path
        d="M30 222 Q 200 148 370 222"
        stroke={band}
        strokeWidth={22}
        {...common}
        className={draw}
        style={{ animationDelay: "0.6s" }}
      />
    </svg>
  );
}
