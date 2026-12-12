import { PAL, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Mr Toad and the Open Road: Toad, the Rat, the Mole, the old grey horse, the yellow caravan, the
// little blue boat and the red motor car, shared by the ten pictures. Each is drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture. Standing characters have their feet at y = 0 and face us; the horse, the
// caravan and the car are seen from the side, the horse and the caravan facing right, the car left.
// Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export { at, compose, dot, f, merge, oval, place };

const Z = (d) => `${d}Z`;
const tr = (d, t) => (t ? transformPath(d, t) : d);

/** A limb along pts with a round hand (or paw) of radius r at its end. */
function arm(pts, fills, { r = 3.6, hand = { c: PAL.rose, o: 0.5 }, handLine = true } = {}) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, r);
  return {
    lines: [d],
    fine: handLine ? [h] : [],
    washes: [...fills.map((w) => ({ ...w, d: Z(d) })), ...(hand ? [{ ...hand, d: h }] : [])],
  };
}

/** Mirrors a list of limb points left to right. */
const mirror = (pts) => pts.map(([x, y, w]) => [-x, y, w]);

/** A little four-pointed twinkle (stars, shine). */
export const twinkle = (x, y, s = 5) => `M${f(x)} ${f(y - s)}L${f(x)} ${f(y + s)}M${f(x - s)} ${f(y)}L${f(x + s)} ${f(y)}`;

/** Motion marks: little curved strokes either side of a head at (x, y) (shaking the head). */
export const shakeMarks = (x, y, w = 16) =>
  `M${f(x - w)} ${f(y - 5)}q-4 5 0 10M${f(x - w - 5)} ${f(y - 7)}q-5 7 0 14M${f(x + w)} ${f(y - 5)}q4 5 0 10M${f(x + w + 5)} ${f(y - 7)}q5 7 0 14`;

// ---------------------------------------------------------------------------------------------
// Mr Toad: round and green-ochre, a wide head with two big eyes bulging on top and a very wide
// mouth, in a checked ochre-and-terracotta coat with a red bow tie. mood: 'happy' (eyes open, wide
// smile), 'dreamy' (eyes shut in happy curves, a huge smile), 'sleep' (eyes shut, a small mouth),
// 'proud' (eyes open, the grandest smile). look: -1, 0 or 1. goggles / cap: his motoring things.
const TOAD_SKIN = [
  { c: PAL.green, o: 0.7 },
  { c: PAL.ochre, o: 0.42 },
];
const tdHead =
  'M-27 -76C-28 -86 -25 -91 -20 -94C-23 -104 -5 -109 -4 -97C-2 -95 2 -95 4 -97C5 -109 23 -104 20 -94C25 -91 28 -86 27 -76C26 -66 14 -62 0 -62C-14 -62 -26 -66 -27 -76Z';
export const TOAD_HEAD = [0, -82];
const TOAD_EYES = [
  [-12, -98],
  [12, -98],
];

export function toadHead({ mood = 'happy', look = 0, goggles = false, cap = false } = {}) {
  const fine = ['M-3.5 -85l0.4 1.4M3.5 -85l-0.4 1.4'];
  const fills = [];
  const glints = [];
  const whites = [];
  const washes = [...TOAD_SKIN.map((w) => ({ ...w, d: tdHead })), { c: PAL.rose, o: 0.5, d: dot(-19, -72, 3.4) + dot(19, -72, 3.4) }];
  const open = mood === 'happy' || mood === 'proud';
  if (open) {
    for (const [x, y] of TOAD_EYES) {
      whites.push(dot(x, y, 5.6));
      fine.push(dot(x, y, 5.6));
      fills.push(dot(x + look * 1.6, y + 0.6, 3));
      glints.push(dot(x + look * 1.6 - 1, y - 0.6, 1));
    }
  } else if (mood === 'dreamy') {
    fine.push('M-17 -97q5 -4.4 10 0M7 -97q5 -4.4 10 0');
  } else {
    fine.push('M-17 -98q5 3.4 10 0M7 -98q5 3.4 10 0');
  }
  if (mood === 'sleep') fine.push('M-12 -72q12 4 24 0');
  else if (mood === 'dreamy' || mood === 'proud') {
    const m = 'M-21 -77C-14 -63 14 -63 21 -77C10 -73 -10 -73 -21 -77Z';
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.7, d: m });
  } else fine.push('M-21 -77C-13 -67 13 -67 21 -77', 'M-22 -79l-1 3.2M22 -79l1 3.2');
  const lines = [tdHead];
  if (goggles) {
    const rims = TOAD_EYES.map(([x, y]) => dot(x, y, 8.6));
    lines.push(...rims, 'M-20.6 -97C-25 -95 -28 -91 -27.5 -86M20.6 -97C25 -95 28 -91 27.5 -86');
    fine.push('M-3.4 -99q3.4 -2.4 6.8 0', ...TOAD_EYES.map(([x, y]) => dot(x, y, 6.4)));
    washes.push({ c: PAL.slate, o: 0.55, d: rims.join('') }, { c: PAL.sky, o: 0.35, d: rims.join('') });
  }
  if (cap) {
    const crown = 'M-21 -104C-22 -118 -8 -124 2 -123C14 -122 22 -114 21 -104C8 -107 -8 -107 -21 -104Z';
    const peak = 'M13 -106C22 -110 31 -108 35 -103C29 -100 20 -101 14 -103';
    lines.push(crown, peak);
    fine.push('M-12 -106C-12 -114 -6 -120 2 -122M-2 -107C0 -114 4 -119 10 -120M-20 -110C-8 -113 8 -113 20 -110');
    washes.push({ c: PAL.slate, o: 0.5, d: crown + Z(peak) }, { c: PAL.terracotta, o: 0.3, d: crown });
  }
  return { lines, fine, washes, whites, fills, glints };
}

