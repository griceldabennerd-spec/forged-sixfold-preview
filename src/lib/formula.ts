import energy from "@/assets/ingredients-energy.webp";
import greens from "@/assets/ingredients-greens.webp";
import vitamins from "@/assets/ingredients-vitamins.webp";

/**
 * What the drink is being built around. The formula is still in development:
 * every entry carries a status, and none is a confirmed final inclusion.
 * Do not add quantities or health benefits here.
 */
type FormulaComponent = {
  id: "vitamins" | "energy" | "greens";
  title: string;
  status: string;
  image: string;
  alt: string;
  copy: string;
  highlights: { figure: string; label: string }[];
  items: string[];
};

export const COMPONENTS: FormulaComponent[] = [
  {
    id: "vitamins",
    title: "Vitamins & Minerals",
    status: "Current working formula",
    image: vitamins,
    alt: "Whole foods on dark slate: orange, spinach, almonds, seeds, blueberries, kiwi and sea salt",
    copy: "The foundation of FORGED: a comprehensive daily nutrition concept, built into the drink itself rather than left to a separate routine.",
    highlights: [
      { figure: "13", label: "Vitamins" },
      { figure: "8", label: "Core minerals" },
    ],
    items: [],
  },
  {
    id: "energy",
    title: "Energy & Focus",
    status: "Proposed ingredients",
    image: energy,
    alt: "Green tea leaves, loose tea and coffee beans on dark slate",
    copy: "The functional energy and focus concept that sits alongside the daily nutrition, centred on two proposed functional ingredients.",
    highlights: [],
    items: ["Caffeine", "L-theanine"],
  },
  {
    id: "greens",
    title: "Greens & Superfood Blend",
    status: "Under investigation",
    image: greens,
    alt: "Spirulina and chlorella powders with wheatgrass and barley grass on dark slate",
    copy: "A greens and superfood concept. These are the candidate ingredients currently being investigated for the blend.",
    highlights: [],
    items: ["Spirulina", "Chlorella", "Wheatgrass", "Barley grass"],
  },
];

/**
 * Smaller parts of the concept, shown briefly under the three main components.
 * Same rules: a status on each, no quantities, no health benefits, and no
 * adaptogen named until the owner chooses one.
 */
export const EXTRAS: { id: "fibre" | "adaptogens"; title: string; status: string; copy: string }[] = [
  {
    id: "fibre",
    title: "Prebiotic Fibre",
    status: "Proposed",
    copy: "A prebiotic fibre is proposed as part of the formula, sitting alongside the daily nutrition. The source and the amount are still being worked out.",
  },
  {
    id: "adaptogens",
    title: "Adaptogens",
    status: "Under investigation",
    copy: "We're also exploring whether adaptogens have a place in FORGED. No specific ingredients have been selected yet.",
  },
];

/** FORGED commits 4% of annual net profits, split equally: 1% per pillar. */
export const PROFIT_SHARE_PERCENT = 4;

export const PILLARS = [
  {
    name: "Unity",
    copy: "Building understanding and cooperation among people and cultures.",
  },
  {
    name: "Education",
    copy: "Expanding access to quality education and learning opportunities.",
  },
  {
    name: "Equality",
    copy: "Advancing equal dignity, rights and opportunities.",
  },
  {
    name: "Economic Justice",
    copy: "Addressing extreme poverty and economic inequality.",
  },
] as const;

export const PILLAR_SHARE_PERCENT = PROFIT_SHARE_PERCENT / PILLARS.length;
