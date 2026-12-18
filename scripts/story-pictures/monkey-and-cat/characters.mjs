import { PAL, rays, transformPath } from '../lib.mjs';
import { dot, limb, oval } from '../stone-soup/characters.mjs';

// The Monkey and the Cat: Bertrand the cheeky monkey, Raton the fluffy cat, the fire with its
// chestnuts, shared by the two pictures. Each is drawn once here and placed in each picture with a
// transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Characters have their feet at y = 0 and turn towards the fire, on their right.

export { compose, place, dot, oval, limb, at } from '../stone-soup/characters.mjs';

const f = (n) => Math.round(n * 10) / 10;

/** A fluffy outline: an ellipse made of little tufts, from angle a0 to a1 (degrees). */
export function fluff(cx, cy, rx, ry, { n = 14, k = 0.16, a0 = 0, a1 = 360, lean = 0.25 } = {}) {
  const pt = (a, s = 1) => {
    const r = (a * Math.PI) / 180;
    return `${f(cx + Math.cos(r) * rx * s)} ${f(cy + Math.sin(r) * ry * s)}`;
  };
  let d = `M${pt(a0)}`;
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const b = a0 + ((a1 - a0) * (i + 1)) / n;
    d += `Q${pt(a + (b - a) * (0.5 + lean), 1 + k)} ${pt(b)}`;
  }
  return a1 - a0 >= 360 ? `${d}Z` : d;
}

const eyePair = (eyes, r, look) => ({
  whites: eyes.map(([x, y]) => dot(x, y, r)),
  fine: eyes.map(([x, y]) => dot(x, y, r)),
  fills: eyes.map(([x, y]) => dot(x + look[0], y + look[1], r * 0.55)),
  glints: eyes.map(([x, y]) => dot(x + look[0] - 0.6, y + look[1] - 0.7, r * 0.17)),
});

// ---------------------------------------------------------------------------------------------
// A chestnut: a shiny brown nut with a pale flat bottom and a little point on top, about 12 wide.
const nutShape = 'M-6 2C-7 -3 -3 -7 0 -8C3 -7 7 -3 6 2C2 4 -2 4 -6 2Z';
export function chestnut(x, y, s = 1, turn = 0) {
  const t = `translate(${x} ${y}) rotate(${turn}) scale(${s})`;
  const tr = (d) => transformPath(d, t);
  return {
    fine: [tr(nutShape), tr('M-5.5 0.8C-2 2.4 2 2.4 5.5 0.8M0 -8l0.5 -2.5')],
    washes: [
      { c: PAL.terracotta, o: 0.9, d: tr(nutShape) },
      { c: PAL.slate, o: 0.35, d: tr('M-6 2C-7 -3 -3 -7 0 -8C-2 -5 -3 -1 -2 3C-4 3 -5 2.6 -6 2Z') },
    ],
    glints: [tr(oval(2.4, -4, 1, 1.8))],
  };
}

// ---------------------------------------------------------------------------------------------
// The fire, bottom centre at (0, 0): two crossed logs, tall flames, and in front a bed of grey
// embers glowing red where the chestnuts roast (on the hearth floor, a little in front of y = 0).
// nuts: which of the chestnuts are still there; pop: one chestnut hopping up with a "pop!".
const logs = [limb([[-40, -10, 11], [40, -24, 10]]), limb([[-38, -25, 10], [38, -10, 11]])];
const logEnds = oval(42, -24, 3, 5) + oval(-40, -25, 3, 5);
const flame =
  'M-30 -20C-40 -40 -24 -52 -22 -72C-12 -60 -8 -64 -8 -84C-2 -72 4 -86 0 -110C14 -92 24 -76 18 -60C26 -64 30 -76 28 -86C40 -68 42 -42 30 -20Z';
const flameIn = 'M-16 -20C-22 -34 -10 -42 -8 -56C-2 -48 4 -56 4 -72C14 -56 20 -42 16 -20Z';
const embers = 'M-50 4C-50 -6 -30 -8 0 -8C30 -8 50 -6 50 4C50 10 30 12 0 12C-30 12 -50 10 -50 4Z';
const glow = dot(-38, 2, 3) + dot(-18, 9, 2.5) + dot(2, 0, 3) + dot(22, 9, 2.5) + dot(40, 3, 3);
export const NUTS = [[-28, 5, -12], [-9, 4, 8], [11, 5, -6], [30, 4, 14]];
export const HOP = [-26, -46];

