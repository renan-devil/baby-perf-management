import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, oval } from '../stone-soup/characters.mjs';
import { wool } from '../wolf-in-sheeps-clothing/characters.mjs';

// The Eagle and the Jackdaw: the little black Jackdaw (grey nape, pale grey eye), the great golden
// Eagle with her silver fish, and the big woolly Ram, shared by the two pictures. Each is drawn once
// here and placed in each picture with a transform (place). The build only draws files named
// <n>.mjs, so this file is not a picture. All three face right; flip with scale(-1 1).

export { at, compose, merge, place } from '../stone-soup/characters.mjs';

const Z = (d) => `${d}Z`;
const black = (d, o = 1) => [
  { c: PAL.slate, o: 0.9 * o, d },
  { c: PAL.ink, o: 0.6 * o, d },
];

// ---------------------------------------------------------------------------------------------
// The Jackdaw, side-on and facing right, perched with his feet at (0,0), about 64 long and 46 tall:
// a small, glossy black bird with a short stout beak, a soft grey nape and a pale grey eye.
//   wings: 'fold' (folded along his side) or 'flap' (both raised high, flapping hard).
//   mood: 'proud' (chin up, beak shut) or 'panic' (eye wide, beak open, a worried brow).
//   legs: false when his feet are buried (in the Ram's wool).
const jBody = 'M10 -27C-2 -28 -14 -22 -19 -12C-22 -6 -20 0 -12 1C0 2 12 -2 18 -10C22 -16 22 -22 20 -26';
const jTail = 'M-16 -10L-38 -2L-37 4L-34 8L-13 -2Z';
const jTailMarks = 'M-18 -7L-36 1M-17 -4L-34 6';
// the head: black at the front, the soft grey nape at the back
const jHeadLine = 'M8 -24C5 -28 5 -36 9 -40C13 -45 22 -46 27 -41C31 -37 31 -30 28 -26C26 -23 22 -21 18 -21';
const jFace = 'M15 -45C21 -45.5 27 -42 28.5 -36C30 -30 27 -24 22 -21.5C18 -20 14 -21 12 -23C10 -30 10 -38 15 -45Z';
const jNape = 'M15 -45C10 -44 6 -40 5.5 -34C5 -28 7 -24 12 -21C15 -22 13 -26 12 -30C11 -36 12 -41 15 -45Z';
const jBeak = 'M28 -38C32 -38 37 -36 40 -33C37 -31 32 -30 28.5 -31Z';
const jBeakOpen = 'M28 -38C32 -39 37 -39 41 -38L29 -34L40 -29C36 -28 32 -29 28.5 -31Z';
export const J_EYE = [21, -36];
const J_WINGS = {
  fold: {
    near: 'M12 -21C2 -25 -10 -20 -20 -9C-25 -4 -28 0 -31 3C-22 3 -8 0 4 -6C10 -10 14 -15 12 -21Z',
    marks: 'M2 -12L-16 -3M-2 -17L-20 -6',
    far: '',
  },
  flap: {
    near: 'M8 -18C4 -36 -8 -54 -26 -68L-27 -60L-35 -63L-34 -54L-42 -55L-39 -47L-47 -46L-41 -38C-30 -30 -18 -22 -6 -16Z',
    marks: 'M-4 -24L-26 -50M2 -28L-14 -56M-12 -20L-34 -40',
    far: 'M13 -24C15 -44 13 -64 5 -80L2 -72L-4 -77L-5 -69L-11 -72L-10 -63L-16 -64L-10 -52C-6 -42 -2 -32 -2 -24Z',
  },
};
export function jackdaw({ wings = 'fold', mood = 'proud', legs = true } = {}) {
  const w = J_WINGS[wings];
  const beak = mood === 'panic' ? jBeakOpen : jBeak;
  const lines = [w.far, jTail, jBody, jHeadLine, beak, w.near].filter(Boolean);
  const fine = [jTailMarks, w.marks, 'M6 -8q5 3 10 0'];
  if (mood !== 'panic') fine.push('M29 -34.5L38 -33.5');
  const washes = [
    ...(w.far ? black(w.far) : []),
    ...black(jTail + Z(jBody) + jFace),
    { c: PAL.grey, o: 0.95, d: jNape },
    { c: PAL.slate, o: 0.35, d: jNape },
    { c: PAL.grey, o: 0.95, d: beak },
    { c: PAL.ink, o: 0.45, d: beak },
    ...black(w.near),
    { c: PAL.ink, o: 0.2, d: w.near },
  ];
  if (mood === 'panic') washes.push({ c: PAL.red, o: 0.8, d: 'M30 -35L37 -34.5L31 -32Z' });
  if (legs) fine.push('M0 1L-1 0M-4 -0.5L0 0L4 0.5M8 -1L9 0M5 0L9 0L13 0.5', 'M-1 1L0 -1M8 -2L9 0');
  const [ex, ey] = J_EYE;
  const r = mood === 'panic' ? 4.4 : 3.6;
  const out = {
    lines,
    fine,
    washes,
    whites: [dot(ex, ey, r)],
    fills: [dot(ex + (mood === 'panic' ? 0 : 0.9), ey, 1.5)],
    glints: [dot(ex + 0.2, ey - 0.9, 0.55)],
  };
  // a ring round his pale eye, and a worried brow when he panics
  out.fine.push(dot(ex, ey, r));
  if (mood === 'panic') out.fine.push('M15 -43q5 -3 11 -1');
  return out;
}

