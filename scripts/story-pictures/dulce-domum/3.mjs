import { PAL, hatch } from "../lib.mjs";
import {
  MOLE_ARMS,
  at,
  bareTree,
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

// Dulce Domum, 3: out in the dark fields again, the Mole stands quite still on the path, tugged by
// the faint smell of his old home drifting round him from the fields behind. He calls out ("Ratty!
// Please stop!"), one paw up, but the Rat is far ahead, a small figure with his lantern at the end
// of the long line of footprints, hurrying on through the snow ("Come along, Mole!").
const MT = "translate(104 262) rotate(-5) scale(1.5)";
const RT = "translate(346 184) scale(0.62)";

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

// the snowy fields under the night sky, the path winding away to the right
const ground = "M-10 150C80 146 180 156 260 160C320 163 370 158 410 156";
const sky =
  "M-10 -10L410 -10L410 156C370 158 320 163 260 160C180 156 80 146 -10 150Z";
const path =
  "M60 300C120 270 200 238 260 214C300 198 330 186 350 180L362 182C342 190 316 204 290 222C250 250 200 280 170 300Z";

export default compose({
  title: "The smell of home",
  seed: 9603,
  washes: [
    ...nightSky(sky),
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.18, d: path },
    ...glow(lx, ly, 50, 0.35),
  ],
  lines: [ground],
  fine: [
    "M30 190q16 -4 32 0M200 290q20 -5 40 0M330 250q16 -4 30 0",
    hatch(20, 294, 380, 296, 6, 5, 168, 63),
  ],
  parts: [
    stars([
      [60, 28, 4],
      [160, 46, 3],
      [230, 20, 5],
      [300, 52, 3],
      [372, 30, 4],
    ]),
    place(bareTree({ h: 110, w: 12, lean: -6, seed: 3 }), "translate(26 156)"),
    footprints([
      [150, 268, 0.9],
      [182, 254, 0.85],
      [212, 240, 0.8],
      [240, 228, 0.7],
      [266, 216, 0.65],
      [290, 205, 0.6],
      [312, 195, 0.55],
    ]),
    smell(
      [
        [-10, 250],
        [22, 226],
        [12, 196],
        [44, 178],
        [70, 196],
        [nx - 10, ny + 1],
      ],
      { w: 18, seed: 3 },
    ),
    place(ratty, RT),
    place(
      merge(
        mole({ mood: "happy", look: 1, arms: MOLE_ARMS.wave }),
        moleScarf(),
        moleSniff(),
      ),
      MT,
    ),
    flakeField(0, 4, 400, 140, 14, 73),
  ],
});