const tdCoat = 'M-17 -64C-32 -60 -38 -42 -36 -20C-24 -14 24 -14 36 -20C38 -42 32 -60 17 -64';
const tdShirt = 'M-8.5 -61L0 -45L8.5 -61Z';
const tdBow = 'M0 -62L-8 -67L-8 -57ZM0 -62L8 -67L8 -57Z';
/** The checks of the coat: a grid of fine lines inside an oval, leaving the shirt free. */
function checks() {
  const [cx, cy, rx, ry] = [0, -40, 31, 21];
  let d = '';
  for (const x of [-27, -18, -9, 9, 18, 27]) {
    const h = ry * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2));
    const top = Math.abs(x) < 10 ? Math.max(cy - h, -44) : cy - h;
    d += `M${x} ${f(top)}L${x} ${f(cy + h)}`;
  }
  for (const y of [-54, -46, -38, -30, -23]) {
    const w = rx * Math.sqrt(Math.max(0, 1 - ((y - cy) / ry) ** 2));
    if (y < -44) {
      const gap = ((-45 - y) / 16) * 8.5 + 1.5;
      d += `M${f(cx - w)} ${y}L${f(-gap)} ${y}M${f(gap)} ${y}L${f(cx + w)} ${y}`;
    } else d += `M${f(cx - w)} ${y}L${f(cx + w)} ${y}`;
  }
  return d;
}
const tdChecks = checks();

export const TOAD_ARMS = {
  down: [
    [
      [-25, -57, 9],
      [-34, -44, 8],
      [-36, -31, 7],
    ],
    [
      [25, -57, 9],
      [34, -44, 8],
      [36, -31, 7],
    ],
  ],
  waveL: [
    [
      [-25, -57, 9],
      [-40, -70, 8],
      [-46, -90, 7],
    ],
    [
      [25, -57, 9],
      [34, -44, 8],
      [36, -31, 7],
    ],
  ],
  wide: [
    [
      [-25, -58, 9],
      [-42, -68, 8],
      [-58, -78, 7],
    ],
    [
      [25, -58, 9],
      [42, -68, 8],
      [58, -78, 7],
    ],
  ],
  // leading the horse: the right hand held up and out
  lead: [
    [
      [-25, -57, 9],
      [-34, -44, 8],
      [-36, -31, 7],
    ],
    [
      [25, -57, 9],
      [40, -62, 8],
      [54, -70, 7],
    ],
  ],
  // sitting with his hands in his lap
  lap: [
    [
      [-25, -57, 9],
      [-30, -42, 8],
      [-14, -34, 7],
    ],
    [
      [25, -57, 9],
      [30, -42, 8],
      [14, -34, 7],
    ],
  ],
};
const tdLegs = [
  limb([
    [-17, -22, 12],
    [-21, -12, 10],
    [-21, -5, 9],
  ]),
  limb(
    mirror([
      [-17, -22, 12],
      [-21, -12, 10],
      [-21, -5, 9],
    ]),
  ),
];
const tdFeet = 'M-35 0C-35 -5 -28 -7 -21 -6C-14 -7 -9 -4 -9 0ZM35 0C35 -5 28 -7 21 -6C14 -7 9 -4 9 0Z';
const tdToes = 'M-29 0l1 -3M-22 0l0 -3.4M-15 0l-1 -3M29 0l-1 -3M22 0l0 -3.4M15 0l1 -3';
// sitting on the road, his legs stretched out in front of him, the soles of his feet turned up
const tdSitLegs = [
  limb([
    [-16, -22, 12],
    [-30, -13, 10],
    [-43, -8, 9],
  ]),
  limb(
    mirror([
      [-16, -22, 12],
      [-30, -13, 10],
      [-43, -8, 9],
    ]),
  ),
];
const tdSoles = oval(-50, -11, 6, 9.5) + oval(50, -11, 6, 9.5);
const tdSoleToes = 'M-53 -18l-1 -3M-50 -19l0 -3.4M-47 -18l1 -3M53 -18l1 -3M50 -19l0 -3.4M47 -18l-1 -3';

