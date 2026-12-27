import { ArrowDown } from "lucide-react";

import mountains from "@/assets/mountains-range.webp";
import { Button } from "@/components/ui/button";
import { FLAVOURS } from "@/lib/flavours";

import { Tagline, Wordmark } from "./Brand";

// Mirrored product arrangement: outer cans sit lower and tilt outwards, inner cans sit higher.
const ARRANGEMENT = [
  "translate-y-[5%] -rotate-[5deg] [animation-delay:150ms]",
  "-translate-y-[3%] -rotate-[1.5deg] [animation-delay:300ms] z-10",
  "-translate-y-[3%] rotate-[1.5deg] [animation-delay:450ms] z-10",
  "translate-y-[5%] rotate-[5deg] [animation-delay:600ms]",
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      <img
        src={mountains}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%] w-full object-cover object-bottom opacity-45 mix-blend-lighten [mask-image:linear-gradient(to_bottom,transparent,black_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-[18%] -z-10 aspect-square w-[70%] rounded-full bg-primary/25 blur-[140px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:min-h-[min(calc(100svh-4rem),820px)] lg:grid-cols-12 lg:gap-6 lg:pb-20 lg:pt-10">
        <div className="lg:col-span-6">
          <p className="rise-in eyebrow inline-flex items-center gap-2.5 border border-border px-3.5 py-2 text-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Pre-launch · Coming soon
          </p>

          <div className="rise-in mt-8 [animation-delay:80ms]">
            <Wordmark className="block text-[clamp(3.25rem,11vw,6.5rem)]" />
            <Tagline className="mt-3 text-[clamp(1.4rem,4vw,2.25rem)]" />
          </div>

          <h1 className="rise-in headline mt-10 text-[clamp(2.6rem,6.2vw,4.75rem)] [animation-delay:160ms]">
            Everything your body needs. <span className="text-primary">The energy you want.</span>
          </h1>

          <p className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:240ms]">
            Daily nutrition meets energy and focus. Introducing a new approach to your everyday
            performance routine.
          </p>

          <div className="rise-in mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:320ms]">
            <Button asChild variant="hero" size="xl">
              <a href="#early-access">
                Get Early Access
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <p className="eyebrow text-muted-foreground">Performance-driven daily nutrition.</p>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-[2%] h-10 rounded-[50%] bg-black blur-2xl"
          />
          <ul
            aria-label="The four FORGED flavour concepts"
            className="relative flex items-end justify-center py-[6%]"
          >
            {FLAVOURS.map((flavour, i) => (
              <li
                key={flavour.name}
                className={`can-in relative -mx-[1.2%] aspect-[330/944] w-[25%] max-w-[190px] transition-transform duration-500 hover:-translate-y-[6%] ${ARRANGEMENT[i] ?? ""}`}
              >
                <img
                  src={flavour.cans.black}
                  alt={`FORGED ${flavour.name} can, black colourway concept`}
                  width={337}
                  height={946}
                  fetchPriority="high"
                  className="absolute left-0 top-0 h-full w-auto max-w-none drop-shadow-[0_30px_40px_rgb(0_0_0/0.75)]"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
