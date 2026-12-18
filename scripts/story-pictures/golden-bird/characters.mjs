import { PAL, rays } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Golden Bird: the youngest prince, the fox (with its little golden thread round the neck), the
// golden bird, the princess, the golden horse and the young man the fox turns into, drawn once here
// and placed in each picture with a transform (place); flip with scale(-1 1). The build only draws
// files named <n>.mjs, so this file is not a picture. Standing people have their feet at y = 0 and
// look at us; the fox and the horse stand with their feet at y = 0 and look right.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'shut' (beaming), 'sleep', 'wow', 'up' (looking up). */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4.5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, dy = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, rr * 0.3), dot(ex + dx - 0.5, ey + dy - 0.6, rr * 0.3));
  };
  if (mood === 'shut') fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  else if (mood === 'sleep') fine.push(shut(false), `M-1.5 ${my + 1}q1.5 1.2 3 0`);
  else if (mood === 'wow') {
    eyes(0, 0, r + 0.4);
    fine.push(`M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`);
    fills.push(oval(0, my + 1.5, 2, 2.6));
  } else {
    const [dx, dy] = mood === 'up' ? [0.6, -1.1] : mood === 'peep' ? [1.3, 0] : mood === 'peepL' ? [-1.3, 0] : [0, 0];
    eyes(dx, dy);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints };
}

/** An arm along pts in a sleeve of colour c, with a round hand of radius r. */
export function arm(pts, c, o = 0.62, r = 4.4) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** A small golden crown, base centre at (0, 0). */
export function crown(s = 1) {
  const d = `M${-9 * s} 0L${-10 * s} ${-11 * s}L${-5 * s} ${-5 * s}L0 ${-13 * s}L${5 * s} ${-5 * s}L${10 * s} ${-11 * s}L${9 * s} 0Z`;
  return { lines: [d], washes: [{ c: PAL.ochre, o: 0.95, d }] };
}

// ---------------------------------------------------------------------------------------------
// The youngest prince (feet at 0,0), about 140 tall: a little golden crown on brown hair, a green
// tunic with an ochre belt, grey hose and terracotta boots. Head centre at (0, -110); shoulders at
// (±15, -92); hips at (±8, -52). The young man (picture 10) is the same drawing with fox-red hair,
// a red tunic and no crown.
const pFace = 'M-13.5 -4C-14.5 7 -8 16 0 16C8 16 14.5 7 13.5 -4';
const pHair = 'M-14 -2C-17 -14 -10 -21 0 -21C10 -21 17 -14 14 -2C10 -8 6 -11 2 -8C-2 -12 -9 -10 -14 -2Z';
export function personHead({ mood = 'happy', hair = 'brown', withCrown = true } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 1, my: 8.5 });
  const hairW = hair === 'brown' ? [{ c: PAL.terracotta, o: 0.7, d: pHair }, { c: PAL.grey, o: 0.6, d: pHair }] : [{ c: PAL.terracotta, o: 0.95, d: pHair }];
  return merge(
    {
      lines: [pFace, pHair],
      fine: ['M-4 -15q2 3 1 6M3 -16q2 3 1 5', 'M0.5 3c1.6 1.2 1.6 2.4 -0.5 2.8', ...m.fine],
      washes: [{ c: PAL.rose, o: 0.32, d: `${pFace}C10 -9 -10 -9 -13.5 -4Z` }, ...hairW, { c: PAL.rose, o: 0.7, d: dot(-8, 7, 2.4) + dot(8, 7, 2.4) }],
      fills: m.fills,
      glints: m.glints,
    },
    withCrown ? place(crown(), 'translate(0 -18)') : {},
  );
}