// ---------------------------------------------------------------------------------------------
// The great golden Eagle, flying to the right (the middle of her body at 0,0), with both wings
// raised high in a great beat, about 230 long from tail to beak and 170 tall: golden-brown
// feathers, a paler golden head, dark wing tips, a hooked yellow beak and a fierce eye. Her yellow
// feet hang down and grip a big silver fish (its middle at E_FISH).
const eBody = 'M-52 8C-34 -6 -6 -14 22 -14C36 -14 44 -8 44 0C42 12 16 20 -14 18C-30 17 -44 14 -52 8Z';
const eHead = 'M34 -6C32 -22 44 -32 56 -31C66 -30 72 -24 72 -16C70 -8 62 -2 52 -1C44 0 37 -1 34 -6Z';
const eHeadLine = 'M36 -14C38 -25 46 -31 56 -31C66 -30 72 -24 72 -16C70 -9 64 -4 56 -2';
const eBeak = 'M66 -26C75 -28 83 -24 84 -16C84 -11 81 -8 78 -8C79 -12 76 -15 70 -15C68 -18 66 -22 66 -26Z';
const eTail = 'M-48 4L-84 -8L-90 2L-89 12L-84 20L-48 14Z';
const eTailMarks = 'M-52 7L-86 -1M-52 11L-86 12';
// A wing raised high: a broad golden arm (path data) and long dark finger feathers spread at the
// tip, each a tapered limb from a point on the hand's edge (from A to B), at the given angles.
function wingShape(arm, [ax, ay], [bx, by], fingers, turn) {
  const n = fingers.length;
  const tips = fingers.map(([deg, len], i) => {
    const t = n === 1 ? 0 : i / (n - 1);
    const [px, py] = [ax + (bx - ax) * t, ay + (by - ay) * t];
    const a = (deg * Math.PI) / 180;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    return limb([[px - dx * 6, py - dy * 6, 10], [px + dx * len * 0.5, py + dy * len * 0.5, 8], [px + dx * len, py + dy * len, 3]]);
  });
  return { arm: transformPath(arm, turn), tips: tips.map((d) => transformPath(d, turn)) };
}
const eNear = wingShape(
  'M18 -8C14 -32 6 -56 -6 -80L-58 -76C-56 -66 -50 -60 -50 -52C-44 -48 -46 -40 -42 -34C-36 -30 -40 -22 -36 -16C-32 -14 -34 -8 -30 -6Z',
  [-6, -80],
  [-56, -76],
  [[-100, 40], [-114, 46], [-128, 46], [-142, 42], [-156, 34]],
  'rotate(-22 -4 -8)',
);
const eNearMarks = transformPath('M-6 -24L-20 -64M4 -30L-6 -70M-18 -16L-36 -56M-12 -46l-6 -4M-26 -36l-6 -2', 'rotate(-22 -4 -8)');
const eFar = wingShape(
  'M30 -12C36 -40 36 -60 32 -80L6 -78C6 -70 10 -66 8 -58C12 -54 10 -46 12 -40C14 -36 12 -28 14 -24C16 -20 12 -16 10 -12Z',
  [32, -80],
  [8, -78],
  [[-80, 30], [-92, 34], [-104, 32], [-116, 26]],
  'rotate(14 20 -12)',
);
// her feathered legs ("trousers") and yellow feet with black talons
const eLegs = 'M2 14C0 24 2 32 6 38L14 38C14 30 16 22 18 16M20 14C22 24 24 30 28 36L36 36C34 28 34 20 32 12';
const eTrousers = 'M2 14C0 24 2 32 6 38L14 38C14 30 16 22 18 16ZM20 14C22 24 24 30 28 36L36 36C34 28 34 20 32 12Z';
const eFeet = 'M6 38L4 46M10 38L10 47M14 38L16 46M28 36L27 45M32 36L33 45M36 36L39 44';
const eTalons = 'M2 45l1 3l2 -2ZM8.5 46l1.5 3l1.5 -3ZM15 45l2 3l1 -3ZM25.5 44l1.5 3l1.5 -3ZM31.5 44l1.5 3l1.5 -3ZM38 43l2 3l1 -3Z';
export const E_FISH = [20, 50];
const E_EYE = [56, -19];
export function eagle() {
  const gold = (d) => [
    { c: PAL.ochre, o: 0.85, d },
    { c: PAL.terracotta, o: 0.55, d },
  ];
  const [ex, ey] = E_EYE;
  return {
    lines: [eFar.arm, ...eFar.tips, eTail, eLegs, eBody, eHeadLine, eBeak, ...eNear.tips, eNear.arm],
    fine: [eTailMarks, eNearMarks, transformPath('M26 -30L20 -66M30 -50l-6 -2', 'rotate(14 20 -12)'), eFeet, 'M-30 2c4 4 10 4 14 0M-6 4c4 4 10 4 14 0', 'M6 22l3 4M24 20l3 4M10 30l3 3', 'M48 -26L62 -23', dot(ex, ey, 3.4)],
    washes: [
      { c: PAL.slate, o: 0.85, d: eFar.tips.map(Z).join('') },
      { c: PAL.ink, o: 0.3, d: eFar.tips.map(Z).join('') },
      ...gold(eFar.arm),
      ...gold(eTail + eBody + eTrousers),
      { c: PAL.terracotta, o: 0.45, d: eBody + eTail },
      { c: PAL.ochre, o: 0.9, d: eHead },
      { c: PAL.terracotta, o: 0.25, d: eHead },
      { c: PAL.ochre, o: 1, d: eBeak + 'M3 38L15 38L16 47L3 47ZM27 36L37 36L39 45L26 45Z' },
      { c: PAL.slate, o: 0.85, d: eNear.tips.map(Z).join('') },
      { c: PAL.ink, o: 0.3, d: eNear.tips.map(Z).join('') },
      ...gold(eNear.arm),
    ],
    whites: [dot(ex, ey, 3.4)],
    fills: [dot(ex + 0.8, ey, 1.9), eTalons, 'M78 -8C80 -10 82 -12 84 -16C84 -11 81 -8 78 -8Z'],
    glints: [dot(ex + 0.1, ey - 0.9, 0.7)],
  };
}

