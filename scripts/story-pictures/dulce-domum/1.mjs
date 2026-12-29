import { PAL, hatch } from "../lib.mjs";
import {
  at,
  compose,
  flakeField,
  footprints,
  glow,
  lantern,
  merge,
  mole,
  moleScarf,
  moleSniff,
  nightSky,
  place,
  rat,
  smell,
  stars,
} from "./characters.mjs";

// Dulce Domum, 1 (cover): a cold December evening, a few days before Christmas. On the way home
// across the snowy fields, the Mole suddenly stops quite still, his eyes shut and his nose in the
// air (sniff, sniff, sniff): a faint, wonderful smell is drifting to him on the dark air, the smell
// of his own old home. The Rat, with his lantern, walks on ahead. The Mole and the Rat are the ones
// from The Wild Wood and Mr Badger; this story's new things are in characters.mjs.
const MT = "translate(132 272) rotate(-9) scale(2)";
const RT = "translate(300 232) rotate(4) scale(1)";

const ratArms = [
  [
    [-14, -55, 6.5],
    [-20, -43, 6],
    [-21, -33, 5.5],
  ],
  [
    [14, -55, 6.5],
    [24, -45, 6],
    [28, -36, 5.5],
  ],
];
const ratty = merge(
  rat({ mood: "happy", look: 1, arms: ratArms }),
  place(lantern(), "translate(28 -36) scale(0.85)"),
);
const [lx, ly] = at(28, -20, RT);
const [nx, ny] = at(-3, -48, MT);

// the dark blue sky over the snowy fields, and a low hedge far off
const ground =
  "M-10 112C50 104 110 112 170 140C210 160 250 186 300 190C340 192 380 188 410 188";
const sky = `M-10 -10L410 -10L410 188C380 188 340 192 300 190C250 186 210 160 170 140C110 112 50 104 -10 112Z`;
const hedge =
  "M326 190C330 180 344 176 354 182C362 172 378 172 384 182C394 176 404 178 408 188";

export default compose({
  title: "Dulce Domum",
  seed: 9601,
  washes: [
    ...nightSky(sky),
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.ink, o: 0.55, d: `${hedge}Z` },
    ...glow(lx, ly, 70, 0.32),
  ],
  lines: [ground],
  fine: [
    hedge,
    "M20 240q16 -4 32 0M240 260q20 -5 40 0M330 286q16 -4 30 0",
    hatch(20, 294, 380, 296, 6, 5, 168, 61),
  ],
  parts: [
    stars([
      [40, 30, 4],
      [118, 18, 3],
      [210, 40, 5],
      [276, 22, 3],
      [350, 52, 4],
      [380, 16, 3],
    ]),
    footprints([
      [196, 268, 1],
      [222, 258, 0.9],
      [246, 249, 0.8],
      [266, 242, 0.75],
    ]),
    smell(
      [
        [-10, 58],
        [34, 80],
        [22, 124],
        [52, 156],
        [86, 164],
        [nx - 12, ny + 1],
      ],
      { w: 20, seed: 2 },
    ),
    place(ratty, RT),
    place(merge(mole({ mood: "smile" }), moleScarf(), moleSniff()), MT),
    flakeField(130, 4, 400, 130, 12, 71),
  ],
});
