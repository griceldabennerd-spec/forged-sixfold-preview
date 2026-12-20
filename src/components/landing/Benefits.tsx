import { Crosshair, ShieldCheck, Zap } from "lucide-react";

import { Eyebrow } from "./Brand";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Daily Nutrition",
    copy: "Essential vitamins and minerals designed to support your body's daily nutritional needs.",
  },
  {
    icon: Zap,
    title: "Energy",
    copy: "Functional energy support to help you take on your day.",
  },
  {
    icon: Crosshair,
    title: "Focus",
    copy: "Functional ingredients intended to support focus and concentration.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="reveal max-w-4xl">
          <Eyebrow>What it brings together</Eyebrow>
          <h2 className="headline mt-6 text-[clamp(2.75rem,7vw,6rem)]">
            One drink. A more intentional daily routine.
          </h2>
        </div>

        <ol className="mt-16 grid gap-px bg-border lg:mt-24 lg:grid-cols-3">
          {BENEFITS.map((benefit, i) => (
            <li
              key={benefit.title}
              className="reveal group relative bg-background p-8 transition-colors duration-500 hover:bg-card sm:p-10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <benefit.icon aria-hidden="true" className="size-9 text-primary" strokeWidth={1.5} />
                <span aria-hidden="true" className="headline text-6xl text-foreground/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="headline mt-14 text-4xl sm:text-5xl">{benefit.title}</h3>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                {benefit.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
