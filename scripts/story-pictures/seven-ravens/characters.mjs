import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Seven Ravens: the little sister (brown hair, red scarf, ochre dress), the seven black ravens
// (one raven drawn here, placed seven times), the stone well, the jug, the kind star with its tiny
// key, and the little cups. Each is drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture. Standing
// characters have their feet at y = 0.

export { at, compose, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

const tr = (d, t) => (t ? transformPath(d, t) : d);

// ---------------------------------------------------------------------------------------------
// The girl's head (centre of the face at 0,0): brown hair to her shoulders with a fringe, rosy cheeks.
//   mood: 'happy' (eyes open, smile), 'up' (looking up, hopeful), 'wow' (eyes wide, a little "o"),
//   'think' (looking aside, mouth pressed in a small line), 'peep' (looking right, a big smile).
const gFace = 'M-11.5 -2C-12 8 -6 14 0 14C6 14 12 8 11.5 -2';
const gFaceFill = `${gFace}C10 -8 5 -10 0 -9C-5 -10 -10 -8 -11.5 -2Z`;
const gHair =
  'M-14 8C-17 -4 -16 -19 0 -19C16 -19 17 -4 14 8C15 12 17 16 15 19C10 19 11 12 11 5C11 -1 8 -6 4 -6C2 -9 -1 -9 -3 -6C-8 -7 -11 -1 -11 5C-11 12 -10 19 -15 19C-17 16 -15 12 -14 8Z';
export function girlHead({ mood = 'happy' } = {}) {
  const fine = ['M-6 -14q3 2 3 6M3 -15q2 3 1 7', 'M0.5 3c1.4 1 1.4 2.2 -0.5 2.6'];
  const fills = [];
  const glints = [];
  const washes = [
    { c: PAL.rose, o: 0.3, d: gFaceFill },
    { c: PAL.terracotta, o: 0.9, d: gHair },
    { c: PAL.ink, o: 0.32, d: gHair },
    { c: PAL.rose, o: 0.7, d: dot(-7, 6, 2.3) + dot(7, 6, 2.3) },
  ];
  const eyes = (dx, dy, r = 1.7) => {
    fills.push(dot(-4.5 + dx, dy, r), dot(4.5 + dx, dy, r));
    glints.push(dot(-5 + dx, dy - 0.6, 0.55), dot(4 + dx, dy - 0.6, 0.55));
  };
  if (mood === 'up') {
    eyes(0.6, -1.6);
    fine.push('M-3.5 8.5q3.5 3 7 0');
  } else if (mood === 'wow') {
    eyes(0, 0, 2.1);
    fills.push(oval(0, 9, 1.8, 2.2));
  } else if (mood === 'think') {
    eyes(1.4, -1);
    fine.push('M-2.5 9l5 -0.6', 'M-8 -5.5l4 -1.2M3 -6.5l4 1');
  } else if (mood === 'peep') {
    eyes(1.4, 0);
    const mouth = 'M-3.5 7C-3 12 3 12 4 7C1 8 -1 8 -3.5 7Z';
    fine.push(mouth);
    washes.push({ c: PAL.red, o: 0.7, d: mouth });
  } else {
    eyes(0, 0);
    fine.push('M-4 8q4 4 8 0');
  }
  return { lines: [gFace, gHair], fine, washes, fills, glints };
}

/** An arm (limb along pts) in an ochre sleeve, with a round hand at its end. */
function arm(pts) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, 3.6);
  return { lines: [d], fine: [h], washes: [{ c: PAL.ochre, o: 0.7, d: `${d}Z` }, { c: PAL.rose, o: 0.55, d: h }] };
}

