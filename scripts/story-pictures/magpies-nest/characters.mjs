import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, oval } from '../stone-soup/characters.mjs';

// The Magpie's Nest: Madge the Magpie, the Thrush, the Blackbird, the Owl, the Sparrow and the
// Turtle-dove, the cake of mud and the half-built nest, shared by the two pictures. Each is drawn
// once here and placed in each picture with a transform (place). The build only draws files named
// <n>.mjs, so this file is not a picture. Perched birds face right with their feet at y = 0 (flip
// with scale(-1 1)).

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';

const Z = (d) => `${d}Z`;

// ---------------------------------------------------------------------------------------------
// One bird shape, shared by the perched birds (about 70 long without the tail): a round body and
// head in one outline, a wing, a tail of any length and two thin legs. Each kind of bird changes
// only its colours, tail and markings.
const SIL =
  'M-18 -16C-20 -28 -8 -36 6 -36C8 -44 14 -49 21 -48C28 -47 31 -42 30 -36C29 -31 26 -28 24 -24C24 -12 14 -4 0 -4C-10 -4 -16 -9 -18 -16Z';
const HEAD = 'M6 -36C8 -44 14 -49 21 -48C28 -47 31 -42 30 -36C29 -31 26 -28 24 -24C18 -26 10 -30 6 -36Z';
const BELLY = 'M24 -24C24 -12 14 -4 0 -4C-8 -4 -13 -7 -15 -10C-2 -10 14 -14 24 -24Z';
const WING = 'M-15 -15C-11 -27 3 -32 14 -26C12 -20 2 -16 -14 -13Z';
const WING_MARKS = 'M-4 -20l6 3M-9 -17l6 3M2 -23l6 3';
const BEAK = 'M29.5 -41L39 -38.5L29.5 -36Z';
const BEAK_OPEN = 'M29.5 -41.5L40 -42L29.4 -38.4ZM29.2 -37.4L38 -32L28.2 -34.4Z';
const EYE = [22.5, -41];
const tailOf = (L, drop = 0.3) =>
  `M-15 -19L${f(-15 - L)} ${f(-19 + L * drop)}L${f(-13 - L)} ${f(-12 + L * drop)}L-13 -10Z`;
const LEGS = 'M3 -4.6L2 0M9 -5.4L10 0';
const TOES = 'M-3 0L6 0M5.5 0L14.5 0';

/** The eye: open (with a little brow), 'shut' (a sleepy curve), or 'cross' (open under a low frown). */
function eyeMarks(eye, { ring = PAL.paper, dark = false } = {}) {
  const [x, y] = EYE;
  if (eye === 'shut') return { fine: [`M${x - 3.2} ${y}q3.2 2.6 6.4 0`], fills: [], glints: [], whites: [] };
  const fine = [];
  const lid = [];
  // a cross frown: a dark lid slanting down over the top of the eye, towards the beak
  if (eye === 'cross') lid.push(`M${x - 4.2} ${y - 5}L${x + 3.8} ${y - 2.4}L${x + 3.6} ${y - 0.4}L${x - 3.8} ${y - 2.6}Z`);
  if (eye === 'proud') fine.push(`M${x - 4} ${y - 4.6}q4 -3 8 -0.5`);
  return {
    fine,
    whites: dark ? [dot(x, y, 2.9)] : [],
    fills: [dot(x + 0.4, y, 1.8), ...lid],
    glints: eye === 'cross' ? [] : [dot(x - 0.2, y - 0.6, 0.6)],
    ring,
  };
}

/**
 * A perched bird. colours: washes over the whole bird; tail: its length; beak: 'closed' or 'open';
 * eye: 'open', 'proud', 'cross' or 'shut'; foot: [x, y] lifts the front foot to that point.
 */
