import { PAL, hatch } from "../lib.mjs";
import {
  compose,
  crab,
  dot,
  limb,
  moon,
  night,
  place,
  stars,
} from "./characters.mjs";

// The Crab that Played with the Sea, 10: the round Moon holds a long silvery line and gently pulls the
// sea up the beach (the tide), while little Pau Amma runs sideways along the sand, click-clack.
const M = [92, 66, 38];
// the water's edge, pulled up into a gentle bulge where the Moon's line holds it
const shore =
  "M14 196C70 194 120 196 160 200C190 206 196 222 230 224C262 226 270 206 300 200C330 196 360 196 386 196";
const sea =
  "M14 128L386 128C388 150 388 176 386 196C360 196 330 196 300 200C270 206 262 226 230 224C196 222 190 206 160 200C120 196 70 194 14 196C12 176 12 150 14 128Z";
const foam =
  "M40 204q10 -4 20 0M110 206q10 -4 20 0M196 230q10 -4 20 0M240 232q10 -4 20 0M330 206q10 -4 20 0";
// the Moon's long silvery line: from her hand down to a little loop on the water's edge
const line = "M124 86C170 100 212 130 228 186";
const loop = "M228 186c-6 2 -6 10 0 10c6 0 8 -6 4 -10";
const hand = dot(124, 86, 5);

export default compose({
  title: "The Moon pulls the tide, and the little crab runs along the sand",
  seed: 1010,
  washes: [
    // the night sky only (its first two washes); the sea is drawn down to the water's edge
    ...night({ horizon: 128, holes: dot(M[0], M[1], M[2]) }).slice(0, 2),
    { c: PAL.slate, o: 0.6, d: sea },
    { c: PAL.sky, o: 0.45, d: sea },
    {
      c: PAL.ochre,
      o: 0.45,
      d: `${shore}C390 230 388 262 380 284L22 286C14 262 12 230 14 196Z`,
    },
    {
      c: PAL.grey,
      o: 0.7,
      d: `${limb([
        [124, 86, 4],
        [184, 112, 3.4],
        [228, 186, 3],
      ])}Z`,
    },
    { c: PAL.rose, o: 0.6, d: hand },
  ],
  lines: ["M30 128C120 126 280 129 370 127", shore],
  fine: [
    line,
    loop,
    hand,
    foam,
    // gently does it: the sea lifted where the line holds it
    "M206 196q22 -14 44 0M196 208q32 -18 64 0",
    "M40 160q10 -5 20 0M300 150q10 -5 20 0M340 176q10 -5 20 0M160 170q10 -5 20 0",
    // click-clack: the little crab's footprints and whoosh lines
    "M246 262l3 -2M260 266l3 -2M230 266l3 -2M274 262l3 -2M216 262l3 -2",
    "M264 240l-20 1M262 252l-26 2",
    hatch(30, 276, 370, 278, 9, 5, 160, 2),
  ],
  glints: stars([
    [200, 40],
    [260, 66],
    [330, 40],
    [360, 96],
    [176, 90, 2.4],
    [300, 100, 2.4],
  ]),
  parts: [
    place(moon(M[2]), `translate(${M[0]} ${M[1]})`),
    place(
      crab({
        mood: "happy",
        look: [3, 0],
        claws: ["up", "up"],
        walk: true,
        scissors: true,
        small: true,
      }),
      "translate(318 244) scale(0.4)",
    ),
  ],
});