export function toad({ mood = 'happy', look = 0, arms = TOAD_ARMS.down, sit = false, goggles = false, cap = false } = {}) {
  const coat = [
    { c: PAL.ochre, o: 0.72 },
    { c: PAL.terracotta, o: 0.32 },
  ];
  const legs = sit ? tdSitLegs : tdLegs;
  const body = {
    lines: [...legs, tdCoat, 'M-36 -20C-24 -14 24 -14 36 -20'],
    fine: [sit ? tdSoles : tdFeet, sit ? tdSoleToes : tdToes, tdChecks, tdShirt, tdBow],
    washes: [
      ...TOAD_SKIN.map((w) => ({
        ...w,
        d: legs.map(Z).join('') + (sit ? tdSoles : tdFeet),
      })),
      ...coat.map((w) => ({ ...w, d: Z(tdCoat) })),
      { c: PAL.red, o: 0.8, d: tdBow },
    ],
    whites: [tdShirt],
    fills: [dot(3.5, -36, 1.4), dot(3.5, -27, 1.4)],
  };
  const sleeve = arms.map((pts) =>
    arm(pts, [...coat, { c: PAL.terracotta, o: 0.12 }], {
      r: 4.4,
      hand: { c: PAL.green, o: 0.8 },
    }),
  );
  return merge(body, ...sleeve, toadHead({ mood, look, goggles, cap }));
}

// ---------------------------------------------------------------------------------------------
// The Water Rat: brown-grey, a pointed face with a black nose and long whiskers, small round ears,
// a little red waistcoat and a long tail. mood: 'happy', 'smile' (eyes shut, smiling), 'cross'.
const RAT_FUR = [
  { c: PAL.grey, o: 0.85 },
  { c: PAL.terracotta, o: 0.32 },
];
const rtHead = 'M-14 -80C-15 -92 -7 -98 0 -98C7 -98 15 -92 14 -80C13 -72 6 -64 2 -61C1 -60 -1 -60 -2 -61C-6 -64 -13 -72 -14 -80Z';
const rtEars = 'M-9 -95C-13 -105 -24 -102 -21 -91C-20 -89 -17 -87 -14 -87M9 -95C13 -105 24 -102 21 -91C20 -89 17 -87 14 -87';
const rtEarFill =
  'M-9 -95C-13 -105 -24 -102 -21 -91C-20 -89 -17 -87 -14 -87C-13 -91 -11 -93 -9 -95ZM9 -95C13 -105 24 -102 21 -91C20 -89 17 -87 14 -87C13 -91 11 -93 9 -95Z';
const rtEarIn = 'M-11 -95C-14 -101 -20 -99 -18 -92ZM11 -95C14 -101 20 -99 18 -92Z';
const rtWhiskers = 'M-5 -65L-19 -68M-5 -63.5L-18 -60M5 -65L19 -68M5 -63.5L18 -60';
export const RAT_HEAD = [0, -80];

export function ratHead({ mood = 'happy', look = 0 } = {}) {
  const fine = [rtEarIn, rtWhiskers];
  const fills = [dot(0, -61.5, 2.6)];
  const glints = [dot(-0.8, -62.4, 0.7)];
  if (mood === 'smile') fine.push('M-8.5 -82q3 -3 6 0M2.5 -82q3 -3 6 0', 'M-4.5 -67q4.5 3.4 9 0');
  else {
    for (const x of [-5.5, 5.5]) {
      fills.push(dot(x + look * 1.2, -82, 2.3));
      glints.push(dot(x + look * 1.2 - 0.7, -82.8, 0.7));
    }
    if (mood === 'cross') fine.push('M-9.5 -88L-2.5 -85M9.5 -88L2.5 -85', 'M-4 -66.5q4 -2 8 0');
    else fine.push('M-4.5 -67q4.5 3.4 9 0');
  }
  return {
    lines: [rtEars, rtHead],
    fine,
    washes: [...RAT_FUR.map((w) => ({ ...w, d: rtHead + rtEarFill })), { c: PAL.rose, o: 0.6, d: rtEarIn }],
    fills,
    glints,
  };
}

const rtBody = 'M-9 -62C-21 -57 -24 -38 -20 -18C-12 -14 12 -14 20 -18C24 -38 21 -57 9 -62';
const rtBelly = oval(0, -32, 8, 12);
const rtVest = 'M-13 -58C-19 -50 -21 -38 -18.5 -28L-4 -28L0 -50L4 -28L18.5 -28C21 -38 19 -50 13 -58C8 -60 -8 -60 -13 -58Z';
const rtTail = limb([
  [13, -18, 4.2],
  [28, -12, 3.6],
  [42, -4, 2.8],
  [54, -5, 2.2],
  [60, -13, 1.6],
]);
export const RAT_ARMS = {
  down: [
    [
      [-14, -55, 6.5],
      [-20, -43, 6],
      [-21, -33, 5.5],
    ],
    [
      [14, -55, 6.5],
      [20, -43, 6],
      [21, -33, 5.5],
    ],
  ],
  // shaking his right fist up in the air, the left on his hip
  fist: [
    [
      [-14, -55, 6.5],
      [-25, -45, 6],
      [-17, -35, 5.5],
    ],
    [
      [14, -55, 6.5],
      [27, -64, 6],
      [30, -82, 5.5],
    ],
  ],
  hips: [
    [
      [-14, -55, 6.5],
      [-25, -45, 6],
      [-17, -35, 5.5],
    ],
    [
      [14, -55, 6.5],
      [25, -45, 6],
      [17, -35, 5.5],
    ],
  ],
  // rowing: both arms held forward and out to the oars
  row: [
    [
      [-14, -55, 6.5],
      [-24, -46, 6],
      [-32, -40, 5.5],
    ],
    [
      [14, -55, 6.5],
      [24, -46, 6],
      [32, -40, 5.5],
    ],
  ],
};
const rtLegs = [
  limb([
    [-9, -20, 8],
    [-10, -10, 7],
    [-10, -4, 6.5],
  ]),
  limb(
    mirror([
      [-9, -20, 8],
      [-10, -10, 7],
      [-10, -4, 6.5],
    ]),
  ),
];
const rtFeet = oval(-13, -1.6, 7, 2.8) + oval(13, -1.6, 7, 2.8);

