// Continuously scrolling band of words. Content is duplicated for a seamless loop;
// the copy is hidden from screen readers. Stops for reduced-motion users (global CSS rule).

export default function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-lg font-black tracking-wide uppercase md:text-xl">{item}</span>
          <span className="size-2.5 rotate-45 bg-current opacity-60" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`group overflow-hidden py-5 ${className}`}>
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
