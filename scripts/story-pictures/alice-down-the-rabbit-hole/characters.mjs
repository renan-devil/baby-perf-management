import { PAL } from "../lib.mjs";
import {
  at,
  compose,
  dot,
  f,
  limb,
  merge,
  oval,
  place,
} from "../stone-soup/characters.mjs";
import { arm, faceMarks } from "../wizard-of-oz/characters.mjs";
import { tear, twinkle } from "../cinderella/characters.mjs";

// Alice's Adventures in Wonderland (the first chapters): Alice, her big sister, the White Rabbit,
// the little brown mouse, the glass table with its golden key and its little bottle, and the
// things they carry, shared by the ten pictures. Each is drawn once here and placed in each picture
// with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Standing characters have their feet at y = 0. Original designs for this book of
// pictures: they do not follow any earlier illustrator's Alice.

export { at, compose, dot, f, limb, merge, oval, place, tear, twinkle };

const Z = (d) => `${d}Z`;
const SKIN = { c: PAL.rose, o: 0.32 };

// =============================================================================================
// ALICE (feet at 0,0), about 110 tall, facing us: long loose fair (ochre) hair falling over her
// shoulders with a little red bow on one side, rosy cheeks; a sky-blue dress with puffed sleeves,
// a white pinafore apron with a pocket, bare legs and slate shoes with a strap.
// Head at A_HEAD (look: -1, 0 or 1 turns the eyes; up: 1 lifts them). pose:
//   stand, run (striding to the right), float (skirt puffed out like a parachute, legs dangling),
//   sit (sitting on the grass, skirt spread round her), swim (only the head, shoulders and arms:
//   the rest is under the water).
// arms: two centrelines from the shoulders (±12, -73), see A_ARMS.
// =============================================================================================
export const A_HEAD = [0, -92];
export const A_ARMS = {
  down: [
    [
      [-12, -73, 5],
      [-15, -63, 4.6],
      [-17, -53, 4.4],
    ],
    [
      [12, -73, 5],
      [15, -63, 4.6],
      [17, -53, 4.4],
    ],
  ],
  // right hand held up beside her face (holding the key or the bottle), left hand down
  holdUp: [
    [
      [-12, -73, 5],
      [-15, -63, 4.6],
      [-17, -53, 4.4],
    ],
    [
      [12, -73, 5],
      [22, -76, 4.6],
      [27, -90, 4.4],
    ],
  ],
  // right hand raised high above her head (lifting the bottle to look at it)
  liftHigh: [
    [
      [-12, -73, 5],
      [-16, -64, 4.6],
      [-10, -58, 4.4],
    ],
    [
      [12, -73, 5],
      [24, -86, 4.6],
      [28, -104, 4.4],
    ],
  ],
  run: [
    [
      [-12, -73, 5],
      [-20, -64, 4.6],
      [-28, -60, 4.4],
    ],
    [
      [12, -73, 5],
      [21, -78, 4.6],
      [30, -84, 4.4],
    ],
  ],
  // both arms flung out and up as she floats down (right hand holds the jar)
  float: [
    [
      [-12, -73, 5],
      [-24, -80, 4.6],
      [-33, -92, 4.4],
    ],
    [
      [12, -73, 5],
      [24, -80, 4.6],
      [33, -92, 4.4],
    ],
  ],
  swim: [
    [
      [-12, -73, 5],
      [-26, -70, 4.6],
      [-40, -72, 4.4],
    ],
    [
      [12, -73, 5],
      [26, -70, 4.6],
      [40, -72, 4.4],
    ],
  ],
  // right hand on top of her head (she has bumped it), left hand down
  ouch: [
    [
      [-12, -73, 5],
      [-15, -63, 4.6],
      [-17, -53, 4.4],
    ],
    [
      [12, -73, 5],
      [22, -88, 4.6],
      [10, -110, 4.4],
    ],
  ],
  // hands resting in her lap (for sit: the lap is 30 lower)
  lap: [
    [
      [-12, -73, 5],
      [-15, -64, 4.6],
      [-8, -58, 4.4],
    ],
    [
      [12, -73, 5],
      [15, -64, 4.6],
      [8, -58, 4.4],
    ],
  ],
};
const A_LEGS = {
  stand: [
    [
      [-6, -27, 5.2],
      [-6, -14, 4.8],
      [-6, -4, 4.6],
    ],
    [
      [6, -27, 5.2],
      [6, -14, 4.8],
      [6, -4, 4.6],
    ],
  ],
  run: [
    [
      [-5, -27, 5.2],
      [-13, -18, 4.8],
      [-24, -16, 4.6],
    ],
    [
      [5, -27, 5.2],
      [12, -16, 4.8],
      [15, -4, 4.6],
    ],
  ],
  float: [
    [
      [-6, -40, 5.2],
      [-10, -27, 4.8],
      [-9, -15, 4.6],
    ],
    [
      [6, -40, 5.2],
      [12, -29, 4.8],
      [16, -19, 4.6],
    ],
  ],
};