export function rat({ mood = 'happy', look = 0, arms = RAT_ARMS.down, upper = false, tail = true } = {}) {
  const body = {
    lines: [...(upper ? [] : rtLegs), ...(tail && !upper ? [rtTail] : []), rtBody, rtVest],
    fine: [...(upper ? [] : [rtFeet]), 'M-2.6 -45.5l0 0.1M-3.8 -36.5l0 0.1'],
    washes: [
      ...RAT_FUR.map((w) => ({
        ...w,
        d: Z(rtBody) + (upper ? '' : rtLegs.map(Z).join('') + (tail ? Z(rtTail) : '')),
      })),
      { c: PAL.ochre, o: 0.35, d: rtBelly },
      { c: PAL.red, o: 0.72, d: rtVest },
      ...(upper ? [] : [{ c: PAL.rose, o: 0.55, d: rtFeet }]),
    ],
    fills: [dot(-3, -44, 1.2), dot(3, -44, 1.2), dot(-3.6, -36, 1.2), dot(3.6, -36, 1.2)],
  };
  const paws = arms.map((pts) => arm(pts, RAT_FUR, { r: 3.4, hand: { c: PAL.rose, o: 0.55 } }));
  return merge(body, ...paws, ratHead({ mood, look }));
}

// ---------------------------------------------------------------------------------------------
// The Mole: small, round and velvety dark grey, with a pointed pink snout, tiny bright eyes, and
// pink spade-like hands and feet. mood: 'happy', 'smile' (eyes shut, smiling).
const MOLE_FUR = [
  { c: PAL.slate, o: 0.8 },
  { c: PAL.ink, o: 0.16 },
];
const mlBody = 'M-13 -50C-13 -60 -7 -65 0 -65C7 -65 13 -60 13 -50C16 -42 20 -30 18 -16C12 -11 -12 -11 -18 -16C-20 -30 -16 -42 -13 -50Z';
const mlSnout = 'M-4.5 -48C-4 -52 4 -52 4.5 -48C4 -44 1.6 -41.5 0 -41.5C-1.6 -41.5 -4 -44 -4.5 -48Z';
const mlFur = 'M-14 -34l-3 -1M15 -30l3 -1M-8 -60l-1 -3M8 -60l1 -3M0 -64l0 -3';
export const MOLE_HEAD = [0, -51];

export function moleHead({ mood = 'happy', look = 0 } = {}) {
  const head = 'M-13 -50C-13 -60 -7 -65 0 -65C7 -65 13 -60 13 -50C13 -42 7 -37 0 -37C-7 -37 -13 -42 -13 -50Z';
  return moleFace({ mood, look }, { lines: [head], washes: MOLE_FUR.map((w) => ({ ...w, d: head })) });
}

function moleFace({ mood, look }, base) {
  const fine = [mlSnout, 'M-4 -46L-11 -47M-4 -44.5L-10.5 -42M4 -46L11 -47M4 -44.5L10.5 -42'];
  const fills = [dot(0, -50.2, 1.3)];
  const glints = [];
  const whites = [dot(-5.5, -55, 2.4), dot(5.5, -55, 2.4)];
  if (mood === 'smile') {
    fine.push('M-8 -55q2.5 -2.4 5 0M3 -55q2.5 -2.4 5 0');
  } else {
    for (const x of [-5.5, 5.5]) {
      fills.push(dot(x + look * 0.8, -55, 1.5));
      glints.push(dot(x + look * 0.8 - 0.5, -55.6, 0.5));
    }
  }
  fine.push('M-3 -39.4q3 2 6 0');
  return {
    lines: base.lines,
    fine: [...(base.fine ?? []), ...fine],
    washes: [...base.washes, { c: PAL.grey, o: 0.5, d: oval(0, -50, 9, 7) }, { c: PAL.rose, o: 0.85, d: mlSnout }],
    whites: mood === 'smile' ? [] : whites,
    fills,
    glints,
  };
}

export const MOLE_ARMS = {
  down: [
    [
      [-14, -40, 6],
      [-19, -31, 5.5],
      [-21, -24, 5],
    ],
    [
      [14, -40, 6],
      [19, -31, 5.5],
      [21, -24, 5],
    ],
  ],
  // carrying something in front of him with both hands
  carry: [
    [
      [-14, -40, 6],
      [-17, -30, 5.5],
      [-8, -26, 5],
    ],
    [
      [14, -40, 6],
      [17, -30, 5.5],
      [8, -26, 5],
    ],
  ],
  // one hand reaching out to the right and down (trailing in the water, stroking the horse)
  reachR: [
    [
      [-14, -40, 6],
      [-19, -31, 5.5],
      [-21, -24, 5],
    ],
    [
      [14, -40, 6],
      [26, -38, 5.5],
      [36, -32, 5],
    ],
  ],
  wave: [
    [
      [-14, -40, 6],
      [-19, -31, 5.5],
      [-21, -24, 5],
    ],
    [
      [14, -40, 6],
      [24, -48, 5.5],
      [27, -60, 5],
    ],
  ],
};
const mlLegs = [
  limb([
    [-8, -16, 7],
    [-8, -6, 6.5],
    [-8, -3, 6],
  ]),
  limb(
    mirror([
      [-8, -16, 7],
      [-8, -6, 6.5],
      [-8, -3, 6],
    ]),
  ),
];
const mlFeet = oval(-10, -1.8, 6.5, 2.8) + oval(10, -1.8, 6.5, 2.8);

