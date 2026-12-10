"use client";

import { useState } from "react";
import NamedIcon from "@/components/design/NamedIcon";
import { SproutIcon } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import { approaches } from "@/content/organisation";

// Node positions around the orbit: top, right, bottom, left (design).
const nodePos = ["top-[1%] left-1/2 -translate-x-1/2", "top-1/2 right-[1%] -translate-y-1/2", "bottom-[1%] left-1/2 -translate-x-1/2", "top-1/2 left-[1%] -translate-y-1/2"];

/** "How we work" accordion with the "Community at the centre" orbit diagram (design). */
export default function Approach() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="section bg-white" id="approach">
      <div className="container-site grid items-center gap-[clamp(24px,6vw,90px)] md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="How we work" title="Real Transformation" highlight="Takes All of Us." />
          <div className="mt-7">
            {approaches.map((a, i) => {
              const open = i === selected;
              return (
                <div key={a.title} className="border-b border-teal/20">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`approach-${i}`}
                    onClick={() => setSelected(open ? -1 : i)}
                    className="flex min-h-[54px] w-full items-center gap-3 text-left font-extrabold text-teal-dark"
                  >
                    <NamedIcon name={a.icon} className="size-[22px] flex-none" />
                    <span>{a.title}</span>
                    <span aria-hidden className="ml-auto text-lg">{open ? "−" : "+"}</span>
                  </button>
                  <div
                    id={`approach-${i}`}
                    hidden={!open}
                    className="pr-3.5 pb-4 pl-[34px] text-ink-soft"
                  >
                    {a.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Orbit diagram — decorative; the accordion carries the content */}
        <div className="relative mx-auto my-4 grid aspect-square w-[min(82%,350px)] place-items-center" aria-hidden>
          <div className="absolute inset-[9%] rounded-full border-2 border-dashed border-teal-bright bg-sage" />
          <div className="relative grid aspect-square w-[55%] content-center justify-items-center gap-3 rounded-full bg-teal text-center font-extrabold text-white shadow-float-lg">
            <SproutIcon className="size-12" />
            <span>
              Community
              <br />
              at the centre
            </span>
          </div>
          {approaches.map((a, i) => (
            <div
              key={a.title}
              className={`absolute grid size-[55px] place-items-center rounded-full transition-[background-color,scale] duration-200 ${nodePos[i]} ${
                i === selected ? "scale-[1.12] bg-orange text-button-ink" : "bg-[#dfefe2] text-teal-dark"
              }`}
            >
              <NamedIcon name={a.icon} className="size-[27px]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
