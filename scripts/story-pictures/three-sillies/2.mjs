import { PAL, hatch } from "../lib.mjs";
import {
  S_HEAD,
  arm,
  at,
  beamAndMallet,
  compose,
  cryFace,
  daughter,
  dot,
  jug,
  limb,
  merge,
  oval,
  place,
  seatedWoman,
  stool,
} from "./1.mjs";

// The Three Sillies, 2: the mother and then the father come down to the cellar, hear the story and
// sit down on stools beside their daughter, and all three cry together under the mallet, while the
// juice spreads over the floor. The daughter, her stool, the beam and mallet and the jug are the
// cover's (1.mjs); the mother and the father are drawn here in the same way.

// ---------------------------------------------------------------------------------------------
// THE MOTHER (feet at 0, 0, sitting on a stool), the same build as her daughter: grey hair in a bun,
// a rose dress and a white apron; one hand in her lap, the other dabbing her eye with a hanky.
const mFace = "M-12 -2C-12.6 8 -7 14 0 14C7 14 12.6 8 12 -2";
const mFaceFill = `${mFace}C10 -10 -10 -10 -12 -2Z`;
const mHair =
  "M-12.8 0C-15 -12 -9 -18 0 -18C9 -18 15 -12 12.8 0C11 -7 6 -10 0 -9C-6 -10 -11 -7 -12.8 0Z";
const mBun = oval(0, -21, 7.5, 6);