export function mole({ mood = 'happy', look = 0, arms = MOLE_ARMS.down, upper = false } = {}) {
  const base = {
    lines: [...(upper ? [] : mlLegs), mlBody],
    fine: [mlFur, ...(upper ? [] : [mlFeet])],
    washes: [
      ...MOLE_FUR.map((w) => ({
        ...w,
        d: mlBody + (upper ? '' : mlLegs.map(Z).join('')),
      })),
      ...(upper ? [] : [{ c: PAL.rose, o: 0.8, d: mlFeet }]),
    ],
  };
  const paws = arms.map((pts) => arm(pts, MOLE_FUR, { r: 4.4, hand: { c: PAL.rose, o: 0.85 } }));
  const claws = arms.map((pts) => {
    const [x, y] = pts[pts.length - 1];
    return {
      fine: [`M${f(x - 2.6)} ${f(y + 3.4)}l-0.6 2M${f(x)} ${f(y + 4.2)}l0 2M${f(x + 2.6)} ${f(y + 3.4)}l0.6 2`],
    };
  });
  return merge(moleFace({ mood, look }, base), ...paws, ...claws);
}

// ---------------------------------------------------------------------------------------------
// The old grey horse (hooves at y = 0, facing right): grey and gentle, a long head with heavy
// eyelids (he is a bit grumpy about all this), a dark mane and tail and a terracotta collar.
// pose: 'stand', 'graze' (head down to the grass) or 'rear' (up on his back legs in fright).
const HORSE_COAT = [
  { c: PAL.grey, o: 0.85 },
  { c: PAL.slate, o: 0.22 },
];
const hsBody = oval(0, -73, 48, 23);
const hsNeckBack = 'M20 -93C30 -112 44 -130 56 -144';
const hsThroat = 'M70 -114C64 -102 57 -91 49 -80';
const hsNeck = 'M20 -93C30 -112 44 -130 56 -144L70 -114C64 -102 57 -91 49 -80C40 -84 28 -90 20 -93Z';
const hsHead = 'M54 -140C60 -150 72 -151 78 -143C86 -133 94 -121 99 -110C102 -102 97 -96 89 -97C81 -98 75 -104 71 -112C67 -120 58 -128 54 -140Z';
const hsEars = 'M59 -146L57 -160L65 -149M66 -148L69 -161L73 -146';
const hsMane =
  'M22 -94C16 -96 15 -102 20 -104C14 -106 16 -113 22 -113C18 -118 22 -124 28 -122C26 -128 32 -132 37 -129C36 -136 43 -139 47 -134C47 -141 54 -144 57 -140C54 -137 50 -131 46 -124C38 -112 30 -100 22 -94Z';
const hsForelock = 'M62 -148C66 -144 66 -139 62 -135C60 -139 59 -144 62 -148Z';
const hsCollar = 'M22 -99C36 -97 50 -91 57 -84L52 -76C44 -84 32 -89 18 -91Z';
const hsTail = limb([
  [-46, -84, 7],
  [-57, -72, 9],
  [-61, -55, 8],
  [-58, -38, 5],
]);
const hsMuzzle = 'M88 -97C82 -98 78 -104 82 -110C88 -114 96 -114 99 -110C102 -102 97 -96 89 -97Z';
const hsLegPts = {
  front: [
    [32, -58, 12],
    [33, -32, 8],
    [33, -6, 7.5],
  ],
  frontFar: [
    [22, -58, 11],
    [23, -32, 7.5],
    [24, -6, 7],
  ],
  hind: [
    [-33, -62, 15],
    [-28, -34, 8],
    [-31, -6, 7.5],
  ],
  hindFar: [
    [-24, -60, 13],
    [-20, -34, 7.5],
    [-22, -6, 7],
  ],
  // rearing: the front legs bent up
  frontUp: [
    [32, -58, 12],
    [44, -42, 8],
    [36, -28, 7.5],
  ],
  frontFarUp: [
    [22, -58, 11],
    [36, -46, 7.5],
    [30, -32, 7],
  ],
};
const hoof = ([x, y], [px, py]) => {
  const a = (Math.atan2(y - py, x - px) * 180) / Math.PI - 90;
  return transformPath('M-4.6 -1L4.6 -1L5.4 6L-5.4 6Z', `translate(${x} ${y}) rotate(${f(a)})`);
};

