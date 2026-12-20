import { useState } from "react";

import { FLAVOURS, type Colourway } from "@/lib/flavours";
import { cn } from "@/lib/utils";

import { Eyebrow } from "./Brand";

const COLOURWAYS: { id: Colourway; label: string }[] = [
  { id: "black", label: "Matte black" },
  { id: "cream", label: "Warm cream" },
];

export function Flavours() {
  const [colourway, setColourway] = useState<Colourway>("black");

  return (
    <section id="flavours" className="relative border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Eyebrow>The lineup</Eyebrow>
            <h2 className="headline mt-6 text-[clamp(2.75rem,7vw,6rem)]">
              Four flavours. One ambitious mindset.
            </h2>
          </div>
          <div role="group" aria-label="Can colourway" className="flex shrink-0 border border-border">
            {COLOURWAYS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={colourway === option.id}
                onClick={() => setColourway(option.id)}
                className={cn(
                  "eyebrow cursor-pointer px-5 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  colourway === option.id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 lg:mt-24 lg:grid-cols-4 lg:gap-x-6">
          {FLAVOURS.map((flavour, i) => (
            <li key={flavour.name} className="reveal group flex flex-col">
              <div className="relative flex aspect-[3/5] items-center justify-center overflow-hidden bg-background">
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-[-25%] aspect-square w-[95%] rounded-full opacity-45 blur-3xl transition-opacity duration-500 group-hover:opacity-80",
                    flavour.glow,
                  )}
                />
                <span
                  aria-hidden="true"
                  className="headline absolute left-4 top-3 text-2xl text-foreground/25"
                >
                  0{i + 1}
                </span>
                <img
                  key={colourway}
                  src={flavour.cans[colourway]}
                  alt={`FORGED ${flavour.name} can concept, ${colourway} colourway`}
                  width={340}
                  height={918}
                  loading="lazy"
                  className="rise-in relative h-[86%] w-auto drop-shadow-[0_24px_30px_rgb(0_0_0/0.6)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-2"
                />
              </div>
              <h3 className="headline mt-6 text-2xl sm:text-3xl">{flavour.name}</h3>
              <p className={cn("eyebrow mt-2 leading-relaxed", flavour.text)}>{flavour.notes}</p>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Flavours and packaging shown are concepts in development and may change before launch.
        </p>
      </div>
    </section>
  );
}