export function fire({ nuts = [0, 1, 2, 3], pop = true } = {}) {
  const parts = nuts.map((i) => chestnut(NUTS[i][0], NUTS[i][1], 1.5, NUTS[i][2]));
  const fine = [flameIn, logEnds, 'M-14 -124l-2 -5M20 -118l3 -5M38 -100l4 -3'];
  if (pop) {
    parts.push(chestnut(HOP[0], HOP[1], 1.5, -30));
    fine.push(rays(HOP[0], HOP[1] - 2, 12, 17, 7, 5, -10));
  }
  return {
    lines: [...logs, flame, embers],
    fine: [...fine, ...parts.flatMap((p) => p.fine)],
    washes: [
      { c: PAL.ochre, o: 0.85, d: flame },
      { c: PAL.red, o: 0.7, d: flameIn },
      { c: PAL.ochre, o: 0.35, d: flameIn },
      { c: PAL.terracotta, o: 0.7, d: `${logs.join('Z')}Z` },
      { c: PAL.slate, o: 0.35, d: `${logs.join('Z')}Z` },
      { c: PAL.grey, o: 0.8, d: embers },
      { c: PAL.red, o: 0.75, d: glow },
      ...parts.flatMap((p) => p.washes),
    ],
    whites: [],
    fills: [],
    glints: parts.flatMap((p) => p.glints),
  };
}

// The old stone hearth round the fire, bottom centre at (0, 0): an arch of big grey stones with the
// sooty dark opening inside, and the warm glow of the fire.
export function hearth() {
  const outer = 'M-62 0L-62 -112C-62 -150 -34 -168 0 -168C34 -168 62 -150 62 -112L62 0';
  const inner = 'M-50 0L-50 -110C-50 -138 -28 -152 0 -152C28 -152 50 -138 50 -110L50 0';
  const band = `${outer}L50 0L50 -110C50 -138 28 -152 0 -152C-28 -152 -50 -138 -50 -110L-50 0Z`;
  const joints = 'M-62 -40l12 0M-62 -80l12 0M-58 -132l11 4M-36 -158l6 9M-8 -168l1 16M22 -164l-4 13M46 -146l-9 7M62 -100l-12 0M62 -60l-12 0M62 -20l-12 0M-62 -100l12 0';
  return {
    lines: [outer, inner],
    fine: [joints],
    washes: [
      { c: PAL.grey, o: 0.7, d: band },
      { c: PAL.slate, o: 0.28, d: `${inner}Z` },
      { c: PAL.ochre, o: 0.3, d: oval(0, -46, 40, 46) },
    ],
    whites: [],
    fills: [],
    glints: [],
  };
}