function bird({ body, tail = 20, drop, hole = false, beakColour = PAL.slate, beak = 'closed', eye = 'open', dark = false, foot = null, extra = {} }) {
  const tl = tailOf(tail, drop);
  const bill = beak === 'open' ? BEAK_OPEN : BEAK;
  const e = eyeMarks(eye, { dark });
  // a lifted foot is a thin limb reaching out to the point foot, its toes spread on it
  const legs = foot
    ? `M3 -4.6L2 0${limb([[9, -6, 2.6], [f((9 + foot[0]) / 2), f(foot[1] - 4), 2.2], [foot[0], foot[1], 2]])}`
    : LEGS;
  const toes = foot
    ? `M-3 0L6 0M${f(foot[0] - 2)} ${f(foot[1] + 1)}l-4 2.6M${f(foot[0])} ${f(foot[1] + 1)}l1 3.4M${f(foot[0] + 2)} ${f(foot[1] + 1)}l5 2`
    : TOES;
  return {
    lines: [tl, SIL, WING, ...(foot ? [legs, toes] : [])],
    fine: [...(foot ? [] : [legs, toes]), bill, WING_MARKS, ...e.fine, ...(extra.fine ?? [])],
    washes: [
      ...body.flatMap((w) => (hole ? [{ ...w, d: SIL + BELLY, rule: 'evenodd' }, { ...w, d: tl }] : [{ ...w, d: SIL + tl }])),
      ...(extra.washes ?? []),
      { c: beakColour, o: 0.9, d: bill },
      ...(foot ? [{ c: PAL.slate, o: 0.6, d: `${legs}Z` }] : []),
    ],
    whites: [...(extra.whites ?? []), ...e.whites],
    fills: [...e.fills, ...(extra.fills ?? [])],
    glints: e.glints,
  };
}

// glossy black (as the Crow's) for the Magpie and the Blackbird
const BLACK = [
  { c: PAL.slate, o: 0.92 },
  { c: PAL.ink, o: 0.62 },
];

// ---------------------------------------------------------------------------------------------
// Madge the Magpie: glossy black with a snow-white belly and shoulder patch, a long tail with a
// sky-blue sheen (as on her wing).
const M_SHOULDER = 'M-7 -25C-1 -30 8 -29 13 -25C7 -22 0 -21 -7 -22Z';
export function magpie({ beak = 'closed', eye = 'proud', foot = null } = {}) {
  const tl = tailOf(46, 0.24);
  return bird({
    body: BLACK,
    tail: 46,
    drop: 0.24,
    beakColour: PAL.ink,
    beak,
    eye,
    dark: true,
    foot,
    hole: true,
    extra: {
      whites: [M_SHOULDER],
      fine: [BELLY.replace(/Z$/, ''), M_SHOULDER, 'M-40 -10l10 -2M-30 -13l8 -1.5'],
      washes: [
        { c: PAL.sky, o: 0.75, d: Z(WING) + tl },
        { c: PAL.green, o: 0.25, d: tl },
      ],
    },
  });
}

// The Thrush: warm brown back, a cream breast covered in dark speckles.
const SPECKLES = [
  [14, -21], [19, -17], [9, -16], [14, -12], [4, -11], [8, -8], [20, -23], [-1, -8], [17, -9],
].map(([x, y]) => dot(x, y, 1.15));
export function thrush({ eye = 'open', beak = 'closed' } = {}) {
  return bird({
    body: [
      { c: PAL.grey, o: 0.65 },
      { c: PAL.ochre, o: 0.55 },
    ],
    tail: 20,
    beak,
    eye,
    hole: true,
    extra: {
      washes: [{ c: PAL.ochre, o: 0.3, d: BELLY }],
      fills: SPECKLES,
      fine: [BELLY.replace(/Z$/, '')],
    },
  });
}

// The Blackbird: all glossy black, with a bright ochre beak and an ochre ring round his eye.
export function blackbird({ eye = 'open', beak = 'closed' } = {}) {
  return bird({
    body: BLACK,
    tail: 26,
    beakColour: PAL.ochre,
    beak,
    eye,
    dark: true,
    extra: { fine: [dot(EYE[0], EYE[1], 3.6)], washes: [{ c: PAL.ochre, o: 0.9, d: dot(EYE[0], EYE[1], 3.8) }] },
  });
}

// The Sparrow: a small, round, terracotta-brown bird with a grey cap and a pale grey breast.
const CAP = 'M8 -40C10 -47 18 -50 25 -47C28 -46 30 -43 30 -40C24 -42 15 -42 8 -40Z';
export function sparrow({ eye = 'open', beak = 'closed' } = {}) {
  return bird({
    body: [
      { c: PAL.terracotta, o: 0.55 },
      { c: PAL.grey, o: 0.45 },
    ],
    tail: 14,
    beakColour: PAL.grey,
    beak,
    eye,
    hole: true,
    extra: {
      fine: [BELLY.replace(/Z$/, ''), CAP],
      washes: [
        { c: PAL.grey, o: 0.5, d: BELLY },
        { c: PAL.slate, o: 0.7, d: CAP },
        { c: PAL.terracotta, o: 0.5, d: Z(WING) },
      ],
    },
  });
}

