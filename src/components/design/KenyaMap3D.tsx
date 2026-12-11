"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon, CloseIcon, PinIcon } from "@/components/ui/Icons";
import { featuredCountyTotal } from "@/content/footprint";
import { presenceDots } from "@/content/kenyaPresence";
import { counties, KENYA_VIEWBOX, type County } from "@/content/kenyaCounties";
import { regionCounts, regionOf, regions } from "@/content/kenyaRegions";
import { projects, type Project } from "@/content/projects";

/*
 * Interactive 3D footprint map (inspired by the client's reference):
 * - Kenya tilted in perspective on a dark grid; counties shaded by former province with a terrain texture.
 * - Hover lifts the county out of the map (extruded side wall + drop shadow) with a floating info card.
 * - Click (or choose from the dropdown) zooms into the county and opens a side panel with any projects there.
 * - Counties named in the organisation's project descriptions carry pulsing orange pins.
 * Accessible: dropdown + text list cover every county; Escape returns to the national view.
 */

const [, , VB_W, VB_H] = KENYA_VIEWBOX.split(" ").map(Number);
const LIFT = 9; // extrusion height in map units
const DEPTH_LAYERS = Array.from({ length: LIFT }, (_, i) => i + 1);
const allCountiesD = counties.map((c) => c.d).join("");

// Counties with featured projects (from content/projects.ts "county" field, e.g. "Migori County").
function projectsByCounty() {
  const map = new Map<string, Project[]>();
  for (const p of projects) {
    if (!p.county) continue;
    const name = p.county.replace(/ County$/, "");
    map.set(name, [...(map.get(name) ?? []), p]);
  }
  return map;
}

type Hover = { iso: string; x: number; y: number } | null;