// The girl (feet at 0,0), about 100 tall: an ochre dress, a red scarf with its end flying out
// behind her, slate shoes. Head at (0, -80); arms from the shoulders (±12, -62), as limb
// centrelines. legs: 'stand', 'walk' (striding to the right) or 'tiptoe' (up on her toes).
// upper: only the part above y = -36 (when she peeps from behind a door).
export const G_HEAD = [0, -80];
export const G_ARMS = {
  down: [
    [[-12, -62, 7], [-16, -52, 6.5], [-18, -42, 6.5], [-18, -36, 6.5]],
    [[12, -62, 7], [16, -52, 6.5], [18, -42, 6.5], [18, -36, 6.5]],
  ],
  // left hand on the bundle's stick over her shoulder, right arm swinging
  walk: [
    [[-12, -62, 7], [-18, -56, 6.5], [-14, -48, 6.5], [-6, -50, 6.5]],
    [[12, -62, 7], [18, -52, 6.5], [22, -43, 6.5], [25, -37, 6.5]],
  ],
  // both arms reaching up high (for the key)
  reach: [
    [[-12, -62, 7], [-12, -76, 6.5], [-4, -90, 6.5], [6, -100, 6.5]],
    [[12, -62, 7], [20, -74, 6.5], [26, -88, 6.5], [30, -100, 6.5]],
  ],
  // right arm out to the keyhole (little finger stuck out), left arm down
  finger: [
    [[-12, -62, 7], [-16, -52, 6.5], [-18, -42, 6.5], [-18, -36, 6.5]],
    [[12, -62, 7], [22, -54, 6.5], [30, -48, 6.5], [36, -46, 6.5]],
  ],
  // left hand holding the door's edge (peeping round it), right arm down
  peep: [
    [[-12, -62, 7], [-18, -60, 6.5], [-24, -62, 6.5], [-27, -66, 6.5]],
    [[12, -62, 7], [16, -52, 6.5], [18, -42, 6.5], [18, -36, 6.5]],
  ],
};
export function girl({ mood = 'happy', tilt = 0, arms = G_ARMS.down, legs = 'stand', upper = false, scarf = 'left' } = {}) {
  const sides = upper
    ? 'M-7 -67C-13 -65 -15 -60 -15 -54C-15 -48 -16 -42 -16 -36M7 -67C13 -65 15 -60 15 -54C15 -48 16 -42 16 -36'
    : 'M-7 -67C-13 -65 -15 -60 -15 -54C-17 -42 -20 -30 -22 -18C-8 -15 8 -15 22 -18C20 -30 17 -42 15 -54C15 -60 13 -65 7 -67';
  const fill = upper
    ? 'M-7 -67C-13 -65 -15 -60 -15 -54C-15 -48 -16 -42 -16 -36L16 -36C16 -42 15 -48 15 -54C15 -60 13 -65 7 -67Z'
    : `${sides}Z`;
  const lines = [sides];
  const fine = [];
  const washes = [{ c: PAL.ochre, o: 0.7, d: fill }];
  if (!upper) {
    const L = {
      stand: [[[-7, -17, 4.5], [-7, -4, 4]], [[7, -17, 4.5], [7, -4, 4]]],
      walk: [[[-6, -17, 4.5], [-11, -10, 4.2], [-15, -4, 4]], [[6, -17, 4.5], [10, -10, 4.2], [12, -4, 4]]],
      tiptoe: [[[-6, -17, 4.5], [-6, -8, 4.2], [-6, -6, 4]], [[6, -17, 4.5], [6, -8, 4.2], [6, -6, 4]]],
    }[legs];
    const lg = L.map(limb);
    const shoes = {
      stand: 'M-6 -4C-12 -4 -13 1 -9 1L-3 1L-3 -4ZM6 -4C12 -4 13 1 9 1L3 1L3 -4Z',
      walk: 'M-14 -5C-20 -6 -22 -1 -19 1L-12 1L-12 -4ZM13 -4C17 -4 21 -1 19 1L11 1L10 -4Z',
      tiptoe: 'M-8 -7C-10 -4 -8 0 -6 0C-4 0 -3 -4 -4 -7ZM4 -7C3 -4 4 0 6 0C8 0 10 -4 8 -7Z',
    }[legs];
    lines.push(...lg, shoes);
    fine.push('M-14 -26l3 1M12 -32l-3 1');
    washes.push({ c: PAL.rose, o: 0.4, d: lg.map((d) => `${d}Z`).join('') }, { c: PAL.slate, o: 0.8, d: shoes });
  }
  // the red scarf round her neck, its end flying out behind (scarf: 'left' or 'right')
  const band = 'M-10 -70C-4 -65 4 -65 10 -70C13 -67 12 -62 8 -61C2 -59 -2 -59 -8 -61C-12 -62 -13 -67 -10 -70Z';
  const endL = 'M-6 -62C-14 -60 -22 -58 -30 -60C-26 -56 -28 -52 -24 -50C-16 -52 -10 -55 -3 -60Z';
  const end = scarf === 'right' ? transformPath(endL, 'scale(-1 1)') : endL;
  lines.push(band, end);
  fine.push(scarf === 'right' ? 'M24 -52l3 5M28 -53l4 4' : 'M-24 -52l-3 5M-28 -53l-4 4');
  washes.push({ c: PAL.red, o: 0.85, d: band + end });
  const parts = arms.map(arm);
  const head = place(girlHead({ mood }), `translate(${G_HEAD[0]} ${G_HEAD[1]}) rotate(${tilt})`);
  return merge({ lines: [lines[0], ...lines.slice(1)], fine, washes }, ...parts, head);
}

