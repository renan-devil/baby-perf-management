import { PAL, hatch, transformPath } from "../lib.mjs";
import { compose, girl, magician, man, place, waves } from "./characters.mjs";

// The Crab that Played with the Sea, 5: "Father, the Sea is behaving very strangely!" On the shore,
// the Man and his Little Girl-Daughter point at the water swelling up and rushing over the beach,
// while the Eldest Magician strokes his long beard.
const FEET = 252;
const MG = `translate(58 ${FEET}) scale(1.02)`;
const MN = `translate(134 ${FEET}) scale(1.0)`;
const GL = `translate(196 ${FEET}) scale(1.0)`;

// the sea, far too high: its top is a row of waves, swollen up into a hump, and it spills up the beach
// in a foamy sheet towards them
const top = waves(236, 386, 0, 22, 7);
const seaTop = transformPath(top, "matrix(1 -0.32 0 1 0 250)"); // rising from 174 to 126
const rows = [
  transformPath(waves(262, 380, 0, 22, 5), "matrix(1 -0.22 0 1 0 256)"),
  transformPath(waves(252, 380, 0, 24, 5), "matrix(1 -0.14 0 1 0 260)"),
  transformPath(waves(244, 380, 0, 26, 5), "matrix(1 -0.06 0 1 0 266)"),
];
const foamFront = "M250 266C244 256 230 258 226 266C220 262 214 264 212 272";
const rush = "M226 240l-14 0M222 252l-16 0M206 280l-12 0";
const beach = `M16 ${FEET}C90 ${FEET - 2} 160 ${FEET + 4} 206 262`;

export default compose({
  title: "The Sea is behaving very strangely",
  seed: 505,
  washes: [
    {
      c: PAL.ochre,
      o: 0.45,
      d: `${beach}C280 268 350 272 386 272C390 280 388 286 380 288L22 288C14 276 12 262 16 ${FEET}Z`,
    },
    {
      c: PAL.sky,
      o: 0.7,
      d: `${seaTop}L386 274C340 272 280 272 232 268C228 270 220 268 214 272C222 250 230 210 236 174Z`,
    },
    { c: PAL.slate, o: 0.2, d: `${seaTop}L386 200C340 190 280 200 236 214Z` },
  ],
  lines: [seaTop, foamFront],
  fine: [
    ...rows,
    rush,
    "M236 174C230 210 222 250 214 272",
    hatch(40, 274, 180, 278, 6, 5, 160, 6),
  ],
  parts: [
    place(magician({ arms: "beard" }), MG),
    place(man({ arms: "point" }), MN),
    place(girl({ arms: "point" }), GL),
  ],
});
