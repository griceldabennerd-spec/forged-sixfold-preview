import mountains from "@/assets/mountains-range.webp.asset.json";

import { Eyebrow, Tagline } from "./Brand";

export function Story() {
  return (
    <section id="story" className="relative isolate overflow-hidden">
      <img
        src={mountains.url}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full object-cover object-bottom opacity-60 mix-blend-lighten [mask-image:linear-gradient(to_bottom,transparent,black_60%)]"
      />
      <div className="mx-auto max-w-7xl px-5 pb-56 pt-24 sm:px-8 lg:pb-80 lg:pt-36">
        <div className="reveal">
          <Eyebrow>Our belief</Eyebrow>
          <h2 className="headline mt-6 max-w-5xl text-[clamp(3rem,8.5vw,7.5rem)]">
            Built for those who refuse to <span className="text-primary">stand still.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-xl leading-relaxed text-muted-foreground sm:text-2xl lg:col-span-6 lg:col-start-7">
            <p>Ambition is more than what you achieve. It's how you approach every day.</p>
            <p>It's discipline. It's progress. It's being intentional about your potential.</p>
            <p className="font-semibold text-foreground">
              FORGED is for those who expect more from themselves.
            </p>
            <Tagline className="pt-6 text-[clamp(2rem,5vw,3.25rem)] text-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}
