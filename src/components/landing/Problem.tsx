import { FLAVOURS } from "@/lib/flavours";

import { Eyebrow } from "./Brand";

export function Problem() {
  const can = FLAVOURS[3];
  return (
    <section className="surface-cream relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-36">
        <div className="reveal lg:col-span-7">
          <Eyebrow>The opportunity</Eyebrow>
          <h2 className="headline mt-6 text-[clamp(3.25rem,9vw,8rem)]">
            You shouldn't have to <span className="text-primary">choose.</span>
          </h2>
          <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            <p>
              Your daily nutrition and the energy and focus you want shouldn't have to come from
              separate routines.
            </p>
            <p className="font-semibold text-foreground">
              FORGED is being developed to bring these needs together in one convenient drink.
            </p>
          </div>
        </div>

        <div className="reveal relative flex items-center justify-center lg:col-span-5">
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[78%] max-w-sm rounded-full border border-border"
          />
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[56%] max-w-[17rem] rounded-full bg-primary"
          />
          <img
            src={can.cans.black}
            alt="FORGED can concept, black colourway"
            width={349}
            height={919}
            loading="lazy"
            className="relative h-auto w-[42%] max-w-[190px] rotate-[7deg] drop-shadow-[0_30px_30px_rgb(0_0_0/0.35)]"
          />
        </div>
      </div>

      <div className="border-t border-border">
        <dl className="reveal mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-4 gap-y-6 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div>
            <dt className="eyebrow text-muted-foreground">Need 01</dt>
            <dd className="headline mt-2 text-2xl sm:text-4xl">Daily nutrition</dd>
          </div>
          <span aria-hidden="true" className="headline text-4xl text-primary sm:text-6xl">
            +
          </span>
          <div>
            <dt className="eyebrow text-muted-foreground">Need 02</dt>
            <dd className="headline mt-2 text-2xl sm:text-4xl">Energy &amp; focus</dd>
          </div>
          <span
            aria-hidden="true"
            className="headline hidden text-6xl text-primary lg:block"
          >
            =
          </span>
          <div className="col-span-3 border-t border-border pt-6 lg:col-span-1 lg:border-0 lg:pt-0">
            <dt className="eyebrow text-primary">FORGED</dt>
            <dd className="headline mt-2 text-2xl sm:text-4xl">One convenient drink</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