// A castle soldier's head: the prince's face under a round grey helmet, with a big moustache.
const gHelmet = 'M-17 -3C-18 -18 -9 -25 0 -25C9 -25 18 -18 17 -3C19 -1 19 2 16 2L-16 2C-19 2 -19 -1 -17 -3Z';
export function guardHead({ mood = 'sleep' } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 6, my: 13 });
  const tache = 'M0 10C-4 8 -9 9 -11 13C-7 13 -3 13 0 11C3 13 7 13 11 13C9 9 4 8 0 10Z';
  return {
    lines: ['M-13.5 1C-14.5 10 -8 19 0 19C8 19 14.5 10 13.5 1', gHelmet],
    fine: ['M0 -25L0 -30M-10 -12q10 -4 20 0', tache, ...m.fine.filter((d) => !d.includes('q1.5 1.2'))],
    washes: [{ c: PAL.rose, o: 0.32, d: 'M-13.5 1C-14.5 10 -8 19 0 19C8 19 14.5 10 13.5 1Z' }, { c: PAL.grey, o: 0.85, d: gHelmet }, { c: PAL.slate, o: 0.6, d: tache }, { c: PAL.rose, o: 0.7, d: dot(-9, 11, 2.4) + dot(9, 11, 2.4) }],
    fills: m.fills,
    glints: m.glints,
  };
}

export const P_HEAD = [0, -110];
export const P_ARMS = {
  down: [
    [[-15, -92, 8.5], [-20, -78, 8], [-22, -64, 7.5], [-22, -58, 7.5]],
    [[15, -92, 8.5], [20, -78, 8], [22, -64, 7.5], [22, -58, 7.5]],
  ],
};
export const P_LEGS = {
  stand: [
    [[-8, -52, 10], [-8, -28, 9], [-8, -5, 8.5]],
    [[8, -52, 10], [8, -28, 9], [8, -5, 8.5]],
  ],
  // sitting on the ground (front view), knees up and apart: the seat is at y = -48, so place him 48
  // lower than his ground line
  sit: [
    [[-9, -54, 11], [-20, -66, 10.5], [-27, -64, 10], [-31, -50, 8.5]],
    [[9, -54, 11], [20, -66, 10.5], [27, -64, 10], [31, -50, 8.5]],
  ],
};
/**
 * The prince. arms / legs: two centrelines each ([x, y, width] points, boot at the last point of a
 * leg, pointing outwards). tilt: turns the head. young: the young man of picture 10.
 */
