import { PAL, hatch, tufts } from "../lib.mjs";
import {
  compose,
  flakeField,
  footprints,
  merge,
  mole,
  moleDoor,
  moleScarf,
  nightSky,
  place,
  rat,
  stars,
} from "./characters.mjs";

// Dulce Domum, 5: sniff, sniff: across a field, down into a ditch, along a hedge, and there it is!
// A little round door in a grassy bank, with a bell-pull beside it and a lantern on a nail above:
// the Mole's own old home. The Mole throws up his paws for joy, and the Rat looks on, smiling.
const DT = "translate(250 262) scale(1.55)";
const MT = "translate(146 270) scale(1.55)";
const RT = "translate(62 272) scale(1.35)";

// the Mole, both paws up for joy
const moleArms = [
  [
    [-14, -40, 6],
    [-24, -48, 5.5],
    [-27, -60, 5],
  ],
  [
    [14, -40, 6],
    [24, -48, 5.5],
    [27, -60, 5],
  ],
];

// the grassy bank, rising behind them, with snow along its top and on the ground in front
const bankTop = "M-10 120C60 96 160 70 260 64C330 60 380 70 410 80";
const bank = `${bankTop}L410 262L-10 262Z`;
const sky =
  "M-10 -10L410 -10L410 80C380 70 330 60 260 64C160 70 60 96 -10 120Z";
const snowTop =
  "M-10 120C60 96 160 70 260 64C330 60 380 70 410 80L410 90C380 80 330 72 260 76C160 82 60 108 -10 132Z";
const ground = "M-10 262C100 258 300 266 410 260";

export default compose({
  title: "Mole End",
  seed: 9605,
  washes: [
    ...nightSky(sky),
    { c: PAL.green, o: 0.7, d: bank },
    { c: PAL.slate, o: 0.35, d: bank },
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
  ],
  whites: snowTop,
  lines: [bankTop, ground],
  fine: [
    tufts(
      [
        [40, 150],
        [110, 200],
        [170, 120],
        [350, 120],
        [380, 200],
        [330, 240],
        [20, 230],
      ],
      12,
      5,
    ),
    hatch(20, 294, 380, 296, 6, 5, 168, 65),
  ],
  parts: [
    stars([
      [40, 30, 4],
      [150, 20, 3],
      [250, 34, 5],
      [360, 22, 3],
    ]),
    place(moleDoor(), DT),
    footprints([
      [200, 288, 0.9],
      [230, 280, 0.9],
    ]),
    place(rat({ mood: "smile" }), RT),
    place(merge(mole({ mood: "happy", arms: moleArms }), moleScarf()), MT),
    flakeField(0, 4, 400, 56, 10, 75),
  ],
});
