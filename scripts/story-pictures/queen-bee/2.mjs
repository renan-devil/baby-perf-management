import { PAL, hatch, tufts } from "../lib.mjs";
import {
  B_ARMS,
  compose,
  duck,
  place,
  prince,
  ripples,
} from "./characters.mjs";

// The Queen Bee, 2: at the edge of the lake the youngest prince spreads his arms wide to protect the
// ducks swimming behind him. "Leave the ducks alone!"
const shore = "M0 246C80 240 160 250 240 244C300 240 350 246 400 242";
const far = "M0 124C70 120 140 128 220 122C290 118 350 124 400 121";
const P = "translate(204 286) scale(1.68)";
const D = (x, y, s, flip = false) => [
  place(
    duck({ swim: true }),
    `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`,
  ),
  place(ripples(), `translate(${x} ${y}) scale(${s})`),
];

export default compose({
  title: "Leave the ducks alone!",
  seed: 43,
  washes: [
    {
      c: PAL.sky,
      o: 0.55,
      d: "M0 124C70 120 140 128 220 122C290 118 350 124 400 121L400 246C350 248 300 240 240 246C160 252 80 242 0 248Z",
    },
    {
      c: PAL.green,
      o: 0.5,
      d: "M0 122C70 118 140 126 220 120C290 116 350 122 400 119L400 106C340 100 260 110 180 104C110 100 50 108 0 104Z",
    },
    {
      c: PAL.green,
      o: 0.45,
      d: "M0 246C80 240 160 250 240 244C300 240 350 246 400 242L400 298L0 298Z",
    },
  ],
  lines: [shore],
  fine: [
    far,
    "M24 150q8 -3 16 0M330 150q8 -3 16 0M120 150q8 -3 16 0M40 232q8 -3 16 0M290 236q8 -3 16 0",
    hatch(14, 284, 386, 286, 12, 8, 172, 4),
    tufts(
      [
        [20, 246],
        [380, 244],
        [110, 247],
        [300, 243],
      ],
      11,
      6,
    ),
  ],
  parts: [
    ...D(74, 196, 1.4),
    ...D(124, 236, 0.85),
    ...D(330, 206, 1.4, true),
    place(
      prince({
        who: "youngest",
        mood: "cross",
        legs: "stand",
        arms: B_ARMS.wide,
      }),
      P,
    ),
  ],
});
