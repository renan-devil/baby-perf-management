import { PAL, hatch } from "../lib.mjs";
import { compose, crab, place } from "./characters.mjs";

// The Crab that Played with the Sea, 4: while everybody is busy, Pau Amma, the giant crab, scuttles
// sideways down the beach towards the sea, looking back over his shoulder with a cheeky grin.
const C = "translate(166 194) scale(0.98)";
// the beach slopes down to the sea on the right
const horizon = "M18 82C120 80 280 82 382 80";
// the water's edge comes down across the beach to the bottom right corner
const shore = "M18 128C110 124 200 130 252 150C300 172 336 226 352 290";
const foam =
  "M30 136q12 -5 24 0M100 136q14 -6 28 0M236 158q12 -4 22 2M292 196q10 -2 16 6M326 244q8 0 12 8";
const ripples =
  "M60 100q10 -5 20 0M150 104q10 -5 20 0M250 98q10 -5 20 0M330 110q10 -5 20 0M310 150q10 -5 20 0M350 200q8 -4 16 0";

export default compose({
  title: "Pau Amma scuttles away to the sea",
  seed: 404,
  washes: [
    {
      c: PAL.sky,
      o: 0.6,
      d: `${horizon}C386 150 384 230 380 290L352 290C336 236 300 192 252 176C200 160 110 156 18 160C14 110 16 94 18 82Z`,
    },
    {
      c: PAL.slate,
      o: 0.22,
      d: `${horizon}C386 110 384 130 382 140C330 130 200 120 18 110Z`,
    },
    {
      c: PAL.ochre,
      o: 0.45,
      d: "M18 128C110 124 200 130 252 150C300 172 336 226 352 290C250 296 120 294 18 290C12 240 14 190 18 160Z",
    },
  ],
  lines: [horizon, shore],
  fine: [
    foam,
    ripples,
    // whoosh lines behind him and his footprints in the sand
    "M60 170l-30 2M66 192l-40 4M60 214l-28 3",
    "M60 254l4 -2M78 258l4 -2M44 262l4 -2M96 264l4 -2M30 270l4 -2",
    hatch(40, 280, 280, 282, 8, 6, 160, 4),
  ],
  parts: [
    place(
      crab({
        mood: "cheeky",
        look: [-4, -1],
        claws: ["up", "high"],
        walk: true,
      }),
      C,
    ),
  ],
});