export function horse({ pose = 'stand' } = {}) {
  const rear = pose === 'rear';
  const headT = pose === 'graze' ? 'rotate(72 30 -84)' : '';
  const front = rear ? [hsLegPts.frontUp, hsLegPts.frontFarUp] : [hsLegPts.front, hsLegPts.frontFar];
  const legsNear = [front[0], hsLegPts.hind].map((p) => limb(p));
  const legsFar = [front[1], hsLegPts.hindFar].map((p) => limb(p));
  const hooves = [front[0], front[1], hsLegPts.hind, hsLegPts.hindFar].map((p) => hoof(p[2], p[1]));
  const h = (d) => tr(d, headT);
  const eye = at(75, -131, headT || 'translate(0 0)');
  const lid = h('M70.5 -133.4q4.5 -2.6 9 0.2');
  const parts = {
    lines: [...legsFar, hsTail, hsBody, ...legsNear, h(hsNeckBack), h(hsThroat), h(hsHead), h(hsEars)],
    fine: [
      ...hooves,
      h(hsMane),
      h(hsForelock),
      h(hsCollar),
      lid,
      h('M94 -107q-2.4 2 0 4.4'),
      h('M91 -99.4q-4 1.4 -7.4 -0.6'),
      'M-40 -66c3 2 6 2 8 0M8 -56c3 2 6 2 9 0',
    ],
    washes: [
      ...HORSE_COAT.map((w) => ({
        ...w,
        d: hsBody + legsNear.map(Z).join('') + h(hsNeck) + h(hsHead),
      })),
      ...HORSE_COAT.map((w) => ({ ...w, d: legsFar.map(Z).join('') })),
      { c: PAL.slate, o: 0.3, d: legsFar.map(Z).join('') },
      { c: PAL.slate, o: 0.7, d: h(hsMane) + h(hsForelock) + Z(hsTail) },
      { c: PAL.ink, o: 0.55, d: hooves.join('') },
      { c: PAL.terracotta, o: 0.8, d: h(hsCollar) },
      { c: PAL.rose, o: 0.3, d: h(hsMuzzle) },
    ],
    whites: [],
    fills: [dot(eye[0], eye[1] + 0.6, 2)],
    glints: [dot(eye[0] - 0.6, eye[1], 0.6)],
  };
  return rear ? place(parts, 'rotate(-30 -30 -8)') : parts;
}
/** Where the horse's collar is (for the traces to the caravan's shafts). */
export const HORSE_COLLAR = [52, -84];
/** Where his muzzle is (Toad holds the bridle there). */
export const HORSE_MUZZLE = [92, -104];

// ---------------------------------------------------------------------------------------------
// The caravan (wheels on the ground at y = 0, facing right): canary yellow, with a green roof and
// green trim, a door with little steps at the back (left), a window with rose curtains and a
// window box of red flowers, a tin chimney, two red wheels and the shafts for the horse.
// shafts: 'up' (level, for the horse), 'down' (resting on the ground) or false. door: 'shut' or
// 'open' (dark inside). window: false leaves it out (a scene can draw its own); cut: a shape left
// unpainted in the yellow side (for a scene's own window).
const cvBox = 'M-70 -46L-70 -124L70 -124L70 -46Z';
const cvRoof = 'M-80 -122C-66 -160 66 -160 80 -122C40 -127 -40 -127 -80 -122Z';
const cvWalls = 'M-70 -124L-70 -46L70 -46L70 -124';
const cvTrim = 'M-70 -56L70 -56M-70 -116L70 -116';
const cvTrimFill = 'M-70 -56L70 -56L70 -46L-70 -46ZM-70 -124L70 -124L70 -116L-70 -116Z';
const cvDoor = 'M-63 -56L-63 -100C-63 -110 -41 -110 -41 -100L-41 -56';
const cvDoorFill = 'M-63 -56L-63 -100C-63 -110 -41 -110 -41 -100L-41 -56Z';
const cvDoorPanels = 'M-59 -62L-59 -76L-45 -76L-45 -62ZM-59 -82L-59 -98L-45 -98L-45 -82Z';
const cvWin = 'M8 -82L8 -102C8 -112 52 -112 52 -102L52 -82Z';
const cvWinBars = 'M30 -110L30 -82M8 -96L52 -96';
const cvCurtains = 'M10 -82L10 -102C16 -100 19 -90 17 -82ZM50 -82L50 -102C44 -100 41 -90 43 -82Z';
const cvBox2 = 'M4 -82L56 -82L54 -73L6 -73Z';
const cvFlowers = [12, 22, 32, 42, 50].map((x, i) => [x, -86 - (i % 2) * 3]);
const cvChimney = 'M36 -146L36 -164L46 -164L46 -148';
const cvChimneyFill = 'M36 -146L36 -164L46 -164L46 -148Z';
// the little steps down from the back (left) end
const cvSteps = 'M-70 -46L-82 -46L-82 -31L-94 -31L-94 -16L-106 -16L-106 -1L-70 -1';
const cvStepsFill = 'M-70 -46L-82 -46L-82 -31L-94 -31L-94 -16L-106 -16L-106 -1L-70 -1Z';
const cvRungs = 'M-82 -31L-70 -31M-94 -16L-70 -16';
const cvSwirls = 'M-30 -100c4 -6 12 -6 14 0c2 6 -6 8 -8 3M-30 -70c4 -6 12 -6 14 0c2 6 -6 8 -8 3M60 -100c-4 -6 -10 -4 -10 1';
export const CARAVAN_WHEELS = [
  [-6, -28, 28],
  [48, -22, 22],
];
const cvShaft = 'M66 -54L164 -82L165 -76L66 -48Z';