// ---------------------------------------------------------------------------------------------
// Bertrand the monkey, sitting, facing us with his head turned towards the fire (to the right),
// about 112 tall: a round brown head with round ears, a pale heart-shaped face with a cheeky grin
// and one eyebrow up, a tuft of hair, a pear-shaped body with a pale tummy, big feet and a long
// curly tail. arms: 'rub' (rubbing his hands together, greedy) or 'eat' (stuffing a chestnut into
// his mouth with one hand, holding up another), mood: 'grin' or 'munch' (cheeks full).
const mHead = oval(0, -86, 21, 19);
const mEars = 'M-19 -93C-31 -99 -35 -80 -20 -78M19 -93C31 -99 35 -80 20 -78';
const mInnerEars = oval(-25, -87, 4, 5) + oval(25, -87, 4, 5);
const mMask = 'M3 -98C-3 -104 -14 -101 -14 -92C-14 -87 -12 -84 -11 -80C-9 -72 -3 -69 3 -69C9 -69 15 -72 17 -80C18 -84 20 -87 20 -92C20 -101 9 -104 3 -98Z';
const mHair = 'M-4 -104l-3 -8M1 -105l1 -9M6 -104l4 -7';
const mBrows = 'M-8 -97l7 1M6 -97q4 -4 8 -2';
const mBody = 'M-12 -68C-25 -60 -28 -32 -25 -14C-23 -4 -12 0 0 0C12 0 23 -4 25 -14C28 -32 25 -60 12 -68';
const mBodyFill = `${mBody}Z`;
const mTummy = oval(0, -28, 13, 18);
const mFeet = [oval(-21, -3, 12, 5), oval(21, -3, 12, 5)];
const mToes = 'M-31 -3l-2 2M-27 -1l-1 3M27 -1l1 3M31 -3l2 2';
const M_TAILS = {
  // lying out along the floor and curling up at the end
  curl: limb([[-20, -6, 6], [-44, -4, 6], [-60, -16, 5.5], [-62, -36, 5], [-52, -46, 4.5], [-43, -40, 4], [-46, -32, 3.5]]),
  // the same tail in a smaller curl, when there is less room
  short: limb([[-20, -6, 6], [-36, -4, 6], [-48, -12, 5.5], [-49, -26, 5], [-41, -32, 4.5], [-34, -27, 4], [-37, -21, 3.5]]),
};
export const M_ARMS = {
  rub: [
    [[-17, -60, 9], [-24, -44, 8], [-7, -42, 7]],
    [[17, -60, 9], [24, -44, 8], [8, -42, 7]],
  ],
  eat: [
    [[-17, -60, 9], [-34, -62, 8], [-38, -82, 7]],
    [[17, -60, 9], [30, -58, 8], [9, -64, 7]],
  ],
};