export default function KenyaMap3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef(new Map<string, SVGPathElement>());
  const [anim, setAnim] = useState<"static" | "armed" | "in">("static");
  const [hover, setHover] = useState<Hover>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState({ tx: 0, ty: 0, s: 1 });

  const work = useMemo(() => projectsByCounty(), []);
  const byIso = useMemo(() => new Map(counties.map((c) => [c.iso, c])), []);
  const sorted = useMemo(() => [...counties].sort((a, b) => a.name.localeCompare(b.name)), []);
  const delays = useMemo(() => {
    const xs = counties.map((c) => c.cx);
    const min = Math.min(...xs);
    const max = Math.max(...xs);
    return new Map(counties.map((c) => [c.iso, Math.round(((c.cx - min) / (max - min)) * 1300)]));
  }, []);

  // Play the draw-in wave when the map scrolls into view (skipped for reduced motion / no JS).
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raf = requestAnimationFrame(() => setAnim("armed"));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAnim("in");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const select = useCallback((iso: string | null) => {
    setSelected(iso);
    setHover(null);
    const path = iso ? pathRefs.current.get(iso) : null;
    if (!path) {
      setZoom({ tx: 0, ty: 0, s: 1 });
      return;
    }
    const b = path.getBBox();
    const s = Math.min(2.6, 0.42 * Math.min(VB_W / b.width, VB_H / b.height));
    setZoom({ tx: VB_W * 0.4 - (b.x + b.width / 2) * s, ty: VB_H * 0.42 - (b.y + b.height / 2) * s, s });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") select(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [select]);

  const onMove = (e: React.MouseEvent, iso: string) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (!box) return;
    setHover({ iso, x: e.clientX - box.left, y: e.clientY - box.top });
  };

  const lifted = selected ?? hover?.iso ?? null;
  const liftedCounty = lifted ? byIso.get(lifted) : undefined;
  const hoverCounty = hover && !selected ? byIso.get(hover.iso) : undefined;
  const selectedCounty = selected ? byIso.get(selected) : undefined;
  const workCounties = counties.filter((c) => work.has(c.name));

  return (
    <div
      ref={wrapRef}
      className={`kenya-3d county-map relative isolate overflow-hidden rounded-[28px] bg-[#062f2c] text-white shadow-float-lg ${
        anim === "armed" ? "is-armed" : ""
      } ${anim === "in" ? "is-in" : ""}`}
    >
      {/* Grid + glow backdrop */}
      <div aria-hidden className="kenya-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute top-1/3 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-teal opacity-40 blur-3xl" />

      <div className="grid lg:min-h-[640px] lg:grid-cols-[300px_1fr]">
        {/* Overlay panel: national footprint */}
        <div className="relative z-10 flex flex-col gap-5 p-6 md:p-8">
          <div>
            <span className="text-xs font-extrabold tracking-[0.14em] text-peach uppercase">National footprint</span>
            <p className="mt-2 font-display text-6xl leading-none font-extrabold tracking-[-0.05em]">47</p>
            <p className="mt-1 text-white/80">counties in our national mandate</p>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/12">
              <dt className="text-white/70">Regions</dt>
              <dd className="font-display text-2xl font-extrabold">{regions.length}</dd>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/12">
              <dt className="text-white/70">Featured project counties</dt>
              <dd className="font-display text-2xl font-extrabold text-peach">{featuredCountyTotal}</dd>
            </div>
          </dl>

          <label className="block text-sm">
            <span className="font-bold text-white/85">Explore a county</span>
            <select
              value={selected ?? ""}
              onChange={(e) => select(e.target.value || null)}
              className="mt-1.5 block min-h-11 w-full rounded-xl border border-white/20 bg-white/10 px-3 text-white focus:ring-2 focus:ring-peach focus:outline-none [&>option]:text-ink"
            >
              <option value="">All of Kenya</option>
              {sorted.map((c) => (
                <option key={c.iso} value={c.iso}>
                  {c.name}
                  {work.has(c.name) ? " ★" : ""}
                </option>
              ))}
            </select>
          </label>

          <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-white/80" aria-label="Map legend: regions">
            {regions.map((r) => (
              <li key={r.name} className="flex items-center gap-2 whitespace-nowrap">
                <span className="size-3 flex-none rounded-sm ring-1 ring-white/30" style={{ background: r.color }} aria-hidden />
                {r.name} <span className="text-white/50">({regionCounts[r.name]})</span>
              </li>
            ))}
            <li className="col-span-2 mt-1 flex items-center gap-2">
              <span className="size-2.5 flex-none rounded-full bg-cream ring-2 ring-teal-dark" aria-hidden /> Our presence
            </li>
            <li className="col-span-2 flex items-center gap-2">
              <span className="size-3 flex-none rounded-full bg-orange ring-2 ring-orange/40" aria-hidden /> Featured project
            </li>
          </ul>
        </div>

        {/* 3D stage */}
        <div className="relative min-h-[420px] md:min-h-[560px]" onMouseLeave={() => setHover(null)}>
          <div className="kenya-stage absolute inset-0 flex items-center justify-center p-4">
            <svg
              viewBox={KENYA_VIEWBOX}
              className="kenya-tilt h-[94%] w-auto max-w-full overflow-visible"
              role="img"
              aria-label={`Map of Kenya's 47 counties shaded by region. Counties with featured projects: ${workCounties.map((c) => c.name).join(", ")}.`}
            >
              <defs>
                {/* Terrain texture: a pre-rendered tile (cheap to paint, unlike a live SVG noise filter,
                    which re-computes on every animation frame and pegs the CPU) */}
                <pattern id="terrain-pat" patternUnits="userSpaceOnUse" width="72" height="72">
                  <image href="/images/map/terrain.png" width="72" height="72" />
                </pattern>
                <filter id="lift-shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
              </defs>

              <g
                className="kenya-zoom"
                style={{ transform: `translate(${zoom.tx}px, ${zoom.ty}px) scale(${zoom.s})` }}
              >
                {/* Base map */}
                <g>
                  {counties.map((c) => {
                    const r = regionOf(c.name);
                    const dim = selected && selected !== c.iso;
                    return (
                      <path
                        key={c.iso}
                        ref={(el) => {
                          if (el) pathRefs.current.set(c.iso, el);
                        }}
                        d={c.d}
                        pathLength={1}
                        className={`county kenya-county ${dim ? "is-dim" : ""}`}
                        style={{ fill: r.color, "--d": `${delays.get(c.iso)}ms` } as React.CSSProperties}
                        onMouseMove={(e) => onMove(e, c.iso)}
                        onClick={() => select(selected === c.iso ? null : c.iso)}
                      />
                    );
                  })}
                </g>
                <path d={allCountiesD} fill="url(#terrain-pat)" pointerEvents="none" aria-hidden className="kenya-texture" />

                {/* Lifted county: shadow, extruded side wall, raised top face */}
                {liftedCounty && <LiftedCounty key={liftedCounty.iso} county={liftedCounty} />}

                {/* Presence dots (1–3 per county, inside its outline); they rise with a lifted county */}
                <g aria-hidden pointerEvents="none" className="kenya-presence">
                  {counties.map((c) =>
                    (presenceDots[c.iso] ?? []).map(([x, y], j) => (
                      <circle
                        key={`${c.iso}-${j}`}
                        cx={x}
                        cy={y - (lifted === c.iso ? LIFT : 0)}
                        r="2.8"
                        fill="#fff9ef"
                        stroke="#004c48"
                        strokeWidth="1.1"
                        opacity={selected && selected !== c.iso ? 0.35 : 0.95}
                      />
                    )),
                  )}
                </g>

                {/* Project pins: pointer-events none so hovering a pin still lifts/selects its county */}
                <g aria-hidden pointerEvents="none">
                  {workCounties.map((c, i) => (
                    <g
                      key={c.iso}
                      transform={`translate(${c.cx} ${c.cy - (lifted === c.iso ? LIFT : 0)})`}
                      className="county-pin"
                      style={{ "--d": `${1500 + i * 150}ms` } as React.CSSProperties}
                    >
                      <circle r="10" className="county-pin-pulse" />
                      <circle r="5" fill="#ed7539" stroke="#fff" strokeWidth="1.8" />
                    </g>
                  ))}
                </g>
              </g>
            </svg>
          </div>

          {/* Hover card */}
          {hoverCounty && hover && (
            <div
              role="presentation"
              className="pointer-events-none absolute z-20 w-64 -translate-x-1/2 -translate-y-[calc(100%+16px)] rounded-2xl bg-white p-4 text-ink shadow-lift"
              style={{ left: hover.x, top: hover.y }}
            >
              <span className="text-xs font-extrabold tracking-[0.1em] text-ink-soft uppercase">{regionOf(hoverCounty.name).name}</span>
              <strong className="mt-0.5 block font-display text-xl font-extrabold tracking-[-0.03em] text-teal-dark">
                {hoverCounty.name}
              </strong>
              {work.has(hoverCounty.name) ? (
                <p className="mt-1.5 text-sm">
                  <span className="font-bold text-orange-deep">Our work here:</span>{" "}
                  {work.get(hoverCounty.name)!.map((p) => p.title).join(", ")}
                </p>
              ) : (
                <p className="mt-1.5 text-sm text-ink-soft">Within our national mandate</p>
              )}
              <span className="mt-3 block rounded-lg bg-orange px-3 py-1.5 text-center text-xs font-extrabold text-button-ink">
                Click to explore
              </span>
            </div>
          )}

          {/* Selected county panel */}
          {selectedCounty && (
            <aside
              aria-live="polite"
              className="animate-enter absolute inset-x-3 bottom-3 z-20 max-h-[85%] overflow-y-auto rounded-2xl bg-white p-5 text-ink shadow-lift md:inset-x-auto md:top-6 md:right-6 md:bottom-auto md:w-[320px] [animation-duration:400ms]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold tracking-[0.1em] text-ink-soft uppercase">
                    {regionOf(selectedCounty.name).name} region
                  </span>
                  <h3 className="mt-0.5 text-2xl">{selectedCounty.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => select(null)}
                  aria-label="Back to all of Kenya"
                  className="grid size-9 flex-none place-items-center rounded-full bg-sage text-teal-dark hover:bg-teal-tint"
                >
                  <CloseIcon className="size-4" />
                </button>
              </div>

              {work.has(selectedCounty.name) ? (
                <ul className="mt-4 space-y-3">
                  {work.get(selectedCounty.name)!.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/our-work#${p.slug}`} className="group flex gap-3 rounded-xl bg-sage p-2.5 hover:bg-teal-tint">
                        <span className="relative size-16 flex-none overflow-hidden rounded-lg">
                          <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes="64px" className="object-cover" />
                        </span>
                        <span>
                          <span className="block text-xs font-extrabold text-orange-deep">{p.theme}</span>
                          <span className="block leading-snug font-bold text-teal-dark">{p.title}</span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-teal">
                            See the project <ArrowRightIcon className="size-3 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-ink-soft">
                  {selectedCounty.name} is within our national mandate. County programmes will be shown here as they launch.
                </p>
              )}

              <button type="button" onClick={() => select(null)} className="btn-outline mt-4 w-full">
                <PinIcon className="size-4" /> Back to all of Kenya
              </button>
            </aside>
          )}
        </div>
      </div>

      {/* Text alternative */}
      <details className="relative z-10 border-t border-white/10 px-6 py-4 text-sm md:px-8">
        <summary className="cursor-pointer font-bold text-peach">View all 47 counties by region</summary>
        <ul className="mt-3 columns-2 gap-6 text-white/85 sm:columns-3 lg:columns-4">
          {sorted.map((c) => (
            <li key={c.iso} className="break-inside-avoid py-0.5">
              {c.name} <span className="text-white/50">· {regionOf(c.name).name}</span>
              {work.has(c.name) && <span className="ml-1 font-bold text-peach">· featured project</span>}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/** Raised copy of a county: blurred drop shadow, stacked side wall, lifted textured top. */
function LiftedCounty({ county }: { county: County }) {
  const r = regionOf(county.name);
  return (
    <g className="kenya-lifted" pointerEvents="none" aria-hidden>
      <path d={county.d} fill="#000" opacity="0.45" filter="url(#lift-shadow)" transform="translate(10 16)" />
      {DEPTH_LAYERS.map((i) => (
        <path
          key={i}
          d={county.d}
          fill={r.side}
          className="kenya-rise"
          style={{ "--o": `${-i}px` } as React.CSSProperties}
        />
      ))}
      <g className="kenya-rise kenya-top" style={{ "--o": `${-LIFT}px` } as React.CSSProperties}>
        <path d={county.d} fill={r.color} stroke="#ffffff" strokeWidth="1.2" />
        <path d={county.d} fill="url(#terrain-pat)" />
      </g>
    </g>
  );
}
