import { GraduationCap, HandCoins, Handshake, Scale } from "lucide-react";

import { PILLARS, PILLAR_SHARE_PERCENT, PROFIT_SHARE_PERCENT } from "@/lib/formula";

import { Eyebrow } from "./Brand";

const ICONS = [Handshake, GraduationCap, Scale, HandCoins];

export function Purpose() {
  return (
    <section id="purpose" className="relative isolate overflow-hidden border-t border-border bg-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[15%] top-[10%] -z-10 aspect-square w-[55%] rounded-full bg-primary/15 blur-[140px]"
      />
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="reveal">
          <Eyebrow>Our purpose</Eyebrow>
          <h2 className="headline mt-6 max-w-5xl text-[clamp(2.75rem,7.5vw,6.5rem)]">
            More than nutrition. <span className="text-primary">A purpose beyond ourselves.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground sm:text-xl lg:col-span-7">
            <p>
              FORGED exists for more than what we put into our bodies. Our purpose is the
              advancement of humanity.
            </p>
            <p>
              We believe in a future where people are more united, better educated, treated with
              equal dignity and opportunity, and able to live free from extreme poverty.
            </p>
            <p className="font-semibold text-foreground">
              Nutrition is what FORGED offers. Advancing humanity is what FORGED stands for.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-l-4 border-primary pl-6 sm:pl-8">
              <p className="headline text-[clamp(6rem,16vw,11rem)] leading-[0.8] text-primary">
                {PROFIT_SHARE_PERCENT}%
              </p>
              <p className="headline mt-5 text-3xl sm:text-4xl">Of annual net profits</p>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
                Our commitment: dedicated equally across four pillars, {PILLAR_SHARE_PERCENT}% to
                each.
              </p>
            </div>
          </div>
        </div>

        <ol className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => {
            const Icon = ICONS[i] ?? Handshake;
            return (
              <li
                key={pillar.name}
                className="reveal group relative flex flex-col bg-background p-8 transition-colors duration-500 hover:bg-secondary sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <Icon aria-hidden="true" className="size-9 text-primary" strokeWidth={1.5} />
                  <p className="headline text-5xl">
                    {PILLAR_SHARE_PERCENT}%
                    <span className="sr-only"> of annual net profits</span>
                  </p>
                </div>
                <h3 className="headline mt-12 text-3xl sm:text-4xl">{pillar.name}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {pillar.copy}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