export function monkey({ arms = 'rub', mood = 'grin', look = [1.4, 0.2], tail = 'curl' } = {}) {
  const mTail = M_TAILS[tail];
  const e = eyePair([[-4, -89], [9, -89]], 3.4, look);
  const armPaths = M_ARMS[arms].map((pts) => limb(pts));
  const hands = M_ARMS[arms].map((pts) => {
    const [x, y] = pts[pts.length - 1];
    return dot(x, y, 5);
  });
  const nose = dot(1.8, -81, 0.9) + dot(5.2, -81, 0.9);
  const fine = [mInnerEars, mHair, mBrows, mToes, mTummy, ...hands, ...e.fine];
  if (arms === 'rub') fine.push('M-14 -50q-3 2 -3 6M16 -50q3 2 3 6M-14 -34q-3 -2 -3 -6M16 -34q3 -2 3 -6');
  const washes = [
    { c: PAL.terracotta, o: 0.8, d: `${mHead}${mMask}${mBodyFill}${mTummy}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.8, d: `${mEars}Z${mTail}Z${armPaths.join('Z')}Z` },
    { c: PAL.slate, o: 0.3, d: `${mHead}${mMask}${mBodyFill}${mTail}Z`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.45, d: `${mFeet.join('')}${hands.join('')}` },
    { c: PAL.ochre, o: 0.5, d: `${mFeet.join('')}${hands.join('')}` },
    { c: PAL.rose, o: 0.55, d: mInnerEars },
  ];
  const whites = [...e.whites];
  const pale = [{ c: PAL.ochre, o: 0.45, d: mMask + mTummy }, { c: PAL.rose, o: 0.3, d: mMask }];
  const extra = [];
  if (mood === 'munch') {
    // cheeks puffed out with chestnuts, mouth shut tight, crumbs flying
    const cheeks = oval(-10, -79, 6, 5.5) + oval(17, -79, 6, 5.5);
    fine.push('M-17 -84C-23 -78 -18 -70 -11 -72M24 -84C30 -78 25 -70 18 -72', 'M30 -90l6 -3M32 -82l7 0M-25 -88l-6 -2M-26 -80l-7 0');
    extra.push({ c: PAL.rose, o: 0.85, d: cheeks });
  } else {
    // a wide, cheeky grin, a little open
    const grin = 'M-5 -77C-1 -71 9 -71 13 -78C8 -75 0 -75 -5 -77Z';
    fine.push(grin, 'M-7 -76l2 -1.5M15 -79l-2 1');
    extra.push({ c: PAL.red, o: 0.6, d: grin }, { c: PAL.rose, o: 0.7, d: dot(-9, -81, 2.4) + dot(17, -81, 2.4) });
  }
  fine.push(nose);
  return {
    lines: [mTail, mHead, mEars, mBody, ...mFeet, ...armPaths, mMask],
    fine,
    washes: [...washes, ...pale, ...extra],
    whites,
    fills: e.fills,
    glints: e.glints,
  };
}

/** Where the monkey's hands are (index 0: his right hand, on our left; 1: his left hand). */
export const monkeyHand = (arms, i) => M_ARMS[arms][i][M_ARMS[arms][i].length - 1].slice(0, 2);

// ---------------------------------------------------------------------------------------------
// Raton the cat: a big fluffy grey cat. His head is drawn round (0, 0): a fluffy round face with
// cheek ruffs, pointed ears, a white muzzle, big eyes turned to the right, whiskers.
// mood: 'look' (eyes wide, watching the fire) or 'ouch' (eyes squeezed shut, mouth open).
const cHead = fluff(0, 0, 19, 16, { n: 16, k: 0.14, a0: -60, a1: 240, lean: 0.1 });
const cEars = 'M-9.5 -13.9L-14 -30L-2 -16.5M2 -16.5L14 -30L9.5 -13.9';
const cInnerEars = 'M-11 -17L-13 -26L-6 -17ZM6 -17L13 -26L11 -17Z';
const cMuzzle = oval(4, 6, 8, 5.5);
const cWhiskers = 'M-3 5l-14 -2M-3 7l-13 3M11 5l14 -3M11 7l13 2';

export function catHead({ mood = 'look' } = {}) {
  const fine = [cInnerEars, cWhiskers, 'M4 4.5l0 3M0 8.5q2 2 4 -1q2 3 4 1', 'M-6 -13l1 4M-1 -14l0 4M4 -14l-1 4'];
  const whites = [cMuzzle];
  let fills = [dot(4, 3.6, 1.8)];
  let glints = [];
  const washes = [
    { c: PAL.grey, o: 0.9, d: `${cHead}${cEars}Z` },
    { c: PAL.slate, o: 0.35, d: `${cHead}${cEars}Z` },
    { c: PAL.rose, o: 0.8, d: cInnerEars + dot(4, 3.6, 2) },
  ];
  if (mood === 'ouch') {
    // eyes squeezed shut (> <), mouth wide open in a funny "ouch!"
    fine.push('M-9 -6l6 3l-6 3M17 -6l-6 3l6 3', 'M-1 9C-1 15 9 15 9 9C6 10 2 10 -1 9Z', 'M-12 -11l6 2M20 -11l-6 2');
    washes.push({ c: PAL.red, o: 0.7, d: 'M-1 9C-1 15 9 15 9 9C6 10 2 10 -1 9Z' });
    fills = [dot(4, 3.6, 1.5)];
  } else {
    const e = eyePair([[-5, -3], [11, -3]], 4.2, [1.8, 0]);
    fine.push(...e.fine);
    whites.push(...e.whites);
    fills = [...fills, ...e.fills];
    glints = e.glints;
    washes.push({ c: PAL.ochre, o: 0.55, d: dot(-5, -3, 4.2) + dot(11, -3, 4.2) });
  }
  return { lines: [cHead, cEars], fine, washes, whites, fills, glints };
}

const tr = (d, t) => transformPath(d, t);
const placeAll = (ch, t) => ({
  lines: ch.lines.map((d) => tr(d, t)),
  fine: ch.fine.map((d) => tr(d, t)),
  washes: ch.washes.map((w) => ({ ...w, d: tr(w.d, t) })),
  whites: ch.whites.map((d) => tr(d, t)),
  fills: ch.fills.map((d) => tr(d, t)),
  glints: ch.glints.map((d) => tr(d, t)),
});
const join = (...ps) => ({
  lines: ps.flatMap((p) => p.lines),
  fine: ps.flatMap((p) => p.fine),
  washes: ps.flatMap((p) => p.washes),
  whites: ps.flatMap((p) => p.whites),
  fills: ps.flatMap((p) => p.fills),
  glints: ps.flatMap((p) => p.glints),
});

// His big bushy tail, drawn along a centreline with tufts of fur along both sides.
function bushyTail(pts) {
  const d = limb(pts);
  const ticks = pts
    .slice(1)
    .map(([x, y, w], i) => {
      const [px, py] = pts[i];
      const l = Math.hypot(x - px, y - py);
      const nx = (-(y - py) / l) * (w / 2 + 2);
      const ny = ((x - px) / l) * (w / 2 + 2);
      return `M${f(x + nx)} ${f(y + ny)}l${f(nx * 0.5)} ${f(ny * 0.5 - 2)}M${f(x - nx)} ${f(y - ny)}l${f(-nx * 0.5)} ${f(-ny * 0.5 - 2)}`;
    })
    .join('');
  return { d, ticks };
}

/** Raton sitting up, facing us, his head turned to the right; about 92 tall. */
export function cat({ mood = 'look' } = {}) {
  const body = fluff(0, -28, 23, 29, { n: 16, k: 0.1, a0: -55, a1: 235, lean: 0.2 });
  const ruff = fluff(2, -36, 11, 14, { n: 9, k: 0.18, a0: 0, a1: 360, lean: 0 });
  const paws = oval(-7, -3, 7, 4) + oval(9, -3, 7, 4);
  const tail = bushyTail([[-18, -6, 12], [-32, -10, 14], [-40, -26, 14], [-38, -46, 12], [-30, -56, 9]]);
  const stripes = 'M-20 -36l6 2M-22 -26l7 1M20 -36l-6 2M22 -26l-7 1M-36 -20l6 2M-40 -34l7 0';
  const head = placeAll(catHead({ mood }), 'translate(2 -64)');
  const own = {
    lines: [tail.d, body],
    fine: [paws, tail.ticks, stripes, 'M-7 -3l0 -3M9 -3l0 -3'],
    washes: [
      { c: PAL.grey, o: 0.9, d: `${body}${tail.d}Z` },
      { c: PAL.slate, o: 0.35, d: `${body}${tail.d}Z` },
    ],
    whites: [ruff, paws],
    fills: [],
    glints: [],
  };
  return join(own, head);
}

/** Raton crouching to the right, stretching one front paw far out (its pad at PAW). */
export const PAW = [70, -4];
export function catReach({ mood = 'ouch' } = {}) {
  const body = transformPath(fluff(-4, -26, 34, 19, { n: 18, k: 0.1, a0: 0, a1: 360, lean: 0.2 }), 'rotate(10 -4 -26)');
  const hind = limb([[-26, -18, 13], [-30, -8, 10], [-27, -1, 9]]);
  const hindFoot = oval(-24, -1, 8, 3.5);
  const front = limb([[18, -18, 10], [20, -8, 8], [22, -2, 7]]);
  const reach = limb([[24, -30, 11], [46, -20, 9], [64, -8, 7.5]]);
  const pad = oval(PAW[0], PAW[1], 7, 5);
  const tail = bushyTail([[-34, -36, 12], [-44, -50, 14], [-44, -68, 13], [-34, -82, 11], [-22, -86, 8]]);
  const stripes = 'M-20 -40l2 7M-8 -42l1 7M4 -40l0 7M-30 -34l3 6';
  const head = placeAll(catHead({ mood }), 'translate(32 -46) rotate(8)');
  // the fur on his back standing up with surprise
  const bristle = 'M-22 -45l-2 -6M-14 -47l-1 -6M-6 -47l0 -6';
  const own = {
    lines: [tail.d, body, front, reach, hind],
    fine: [hindFoot, pad, tail.ticks, stripes, bristle, 'M66 -8l2 2M70 -9l1 3'],
    washes: [
      { c: PAL.grey, o: 0.9, d: `${body}${tail.d}Z${front}Z${reach}Z${hind}Z` },
      { c: PAL.slate, o: 0.35, d: `${body}${tail.d}Z` },
      { c: PAL.rose, o: 0.6, d: pad },
    ],
    whites: [hindFoot],
    fills: [],
    glints: [],
  };
  return join(own, head);
}