/** Her bundle on a stick, over her shoulder: the stick from (0,0) up-back to the bundle, about 45 long. */
export function bundle() {
  const stick = limb([[6, 4, 3.6], [-12, -14, 3.6], [-32, -34, 3.6]]);
  const cloth = 'M-31 -31C-44 -30 -49 -18 -45 -10C-41 -4 -29 -4 -25 -10C-21 -18 -22 -28 -31 -31Z';
  const knot = 'M-33 -31L-36 -38L-31 -34L-26 -38L-28 -30Z';
  const spots = dot(-40, -18, 1.7) + dot(-32, -12, 1.7) + dot(-30, -22, 1.5) + dot(-40, -9, 1.3);
  return {
    lines: [stick, cloth, knot],
    washes: [
      { c: PAL.terracotta, o: 0.75, d: `${stick}Z` },
      { c: PAL.sky, o: 0.85, d: cloth + knot },
      { c: PAL.paper, o: 0.9, d: spots },
    ],
    whites: [spots],
  };
}

// ---------------------------------------------------------------------------------------------
// A raven, side-on and facing right (body centre at 0,0, about 76 long from tail to beak tip):
// ink-black feathers with a slate wash, a grey beak and a glinting eye.
//   wings: 'up' (both raised in a beat), 'down' (swept down), 'spread' (wide out, landing, legs down)
//   or 'fold' (folded, standing with its feet at y = 20).
//   ring: holds a little gold ring up in its beak.
const rBody = 'M-22 2C-12 -8 8 -10 17 -6C21 -4 22 1 19 5C10 11 -8 11 -22 6Z';
const rHead = 'M14 -6C14 -14 22 -17 28 -14C32 -12 33 -6 31 -2C28 3 20 4 16 1';
const rHeadFill = `${rHead}Z`;
const rBeak = 'M30 -11C34 -11 39 -9 44 -6C39 -4 34 -3 31 -4Z';
const rBeakLine = 'M31 -7L41 -6.3';
const rTail = 'M-20 1L-38 -6L-40 1L-39 8L-36 12L-20 7Z';
const rTailMarks = 'M-22 3L-38 1M-22 5L-36 9';
const R_EYE = [25, -10];
const WINGS = {
  up: {
    near: 'M8 -5C6 -20 -2 -34 -14 -42C-14 -37 -17 -34 -20 -33C-18 -28 -21 -25 -24 -24C-20 -18 -21 -14 -24 -12C-18 -8 -10 -6 -6 -3Z',
    marks: 'M-6 -10L-18 -28M0 -12L-12 -36',
    far: 'M14 -6C16 -18 14 -30 8 -38C7 -33 4 -31 1 -30C2 -25 0 -22 -3 -21C0 -15 0 -10 -2 -7Z',
  },
  down: {
    near: 'M8 -2C6 10 -2 22 -14 30C-14 25 -17 23 -20 22C-18 18 -21 15 -24 14C-20 10 -21 7 -24 5C-18 2 -10 0 -6 -2Z',
    marks: 'M-4 4L-16 18M2 4L-10 24',
    far: 'M14 -4C20 -14 22 -24 18 -32C16 -28 13 -27 10 -27C10 -22 8 -19 5 -18C7 -13 6 -9 4 -6Z',
  },
  // folded along its side, standing (feet at y = 20)
  fold: {
    near: 'M12 -5C2 -9 -12 -7 -30 3C-26 5 -24 7 -26 9C-14 9 2 6 12 1Z',
    marks: 'M6 -2L-18 4M2 -6L-22 0',
    far: '',
  },
  spread: {
    near: 'M8 -5C10 -22 4 -40 -10 -52C-11 -46 -15 -43 -19 -42C-18 -36 -22 -33 -26 -32C-23 -26 -25 -21 -29 -19C-22 -12 -12 -7 -6 -3Z',
    marks: 'M-6 -12L-20 -34M0 -14L-10 -44',
    far: 'M14 -6C22 -18 26 -34 22 -48C19 -43 15 -42 11 -42C11 -36 8 -33 4 -32C6 -26 5 -20 2 -16Z',
  },
};
export const R_BEAK = [44, -6];
export function raven({ wings = 'up', ring = false } = {}) {
  const w = WINGS[wings];
  const lines = [w.far, rTail, rBody, rHead, rBeak, w.near].filter(Boolean);
  const fine = [rTailMarks, w.marks, rBeakLine, 'M4 -2q4 3 10 1'];
  const black = (d) => [
    { c: PAL.slate, o: 0.9, d },
    { c: PAL.ink, o: 0.55, d },
  ];
  const washes = [
    ...(w.far ? black(w.far) : []),
    ...black(rTail + rBody + rHeadFill),
    { c: PAL.grey, o: 0.9, d: rBeak },
    ...black(w.near),
    { c: PAL.ink, o: 0.25, d: w.near },
  ];
  if (wings === 'spread') {
    // legs reaching down to land
    const legs = 'M2 8L0 20M8 8L9 20M-3 22L0 20L3 23M6 22L9 20L12 22';
    fine.push(legs);
  }
  if (wings === 'fold') fine.push('M0 8L-1 20M8 8L9 20M-5 20L3 20M5 20L13 20');
  const [ex, ey] = R_EYE;
  const whites = [dot(ex, ey, 2.9)];
  const fills = [dot(ex + 0.8, ey, 1.6)];
  const glints = [dot(ex + 0.2, ey - 0.8, 0.6)];
  const once = [];
  if (ring) {
    // the gold ring hangs from the tip of his beak, shining
    const r = oval(44, 3, 7.5, 8);
    const inner = oval(44, 3, 4.2, 4.6);
    fine.push(r, inner);
    washes.push({ c: PAL.ochre, o: 1, d: r + inner, rule: 'evenodd' }, { c: PAL.terracotta, o: 0.25, d: r + inner, rule: 'evenodd' });
    whites.push(inner);
    glints.push(dot(40.5, -1.5, 1.1));
    once.push('M56 -4l6 -4M58 4l8 0M56 12l6 4M44 16l0 6');
  }
  return { lines, fine, once, washes, whites, fills, glints };
}

