import { PAL, hatch } from "../lib.mjs";
import {
  armchair,
  compose,
  duster,
  dustPuffs,
  fireplace,
  merge,
  moleRoom,
  moleScarf,
  moleSit,
  place,
  rat,
  rug,
} from "./characters.mjs";

// Dulce Domum, 6: inside Mole End. The Rat is already busy (bustle, bustle): he has lit a fire in
// the little fireplace (crackle, crackle) and dusts everything with a feather duster (flick, flick,
// flick), sending up little puffs of dust. The Mole watches from his old armchair and begins to smile.
const MC = "translate(84 262)";
const MT = "translate(84 262) scale(1.6)";
const RT = "translate(236 272) scale(1.5)";

// the Rat: the duster held high in his right paw, the left paw on his hip
const ratArms = [
  [
    [-14, -55, 6.5],
    [-25, -45, 6],
    [-17, -35, 5.5],
  ],
  [
    [14, -55, 6.5],
    [28, -66, 6],
    [34, -84, 5.5],
  ],
];
const seat = (r, top) =>
  `M${-r} -50C${-r} -70 ${-r * 0.6} ${top} 0 ${top}C${r * 0.6} ${top} ${r} -70 ${r} -50Z`;

export default compose({
  title: "Bustle, bustle",
  seed: 9606,
  fine: [
    "M330 74l10 -2M332 88l9 4M292 48l-6 -8",
    hatch(20, 292, 380, 294, 6, 6, 168, 66),
  ],
  parts: [
    moleRoom({ fy: 252, pictures: [[190, 92]] }),
    place(fireplace({ w: 60 }), "translate(318 252) scale(0.72)"),
    place(rug(130, 14), "translate(200 272)"),
    place(armchair({ w: 120, h: 150, c: PAL.green, hole: seat(30, -106) }), MC),
    place(merge(moleSit({ mood: "happy", look: 1 }), moleScarf()), MT),
    place(
      merge(
        rat({ mood: "happy", look: 1, arms: ratArms }),
        place(duster(), "translate(34 -84) rotate(20)"),
      ),
      RT,
    ),
    dustPuffs([
      [346, 62, 1.4],
      [362, 100, 1.1],
      [276, 40, 1.1],
    ]),
  ],
});
