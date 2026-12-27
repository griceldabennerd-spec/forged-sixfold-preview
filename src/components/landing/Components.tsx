import { Leaf, ShieldCheck, Sprout, Wheat, Zap } from "lucide-react";

import { COMPONENTS, EXTRAS } from "@/lib/formula";

import { Eyebrow } from "./Brand";

const ICONS = { vitamins: ShieldCheck, energy: Zap, greens: Leaf };
const EXTRA_ICONS = { fibre: Wheat, adaptogens: Sprout };

export function Components() {
  return (
    <section id="inside" className="surface-cream relative">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>What we're building it around</Eyebrow>
            <h2 className="headline mt-6 text-[clamp(2.75rem,7vw,6rem)]">
              Three parts. <span className="text-primary">One formula in the making.</span>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-4">
            A look at the components we're developing FORGED around, and how far along each one
            is.
          </p>
        </div>

        <ol className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3">
          {COMPONENTS.map((part, i) => {
            const Icon = ICONS[part.id];
            return (
              <li
                key={part.id}
                className="surface-dark reveal group flex flex-col overflow-hidden shadow-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={part.image}
                    alt={part.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="headline absolute right-5 top-4 text-5xl text-foreground/25"
                  >
                    0{i + 1}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-7 pt-14 sm:p-9 sm:pt-14">
                  <span className="absolute left-7 top-0 flex size-14 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground sm:left-9">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
                  </span>
                  <p className="eyebrow inline-flex items-center gap-2.5 self-start border border-border px-3 py-1.5 text-[0.6875rem] text-foreground">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                    {part.status}
                  </p>
                  <h3 className="headline mt-6 text-4xl sm:text-[2.75rem]">{part.title}</h3>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                    {part.copy}
                  </p>

                  {part.highlights.length > 0 && (
                    <dl className="mt-auto grid grid-cols-2 gap-6 pt-8">
                      {part.highlights.map((h) => (
                        <div key={h.label} className="flex flex-col-reverse border-t border-border pt-5">
                          <dt className="eyebrow mt-2 text-muted-foreground">{h.label}</dt>
                          <dd className="headline text-7xl text-primary">{h.figure}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {part.items.length > 0 && (
                    <ul className="mt-auto pt-8">
                      {part.items.map((item) => (
                        <li
                          key={item}
                          className="headline flex items-baseline justify-between gap-4 border-t border-border py-3.5 text-2xl"
                        >
                          {item}
                          <span aria-hidden="true" className="size-1.5 shrink-0 bg-primary" />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 lg:mt-20">
          <p className="eyebrow reveal flex items-center gap-3 text-muted-foreground">
            <span aria-hidden="true" className="h-px w-10 bg-border" />
            Also in development
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {EXTRAS.map((extra) => {
              const Icon = EXTRA_ICONS[extra.id];
              return (
                <li
                  key={extra.id}
                  className="surface-dark reveal flex gap-5 p-7 shadow-2xl sm:gap-7 sm:p-9"
                >
                  <span className="flex size-14 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow inline-flex items-center gap-2.5 border border-border px-3 py-1.5 text-[0.6875rem] text-foreground">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                      {extra.status}
                    </p>
                    <h3 className="headline mt-5 text-3xl sm:text-4xl">{extra.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {extra.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="reveal mt-12 max-w-3xl border-l-2 border-primary pl-5 text-sm leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">The formula is still in development.</strong>{" "}
          Nothing shown here is a confirmed final inclusion. The vitamin and mineral counts reflect
          our current working formula; caffeine, L-theanine and prebiotic fibre are proposed; and the
          greens and adaptogens are under investigation. Ingredients and amounts may change before launch.
        </p>
      </div>
    </section>
  );
}
