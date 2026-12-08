import { budgetAllocation } from "@/content/strategy";

// Range bars: each bar spans the indicative min–max share of annual budget.
// Palette validated with the dataviz validator: #009193 (teal-bright) + #E97132 (orange) on white —
// all checks pass; orange is <3:1 vs surface, so every bar carries a visible text label and a table view exists.

const MAX = 40; // axis max (%)
const ticks = [0, 10, 20, 30, 40];
const seriesColor = { programme: "#009193", support: "#E97132" } as const;
const seriesLabel = { programme: "Programme areas", support: "Institutional, support & reserves" } as const;

export default function BudgetRangeChart() {
  return (
    <figure>
      {/* Legend: always present for 2 series */}
      <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
        {(Object.keys(seriesColor) as (keyof typeof seriesColor)[]).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className="inline-block h-3 w-5 rounded-sm" style={{ background: seriesColor[k] }} aria-hidden />
            {seriesLabel[k]}
          </li>
        ))}
      </ul>

      {/* Mobile: label above a full-width bar. sm+: label column beside the plot. */}
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[minmax(0,17rem)_1fr]">
        {budgetAllocation.map((row) => {
          const [lo, hi] = row.range;
          const left = (lo / MAX) * 100;
          const width = ((hi - lo) / MAX) * 100;
          const label = `${lo}–${hi}%`;
          return (
            <div key={row.category} className="contents">
              <div className="flex items-center pt-3 text-sm leading-snug text-ink sm:py-3 sm:text-base">{row.category}</div>
              {/* pr-16 reserves room so tip labels never wrap or clip */}
              <div className="pt-1.5 pb-3 pr-16 sm:py-3">
              <div className="relative flex h-full items-center">
                {/* hairline gridlines */}
                {ticks.map((t) => (
                  <span key={t} className="absolute -inset-y-3 w-px bg-line" style={{ left: `${(t / MAX) * 100}%` }} aria-hidden />
                ))}
                <div
                  tabIndex={0}
                  className="group relative h-5 rounded outline-offset-2"
                  style={{ marginLeft: `${left}%`, width: `max(${width}%, 0.5rem)`, background: seriesColor[row.type] }}
                  aria-label={`${row.category}: ${label} of annual budget`}
                >
                  {/* tooltip on hover/focus */}
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg bg-ink px-3 py-2 text-xs whitespace-nowrap text-white shadow-lg group-hover:block group-focus:block">
                    {row.category}: <strong>{label}</strong>
                  </span>
                </div>
                {/* direct value label at the bar tip */}
                <span className="relative ml-2 text-sm font-bold whitespace-nowrap text-ink">{label}</span>
              </div>
              </div>
            </div>
          );
        })}
        {/* x-axis */}
        <div className="hidden sm:block" />
        <div className="pr-16">
          <div className="relative mt-1 h-5 text-xs text-ink-soft">
            {ticks.map((t) => (
              <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / MAX) * 100}%` }}>
                {t}%
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-ink-soft">Indicative share of annual budget (%)</figcaption>

      {/* Table view for screen readers, print and colour-independent reading */}
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-bold text-teal">View as table</summary>
        <table className="mt-3 w-full max-w-xl border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="py-2 pr-4">Budget category</th>
              <th className="py-2 pr-4">Type</th>
              <th className="py-2">Indicative allocation</th>
            </tr>
          </thead>
          <tbody>
            {budgetAllocation.map((r) => (
              <tr key={r.category} className="border-b border-line/60">
                <td className="py-2 pr-4">{r.category}</td>
                <td className="py-2 pr-4">{r.type === "programme" ? "Programme" : "Support"}</td>
                <td className="py-2">{r.range[0]}–{r.range[1]}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