const HAIR = [
  { c: PAL.ochre, o: 0.9 },
  { c: PAL.terracotta, o: 0.18 },
];
// her face and hair, centred on the face (0,0)
const aFace = "M-11.6 -2C-12 9 -6.4 13.6 0 13.6C6.4 13.6 12 9 11.6 -2";
const aFaceFill = `${aFace}C10 -8 6 -9.5 0 -8C-6 -9.5 -10 -8 -11.6 -2Z`;
// the crown of her hair with a fringe swept to one side
const aTop =
  "M-12.6 2C-14.4 -11 -8 -16.5 0 -16.5C8 -16.5 14.4 -11 12.6 2C11.4 -5 7 -9.6 -1 -9.8C-6 -8.6 -10 -4.6 -12.6 2Z";
// long hair falling over each shoulder, with wavy ends
const aLockL =
  "M-12.6 0C-15 8 -16.4 17 -18 27C-16 29 -14 27 -13 29C-11 30 -9.6 27 -8.6 26C-10.4 20 -10.6 13 -10.4 7";
const aLockR =
  "M12.6 0C15 8 16.4 17 18 27C16 29 14 27 13 29C11 30 9.6 27 8.6 26C10.4 20 10.6 13 10.4 7";
const aBow = "M-12.6 -5L-18 -10L-17.4 -1.4ZM-12.6 -5L-7.6 -9.6L-8.2 -1.6Z";