/** Little "whoosh" wing-beat marks behind a flying raven (placed with it), as path data. */
export const whoosh = 'M-46 -14q-8 2 -14 -2M-48 -2q-9 1 -16 -1M-46 10q-8 1 -14 4';

// ---------------------------------------------------------------------------------------------
// The stone well (centre of its rim at 0,0; about 120 wide, 70 tall): a round wall of stones with
// a dark mouth and grass at its foot.
export function well() {
  const rimOuter = oval(0, 0, 60, 15);
  const mouth = oval(0, 0, 48, 10);
  const wall = 'M-60 0L-58 60C-40 72 40 72 58 60L60 0';
  const wallFill = 'M-60 0C-60 9 -30 15 0 15C30 15 60 9 60 0L58 60C40 72 -40 72 -58 60Z';
  const stones =
    'M-59 22C-44 30 -24 32 -4 32M14 32C30 31 46 27 59 22M-58 42C-40 50 -18 52 2 52M20 51C36 50 48 46 58 42' +
    'M-40 20L-41 32M-14 26L-15 32M30 24L31 31M-26 35L-27 49M6 33L7 52M42 30L43 47M-46 48L-47 62M-12 54L-13 68M24 54L25 66';
  return {
    lines: [wall, rimOuter, mouth],
    fine: [stones],
    washes: [
      { c: PAL.grey, o: 0.75, d: wallFill },
      { c: PAL.grey, o: 0.6, d: `${rimOuter}${mouth}`, rule: 'evenodd' },
      { c: PAL.slate, o: 0.3, d: 'M30 14C42 12 56 6 60 0L58 60C50 66 40 70 30 70Z' },
      { c: PAL.ink, o: 0.85, d: mouth },
    ],
  };
}