// The Turtle-dove: soft grey and rose, a striped patch on her neck, eyes shut as she coos.
export const DOVE_BEAK = [40, -39];
export function dove({ eye = 'shut', beak = 'open' } = {}) {
  return bird({
    body: [
      { c: PAL.grey, o: 0.7 },
      { c: PAL.rose, o: 0.5 },
    ],
    tail: 22,
    beakColour: PAL.slate,
    beak,
    eye,
    extra: {
      fine: ['M11 -33l3 -4M14 -32l3 -4M17 -31l3 -4'],
      washes: [
        { c: PAL.rose, o: 0.45, d: BELLY },
        { c: PAL.terracotta, o: 0.35, d: Z(WING) },
      ],
    },
  });
}

/** Little curved sound marks spreading out from the point (x, y) to the right. */
export function coo(x, y, n = 3, gap = 7) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const r = 4 + i * 3.2;
    const cx = x + i * gap;
    d += `M${f(cx)} ${f(y - r)}Q${f(cx + r * 0.7)} ${f(y)} ${f(cx)} ${f(y + r)}`;
  }
  return d;
}

// ---------------------------------------------------------------------------------------------
// The Owl, facing us (feet at 0,0), about 56 tall: a round brown body, two ear tufts, an ochre face
// with big round eyes, a little hooked beak and ochre claws.
const oBody = 'M-17 -8C-22 -24 -20 -44 -12 -52L-14 -62L-5 -54C-2 -55 2 -55 5 -54L14 -62L12 -52C20 -44 22 -24 17 -8C12 0 -12 0 -17 -8Z';
const oFace = 'M-14 -38C-16 -48 -6 -52 0 -46C6 -52 16 -48 14 -38C12 -30 4 -28 0 -30C-4 -28 -12 -30 -14 -38Z';
const oWings = 'M-16 -32C-22 -22 -20 -10 -12 -4M16 -32C22 -22 20 -10 12 -4';
const oChest = 'M-6 -22l3 3l3 -3M2 -18l3 3l3 -3M-8 -13l3 3l3 -3M0 -10l3 3l3 -3';
const oBeak = 'M-2.4 -37L2.4 -37L0 -31Z';
const oClaws = 'M-9 -2l-1 3M-6 -1.5l0 3.5M-3 -2l1 3M3 -2l-1 3M6 -1.5l0 3.5M9 -2l1 3';
export function owl() {
  const eyes = [dot(-6.5, -40, 5), dot(6.5, -40, 5)];
  return {
    lines: [oBody],
    fine: [oFace, oWings, oChest, oClaws, ...eyes],
    washes: [
      { c: PAL.grey, o: 0.7, d: oBody },
      { c: PAL.terracotta, o: 0.55, d: oBody },
      { c: PAL.ochre, o: 0.6, d: oFace },
      { c: PAL.ochre, o: 0.9, d: `${oBeak}M-11 -1.5L11 -1.5L11 2L-11 2Z` },
    ],
    whites: eyes,
    fills: [dot(-6, -39.5, 2.6), dot(6, -39.5, 2.6)],
    glints: [dot(-6.8, -40.5, 0.9), dot(5.2, -40.5, 0.9)],
    once: [oBeak],
  };
}

