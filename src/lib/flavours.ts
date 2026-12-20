import blackBlue from "@/assets/can-black-blue-raspberry.webp.asset.json";
import blackPeach from "@/assets/can-black-peach-mango.webp.asset.json";
import blackBerry from "@/assets/can-black-strawberry-watermelon.webp.asset.json";
import blackYuzu from "@/assets/can-black-blood-orange-yuzu.webp.asset.json";
import creamBlue from "@/assets/can-cream-blue-raspberry.webp.asset.json";
import creamPeach from "@/assets/can-cream-peach-mango.webp.asset.json";
import creamBerry from "@/assets/can-cream-strawberry-watermelon.webp.asset.json";
import creamYuzu from "@/assets/can-cream-blood-orange-yuzu.webp.asset.json";

export type Colourway = "black" | "cream";

/** The four FORGED flavour concepts. Do not add others. */
export const FLAVOURS = [
  {
    name: "Blue Raspberry",
    notes: "Bold · sweet-tart · familiar",
    glow: "bg-flavour-blue",
    text: "text-flavour-blue",
    cans: { black: blackBlue.url, cream: creamBlue.url },
  },
  {
    name: "Peach Mango",
    notes: "Juicy · smooth · tropical",
    glow: "bg-flavour-peach",
    text: "text-flavour-peach",
    cans: { black: blackPeach.url, cream: creamPeach.url },
  },
  {
    name: "Strawberry Watermelon",
    notes: "Fresh · refreshing · easy-drinking",
    glow: "bg-flavour-berry",
    text: "text-flavour-berry",
    cans: { black: blackBerry.url, cream: creamBerry.url },
  },
  {
    name: "Blood Orange Yuzu",
    notes: "Citrusy · sophisticated · distinctive",
    glow: "bg-flavour-yuzu",
    text: "text-flavour-yuzu",
    cans: { black: blackYuzu.url, cream: creamYuzu.url },
  },
] as const;

export const FLAVOUR_NAMES = FLAVOURS.map((f) => f.name);
export const UNDECIDED = "I haven't decided yet";
export const FLAVOUR_OPTIONS = [...FLAVOUR_NAMES, UNDECIDED];