function motherHead() {
  const m = cryFace({ look: "shut", ex: 4.8, ey: 1, my: 7, w: 4.2 });
  return {
    lines: [mFace, mHair, mBun],
    fine: [
      "M-7 -14q4 -3 7 -3M2 -15q4 0 6 3",
      "M-4 -22q4 -3 8 0",
      "M0.5 3c1.6 1.2 1.6 2.6 -0.5 3",
      ...m.fine,
    ],
    once: m.once,
    washes: [
      { c: PAL.rose, o: 0.3, d: mFaceFill },
      { c: PAL.grey, o: 0.85, d: mHair + mBun },
      { c: PAL.rose, o: 0.7, d: dot(-8, 6.5, 2.4) + dot(8, 6.5, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

function mother() {
  const lap = arm(
    [
      [-13, -86, 7],
      [-17, -71, 6.5],
      [-8, -57, 6],
    ],
    PAL.rose,
    0.75,
  );
  const up = arm(
    [
      [13, -86, 7],
      [24, -94, 6.5],
      [11, -103, 6],
    ],
    PAL.rose,
    0.75,
  );
  const hanky = "M6 -110L16 -108L17 -98L13 -94L7 -97Z";
  const body = seatedWoman({ dress: PAL.rose, arms: [lap, up] });
  const collar =
    "M-8 -90C-6 -84 -1 -84 0 -88C1 -84 6 -84 8 -90C4 -91 -4 -91 -8 -90Z";
  return merge(
    stool(),
    body,
    { fine: [collar], whites: [collar] },
    place(motherHead(), `translate(${S_HEAD[0]} ${S_HEAD[1]}) rotate(5)`),
    { fine: [hanky], whites: [hanky] },
  );
}

// ---------------------------------------------------------------------------------------------
// THE FATHER (feet at 0, 0, sitting on a stool), bigger than his wife: a bald head with grey tufts
// over his ears, a big grey moustache, a sky-blue shirt with an ochre waistcoat, brown trousers and
// slate boots, his knees apart, rubbing both eyes with his fists. Head at (0, -116).
const F_HEAD = [0, -116];
const fFace = oval(0, 0, 14, 15);
const fTufts =
  "M-14 -2C-20 -4 -20 -10 -15 -10C-18 -14 -13 -17 -11 -12M14 -2C20 -4 20 -10 15 -10C18 -14 13 -17 11 -12";
const fMoustache =
  "M0 5C-4 3 -10 3 -13 8C-9 7 -6 9 -3 9C-1 9 0 8 0 7C0 8 1 9 3 9C6 9 9 7 13 8C10 3 4 3 0 5Z";

function fatherHead() {
  const m = cryFace({
    look: "shut",
    ex: 5.5,
    ey: -1,
    my: 11,
    w: 4.6,
    tearSize: 4.2,
    spread: 2,
  });
  return {
    lines: [fFace, fTufts],
    fine: [
      fMoustache,
      "M-2 -1c-2 3 -2 5 1 6c2 0 3 -1 2 -2",
      "M-5 -10q5 -3 10 0",
      "M-14 2q-3 1 -1 5M14 2q3 1 1 5",
      ...m.fine,
    ],
    once: m.once,
    washes: [
      { c: PAL.rose, o: 0.4, d: fFace },
      { c: PAL.grey, o: 0.9, d: `${fTufts}Z${fMoustache}` },
      { c: PAL.rose, o: 0.75, d: dot(-9.5, 4, 2.8) + dot(9.5, 4, 2.8) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

function father() {
  const shirt =
    "M-17 -98C-21 -84 -21 -68 -18 -54L18 -54C21 -68 21 -84 17 -98C7 -101 -7 -101 -17 -98Z";
  const vest =
    "M-17 -96C-20 -84 -20 -68 -18 -54L-2 -54L-2 -76L-9 -98ZM17 -96C20 -84 20 -68 18 -54L2 -54L2 -76L9 -98Z";
  const legs = [
    limb([
      [-8, -56, 15],
      [-18, -48, 14],
      [-21, -30, 12],
      [-22, -8, 11],
    ]),
    limb([
      [8, -56, 15],
      [18, -48, 14],
      [21, -30, 12],
      [22, -8, 11],
    ]),
  ];
  const boots =
    "M-16 -9L-28 -9C-36 -8 -37 1 -30 1L-15 1ZM16 -9L28 -9C36 -8 37 1 30 1L15 1Z";
  const neck = "M-7 -100L0 -93L7 -100";
  // one hand on his knee, the other waving a big red spotted handkerchief
  const arms = [
    arm(
      [
        [-17, -95, 9],
        [-26, -76, 8.5],
        [-22, -54, 8],
      ],
      PAL.sky,
      0.7,
      5.2,
    ),
    arm(
      [
        [17, -95, 9],
        [32, -84, 8.5],
        [36, -104, 8],
        [33, -118, 7.5],
      ],
      PAL.sky,
      0.7,
      5.2,
    ),
  ];
  const hanky =
    "M30 -122C34 -134 46 -140 54 -134C50 -128 54 -120 50 -114C44 -118 38 -116 34 -114Z";
  const spots = [
    dot(40, -130, 1.4),
    dot(47, -126, 1.4),
    dot(44, -120, 1.3),
    dot(38, -122, 1.2),
  ];
  const body = {
    lines: [shirt, ...legs, boots],
    fine: [
      vest,
      neck,
      dot(-5, -86, 1.1),
      dot(-5, -74, 1.1),
      dot(-5, -62, 1.1),
      "M-26 -46q10 -4 18 0M8 -46q10 -4 18 0",
    ],
    washes: [
      { c: PAL.sky, o: 0.7, d: shirt },
      { c: PAL.ochre, o: 0.85, d: vest },
      { c: PAL.terracotta, o: 0.75, d: legs.map((d) => `${d}Z`).join("") },
      { c: PAL.ink, o: 0.1, d: legs.map((d) => `${d}Z`).join("") },
      { c: PAL.slate, o: 0.9, d: boots },
    ],
  };
  const cloth = {
    lines: [hanky],
    washes: [{ c: PAL.red, o: 0.8, d: hanky }],
    whites: [],
    glints: spots,
  };
  return merge(
    place(stool(), "scale(1.12 1)"),
    body,
    place(
      fatherHead(),
      `translate(${F_HEAD[0]} ${F_HEAD[1]}) rotate(-4) scale(1.12)`,
    ),
    ...arms,
    cloth,
  );
}

// ---------------------------------------------------------------------------------------------
// The scene: the three side by side under the beam, the mallet hanging over the daughter's head,
// the overflowing jug and the puddle at their feet.
const MT = "translate(78 288) scale(1.3)";
const DT = "translate(200 292) scale(1.3)";
const FT = "translate(322 290) scale(1.24)";
const JT = "translate(262 294) scale(1.15)";
const [hx] = at(...S_HEAD, DT);

// the foot of the wall, broken where the three sit in front of it
const floor = "M0 226L28 226M126 226L150 225M250 225L262 225M382 225L400 225";
const puddle =
  "M24 286C26 276 70 272 120 274C170 272 220 276 270 272C320 270 370 272 384 280C392 288 360 292 320 292C270 296 210 294 160 296C110 298 60 296 36 294C26 292 22 290 24 286Z";
const stones =
  "M0 70L34 72L34 100L0 98M34 100L64 101L62 126L0 125M366 70L400 68M366 70L368 100L400 99M338 100L368 100M338 100L340 126L400 127";
const stoneFill = "M0 64L66 64L66 130L0 130ZM334 62L400 62L400 130L334 130Z";

export default compose({
  title: "All three crying",
  seed: 9102,
  washes: [
    { c: PAL.grey, o: 0.3, d: stoneFill },
    { c: PAL.slate, o: 0.18, d: "M0 226L400 225L400 300L0 300Z" },
    { c: PAL.grey, o: 0.25, d: "M0 226L400 225L400 300L0 300Z" },
    { c: PAL.ochre, o: 0.8, d: puddle },
  ],
  lines: [floor, puddle],
  fine: [
    stones,
    "M70 288c10 -2 20 -2 30 0M150 290c14 -2 26 -2 38 0M300 286c10 -2 18 -2 26 0",
    hatch(10, 240, 60, 240, 3, 6, 165, 4),
    hatch(350, 238, 392, 238, 3, 6, 165, 7),
  ],
  parts: [
    beamAndMallet({ at: [hx + 6, 36], turn: 6 }),
    place(jug(), JT),
    place(mother(), MT),
    place(daughter({ look: "up" }), DT),
    place(father(), FT),
  ],
});