/** A spoked red wheel of radius r at (x, y). broken: some spokes snapped and a gap in the rim. */
export function wheel(x, y, r, { broken = false } = {}) {
  const n = 10;
  let spokes = '';
  for (let i = 0; i < n; i++) {
    if (broken && (i === 2 || i === 3 || i === 7)) continue;
    const a = (i / n) * Math.PI * 2 + 0.2;
    const l = broken && i === 4 ? 0.55 : 1;
    spokes += `M${f(x + Math.cos(a) * 4)} ${f(y + Math.sin(a) * 4)}L${f(x + Math.cos(a) * (r - 4) * l)} ${f(y + Math.sin(a) * (r - 4) * l)}`;
  }
  const rim = broken
    ? `M${f(x + Math.cos(1.2) * r)} ${f(y + Math.sin(1.2) * r)}A${r} ${r} 0 1 1 ${f(x + Math.cos(0.75) * r)} ${f(y + Math.sin(0.75) * r)}`
    : dot(x, y, r);
  const inner = broken
    ? `M${f(x + Math.cos(1.25) * (r - 4))} ${f(y + Math.sin(1.25) * (r - 4))}A${r - 4} ${r - 4} 0 1 1 ${f(x + Math.cos(0.7) * (r - 4))} ${f(y + Math.sin(0.7) * (r - 4))}`
    : dot(x, y, r - 4);
  const ring = dot(x, y, r) + dot(x, y, r - 4);
  return {
    lines: [rim],
    fine: [inner, spokes, dot(x, y, 4)],
    washes: [
      { c: PAL.red, o: 0.78, d: ring, rule: 'evenodd' },
      { c: PAL.red, o: 0.5, d: dot(x, y, 4) },
    ],
  };
}

export function caravan({ shafts = 'up', door = 'shut', window = true, broken = false, steps = true, cut = '' } = {}) {
  const sh = shafts === 'down' ? transformPath(cvShaft, 'rotate(28 66 -51)') : cvShaft;
  const open = door === 'open';
  const body = {
    lines: [cvRoof, cvWalls, cvDoor, ...(steps ? [cvSteps] : []), cvChimney, ...(shafts ? [sh] : [])],
    fine: [cvTrim, ...(open ? [] : [cvDoorPanels]), ...(window ? [cvWin, cvWinBars, cvCurtains, cvBox2] : []), ...(steps ? [cvRungs] : []), cvSwirls],
    washes: [
      { c: PAL.ochre, o: 0.85, d: cvBox + cut, ...(cut ? { rule: 'evenodd' } : {}) },
      { c: PAL.green, o: 0.75, d: cvRoof + cvTrimFill },
      { c: PAL.green, o: open ? 0 : 0.7, d: cvDoorFill },
      ...(open
        ? [
            { c: PAL.slate, o: 0.7, d: cvDoorFill },
            { c: PAL.ink, o: 0.3, d: cvDoorFill },
          ]
        : []),
      ...(window
        ? [
            { c: PAL.sky, o: 0.45, d: cvWin },
            { c: PAL.rose, o: 0.75, d: cvCurtains },
            { c: PAL.terracotta, o: 0.7, d: cvBox2 },
            {
              c: PAL.red,
              o: 0.85,
              d: cvFlowers.map(([x, y]) => dot(x, y, 2.6)).join(''),
            },
            {
              c: PAL.green,
              o: 0.8,
              d: cvFlowers.map(([x, y]) => oval(x, y + 3.6, 2.4, 1.6)).join(''),
            },
          ]
        : []),
      { c: PAL.slate, o: 0.6, d: cvChimneyFill },
      ...(shafts
        ? [
            { c: PAL.terracotta, o: 0.6, d: sh },
            { c: PAL.ochre, o: 0.4, d: sh },
          ]
        : []),
      ...(steps
        ? [
            { c: PAL.terracotta, o: 0.55, d: cvStepsFill },
            { c: PAL.ochre, o: 0.3, d: cvStepsFill },
          ]
        : []),
    ],
    fills: [...(open ? [] : [dot(-45, -79, 1.3)])],
  };
  // broken: the front wheel has come off (a scene draws it lying on the road)
  const wheels = CARAVAN_WHEELS.filter((_, i) => !(broken && i === 1)).map(([x, y, r]) => wheel(x, y, r));
  return merge(body, ...wheels);
}
/** Where the shafts end (level), for the horse. */
export const CARAVAN_SHAFT_END = [164, -79];
/** Where the horse stands (translate) to be in the shafts. */
export const HORSE_IN_SHAFTS = 134;

// ---------------------------------------------------------------------------------------------
// The little blue boat (seen from the side, waterline at y = 0): a blue clinker hull with a darker
// stripe along the top.
const btHull = 'M-88 -30C-74 -6 -42 6 0 6C42 6 74 -4 90 -32C40 -24 -40 -24 -88 -30Z';
const btGunwale = 'M-88 -30C-40 -24 40 -24 90 -32';
const btPlanks = 'M-80 -19C-40 -10 40 -10 82 -21M-66 -7C-30 0 30 0 68 -9';
export function boat() {
  return {
    lines: [btHull],
    fine: [btPlanks, 'M-86 -27C-40 -21 40 -21 88 -29'],
    washes: [
      { c: PAL.sky, o: 0.85, d: btHull },
      { c: PAL.slate, o: 0.35, d: btHull },
      {
        c: PAL.slate,
        o: 0.45,
        d: 'M-88 -30C-40 -24 40 -24 90 -32L88 -29C40 -21 -40 -21 -86 -27Z',
      },
    ],
  };
}
export const BOAT_GUNWALE = btGunwale;