// The big silver fish, side-on (its middle at 0,0), about 84 long, head to the right, its tail
// flicking up: grey and pale blue with a dark back and a round surprised eye.
export function fish() {
  const body = 'M-34 0C-22 -14 4 -18 22 -12C32 -8 40 -3 42 2C38 8 28 12 18 14C0 16 -20 12 -34 0Z';
  const tail = 'M-32 0L-48 -16C-46 -6 -46 4 -50 14Z';
  const fin = 'M-2 -16C2 -24 10 -24 14 -14';
  const belly = 'M-26 4C-10 12 12 14 30 8';
  return {
    lines: [body, tail, fin],
    fine: [belly, 'M24 -10C27 -4 27 4 24 10', 'M-12 -6l4 3l4 -3M0 -6l4 3l4 -3M-6 2l4 3l4 -3M6 2l4 3l4 -3', 'M38 4l4 -1', dot(31, -3, 2.8), 'M-44 -10L-36 -2M-46 4L-36 2'],
    washes: [
      { c: PAL.grey, o: 0.8, d: body + tail + `${fin}Z` },
      { c: PAL.sky, o: 0.75, d: body },
      { c: PAL.slate, o: 0.7, d: 'M-34 0C-22 -14 4 -18 22 -12C32 -8 40 -3 42 2C28 -4 0 -6 -34 0Z' },
    ],
    whites: [dot(31, -3, 2.8), 'M-18 6C-6 11 10 12 24 8C10 9 -6 9 -18 6Z'],
    fills: [dot(31.6, -3, 1.4)],
    glints: [],
  };
}

