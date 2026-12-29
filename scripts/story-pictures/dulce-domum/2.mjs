import { PAL, hatch, zed } from "../lib.mjs";
import {
  birdcage,
  compose,
  cottageWindow,
  flakeField,
  glow,
  lantern,
  merge,
  mole,
  moleScarf,
  nightSky,
  place,
  rat,
} from "./characters.mjs";

// Dulce Domum, 2: on their way home the Mole and the Rat pass through a little village. The
// curtains are not yet drawn, and a cottage window glows yellow in the dark, like a little picture in
// a frame. Inside hangs a birdcage, and in it a little bird sleeps with his head tucked under his
// wing (shh). The two friends stand in the snow and look in at him, thinking of home (ahh).
const WT = "translate(214 112)";
const MT = "translate(96 282) scale(1.5)";
const RT = "translate(338 284) scale(1.3)";

const win = cottageWindow({ w: 128, h: 100 });
// the cottage: a stone wall under a snowy thatch, the night sky either side
const wall = "M30 26L400 26L400 236L30 236Z";
// the window's place in the wall (its outer frame), left out of the wall's wash
const hole = "M142 54L142 166L286 166L286 54Z";
const roof = "M14 30C120 18 300 16 410 24L410 -10L-10 -10L-10 40Z";
const snowRoof = "M14 30C120 18 300 16 410 24L410 34C300 26 120 28 18 40Z";
const corner = "M30 26L30 236";
const stones =
  "M60 60l24 0M330 56l26 0M50 200l30 0M360 190l24 0M70 130l20 0M340 120l26 0M366 160l20 0";
const ground = "M-10 236C80 232 200 238 300 234C350 232 390 236 410 234";

export default compose({
  title: "The lit window",
  seed: 9602,
  washes: [
    ...glow(214, 200, 120, 0.25),
    ...nightSky("M-10 -10L30 -10L30 236L-10 236Z"),
    { c: PAL.grey, o: 0.6, d: wall + hole },
    { c: PAL.slate, o: 0.55, d: wall + hole },
    { c: PAL.ochre, o: 0.7, d: roof },
    { c: PAL.terracotta, o: 0.5, d: roof },
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.ochre, o: 0.35, d: "M150 236L290 236L330 300L110 300Z" },
  ],
  whites: snowRoof,
  lines: [roof.split("L410 -10")[0], corner, ground],
  fine: [
    stones,
    "M40 20l-6 -14M90 16l-4 -12M150 14l-2 -12M220 12l0 -12M290 14l2 -12M360 16l4 -12",
    hatch(20, 294, 380, 296, 6, 5, 168, 62),
  ],
  parts: [
    place(win, WT),
    place(birdcage(), "translate(214 140) scale(1.6)"),
    { once: [zed(238, 82, 6), zed(250, 66, 9)] },
    place(merge(mole({ mood: "happy", look: 1 }), moleScarf()), MT),
    place(
      merge(
        rat({ mood: "happy", look: -1 }),
        place(lantern(), "translate(21 -33) scale(0.85)"),
      ),
      RT,
    ),
    flakeField(0, 0, 30, 220, 4, 12),
  ],
});
