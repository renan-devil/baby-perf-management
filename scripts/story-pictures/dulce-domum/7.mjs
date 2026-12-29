import { PAL, hatch } from "../lib.mjs";
import {
  biscuitBox,
  cheese,
  compose,
  dot,
  fireplace,
  merge,
  mole,
  moleRoom,
  moleScarf,
  place,
  rat,
  sardineTin,
  table,
} from "./characters.mjs";

// Dulce Domum, 7: hooray! At the very back of a cupboard they have found supper: a tin of sardines,
// a box of biscuits and a little piece of cheese. The Mole and the Rat sit down at the little table
// by the fire, the open tin and the biscuit box between them, and the Rat takes a biscuit (crunch).
const MT = "translate(116 222) scale(1.9)";
const RT = "translate(298 224) scale(1.6)";

// the Rat's right paw lifting a biscuit to his mouth, the left one resting on the table
const ratArms = [
  [
    [-14, -55, 6.5],
    [-22, -40, 6],
    [-16, -28, 5.5],
  ],
  [
    [14, -55, 6.5],
    [30, -46, 6],
    [12, -58, 5.5],
  ],
];
// the Mole's paws on the table's edge
const moleArms = [
  [
    [-14, -40, 6],
    [-18, -30, 5.5],
    [-10, -18, 5],
  ],
  [
    [14, -40, 6],
    [18, -30, 5.5],
    [10, -18, 5],
  ],
];
const biscuit = (x, y) => ({
  fine: [dot(x, y, 6.4), `M${x - 2} ${y - 2}l0 0.1M${x + 2} ${y + 1}l0 0.1`],
  washes: [
    { c: PAL.ochre, o: 0.95, d: dot(x, y, 6.4) },
    { c: PAL.terracotta, o: 0.4, d: dot(x, y, 6.4) },
  ],
});

export default compose({
  title: "Supper from the cupboard",
  seed: 9607,
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 67)],
  parts: [
    moleRoom({ fy: 236, pictures: [[210, 70]] }),
    place(fireplace({ w: 50 }), "translate(20 236) scale(0.66)"),
    place(
      merge(
        mole({ mood: "happy", look: 1, arms: moleArms, upper: true }),
        moleScarf(),
      ),
      MT,
    ),
    place(
      merge(
        rat({ mood: "happy", look: -1, arms: ratArms, upper: true }),
        biscuit(8, -63),
      ),
      RT,
    ),
    table(70, 344, 198, { h: 68 }),
    place(sardineTin(), "translate(176 214) scale(1.4)"),
    place(biscuitBox(), "translate(252 214) scale(1.25)"),
    place(cheese(), "translate(104 214) scale(1.2)"),
    biscuit(316, 210),
  ],
});
