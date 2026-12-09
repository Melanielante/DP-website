import CountUp from "@/components/motion/CountUp";

type Stat ={ value: string; label: string; source?: string };

/** Row of large figures. Pass `source` to cite data (13.3.7 — evidence-based communication). */
export default function StatStrip({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  const cols =
    stats.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : stats.length === 3 ? "sm:grid-cols-3" : stats.length === 2 ? "sm:grid-cols-2" : "";
  return (
    <dl className={`grid gap-px overflow-hidden rounded-card border border-line bg-line ${cols} ${className}`}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col bg-white p-5 md:p-8">
          <dt className="order-2 mt-2 text-[0.95rem] leading-snug text-ink-soft md:text-base">{s.label}</dt>
          <dd className="order-1 text-4xl font-black tracking-tight text-teal md:text-5xl">
            <CountUp value={s.value} />
          </dd>
          {s.source && <dd className="order-3 mt-3 text-xs text-ink-soft/80">Source: {s.source}</dd>}
        </div>
      ))}
    </dl>
  );
}