/** The jug, lying on its side (its mouth to the left at about -26,0; about 56 long): terracotta clay. */
export function jug() {
  const body = 'M-18 -8C-10 -20 14 -22 24 -12C32 -4 30 10 20 15C8 20 -10 18 -18 8';
  const neck = 'M-18 -8L-26 -9C-29 -6 -29 6 -26 9L-18 8';
  const lip = oval(-27, 0, 3, 9.5);
  const handle = 'M2 -19C8 -30 20 -28 20 -18';
  const fill = 'M-18 -8C-10 -20 14 -22 24 -12C32 -4 30 10 20 15C8 20 -10 18 -18 8L-26 9C-29 6 -29 -6 -26 -9Z';
  return {
    lines: [body, neck, lip, handle],
    fine: ['M-4 -10q8 -3 16 1'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: fill + lip },
      { c: PAL.ink, o: 0.5, d: oval(-27.5, 0, 1.8, 7) },
    ],
    whites: ['M10 -14C16 -14 20 -11 22 -7C18 -9 14 -10 10 -14Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// The kind Morning Star (centre at 0,0, about 80 across with its rays): a five-pointed ochre star
// with a smiling face; arm: a little arm reaching down to the left, holding out a tiny key.
const starPts = Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  const r = i % 2 ? 15 : 34;
  return [Math.cos(a) * r, Math.sin(a) * r];
});
const starD = `M${starPts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
export const STAR_HAND = [-46, 34];
export function star() {
  const arm = limb([[-14, 8, 6], [-28, 18, 5], [-40, 28, 5], [-46, 34, 5]]);
  const hand = dot(-46, 34, 3.6);
  return {
    lines: [starD, arm],
    fine: [hand, 'M-6 6q6 6 12 0', 'M-11 -2q2.5 -2.5 5 0M6 -2q2.5 -2.5 5 0'],
    washes: [
      { c: PAL.ochre, o: 1, d: starD },
      { c: PAL.ochre, o: 0.9, d: `${arm}Z${hand}` },
      { c: PAL.rose, o: 0.7, d: dot(-11, 4, 2.4) + dot(11, 4, 2.4) },
    ],
  };
}

/** A tiny gold key (its bow at 0,0, its bit pointing right, about 22 long). */
export function key() {
  const bow = oval(0, 0, 4.5, 4.5);
  const hole = oval(0, 0, 1.8, 1.8);
  const shaft = 'M4.5 -1.2L20 -1.2L20 1.2L4.5 1.2ZM14 1.2L14 5L16 5L16 1.2ZM18 1.2L18 6L20 6L20 1.2Z';
  return {
    lines: [bow],
    fine: [shaft, hole],
    washes: [{ c: PAL.ochre, o: 1, d: bow + shaft }, { c: PAL.terracotta, o: 0.4, d: bow + shaft }],
    whites: [hole],
  };
}

// ---------------------------------------------------------------------------------------------
// A little cup (standing on 0,0, about 12 wide) and a little plate (centre at 0,0, about 18 wide).
export function cup(c = PAL.sky) {
  const body = 'M-6 -10L6 -10L4.5 -1C3 0 -3 0 -4.5 -1Z';
  const handle = 'M6 -8C10 -8 10 -3 5 -3';
  return { lines: [body], fine: [handle, oval(0, -10, 6, 1.6)], washes: [{ c, o: 0.85, d: body }] };
}
export function plate() {
  const p = oval(0, 0, 9, 2.6);
  return { fine: [p, oval(0, -0.3, 5, 1.2)], washes: [{ c: PAL.paper, o: 1, d: p }], whites: [p] };
}

/** A tiny "click" burst (centre at 0,0): a fan of short lines above it. */
export const click = (r1 = 6, r2 = 12) =>
  [0, 1, 2, 3, 4]
    .map((i) => {
      const a = (-160 + i * 35) * (Math.PI / 180);
      return `M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}L${f(Math.cos(a) * r2)} ${f(Math.sin(a) * r2)}`;
    })
    .join('');

export { tr };