export function prince({ mood = 'happy', arms = P_ARMS.down, legs = P_LEGS.stand, tilt = 0, young = false, guard = false, legsOn = true } = {}) {
  const tunic = 'M-15 -95C-19 -80 -21 -64 -23 -48C-10 -44 10 -44 23 -48C21 -64 19 -80 15 -95C8 -98 -8 -98 -15 -95Z';
  const belt = 'M-21 -62C-8 -59 8 -59 21 -62L21.5 -56C8 -53 -8 -53 -21.5 -56Z';
  const collar = 'M-8 -96C-5 -90 5 -90 8 -96';
  const colour = guard ? PAL.slate : young ? PAL.red : PAL.green;
  const parts = [];
  if (legsOn) {
    for (const [i, pts] of legs.entries()) {
      const d = limb(pts);
      const [x, y] = pts[pts.length - 1];
      const dir = i ? 1 : -1;
      const boot = oval(x + dir * 3, y + 1, 8, 5);
      parts.push({ lines: [d, boot], washes: [{ c: PAL.grey, o: 0.6, d: Z(d) }, { c: PAL.terracotta, o: 0.85, d: boot }] });
    }
  }
  parts.push({
    lines: [tunic],
    fine: [belt, collar, 'M-10 -76l3 1M9 -84l-3 1'],
    washes: [{ c: colour, o: young ? 0.6 : 0.68, d: tunic }, { c: PAL.ochre, o: 0.85, d: belt }],
  });
  parts.push(...arms.map((a) => arm(a, colour, young ? 0.6 : 0.68)));
  const head = guard ? guardHead({ mood }) : personHead({ mood, hair: young ? 'red' : 'brown', withCrown: !young });
  parts.push(place(head, `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// The princess (feet at 0,0), about 140 tall: long golden hair, a little crown, a long rose dress.
// Head centre at (0, -112); shoulders at (±13, -94).
const sFace = 'M-12.5 -4C-13.5 7 -7 15 0 15C7 15 13.5 7 12.5 -4';
const sHair = 'M-13 -3C-16 -16 -9 -21 0 -21C9 -21 16 -16 13 -3C16 8 17 22 22 34C14 38 6 30 12 18C13 10 13 2 12 -4C8 -10 4 -11 0 -8C-4 -11 -8 -10 -12 -4C-13 2 -13 10 -12 18C-6 30 -14 38 -22 34C-17 22 -16 8 -13 -3Z';
export function princessHead({ mood = 'happy' } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, r: 1.7, w: 4 });
  return merge(
    {
      lines: [sFace, sHair],
      fine: ['M0.5 3c1.4 1 1.4 2.2 -0.5 2.6', 'M-17 14q2 8 -1 14M17 14q-2 8 1 14', ...m.fine],
      washes: [{ c: PAL.rose, o: 0.3, d: `${sFace}C10 -9 -10 -9 -12.5 -4Z` }, { c: PAL.ochre, o: 0.9, d: sHair }, { c: PAL.rose, o: 0.75, d: dot(-7.5, 7, 2.3) + dot(7.5, 7, 2.3) }],
      fills: m.fills,
      glints: m.glints,
    },
    place(crown(0.8), 'translate(0 -19)'),
  );
}
export const S_HEAD = [0, -112];
export const S_ARMS = {
  down: [
    [[-13, -94, 7.5], [-19, -80, 7], [-21, -66, 6.5], [-21, -60, 6.5]],
    [[13, -94, 7.5], [19, -80, 7], [21, -66, 6.5], [21, -60, 6.5]],
  ],
};
export function princess({ mood = 'happy', arms = S_ARMS.down, tilt = 0, sway = 0 } = {}) {
  const s = sway;
  const dress = `M-12 -96C-16 -80 -18 -66 -20 -54C-26 -36 ${-32 + s} -16 ${-36 + s} -2C-12 3 12 3 ${36 + s} -2C${32 + s} -16 26 -36 20 -54C18 -66 16 -80 12 -96C6 -99 -6 -99 -12 -96Z`;
  const waist = 'M-19 -60C-6 -57 6 -57 19 -60';
  const folds = `M-8 -40C${-10 + s} -24 ${-14 + s} -12 ${-16 + s} -2M8 -40C${10 + s} -24 ${12 + s} -12 ${14 + s} -1`;
  const feet = oval(-8, 1, 6.5, 3.6) + oval(8, 1, 6.5, 3.6);
  const parts = [
    { lines: [feet], washes: [{ c: PAL.red, o: 0.7, d: feet }] },
    { lines: [dress], fine: [waist, folds, 'M-7 -96C-4 -91 4 -91 7 -96'], washes: [{ c: PAL.rose, o: 0.62, d: dress }] },
    ...arms.map((a) => arm(a, PAL.rose, 0.62, 3.9)),
    place(princessHead({ mood }), `translate(${S_HEAD[0]} ${S_HEAD[1]}) rotate(${tilt})`),
  ];
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// The fox (looks right, feet at y = 0): terracotta with a white chest and tail tip, dark paws, and the
// little golden thread round its neck. The head (centre 0,0, snout to the right) is the same in
// every pose; body: 'stand' (on four legs, about 75 tall at the ears) or 'sit' (upright, about 90
// tall). tail: a centreline from the root, wide and bushy.
const fHead = 'M-13 2C-15 -8 -8 -14 1 -14C9 -14 14 -9 18 -5C23 -2 28 0 31 2C32 5 30 7 26 7C20 9 14 11 8 12C-2 14 -11 10 -13 2Z';
const fEarL = 'M-10 -9L-13 -28C-6 -25 -2 -19 -1 -13Z';
const fEarR = 'M1 -13C2 -20 5 -26 9 -29C11 -23 11 -16 9 -10Z';
const fCheek = 'M-11 6C-6 12 2 13 10 11C16 10 22 8 27 7C20 6 12 5 6 3C0 4 -6 6 -11 6Z';
export function foxHead({ mood = 'happy' } = {}) {
  const eye = [];
  const fills = [dot(30, 2.6, 2.6)];
  const glints = [];
  if (mood === 'shut') eye.push('M4 -5q4 -4 8 0');
  else if (mood === 'sleep') eye.push('M4 -4q4 3 8 0');
  else {
    fills.push(oval(8, -4, 2.1, 2.6));
    glints.push(dot(7.4, -4.8, 0.7));
    eye.push('M3 -9q5 -3 10 0');
  }
  const mouth = mood === 'talk' ? 'M17 7q4 4 9 0' : 'M16 7q5 3 10 -1';
  return {
    lines: [fHead, fEarL, fEarR],
    fine: ['M-9 -13L-11 -23M3 -15L7 -25', mouth, ...eye],
    washes: [{ c: PAL.terracotta, o: 0.85, d: `${fHead}${fEarL}${fEarR}` }, { c: PAL.ink, o: 0.5, d: 'M-11 -24L-13 -28C-10 -27 -8 -26 -7 -24ZM6 -26L9 -29C10 -27 10 -25 10 -24Z' }],
    whites: [fCheek],
    fills,
    glints,
  };
}

/** A fox leg along pts with a dark paw. */
function foxLeg(pts) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  const paw = limb([[f(x - ((x - px) * 9) / l), f(y - ((y - py) * 9) / l), pts[pts.length - 1][2]], [x, y, pts[pts.length - 1][2]]]);
  return { lines: [d], washes: [{ c: PAL.terracotta, o: 0.85, d: Z(d) }, { c: PAL.ink, o: 0.55, d: Z(paw) }] };
}

/** The fox's tail along pts ([x, y, width]), with a white tip over the last part. */
export function foxTail(pts) {
  const d = limb(pts);
  const n = pts.length;
  const tip = limb([pts[n - 2].map((v, i) => (i === 2 ? v * 0.92 : v)), [...pts[n - 1].slice(0, 2), pts[n - 1][2] * 0.92]]);
  const fur = pts
    .slice(1, -1)
    .map(([x, y, w], i) => `M${f(x - w * 0.15)} ${f(y - w * 0.12)}q${i % 2 ? 3 : -3} ${f(w * 0.12)} ${i % 2 ? 6 : 1} ${f(w * 0.2)}`)
    .join('');
  return { lines: [d], fine: [fur, tip.replace(/^M[^C]*/, (m) => m)], washes: [{ c: PAL.terracotta, o: 0.85, d: Z(d) }], whites: [Z(tip)] };
}

export const FOX_TAIL = {
  stand: [[-28, -42, 12], [-44, -46, 19], [-58, -54, 21], [-68, -66, 16], [-71, -78, 6]],
  sit: [[-14, -8, 12], [-30, -4, 17], [-46, -6, 19], [-58, -14, 15], [-62, -26, 6]],
};
export const FOX_LEGS = {
  stand: [
    [[-18, -34, 10], [-22, -18, 7.5], [-20, -2, 7]],
    [[-10, -32, 9], [-8, -16, 7], [-10, -2, 7]],
    [[14, -34, 9], [16, -16, 7], [14, -2, 7]],
    [[24, -36, 9], [27, -18, 7], [28, -2, 7]],
  ],
  sit: [
    [[6, -48, 9], [8, -24, 7.5], [8, -2, 7]],
    [[16, -50, 9], [18, -26, 7.5], [20, -2, 7]],
  ],
};
// where the head sits, per body
export const FOX_HEAD = { stand: [44, -66], sit: [28, -86] };
/**
 * The fox. body 'stand' or 'sit'; legs / tail: centrelines (defaults per body); head: [x, y, turn]
 * to move or turn the head; thread: draw the golden thread round its neck.
 */
export function fox({ mood = 'happy', body = 'stand', legs, tail, head, thread = true } = {}) {
  const [hx, hy, hr = 0] = head ?? FOX_HEAD[body];
  const parts = [];
  const tailPart = foxTail(tail ?? FOX_TAIL[body]);
  parts.push(tailPart);
  const L = legs ?? FOX_LEGS[body];
  if (body === 'stand') {
    // the far legs first, then the body, then the near legs
    const torso = `M-30 -40C-30 -52 -14 -54 4 -52C16 -51 26 -56 ${hx - 12} ${hy + 6}L${hx + 2} ${hy + 10}C${hx - 2} -46 34 -34 26 -28C14 -22 -10 -22 -22 -26C-28 -28 -30 -34 -30 -40Z`;
    const chest = `M${hx - 4} ${hy + 10}C${hx - 4} -48 34 -38 26 -30C26 -40 ${hx - 10} -50 ${hx - 4} ${hy + 10}Z`;
    parts.push(foxLeg(L[1]), foxLeg(L[3]));
    parts.push({ lines: [torso], fine: ['M-6 -48q4 2 8 0M-14 -46q3 2 6 0'], washes: [{ c: PAL.terracotta, o: 0.85, d: torso }], whites: [chest] });
    parts.push(foxLeg(L[0]), foxLeg(L[2]));
  } else {
    const torso = `M-16 0C-24 -18 -18 -44 0 -56C8 -61 ${hx - 12} ${hy + 14} ${hx - 10} ${hy + 6}L${hx + 4} ${hy + 10}C${hx + 4} -60 28 -36 22 -14C20 -8 20 -4 20 0Z`;
    const chest = `M${hx} ${hy + 10}C${hx + 2} -62 26 -44 20 -22C14 -36 ${hx - 4} -56 ${hx} ${hy + 10}Z`;
    const haunch = oval(-6, -16, 15, 16);
    parts.push({ lines: [torso, 'M-18 -6C-18 -22 -10 -32 4 -30C14 -28 14 -10 6 0'], washes: [{ c: PAL.terracotta, o: 0.85, d: torso + haunch }], whites: [chest] });
    parts.push(...L.map(foxLeg));
  }
  const headPart = place(foxHead({ mood }), `translate(${hx} ${hy}) rotate(${hr})`);
  parts.push(headPart);
  if (thread) {
    const [ax, ay] = at(-12, 6, `translate(${hx} ${hy}) rotate(${hr})`);
    const [bx, by] = at(2, 12, `translate(${hx} ${hy}) rotate(${hr})`);
    const band = limb([[ax - 1, ay + 1, 4], [(ax + bx) / 2, (ay + by) / 2 + 3, 4], [bx + 1, by + 1, 4]]);
    parts.push({ lines: [], fine: [band], washes: [{ c: PAL.ochre, o: 1, d: Z(band) }, { c: PAL.ochre, o: 1, d: Z(band) }] });
  }
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// The golden bird (centre of the body at 0,0, looks right): a round golden body, a crest of three
// plumes, a long flowing tail. wings: 'up' (flying), 'down' (flying, the downstroke) or 'fold'
// (perched). glow: a ring of little rays.
const bBody = 'M-18 2C-18 -10 -6 -13 4 -12C10 -19 24 -20 27 -9C29 -2 23 5 15 7C6 11 -12 11 -18 2Z';
const bBeak = 'M26 -10L35 -7L26 -4Z';
const bTail = 'M-16 0C-34 0 -52 8 -70 22C-56 22 -44 18 -34 12C-42 22 -48 34 -52 48C-40 38 -32 26 -26 14C-26 26 -24 38 -20 48C-14 34 -12 20 -12 6Z';
const bCrest = 'M14 -16q-4 -8 -1 -14M17 -17q1 -9 7 -11M20 -15q4 -6 10 -6';
const WINGS = {
  up: 'M-4 -8C-8 -24 -20 -36 -34 -40C-30 -32 -32 -28 -26 -24C-28 -20 -24 -16 -18 -14C-16 -10 -10 -6 -4 -2Z',
  down: 'M-6 -2C-12 8 -22 18 -34 22C-30 16 -32 12 -26 10C-26 6 -22 4 -18 2C-14 0 -10 -2 -6 -4Z',
  fold: 'M-10 -4C-4 -10 8 -8 10 -1C6 4 -2 6 -12 2C-16 1 -14 -2 -10 -4Z',
};
export function goldenBird({ wings = 'up', glow = true, sing = false } = {}) {
  const w = WINGS[wings];
  const beak = sing ? 'M26 -10L35 -12L27 -7ZM27 -6L34 -2L26 -4Z' : bBeak;
  return {
    lines: [bBody, bTail, w, beak],
    fine: [bCrest, 'M-48 14q10 -5 20 -7M-40 30q6 -9 12 -14M-22 34q-1 -10 0 -18', wings === 'fold' ? 'M-6 0q6 -2 10 0' : 'M-20 -24q6 4 10 10M-24 -18q4 2 8 6', ...(glow ? [rays(2, -4, 40, 52, 14, 7)] : [])],
    washes: [
      { c: PAL.ochre, o: 1, d: bBody + bTail + w },
      { c: PAL.ochre, o: 0.35, d: w },
      { c: PAL.terracotta, o: 0.6, d: beak },
    ],
    fills: [dot(19, -10, 2)],
    glints: [dot(18.4, -10.6, 0.6)],
  };
}

// ---------------------------------------------------------------------------------------------
// The golden horse (hooves at y = 0, looks right), about 150 long and 140 tall at the ears: golden
// coat, a terracotta mane and tail.
const hBody = 'M-48 -74C-50 -94 -30 -100 -6 -98C14 -97 28 -98 38 -104C46 -120 54 -136 66 -140C76 -142 86 -132 92 -118C96 -110 92 -104 84 -106C78 -108 72 -112 68 -110C64 -100 62 -88 50 -72C40 -60 20 -58 -6 -58C-30 -58 -46 -60 -48 -74Z';
const hEar = 'M66 -140L68 -154L74 -141Z';
const hMane = 'M66 -140C58 -132 50 -120 44 -106C40 -100 34 -96 30 -98C38 -108 46 -124 56 -138C60 -142 64 -142 66 -140Z';
const hTail = 'M-48 -86C-60 -84 -68 -70 -70 -52C-71 -40 -66 -30 -60 -28C-62 -42 -58 -60 -48 -74Z';
export const H_LEGS = [
  [[-38, -66, 13], [-40, -36, 9], [-38, -6, 8]],
  [[-26, -62, 12], [-22, -34, 9], [-24, -6, 8]],
  [[30, -66, 12], [34, -36, 9], [32, -6, 8]],
  [[40, -70, 13], [44, -38, 9], [46, -6, 8]],
];
export function horse({ legs = H_LEGS, mood = 'happy' } = {}) {
  const leg = (pts) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const hoof = `M${x - 6} ${y - 2}L${x + 6} ${y - 2}L${x + 7} ${y + 6}L${x - 7} ${y + 6}Z`;
    return { lines: [d, hoof], washes: [{ c: PAL.ochre, o: 0.85, d: Z(d) }, { c: PAL.grey, o: 0.8, d: hoof }] };
  };
  const eye = mood === 'shut' ? { fine: ['M70 -126q4 -3 8 0'] } : { fills: [dot(74, -126, 2.2)], glints: [dot(73.4, -126.7, 0.7)] };
  return merge(
    leg(legs[1]),
    leg(legs[2]),
    {
      lines: [hTail, hBody, hEar, hMane],
      fine: ['M86 -114q3 2 6 0', 'M88 -108q-3 3 -8 2', 'M-60 -66q2 12 4 22M-54 -70q0 12 2 20', 'M20 -76q8 -4 14 -12'],
      washes: [{ c: PAL.ochre, o: 0.9, d: hBody + hEar }, { c: PAL.terracotta, o: 0.8, d: hMane + hTail }],
    },
    eye,
    leg(legs[0]),
    leg(legs[3]),
  );
}

// A little sparkle (four-pointed star) at (x, y) of size s.
export const sparkle = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * 0.5} ${y - s * 0.5}l${s * 0.25} ${s * 0.25}M${x + s * 0.5} ${y + s * 0.5}l${-s * 0.25} ${-s * 0.25}`;
// A music note at (x, y) (head), h tall.
export const note = (x, y, h = 14) => ({ lines: [`M${x + 3.4} ${y}L${x + 3.4} ${y - h}q4 3 7 6`], fills: [oval(x, y, 4, 3)] });

// ---------------------------------------------------------------------------------------------
// The King's apple tree (foot of the trunk at 0,0), about 200 tall, hung with golden apples.
const tTrunk = 'M-12 0C-8 -30 -10 -70 -6 -110M12 0C8 -30 8 -70 6 -110M-12 0C-6 3 6 3 12 0';
const tBranches = 'M-6 -100C-18 -114 -30 -120 -42 -124M6 -104C18 -116 30 -122 44 -126M0 -110L0 -132';
export const TREE_CROWN =
  'M-80 -140C-98 -152 -90 -188 -62 -190C-58 -216 -24 -226 -4 -212C16 -228 54 -218 58 -194C86 -192 96 -160 78 -146C86 -124 60 -108 36 -114C20 -102 -10 -102 -26 -112C-50 -104 -84 -116 -80 -140Z';
export const APPLES = [[-58, -150], [-30, -128], [-12, -176], [20, -136], [48, -160], [-46, -186], [30, -196], [64, -134], [2, -150]];
export function appleTree({ apples = APPLES } = {}) {
  const fruit = apples.map(([x, y]) => dot(x, y, 6));
  return {
    lines: [tTrunk, tBranches, TREE_CROWN],
    fine: [...fruit, ...apples.map(([x, y]) => `M${x} ${y - 6}l1 -4`), 'M-4 -40c3 6 3 12 0 18M4 -76c-3 6 -3 12 0 16', 'M-64 -170c3 -5 8 -5 10 0M12 -200c3 -5 8 -5 10 0M50 -176c3 -5 8 -5 10 0'],
    washes: [
      { c: PAL.green, o: 0.7, d: TREE_CROWN + apples.map(([x, y]) => dot(x, y, 8.5)).join(''), rule: 'evenodd' },
      { c: PAL.ochre, o: 0.5, d: 'M-12 0C-8 -30 -10 -70 -6 -110L6 -110C8 -70 8 -30 12 0Z' },
      { c: PAL.terracotta, o: 0.35, d: 'M-12 0C-8 -30 -10 -70 -6 -110L6 -110C8 -70 8 -30 12 0Z' },
      { c: PAL.ochre, o: 1, d: fruit.join('') },
    ],
    glints: apples.map(([x, y]) => dot(x - 2, y - 2, 1.3)),
  };
}

// A golden feather (centre 0,0), pointing up.
const feath = 'M0 -20C7 -14 8 2 2 14L0 20L-2 14C-8 2 -7 -14 0 -20Z';
export function feather() {
  return { lines: [feath], fine: ['M0 20L0 -16M0 -6l-5 -5M0 2l5 -5M0 8l-5 -4'], washes: [{ c: PAL.ochre, o: 1, d: feath }] };
}