// ---------------------------------------------------------------------------------------------
// A bird flying away (middle of the body at 0,0, flying right), about 40 long, wings raised high:
// kind 'thrush', 'blackbird', 'owl', 'sparrow' or 'starling', each with its colours from above.
const fBody = 'M-12 1C-12 -4 -4 -6 4 -5C6 -9 10 -11 13 -10C17 -9 18 -5 16 -2C14 2 8 5 0 5C-6 5 -12 4 -12 1Z';
const fNear = 'M-2 -4C-8 -14 -6 -24 2 -30C5 -22 6 -12 5 -5Z';
const fFar = 'M-4 -5C-10 -12 -18 -16 -26 -16C-20 -10 -14 -5 -8 -2Z';
const fTail = 'M-11 0L-22 -2L-21 5L-10 3Z';
const fBeak = 'M16.5 -6.5L22 -5L16.5 -3.5Z';
const fEye = [12.5, -6.5];
const KINDS = {
  thrush: { body: [{ c: PAL.grey, o: 0.65 }, { c: PAL.ochre, o: 0.55 }], bill: PAL.slate, speckles: true },
  blackbird: { body: BLACK, bill: PAL.ochre, dark: true },
  sparrow: { body: [{ c: PAL.terracotta, o: 0.55 }, { c: PAL.grey, o: 0.45 }], bill: PAL.grey },
  starling: { body: [{ c: PAL.slate, o: 0.85 }, { c: PAL.green, o: 0.45 }], bill: PAL.ochre, dark: true, stars: true },
  owl: { body: [{ c: PAL.grey, o: 0.7 }, { c: PAL.terracotta, o: 0.55 }], bill: PAL.ochre, owl: true },
};
export function flyer(kind = 'thrush') {
  const k = KINDS[kind];
  const out = {
    lines: [fFar, fTail, fBody, fNear],
    fine: [fBeak, 'M-1 -12l4 1M0 -19l4 1'],
    washes: [...k.body.map((w) => ({ ...w, d: fBody + fTail + Z(fNear) + Z(fFar) })), { c: k.bill, o: 0.9, d: fBeak }],
    whites: k.dark ? [dot(fEye[0], fEye[1], 2.1)] : [],
    fills: [dot(fEye[0] + 0.3, fEye[1], 1.3)],
    glints: [],
  };
  if (k.speckles) out.fills.push(dot(8, 1, 0.9), dot(3, 2.5, 0.9), dot(12, -1, 0.9));
  if (k.stars) out.glints.push(dot(-4, 0, 0.8), dot(2, -1, 0.8), dot(7, 1, 0.8), dot(0, -16, 0.8));
  if (k.owl) {
    // a round owl face with ear tufts and one big eye
    out.lines.push('M8 -9L6 -16L11 -10M14 -10L17 -16L16 -8');
    out.washes.push({ c: PAL.ochre, o: 0.85, d: oval(12, -5.5, 5, 4.6) });
    out.whites = [dot(12.5, -6.5, 2.6)];
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The round cake of mud (centre of its bottom at 0,0), about 64 wide and 20 tall, with finger marks.
const cakeTop = oval(0, -18, 32, 8);
const cakeSide = 'M-32 -18C-32 -6 -18 0 0 0C18 0 32 -6 32 -18';
export function mudCake() {
  return {
    lines: [cakeTop, cakeSide],
    fine: ['M-14 -19c3 -2 6 -2 8 0M4 -17c3 -2 6 -2 8 0M-4 -21c3 -1.5 5 -1.5 7 0M-22 -9c2 2 4 3 6 3M14 -6c3 0 5 -1 7 -3'],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: `${cakeSide}C32 -24 -32 -24 -32 -18Z` },
      { c: PAL.ochre, o: 0.55, d: cakeTop + cakeSide + 'Z' },
      { c: PAL.grey, o: 0.35, d: `${cakeSide}C18 -10 -18 -10 -32 -18Z` },
    ],
  };
}

/** "Pat, pat" marks: short curved strokes bursting above the point (x, y). */
export const pats = (x, y) =>
  `M${x - 12} ${y - 6}l-6 -5M${x - 4} ${y - 12}l-2 -7M${x + 6} ${y - 11}l3 -7M${x + 13} ${y - 4}l7 -4`;

// ---------------------------------------------------------------------------------------------
// The half-built nest (centre of its bottom at 0,0), about 100 wide and 44 tall: a mud cup with
// twigs woven round it and sticking out, and a few soft feathers on the rim.
const nRim = oval(0, -36, 46, 10);
const nInside = 'M-36 -36C-30 -30 30 -30 36 -36C30 -40 -30 -40 -36 -36Z';
const nCup = 'M-46 -36C-44 -12 -22 0 0 0C22 0 44 -12 46 -36';
const nTwigs =
  'M-52 -30L-14 -6M-40 -12L28 -26M-30 -38L40 -8M52 -22L8 -2M-46 -24L22 -40M-20 -2L50 -32M-58 -38L-40 -34M48 -40L62 -46M-8 -46L-2 -34';
const nFeathers = [
  'M-22 -44C-20 -54 -14 -60 -6 -60C-10 -54 -14 -48 -20 -43Z',
  'M14 -43C18 -52 26 -56 32 -54C28 -50 22 -46 16 -42Z',
];
export function nest() {
  return {
    lines: [nRim, nCup],
    fine: [nTwigs, ...nFeathers, 'M-16 -50l3 2M24 -50l2 3'],
    washes: [
      { c: PAL.terracotta, o: 0.65, d: `${nCup}C44 -44 -44 -44 -46 -36Z` },
      { c: PAL.ochre, o: 0.5, d: `${nCup}C44 -44 -44 -44 -46 -36Z` },
      { c: PAL.ink, o: 0.35, d: nInside },
      { c: PAL.rose, o: 0.35, d: nFeathers[0] },
      { c: PAL.sky, o: 0.35, d: nFeathers[1] },
    ],
    whites: nFeathers,
  };
}

/** Transforms a list of path data (for shapes placed by hand). */
export const tp = (list, t) => list.map((d) => transformPath(d, t));
