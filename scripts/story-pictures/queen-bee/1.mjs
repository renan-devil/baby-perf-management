import { PAL, hatch, tufts } from "../lib.mjs";
import {
  B_ARMS,
  ant,
  anthill,
  bee,
  compose,
  duck,
  place,
  prince,
} from "./characters.mjs";

// The Queen Bee, 1 (cover): the youngest prince kneels in the grass and smiles at a little bee on
// his finger; two ducks stand beside him and an anthill rises at his knees.
const ground = "M0 270C90 266 190 272 290 268C340 266 370 269 400 267";
const P = "translate(198 272) scale(1.95)";

export default compose({
  title: "The Queen Bee",
  seed: 41,
  washes: [
    {
      c: PAL.green,
      o: 0.4,
      d: "M0 266C90 262 190 268 290 264C340 262 370 265 400 263L400 296C300 300 100 298 0 296Z",
    },
  ],
  lines: [ground],
  fine: [
    hatch(14, 284, 386, 286, 12, 8, 172, 4),
    tufts(
      [
        [22, 268],
        [384, 266],
        [176, 270],
        [250, 270],
      ],
      10,
      6,
    ),
    "M115 126C114 120 115 116 117 113",
  ],
  parts: [
    place(anthill(), "translate(74 270) scale(1.05)"),
    place(ant(), "translate(52 252) rotate(-40) scale(1.5)"),
    place(ant(), "translate(90 246) rotate(30) scale(1.5)"),
    place(ant(), "translate(28 278) scale(1.5)"),
    place(ant({ pearl: false }), "translate(110 278) rotate(10) scale(1.5)"),
    place(
      prince({
        who: "youngest",
        mood: "happy",
        look: -1,
        legs: "kneel",
        arms: B_ARMS.finger,
      }),
      P,
    ),
    place(bee(), "translate(124 103) rotate(-6) scale(1.7)"),
    place(duck(), "translate(310 270) scale(-1.2 1.2)"),
    place(duck(), "translate(362 276) scale(-1.05 1.05)"),
  ],
});