// ---------------------------------------------------------------------------------------------
// The big woolly Ram, side-on and trotting to the right (feet at y = 0), about 190 long and 140
// tall with his horns: a great cloud of cream curly wool, a grey face, a big curled ochre horn,
// slate legs. Surprised: eyes round, brows up, mouth a little "o", and a "?" above his head.
// His back, where something can land, is at RAM_BACK.
export const RAM_BACK = [-12, -112];
const ramWool = wool(-8, -72, 72, 40, 17, 1.16, 0.2);
// a little woolly cap on top of his head and a woolly tail
const ramCap = wool(74, -100, 11, 7, 7, 1.3, 0.4);
const ramTail = wool(-82, -82, 9, 8, 6, 1.3);
const curl = (x, y, s = 1) => `M${f(x)} ${f(y)}c${f(3 * s)} ${f(-4 * s)} ${f(8 * s)} ${f(-2 * s)} ${f(6 * s)} ${f(2 * s)}c${f(-1 * s)} ${f(2 * s)} ${f(-4 * s)} ${f(2 * s)} ${f(-4 * s)} 0`;
const CURLS = [
  [-58, -92], [-34, -100], [-8, -104], [18, -98], [40, -88], [-66, -66], [-42, -74], [-16, -80], [10, -76], [34, -66],
  [-54, -46], [-28, -54], [-2, -56], [22, -48], [-40, -38], [-12, -40], [44, -50],
];
// the face, a long grey muzzle pointing down and to the right, the nose at about (104,-60)
const ramFace = 'M62 -96C70 -106 88 -106 94 -94L106 -68C110 -58 102 -50 92 -52C80 -54 70 -62 64 -72C60 -80 58 -90 62 -96Z';
const ramEar = 'M66 -84C58 -84 50 -80 48 -76C54 -74 62 -76 68 -78Z';
// the big curled horn: a thick band spiralling round from the top of his head
const HORN = (() => {
  const pts = [];
  const [cx, cy] = [66, -82];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const a = -1.2 - t * 2 * Math.PI * 1.15;
    const r = 22 * (1 - t * 0.78);
    pts.push([cx + Math.cos(a) * r * 1.05, cy - Math.sin(a) * r, 11 * (1 - t * 0.7)]);
  }
  return pts;
})();
const LEGS = {
  // two legs on the ground, one front leg lifted forward, one back leg kicked back
  trot: [
    [[-48, -40, 9], [-60, -20, 8], [-74, -6, 7]],
    [[-30, -38, 9], [-28, -18, 8], [-26, 0, 7]],
    [[24, -38, 9], [26, -18, 8], [28, 0, 7]],
    [[42, -40, 9], [58, -32, 8], [64, -16, 7]],
  ],
};
export function ram() {
  const legs = LEGS.trot.map((p) => limb(p));
  const hooves = LEGS.trot.map((p) => {
    const [x, y] = p.at(-1);
    const [px, py] = p.at(-2);
    const l = Math.hypot(x - px, y - py);
    const [ux, uy] = [(x - px) / l, (y - py) / l];
    return `M${f(x - uy * 4)} ${f(y + ux * 4)}L${f(x + uy * 4)} ${f(y - ux * 4)}L${f(x + uy * 4.4 + ux * 5)} ${f(y - ux * 4.4 + uy * 5)}L${f(x - uy * 4.4 + ux * 5)} ${f(y + ux * 4.4 + uy * 5)}Z`;
  });
  const horn = limb(HORN);
  const ridges = HORN.slice(1, -3).map(([x, y, w], i) => {
    const [nx, ny] = HORN[i + 2];
    const l = Math.hypot(nx - x, ny - y);
    const [px, py] = [-(ny - y) / l, (nx - x) / l];
    return `M${f(x - px * w * 0.4)} ${f(y - py * w * 0.4)}L${f(x + px * w * 0.4)} ${f(y + py * w * 0.4)}`;
  });
  const eye = dot(82, -86, 4.4);
  const mouth = oval(100, -54, 2.6, 3.2);
  // the "?" of his puzzled "Baa?", drawn as ink
  const ask = 'M108 -132C108 -142 124 -144 124 -134C124 -126 116 -126 116 -118';
  return {
    lines: [...legs, ramTail, ramWool, ramFace, ramEar, horn, ask],
    fine: [
      ...CURLS.map(([x, y], i) => curl(x, y, i % 3 === 0 ? 1.2 : 1)),
      ramCap,
      ...ridges,
      eye,
      mouth,
      'M76 -95q6 -6 12 -2',
      'M102 -64q2 -2 4 0',
      'M-6 -76c2 -3 5 -3 7 0M-80 -84c2 -2 4 -2 5 0',
      'M-62 -112c4 -6 10 -8 16 -8',
    ],
    once: [dot(116, -110, 1.6)],
    washes: [
      { c: PAL.slate, o: 0.75, d: legs.map(Z).join('') },
      { c: PAL.ink, o: 0.85, d: hooves.join('') },
      { c: PAL.ochre, o: 0.18, d: ramWool + ramTail },
      { c: PAL.grey, o: 0.85, d: ramFace + ramEar },
      { c: PAL.rose, o: 0.7, d: 'M60 -80C56 -80 52 -78 51 -77C55 -76 59 -77 62 -78Z' + dot(94, -70, 3.4) },
      { c: PAL.ochre, o: 0.9, d: Z(horn) },
      { c: PAL.terracotta, o: 0.4, d: Z(horn) },
      { c: PAL.red, o: 0.85, d: mouth },
    ],
    whites: [eye, ramCap],
    fills: [dot(83, -86, 1.9)],
    glints: [dot(82.2, -87, 0.7)],
  };
}

export { dot, f, oval };
