import { PAL, hatch } from "../lib.mjs";
import {
  MOLE_ARMS,
  compose,
  flakeField,
  footprints,
  merge,
  moleCry,
  moleScarf,
  moleSit,
  nightSky,
  place,
  ratSit,
  stars,
  stump,
} from "./characters.mjs";

// Dulce Domum, 4: when at last he catches up with the Rat, the poor Mole sits down on an old tree
// stump in the snow and cries (sniff, sob, sob). The Rat sits down beside him, puts his arm round
// him and pats his back (pat, pat, pat): "What is it, Moly? Tell me."
const ST = "translate(200 292)";
const MT = "translate(152 266) scale(2)";
const RT = "translate(252 266) scale(1.75)";

// the Rat's arm round the Mole's shoulders, the other paw resting on his knee
const ratArms = [
  [
    [-14, -55, 6.5],
    [-28, -60, 6],
    [-44, -54, 5.5],
  ],
  [
    [14, -55, 6.5],
    [20, -43, 6],
    [16, -30, 5.5],
  ],
];
const ground = "M-10 76C90 68 200 80 300 72C350 69 380 72 410 70";
const sky = "M-10 -10L410 -10L410 70C380 72 350 69 300 72C200 80 90 68 -10 76Z";

export default compose({
  title: "The Mole cries",
  seed: 9604,
  washes: [
    ...nightSky(sky),
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
  ],
  lines: [ground],
  fine: [
    "M30 170q16 -4 32 0M330 180q16 -4 30 0M40 250q14 -4 28 0",
    hatch(20, 294, 380, 296, 6, 5, 168, 64),
  ],
  parts: [
    stars([
      [50, 40, 4],
      [140, 24, 3],
      [260, 34, 5],
      [350, 20, 3],
    ]),
    footprints([
      [340, 226, 0.8],
      [362, 238, 0.85],
      [386, 252, 0.9],
    ]),
    place(stump({ w: 180, h: 50 }), ST),
    place(
      moleCry(
        merge(moleSit({ mood: "smile", arms: MOLE_ARMS.down }), moleScarf()),
      ),
      MT,
    ),
    place(ratSit({ mood: "happy", look: -1, arms: ratArms }), RT),
    { fine: ["M182 150l-4 -8M192 148l0 -9M202 152l4 -7"] },
    flakeField(0, 4, 400, 60, 10, 74),
  ],
});
