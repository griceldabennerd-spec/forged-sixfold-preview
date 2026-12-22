import blackBlue from "@/assets/can-black-blue-raspberry.webp";
import blackPeach from "@/assets/can-black-peach-mango.webp";
import blackBerry from "@/assets/can-black-strawberry-watermelon.webp";
import blackYuzu from "@/assets/can-black-blood-orange-yuzu.webp";
import creamBlue from "@/assets/can-cream-blue-raspberry.webp";
import creamPeach from "@/assets/can-cream-peach-mango.webp";
import creamBerry from "@/assets/can-cream-strawberry-watermelon.webp";
import creamYuzu from "@/assets/can-cream-blood-orange-yuzu.webp";

export type Colourway = "black" | "cream";

/** The four FORGED flavour concepts. Do not add others. */
export const FLAVOURS = [
  {
    name: "Blue Raspberry",
    notes: "Bold · sweet-tart · familiar",
    glow: "bg-flavour-blue",
    text: "text-flavour-blue",
    cans: { black: blackBlue, cream: creamBlue },
  },
  {
    name: "Peach Mango",
    notes: "Juicy · smooth · tropical",
    glow: "bg-flavour-peach",
    text: "text-flavour-peach",
    cans: { black: blackPeach, cream: creamPeach },
  },
  {
    name: "Strawberry Watermelon",
    notes: "Fresh · refreshing · easy-drinking",
    glow: "bg-flavour-berry",
    text: "text-flavour-berry",
    cans: { black: blackBerry, cream: creamBerry },
  },
  {
    name: "Blood Orange Yuzu",
    notes: "Citrusy · sophisticated · distinctive",
    glow: "bg-flavour-yuzu",
    text: "text-flavour-yuzu",
    cans: { black: blackYuzu, cream: creamYuzu },
  },
] as const;

export const FLAVOUR_NAMES = FLAVOURS.map((f) => f.name);
export const UNDECIDED = "I haven't decided yet";
export const FLAVOUR_OPTIONS = [...FLAVOUR_NAMES, UNDECIDED];