/** An oar from (x1, y1) (the handle) to (x2, y2) (the blade end). */
export function oar(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const l = Math.hypot(x2 - x1, y2 - y1);
  const t = `translate(${x1} ${y1}) rotate(${f((a * 180) / Math.PI)})`;
  const shaft = transformPath(`M0 -1.4L${f(l - 18)} -1.4M0 1.4L${f(l - 18)} 1.4`, t);
  const blade = transformPath(`M${f(l - 20)} -1.4C${f(l - 14)} -5 ${f(l)} -5 ${f(l)} 0C${f(l)} 5 ${f(l - 14)} 5 ${f(l - 20)} 1.4Z`, t);
  return {
    lines: [shaft],
    fine: [blade],
    washes: [
      {
        c: PAL.terracotta,
        o: 0.55,
        d: blade + transformPath(`M0 -1.4L${f(l - 18)} -1.4L${f(l - 18)} 1.4L0 1.4Z`, t),
      },
      { c: PAL.ochre, o: 0.4, d: blade },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The shiny red motor car (wheels on the ground at y = 0, facing left): an old-fashioned open car
// with a long bonnet, a brass radiator and lamp, a tall buttoned seat, a steering wheel and a big
// bulb horn ("poop-poop!").
const mcBody =
  'M-78 -26L-80 -48C-60 -50 -36 -50 -22 -49L-14 -40L18 -40C22 -58 40 -72 62 -70C68 -58 68 -40 64 -26L58 -26C58 -44 22 -44 22 -26L-34 -26C-34 -44 -70 -44 -70 -26Z';
const mcRadiator = 'M-86 -27L-86 -50L-79 -50L-78 -27Z';
const mcSeat = 'M18 -40C22 -56 38 -66 56 -66C60 -58 60 -48 58 -40Z';
const mcBonnetLine = 'M-22 -49L-22 -30M-74 -38L-26 -38';
const mcWheel = (x) => dot(x, -16, 16);
const mcWheelIn = (x) => dot(x, -16, 11);
const mcSpokes = (x) => {
  let d = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    d += `M${f(x + Math.cos(a) * 3)} ${f(-16 + Math.sin(a) * 3)}L${f(x + Math.cos(a) * 11)} ${f(-16 + Math.sin(a) * 11)}`;
  }
  return d;
};
const mcHorn = 'M-30 -50C-38 -58 -48 -58 -54 -62L-56 -56C-48 -54 -40 -52 -32 -48Z';
const mcBulb = dot(-26, -51, 4);
const mcLamp = dot(-88, -54, 5);
const mcSteer = 'M-6 -42L2 -58';
export const CAR_WHEELS = [-52, 40];

export function car() {
  return {
    lines: [mcBody, mcRadiator, ...CAR_WHEELS.map(mcWheel), mcSteer, oval(4, -60, 7, 3)],
    fine: [
      mcBonnetLine,
      mcSeat,
      'M28 -52l0 0.1M40 -58l0 0.1M48 -50l0 0.1',
      ...CAR_WHEELS.map(mcWheelIn),
      ...CAR_WHEELS.map(mcSpokes),
      mcHorn,
      mcLamp,
      'M-84 -46L-84 -30M-81.5 -46L-81.5 -30',
      'M-78 -26L-34 -26M22 -26L58 -26',
    ],
    washes: [
      { c: PAL.red, o: 0.85, d: mcBody },
      { c: PAL.terracotta, o: 0.5, d: mcSeat },
      { c: PAL.ochre, o: 0.85, d: mcRadiator + mcLamp + mcHorn },
      { c: PAL.rose, o: 0.8, d: mcBulb },
      {
        c: PAL.ink,
        o: 0.5,
        d: CAR_WHEELS.map((x) => mcWheel(x) + mcWheelIn(x)).join(''),
        rule: 'evenodd',
      },
      { c: PAL.grey, o: 0.4, d: CAR_WHEELS.map(mcWheelIn).join('') },
    ],
    whites: ['M-60 -46C-50 -47 -40 -47 -30 -46L-31 -44C-40 -45 -50 -45 -59 -44Z'],
    fills: [mcBulb],
    glints: [dot(-89.5, -55.5, 1.4)],
  };
}

/** A puffy dust cloud along a row of [x, y, r] puffs. */
export function dust(puffs) {
  const d = puffs.map(([x, y, r]) => dot(x, y, r)).join('');
  const curls = puffs
    .map(([x, y, r]) => `M${f(x - r * 0.7)} ${f(y - r * 0.2)}c${f(r * 0.3)} ${f(-r * 0.5)} ${f(r * 0.9)} ${f(-r * 0.5)} ${f(r * 1)} 0`)
    .join('');
  return {
    fine: [curls],
    washes: [
      { c: PAL.grey, o: 0.55, d },
      { c: PAL.ochre, o: 0.2, d },
    ],
  };
}