export function aliceHead({ mood = "happy", look = 0, up = 0 } = {}) {
  const m = faceMarks({
    mood,
    ex: 4.5,
    ey: 0.5,
    my: 7.4,
    r: 1.7,
    w: 3.4,
    look,
    up,
    rw: 2.8,
  });
  return {
    lines: [aFace, aTop, aLockL, aLockR],
    fine: [
      aBow,
      dot(-12.6, -5, 1.4),
      "M-15 10q1 6 0 12M15 10q-1 6 0 12M6 -12q2 2 3 5",
      "M0.4 2.6c1.5 1.1 1.5 2.3 -0.5 2.6",
      ...m.fine,
    ],
    washes: [
      { ...SKIN, d: aFaceFill },
      ...HAIR.map((h) => ({ ...h, d: `${aTop}${Z(aLockL)}${Z(aLockR)}` })),
      { c: PAL.red, o: 0.9, d: aBow },
      { c: PAL.rose, o: 0.7, d: dot(-7.8, 5, 2.3) + dot(7.8, 5, 2.3) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

/** One of Alice's slate shoes, ankle at (0,0), toe to the right (flip with scale(-1 1)). */
function shoe() {
  const d =
    "M-4.5 -3C-6 1.5 -4.5 4 -0.5 4L7 4C10.5 4 10.5 -0.6 7 -1.6C5 -2.6 2 -3.6 -4.5 -3Z";
  return {
    lines: [d],
    fine: ["M-2 -2.8L3 -1.6"],
    washes: [{ c: PAL.slate, o: 0.85, d }],
  };
}

function legs(list) {
  const parts = [];
  for (const [i, l] of list.entries()) {
    const d = limb(l);
    parts.push({ lines: [d], washes: [{ ...SKIN, o: 0.4, d: Z(d) }] });
    const [x, y] = l[l.length - 1];
    const [px, py] = l[l.length - 2];
    const s = Math.abs(x - px) < 1.5 ? (i ? 1 : -1) : Math.sign(x - px);
    const rot =
      Math.abs(x - px) < 1.5
        ? 0
        : f(
            ((Math.atan2(y - py, x - px) * 180) / Math.PI - (s > 0 ? 0 : 180)) *
              0.25 -
              12 * s,
          );
    parts.push(
      place(shoe(), `translate(${x} ${y}) rotate(${rot}) scale(${s} 1)`),
    );
  }
  return merge(...parts);
}

/** One of Alice's arms (centreline from the shoulder), with its puffed blue sleeve. */
function aliceArm(a) {
  const sl = oval(a[0][0] + Math.sign(a[0][0]) * 0.6, a[0][1] - 1.4, 5.6, 4.6);
  return merge(arm(a, [{ ...SKIN, o: 0.4 }], { hand: 3.3 }), {
    lines: [sl],
    washes: [{ c: PAL.sky, o: 0.8, d: sl }],
  });
}

// skirt and pinafore for each pose (waist at y = -62, or -32 when sitting)
const SKIRTS = {
  stand: {
    skirt:
      "M-11 -62C-15 -50 -21 -38 -25 -26C-9 -23 9 -23 25 -26C21 -38 15 -50 11 -62",
    apron:
      "M-8.6 -62L8.6 -62C11.6 -50 14.6 -40 16.6 -30C6 -28 -6 -28 -16.6 -30C-14.6 -40 -11.6 -50 -8.6 -62Z",
    marks:
      "M3 -47L10 -47L11 -40C8 -39 5 -39 3.4 -40ZM-17 -40q-2 6 -4 11M20 -42q2 6 3 11",
  },
  float: {
    skirt:
      "M-11 -62C-22 -63 -36 -59 -42 -48C-36 -42 -28 -40 -21 -43C-15 -37 -7 -37 0 -39C7 -37 15 -37 21 -43C28 -40 36 -42 42 -48C36 -59 22 -63 11 -62",
    apron:
      "M-8.6 -62L8.6 -62C11 -55 13 -48 14 -42.4C5 -40 -5 -40 -14 -42.4C-13 -48 -11 -55 -8.6 -62Z",
    marks:
      "M-30 -52q-4 2 -7 4M30 -52q4 2 7 4M-20 -55q-2 6 -1 11M20 -55q2 6 1 11",
  },
  sit: {
    skirt:
      "M-11 -32C-18 -24 -28 -14 -36 -3C-20 1 20 1 36 -3C28 -14 18 -24 11 -32",
    apron:
      "M-8.6 -32L8.6 -32C12.6 -24 16.6 -14 19 -4C6 -2 -6 -2 -19 -4C-16.6 -14 -12.6 -24 -8.6 -32Z",
    marks: "M-26 -14q-4 4 -6 8M27 -14q3 4 5 8",
  },
};

export function alice({
  pose = "stand",
  mood = "happy",
  look = 0,
  up = 0,
  tilt = 0,
  arms,
} = {}) {
  const sit = pose === "sit";
  const dy = sit ? 30 : 0;
  const U = `translate(0 ${dy})`;
  const parts = [];
  const hand =
    arms ??
    (sit
      ? A_ARMS.lap
      : pose === "run"
        ? A_ARMS.run
        : pose === "float"
          ? A_ARMS.float
          : pose === "swim"
            ? A_ARMS.swim
            : A_ARMS.down);
  if (pose !== "swim") {
    const s = SKIRTS[sit ? "sit" : pose === "float" ? "float" : "stand"];
    if (pose === "stand") parts.push(legs(A_LEGS.stand));
    if (pose === "run") parts.push(legs(A_LEGS.run));
    if (pose === "float") parts.push(legs(A_LEGS.float));
    if (sit) {
      // the toes of her shoes peep out from under the hem
      const toes = oval(-10, 0.6, 5.6, 3.4) + oval(10, 0.6, 5.6, 3.4);
      parts.push({
        lines: [toes],
        washes: [{ c: PAL.slate, o: 0.85, d: toes }],
      });
    }
    parts.push({
      lines: [s.skirt, s.apron],
      fine: [s.marks, `M-8.6 ${-62 + dy}q-5 -1 -7 3M8.6 ${-62 + dy}q5 -1 7 3`],
      washes: [
        { c: PAL.sky, o: 0.72, d: Z(s.skirt) },
        { c: PAL.slate, o: 0.12, d: Z(s.skirt) },
      ],
      whites: [s.apron],
    });
  }
  // the bodice with the pinafore's bib and straps
  const bodice =
    "M-9 -79C-12 -78 -12 -72 -11 -62L11 -62C12 -72 12 -78 9 -79C4 -80.5 -4 -80.5 -9 -79Z";
  const bib = "M-6 -74L6 -74L7 -62L-7 -62Z";
  if (pose !== "swim")
    parts.push(
      place(
        {
          lines: [bodice, bib],
          fine: ["M-6 -74L-8.6 -79.4M6 -74L8.6 -79.4"],
          washes: [
            { c: PAL.sky, o: 0.72, d: bodice },
            { c: PAL.slate, o: 0.12, d: bodice },
            { ...SKIN, d: "M-2.4 -81L2.4 -81L2.4 -78L-2.4 -78Z" },
          ],
          whites: [bib],
        },
        U,
      ),
    );
  for (const a of hand) parts.push(place(aliceArm(a), U));
  parts.push(
    place(
      aliceHead({ mood, look, up }),
      `translate(${A_HEAD[0]} ${A_HEAD[1] + dy}) rotate(${tilt})`,
    ),
  );
  return merge(...parts);
}

/** Where a hand of Alice's (arm list, index) ends, for things she holds. */
export const aliceHand = (arms, i = 1, sit = false) => {
  const [x, y] = arms[i][arms[i].length - 1];
  return [x, y + (sit ? 30 : 0)];
};

// =============================================================================================
// HER BIG SISTER, sitting on the grass facing us (bottom centre at 0,0), about 100 tall: brown
// (terracotta) hair pinned up in a bun, a long green dress spread round her, a white collar.
// Head at SIS_HEAD; arms from the shoulders (±14, -62). mood as for faceMarks.
// =============================================================================================
export const SIS_HEAD = [0, -82];
export const SIS_ARMS = {
  // holding an open book in front of her (the book at SIS_BOOK)
  read: [
    [
      [-14, -62, 6],
      [-18, -50, 5.4],
      [-10, -42, 5],
    ],
    [
      [14, -62, 6],
      [18, -50, 5.4],
      [10, -42, 5],
    ],
  ],
  lap: [
    [
      [-14, -62, 6],
      [-19, -50, 5.4],
      [-14, -38, 5],
    ],
    [
      [14, -62, 6],
      [19, -50, 5.4],
      [14, -38, 5],
    ],
  ],
  // right hand reaching down to stroke something lying in her lap
  stroke: [
    [
      [-14, -62, 6],
      [-19, -50, 5.4],
      [-14, -38, 5],
    ],
    [
      [14, -62, 6],
      [22, -46, 5.4],
      [18, -30, 5],
    ],
  ],
};
export const SIS_BOOK = [0, -44];
export function sisterHead({ mood = "smile", look = 0, up = 0 } = {}) {
  const face = "M-12 -2C-12.4 10 -6.6 15 0 15C6.6 15 12.4 10 12 -2";
  const faceFill = `${face}C10 -8 6 -10 0 -9C-6 -10 -10 -8 -12 -2Z`;
  const top =
    "M-13 3C-15 -11 -8 -17 0 -17C8 -17 15 -11 13 3C12 -4 8 -8 1 -9.6L0 -8L-1 -9.6C-8 -8 -12 -4 -13 3Z";
  const bun = oval(0, -20, 8, 6);
  const m = faceMarks({
    mood,
    ex: 4.6,
    ey: 1,
    my: 8.2,
    r: 1.7,
    w: 3.4,
    look,
    up,
    rw: 2.8,
  });
  return {
    lines: [face, top, bun],
    fine: [
      "M-4 -22q4 3 8 0M-6 -13q2 3 1 6M5 -13q-2 3 -1 6",
      "M0.4 3c1.5 1.1 1.5 2.3 -0.5 2.6",
      ...m.fine,
    ],
    washes: [
      { ...SKIN, d: faceFill },
      { c: PAL.terracotta, o: 0.85, d: `${top}${bun}` },
      { c: PAL.slate, o: 0.3, d: `${top}${bun}` },
      { c: PAL.rose, o: 0.6, d: dot(-8, 6, 2.3) + dot(8, 6, 2.3) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export function sister({
  mood = "smile",
  look = 0,
  up = 0,
  tilt = 0,
  arms = SIS_ARMS.read,
  book = true,
} = {}) {
  const body = "M-10 -67C-15 -66 -16 -60 -15 -52C-15 -46 -14 -42 -13 -38";
  const bodyR = "M10 -67C15 -66 16 -60 15 -52C15 -46 14 -42 13 -38";
  const skirt =
    "M-13 -38C-24 -30 -40 -16 -48 -3C-24 2 24 2 48 -3C40 -16 24 -30 13 -38";
  const fill =
    "M-10 -67C-15 -66 -16 -60 -15 -52C-15 -46 -14 -42 -13 -38C-24 -30 -40 -16 -48 -3C-24 2 24 2 48 -3C40 -16 24 -30 13 -38C14 -42 15 -46 15 -52C16 -60 15 -66 10 -67Z";
  const collar =
    "M-9.6 -67.4C-8 -62 -2 -61.6 0 -64.6C2 -61.6 8 -62 9.6 -67.4C4 -69 -4 -69 -9.6 -67.4Z";
  const toes = oval(-14, 0.4, 6, 3.4) + oval(14, 0.4, 6, 3.4);
  const parts = [
    { lines: [toes], washes: [{ c: PAL.terracotta, o: 0.8, d: toes }] },
    {
      lines: [body, bodyR, skirt],
      fine: [
        collar,
        "M-30 -16q-5 5 -8 10M30 -16q5 5 8 10M-8 -24q-1 10 -2 20M9 -26q1 10 2 22",
      ],
      washes: [
        { c: PAL.green, o: 0.68, d: fill },
        { ...SKIN, d: "M-2.6 -70L2.6 -70L2.6 -66L-2.6 -66Z" },
      ],
      whites: [collar],
    },
  ];
  for (const a of arms)
    parts.push(arm(a, [{ c: PAL.green, o: 0.68 }], { hand: 3.8 }));
  if (book)
    parts.push(place(openBook(), `translate(${SIS_BOOK[0]} ${SIS_BOOK[1]})`));
  parts.push(
    place(
      sisterHead({ mood, look, up }),
      `translate(${SIS_HEAD[0]} ${SIS_HEAD[1]}) rotate(${tilt})`,
    ),
  );
  return merge(...parts);
}

/** The sister's open book (centre of the spine at 0,0), about 34 wide: no pictures, just lines. */
export function openBook() {
  const cover = "M-17 -9L0 -6L17 -9L18 5L0 8L-18 5Z";
  const pages = "M-15 -8L0 -5L15 -8L16 4L0 7L-16 4Z";
  return {
    lines: [cover, "M0 -6L0 8"],
    fine: [
      "M-12 -4L-3 -2.6M-12 -1L-3 0.4M-12 2L-4 3.4M3 -2.6L12 -4M3 0.4L12 -1M4 3.4L12 2",
    ],
    washes: [{ c: PAL.red, o: 0.75, d: cover }],
    whites: [pages],
  };
}

// =============================================================================================
// THE WHITE RABBIT (feet at 0,0, facing right), about 108 tall with his ears: white fur, long ears
// lined with pink, a pink nose and a round pink eye; a red waistcoat with two buttons and a golden
// watch chain. pose: run (striding along, looking at the watch in his paw), fright (springing back
// with his paws flung up, eye wide), hind (only his body, legs and tail: the rest is already down
// the hole).
// =============================================================================================
const rHead =
  "M-4 -62C-5 -72 4 -76 12 -74C19 -72 23 -66 23 -60C23 -55 19 -52 13 -51C6 -50 -3 -53 -4 -62Z";
const rEar1 = limb([
  [2, -71, 7],
  [-1, -85, 8.6],
  [-4, -99, 7],
  [-5, -106, 3],
]);
const rEar2 = limb([
  [8, -73, 6.6],
  [9, -88, 8],
  [9, -101, 6.6],
  [8, -108, 3],
]);
const rLin1 = limb([
  [0.6, -78, 2.4],
  [-1.4, -88, 4.2],
  [-3.6, -100, 2.4],
]);
const rLin2 = limb([
  [8.4, -80, 2.4],
  [9, -90, 4],
  [8.8, -102, 2.2],
]);
const rTorso =
  "M-2 -52C-12 -48 -16 -36 -14 -24C-12 -14 -4 -10 4 -10C12 -10 16 -16 16 -26C16 -38 12 -48 4 -52";
const rVest =
  "M2 -50C10 -47 15 -38 16 -28C16 -21 14 -16 10 -13C6 -18 4 -24 3.6 -32C3 -40 2 -46 2 -50Z";
const rTail = oval(-15, -20, 6.4, 6);
const R_LEGS = {
  run: [
    [
      [-4, -18, 10],
      [-12, -11, 7.4],
      [-18, -9, 5.4],
      [-28, -13, 4.6],
    ],
    [
      [2, -18, 10],
      [8, -9, 7.4],
      [10, -3, 5.4],
      [22, -2, 4.6],
    ],
  ],
  fright: [
    [
      [-4, -18, 10],
      [-11, -9, 7.4],
      [-9, -1, 5.4],
      [1, 5, 4.6],
    ],
    [
      [2, -18, 10],
      [10, -10, 7.4],
      [8, -2, 5.4],
      [19, 3, 4.6],
    ],
  ],
};
const R_ARMS = {
  run: [
    [
      [0, -46, 5],
      [-8, -40, 4.6],
      [-12, -32, 4.2],
    ],
    [
      [5, -46, 5],
      [13, -41, 4.6],
      [21, -46, 4.2],
    ],
  ],
  fright: [
    [
      [0, -46, 5],
      [-6, -58, 4.6],
      [-9, -70, 4.2],
    ],
    [
      [5, -46, 5],
      [12, -58, 4.6],
      [17, -70, 4.2],
    ],
  ],
};
export const RABBIT_WATCH = [25, -49];
const FUR = { c: PAL.grey, o: 0.2 };
export function whiteRabbit({ pose = "run" } = {}) {
  if (pose === "hind") return rabbitHind();
  const lp = R_LEGS[pose];
  const legParts = lp.map((l) => {
    const d = limb(l);
    return { lines: [d], washes: [{ ...FUR, d: Z(d) }] };
  });
  const vestButtons = dot(9, -40, 1.3) + dot(10.6, -31, 1.3);
  const body = {
    lines: [rTorso, rVest],
    fine: [vestButtons, "M10 -30C2 -26 -6 -28 -10 -34"],
    washes: [
      { ...FUR, d: Z(rTorso) },
      { c: PAL.red, o: 0.8, d: rVest },
    ],
    whites: [rTail],
    once: [],
  };
  const tail = { fine: [rTail, "M-19 -22l2 1M-14 -24l1 2"] };
  const ears = pose === "fright" ? "rotate(14 6 -72)" : "";
  const e1 = ears
    ? place({ lines: [rEar1, rLin1] }, ears).lines
    : [rEar1, rLin1];
  const e2 = ears
    ? place({ lines: [rEar2, rLin2] }, ears).lines
    : [rEar2, rLin2];
  const wide = pose === "fright";
  const head = {
    lines: [rHead, e1[0], e2[0]],
    fine: [
      e1[1],
      e2[1],
      "M22 -58q-1 3 -4 3",
      "M21 -60l9 -3M21 -58l9 1M20 -57l7 4",
      ...(wide ? [dot(13, -64, 3)] : []),
    ],
    washes: [
      { ...FUR, d: `${rHead}${Z(e1[0])}${Z(e2[0])}` },
      { c: PAL.rose, o: 0.85, d: `${Z(e1[1])}${Z(e2[1])}` },
      {
        c: PAL.rose,
        o: 0.95,
        d: "M21 -62C22 -63 24 -62.4 23.6 -60.4C23 -59 21.6 -59.4 21 -62Z",
      },
      { c: PAL.rose, o: 0.5, d: dot(10, -57, 2.4) },
    ],
    whites: wide ? [dot(13, -64, 3)] : [],
    fills: [dot(13.6, -64, wide ? 1.5 : 1.9)],
    glints: [dot(13, -64.8, 0.6)],
  };
  const armParts = R_ARMS[pose].map((a) => {
    const d = limb(a.slice(0, -1).concat([a[a.length - 1]]));
    const [x, y] = a[a.length - 1];
    const paw = dot(x, y, 3);
    return {
      lines: [d],
      fine: [paw],
      washes: [
        { ...FUR, d: Z(d) },
        { ...FUR, d: paw },
      ],
    };
  });
  const parts = [armParts[0], ...legParts, body, tail, head, armParts[1]];
  if (pose === "run") {
    parts.push(
      place(
        watch(),
        `translate(${RABBIT_WATCH[0]} ${RABBIT_WATCH[1]}) rotate(-10)`,
      ),
      { fine: ["M10 -34C16 -30 22 -36 23 -44"] },
    );
  } else {
    // fright marks round his head
    parts.push({
      fine: ["M-12 -82l-6 -4M-10 -74l-8 0M32 -78l6 -5M34 -68l8 -1"],
    });
  }
  return merge(...parts);
}

/**
 * The White Rabbit diving head first down the hole (the mouth of the hole at y = 0): all we see is
 * his round white rump with its fluffy tail, the hem of his red waistcoat and his two long hind
 * feet kicking up in the air, pink pads showing.
 */
function rabbitHind() {
  const rump = "M-15 2C-19 -12 -14 -30 0 -32C14 -30 19 -12 15 2";
  const rumpFill = `${rump}Z`;
  const vest = "M-16.4 -6C-6 -2 6 -2 16.4 -6L15.6 2L-15.6 2Z";
  const tail = oval(0, -27, 8, 7);
  const legL = limb([
    [-9, -20, 10],
    [-20, -30, 7],
    [-27, -44, 5.4],
  ]);
  const legR = limb([
    [9, -20, 10],
    [19, -32, 7],
    [23, -46, 5.4],
  ]);
  const footL = "M-30 -40C-36 -48 -38 -58 -34 -62C-30 -64 -26 -56 -24 -46Z";
  const footR = "M20 -42C20 -52 22 -62 27 -64C31 -64 31 -54 27 -44Z";
  const pads = oval(-33, -57, 2, 3.4) + oval(27.6, -58, 2, 3.4);
  return {
    lines: [legL, legR, footL, footR, rump],
    fine: [tail, "M-4 -31l2 2M3 -32l1 2M-8 -27l2 1", "M-6 -14q6 3 12 0"],
    washes: [
      { ...FUR, d: `${rumpFill}${Z(legL)}${Z(legR)}${footL}${footR}` },
      { c: PAL.red, o: 0.85, d: vest },
      { c: PAL.rose, o: 0.9, d: pads },
    ],
    whites: [tail],
  };
}

/** The White Rabbit's golden pocket watch (centre 0,0), about 12 wide. */
export function watch() {
  const c = dot(0, 0, 6);
  const face = dot(0, 0, 4.2);
  return {
    lines: [c],
    fine: ["M-1.4 -6.4L-1.4 -8.4L1.4 -8.4L1.4 -6.4", "M0 0L0 -3M0 0L2.4 1"],
    washes: [{ c: PAL.ochre, o: 0.95, d: c }],
    whites: [face],
  };
}

/** A white kid glove (wrist at 0,0, fingers up), about 14 tall. */
export function glove() {
  const g =
    "M-4 0L-5 -6C-7 -8 -7 -10 -6 -11L-4 -9L-4 -14C-4 -15.6 -2 -15.6 -2 -14L-1.6 -10L-1 -16C-1 -17.6 1 -17.6 1 -16L1.2 -10L2 -15C2.2 -16.4 4 -16.4 4 -15L3.8 -9.6L5 -13C5.4 -14.2 7 -14 6.8 -12.6L5 -4L4 0Z";
  return {
    lines: [g],
    fine: ["M-4 -2L4 -2"],
    washes: [{ c: PAL.grey, o: 0.25, d: g }],
  };
}

/** His little folding fan (pivot at 0,0, opening upwards), about 30 wide. */
export function fan() {
  const outer = "M0 0L-15 -14C-8 -22 8 -22 15 -14Z";
  const ribs = "M0 0L-9 -19M0 0L-3 -21M0 0L3 -21M0 0L9 -19";
  return {
    lines: [outer],
    fine: [ribs, "M-10 -12C-4 -16 4 -16 10 -12"],
    washes: [{ c: PAL.rose, o: 0.8, d: outer }],
  };
}

// =============================================================================================
// THE MOUSE: a little brown mouse swimming, facing left (the waterline at y = 0): his head, a
// round ear, bright eye, pointed nose and whiskers, the hump of his back and the tip of his tail.
// =============================================================================================
export function swimmingMouse() {
  const head =
    "M10 1C10 -6 5 -11 -2 -10.6C-8 -10 -12 -5 -17 -0.6C-12 1.6 -6 2 0 2C4 2 8 2 10 1Z";
  const ear = oval(4, -12, 5.4, 6);
  const inner = oval(4, -12, 2.8, 3.4);
  const back = "M9 0C14 -6 24 -7 30 0";
  const tail = "M32 1C36 -4 38 -10 44 -12";
  return {
    lines: [head, ear, back],
    fine: [inner, tail, "M-16 -1l-7 -3M-16 0l-7 1M-15 1l-5 4"],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: `${head}${ear}${back}Z` },
      { c: PAL.grey, o: 0.55, d: `${head}${ear}${back}Z` },
      { c: PAL.rose, o: 0.8, d: inner },
    ],
    fills: [dot(-6, -5, 1.6), dot(-17.4, -0.6, 1.4)],
    glints: [dot(-6.4, -5.6, 0.5)],
  };
}

// =============================================================================================
// THE HALL: the little three-legged table all made of glass (feet at 0,0, top at y = -84, about
// 76 wide), the tiny golden key, the little bottle with a paper label round its neck, the doors.
// =============================================================================================
export const TABLE_TOP = -84;
export function glassTable() {
  const top = oval(0, -84, 38, 7);
  const rim = "M-38 -84C-38 -80 -20 -76 0 -76C20 -76 38 -80 38 -84";
  const legs = [
    limb([
      [-30, -80, 3.6],
      [-34, 0, 3],
    ]),
    limb([
      [30, -80, 3.6],
      [34, 0, 3],
    ]),
    limb([
      [0, -76, 3.6],
      [0, 4, 3],
    ]),
  ];
  return {
    lines: [top, rim, ...legs],
    fine: [],
    washes: [
      { c: PAL.sky, o: 0.35, d: `${top}${rim}Z` },
      { c: PAL.sky, o: 0.45, d: legs.map(Z).join("") },
    ],
    glints: [
      "M-28 -86C-18 -89 -6 -90 4 -89C-6 -88 -18 -87 -28 -86Z",
      "M-31 -70L-32 -30L-31.4 -30L-30.4 -70Z",
    ],
  };
}

/** The tiny golden key (the ring at 0,0, the blade to the right), about 18 long. */
export function goldenKey() {
  const ring =
    "M-4 0C-4 -2.4 -2.2 -4 0 -4C2.2 -4 4 -2.4 4 0C4 2.4 2.2 4 0 4C-2.2 4 -4 2.4 -4 0Z";
  const hole = dot(0, 0, 1.6);
  const shaft =
    "M4 -1.2L16 -1.2L16 4L13.6 4L13.6 1.2L11.6 1.2L11.6 3L10 3L10 1.2L4 1.2Z";
  return {
    lines: [ring, shaft],
    washes: [
      { c: PAL.ochre, o: 1, d: `${ring}${shaft}` },
      { c: PAL.terracotta, o: 0.25, d: `${ring}${shaft}` },
    ],
    whites: [hole],
  };
}

/** The little bottle (bottom centre at 0,0), about 26 tall, a paper label tied round its neck. */
export function bottle() {
  const b =
    "M-7 0L7 0C8.6 -7 8.4 -13 4 -16L3.4 -21L-3.4 -21L-4 -16C-8.4 -13 -8.6 -7 -7 0Z";
  const liquid =
    "M-7.6 -8C-3 -6.6 3 -9 7.8 -8C8 -4 7.6 -2 7 0L-7 0C-7.6 -3 -7.8 -5 -7.6 -8Z";
  const cork = "M-3 -21L-3.6 -26L3.6 -26L3 -21Z";
  const label = "M4 -18L14 -15L12 -4L2 -7Z";
  return {
    lines: [b, cork],
    fine: [
      label,
      "M-3.4 -18.6C0 -17 2 -17.4 4 -18",
      "M5 -12.6q2 -1 4 0.6M4.4 -9.6q2 -1 5 0.4",
    ],
    washes: [
      { c: PAL.sky, o: 0.3, d: b },
      { c: PAL.red, o: 0.75, d: liquid },
      { c: PAL.terracotta, o: 0.8, d: cork },
    ],
    whites: [label],
    glints: ["M-5 -12C-6 -9 -6 -6 -5.4 -3L-4.4 -3C-4.8 -6 -4.8 -9 -4 -12Z"],
  };
}

/** A jar of orange marmalade (bottom centre 0,0), about 16 tall, with a blank paper label. */
export function marmalade() {
  const jar = "M-7 -13C-8 -9 -8 -4 -7 0L7 0C8 -4 8 -9 7 -13Z";
  const lid = "M-8 -13L8 -13L8 -17L-8 -17Z";
  const label = "M-7.4 -9L7.4 -9L7.6 -4L-7.6 -4Z";
  return {
    lines: [jar, lid],
    fine: [label],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: jar },
      { c: PAL.ochre, o: 0.9, d: jar },
      { c: PAL.red, o: 0.6, d: lid },
    ],
    whites: [label],
  };
}

/** A tall arched door (bottom centre 0,0), w wide and h tall, with a keyhole. tint: wash colour. */
export function door(w = 40, h = 90, tint = PAL.terracotta) {
  const r = w / 2;
  const d = `M${-r} 0L${-r} ${-h + r}C${-r} ${f(-h + r * 0.45)} ${f(-r * 0.55)} ${-h} 0 ${-h}C${f(r * 0.55)} ${-h} ${r} ${f(-h + r * 0.45)} ${r} ${-h + r}L${r} 0`;
  const panel = `M${f(-r * 0.6)} ${f(-h * 0.12)}L${f(-r * 0.6)} ${f(-h * 0.5)}L${f(r * 0.6)} ${f(-h * 0.5)}L${f(r * 0.6)} ${f(-h * 0.12)}Z`;
  const kx = f(r * 0.66);
  const ky = f(-h * 0.46);
  return {
    lines: [d],
    fine: [panel, `M${kx} ${ky + 2}l-1 4l2 0Z`],
    washes: [
      { c: tint, o: 0.55, d: Z(d) },
      { c: PAL.ochre, o: 0.3, d: Z(d) },
    ],
    fills: [dot(kx, ky + 1.4, 1.3)],
  };
}

// =============================================================================================
// OUTSIDE: a leafy tree (trunk foot at 0,0) and a falling leaf.
// =============================================================================================
export function tree({ h = 150, r = 70 } = {}) {
  const trunk = `M-12 0C-10 -${h * 0.3} -9 -${h * 0.6} -11 -${h}M12 0C10 -${h * 0.3} 9 -${h * 0.6} 13 -${h}`;
  const trunkFill = `M-12 0C-10 -${h * 0.3} -9 -${h * 0.6} -11 -${h}L13 -${h}C9 -${h * 0.6} 10 -${h * 0.3} 12 0Z`;
  const cy = -h - r * 0.55;
  let crown = "";
  const n = 11;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    const x = Math.cos(a) * r;
    const y = cy + Math.sin(a) * r * 0.72;
    if (i === 0) crown += `M${f(x)} ${f(y)}`;
    else {
      const m = a - Math.PI / n;
      crown += `Q${f(Math.cos(m) * r * 1.2)} ${f(cy + Math.sin(m) * r * 0.86)} ${f(x)} ${f(y)}`;
    }
  }
  crown += "Z";
  return {
    lines: [crown, trunk],
    fine: [
      `M-4 -${h * 0.4}q3 6 1 12M4 -${h * 0.7}q-3 6 -1 10`,
      `M-${r * 0.5} ${f(cy)}q6 -6 12 0M${r * 0.2} ${f(cy - r * 0.3)}q6 -6 12 0M${r * 0.3} ${f(cy + r * 0.3)}q6 -6 12 0`,
    ],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: trunkFill },
      { c: PAL.ochre, o: 0.4, d: trunkFill },
      { c: PAL.green, o: 0.7, d: crown },
    ],
  };
}

/** A dry leaf (stalk at 0,0, pointing up), about 12 long; colour: wash. */
export function leaf(colour = PAL.ochre) {
  const d = "M0 0C-5 -3 -5 -9 0 -13C5 -9 5 -3 0 0Z";
  return {
    lines: [d],
    fine: ["M0 1L0 -11"],
    washes: [{ c: colour, o: 0.85, d }],
  };
}
