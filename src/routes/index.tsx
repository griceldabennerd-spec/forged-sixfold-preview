import { createFileRoute } from "@tanstack/react-router";

import { Benefits } from "@/components/landing/Benefits";
import { Components } from "@/components/landing/Components";
import { EarlyAccess } from "@/components/landing/EarlyAccess";
import { Flavours } from "@/components/landing/Flavours";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Purpose } from "@/components/landing/Purpose";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteNav } from "@/components/landing/SiteNav";
import { Story } from "@/components/landing/Story";

const TITLE = "FORGED — Daily Nutrition Meets Energy and Focus | Get Early Access";
const DESCRIPTION =
  "FORGED is performance-driven daily nutrition for the ambitious: a drink in development that brings daily nutrition, energy and focus together. Join the early-access list.";

// No og:image here: the product images are served from relative asset URLs,
// so hosting supplies the social preview instead.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Problem />
        <Benefits />
        <Components />
        <Flavours />
        <Story />
        <Purpose />
        <EarlyAccess />
      </main>
      <SiteFooter />
    </>
  );
}
