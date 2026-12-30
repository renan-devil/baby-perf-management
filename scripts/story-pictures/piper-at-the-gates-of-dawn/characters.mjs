import { PAL, rng, transformPath } from '../lib.mjs';
import { note } from '../bremen-town-musicians/characters.mjs';
import { nightSky, stars } from '../dulce-domum/characters.mjs';
import { OTTER_ARMS, otter, otterSit } from '../mr-badger/characters.mjs';
import { arm, drip, flowers, moleSit, otterHead, ratSit, rings, ripples } from '../river-bank/characters.mjs';
import { MOLE_ARMS, RAT_ARMS, at, boat, compose, dot, f, merge, mole, oar, oval, place, rat, shakeMarks, twinkle } from '../toad-and-the-open-road/characters.mjs';
import { glow, lantern, moleWorry } from '../wild-wood/characters.mjs';
import { limb } from '../stone-soup/characters.mjs';

// The Piper at the Gates of Dawn: the Mole, the Water Rat and the little blue boat are the ones from
// Mr Toad and the Open Road and The River Bank; the Otter is the one from Mr Badger; the night sky
// comes from Dulce Domum and the lantern and the warm glow from The Wild Wood. This file adds what
// this chapter needs: little Portly (a smaller, rounder Otter, standing, sitting or curled up asleep),
// the Mole rowing and the Rat pointing, the reed pan-pipes, willows, the island and the weir, tall
// creamy meadowsweet, golden morning mist and the faint music. Standing characters have their feet at
// y = 0 and face us. The build only draws files named <n>.mjs, so this file is not a picture.
// Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export {
  MOLE_ARMS,
  OTTER_ARMS,
  RAT_ARMS,
  at,
  boat,
  compose,
  dot,
  drip,
  f,
  flowers,
  glow,
  lantern,
  limb,
  merge,
  mole,
  moleSit,
  moleWorry,
  nightSky,
  note,
  oar,
  otter,
  otterSit,
  oval,
  place,
  rat,
  ratSit,
  rings,
  ripples,
  shakeMarks,
  stars,
  twinkle,
};

const Z = (d) => `${d}Z`;

// The Otter's colours (as in Mr Badger), shared by Portly.
const OTTER_FUR = [
  { c: PAL.terracotta, o: 0.6 },
  { c: PAL.slate, o: 0.45 },
];
/** Where Mr Badger puts the Otter's head on his body (in the Otter's units). */
export const OT_HEAD = 'translate(0 -62) scale(0.8)';
/** Swaps one ink path of a character for another (to change a smile into a worried mouth). */
const swapFine = (ch, from, to) => ({ ...ch, fine: ch.fine.map((d) => (d === from ? to : d)) });

/** The Otter, worried: raised brows and a little downturned mouth. Options as otter(). */
export function otterWorried(opts = {}) {
  const ch = swapFine(otter(opts), transformPath('M0 -13L0 -9M-5 -7q5 3 10 0', OT_HEAD), transformPath('M0 -13L0 -9M-5 -6q5 -3 10 0', OT_HEAD));
  return merge(ch, place({ fine: ['M-15 -28L-5 -32M15 -28L5 -32'] }, OT_HEAD));
}
/** The Rat sitting, worried: raised brows and a downturned mouth. Options as ratSit(). */
export const ratSitWorried = (opts = {}) =>
  merge(swapFine(ratSit(opts), 'M-4.5 -67q4.5 3.4 9 0', 'M-4 -66q4 -2.4 8 0'), { fine: ['M-9.5 -87L-2.5 -90M9.5 -87L2.5 -90'] });
/** The Mole sitting, worried: raised brows and a downturned mouth. Options as moleSit(). */
export const moleSitWorried = (opts = {}) => merge(swapFine(moleSit(opts), 'M-3 -39.4q3 2 6 0', 'M-3 -38.6q3 -1.8 6 0'), moleWorry());

// ---------------------------------------------------------------------------------------------
// The Mole rowing (both paws forward to the oars) and the Rat pointing ahead (to our right).
export const MOLE_ROW = [
  [
    [-14, -40, 6],
    [-24, -36, 5.5],
    [-32, -32, 5],
  ],
  [
    [14, -40, 6],
    [24, -36, 5.5],
    [32, -32, 5],
  ],
];
export const RAT_POINT = [
  [
    [-14, -55, 6.5],
    [-20, -43, 6],
    [-21, -33, 5.5],
  ],
  [
    [14, -55, 6.5],
    [30, -62, 6],
    [46, -70, 5.5],
  ],
];

// ---------------------------------------------------------------------------------------------
// Little Portly, the Otter's son: a smaller, rounder Otter (feet at y = 0, about 64 tall), with the
// same broad head (bigger for his size), a round tummy, stubby feet and a short thick tail curling out
// to our left. mood: 'happy' (eyes open), 'smile' (eyes shut, beaming), 'sad' (eyes open, a little
// downturned mouth). look: -1, 0 or 1. arms: lists of limb points (PORTLY_ARMS).
const PT_HEAD = 'translate(0 -36) scale(0.8)';
const ptBody = 'M-12 -40C-22 -36 -25 -20 -21 -6C-14 0 14 0 21 -6C25 -20 22 -36 12 -40';
const ptChest = 'M-8 -36C-11 -28 -11 -16 -7 -8C-3 -5 3 -5 7 -8C11 -16 11 -28 8 -36Z';
const ptFeet = oval(-10, -1.6, 7.4, 3) + oval(10, -1.6, 7.4, 3);
const ptToes = 'M-15 -0.6l0 1.6M-10 0l0 1.6M-5 -0.6l0 1.6M15 -0.6l0 1.6M10 0l0 1.6M5 -0.6l0 1.6';
const ptTail = limb([
  [-15, -8, 9],
  [-26, -3, 8],
  [-36, -3, 6],
  [-42, -9, 3.6],
]);
export const PORTLY_HEAD = at(0, -18, PT_HEAD);
export const PORTLY_ARMS = {
  down: [
    [
      [-13, -34, 6.4],
      [-19, -24, 6],
      [-19, -17, 5.6],
    ],
    [
      [13, -34, 6.4],
      [19, -24, 6],
      [19, -17, 5.6],
    ],
  ],
  // both arms up and out, running to be hugged
  up: [
    [
      [-13, -34, 6.4],
      [-24, -40, 6],
      [-30, -50, 5.6],
    ],
    [
      [13, -34, 6.4],
      [24, -40, 6],
      [30, -50, 5.6],
    ],
  ],
};
const portlyPaw = (pts) => arm(pts, OTTER_FUR, { r: 3.6, hand: { c: PAL.terracotta, o: 0.5 } });

function portlyFace({ mood = 'happy', look = 0 } = {}) {
  const head = otterHead({ look });
  if (mood === 'smile') return place({ ...head, fills: [], glints: [], fine: [...head.fine, 'M-13 -24q4 -4.4 8 0M5 -24q4 -4.4 8 0'] }, PT_HEAD);
  if (mood === 'sleep') return place({ ...head, fills: [], glints: [], fine: [...head.fine, 'M-13 -25q4 3.4 8 0M5 -25q4 3.4 8 0'] }, PT_HEAD);
  if (mood === 'sad') {
    const fine = head.fine.map((d) => d.replace('M0 -13L0 -9M-5 -7q5 3 10 0', 'M0 -13L0 -9M-5 -6q5 -3 10 0'));
    return place({ ...head, fine: [...fine, 'M-14 -31L-5 -29M14 -31L5 -29'] }, PT_HEAD);
  }
  return place(head, PT_HEAD);
}

/** Little Portly standing. */
export function portly({ mood = 'happy', look = 0, arms = PORTLY_ARMS.down } = {}) {
  const body = {
    lines: [ptTail, ptBody],
    fine: [ptFeet, ptToes],
    washes: [
      ...OTTER_FUR.map((w) => ({ ...w, d: Z(ptBody) + Z(ptTail) + ptFeet })),
      { c: PAL.ochre, o: 0.5, d: ptChest },
    ],
    whites: ['M-16 -30C-18 -24 -18 -18 -16 -12C-15.4 -18 -15 -24 -14 -29Z'],
  };
  return merge(body, ...arms.map(portlyPaw), portlyFace({ mood, look }));
}

/** Little Portly sitting in the grass, the soles of his feet towards us, his paws in his lap. */
export function portlySit({ mood = 'happy', look = 0 } = {}) {
  const soles = oval(-9, -6, 5, 5.6) + oval(9, -6, 5, 5.6);
  const arms = [
    [
      [-13, -34, 6.4],
      [-19, -22, 6],
      [-9, -16, 5.6],
    ],
    [
      [13, -34, 6.4],
      [19, -22, 6],
      [9, -16, 5.6],
    ],
  ];
  return merge(
    {
      lines: [ptTail, ptBody],
      fine: [soles, 'M-12 -10l0 2M-9 -11l0 2M-6 -10l0 2M12 -10l0 2M9 -11l0 2M6 -10l0 2'],
      washes: [
        ...OTTER_FUR.map((w) => ({ ...w, d: Z(ptBody) + Z(ptTail) })),
        { c: PAL.ochre, o: 0.5, d: ptChest },
        { c: PAL.terracotta, o: 0.5, d: soles },
      ],
    },
    ...arms.map(portlyPaw),
    portlyFace({ mood, look }),
  );
}

/**
 * Little Portly curled up fast asleep, as round as a ball (lying on the ground at y = 0, about 130
 * wide): his round back, his head resting on the grass at the left (the Otter's face, eyes shut and
 * smiling), his paws tucked under his chin and his thick tail curled round in front to his nose.
 */
const CURL_H = [-48, -34, 25];
const CURL_B = [14, -31, 48, 31];
const inHead = ([x, y]) => Math.hypot(x - CURL_H[0], y - CURL_H[1]) < CURL_H[2] - 0.5;
const inBody = ([x, y]) => ((x - CURL_B[0]) / CURL_B[2]) ** 2 + ((y - CURL_B[1]) / CURL_B[3]) ** 2 < 0.985;
/** The parts of a closed outline (points) that lie outside a shape, as open paths. */
function outside(pts, hidden) {
  const n = pts.length;
  const start = pts.findIndex((p) => hidden(p));
  const runs = [];
  let run = [];
  for (let k = 1; k <= n; k++) {
    const p = pts[(start + k) % n];
    if (hidden(p)) {
      if (run.length > 1) runs.push(run);
      run = [];
    } else run.push(p);
  }
  return runs.map((r) => `M${r.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`).join('');
}
export function portlyCurled() {
  const ring = (cx, cy, rx, ry) => Array.from({ length: 90 }, (_, i) => [cx + Math.cos((i / 90) * Math.PI * 2) * rx, cy + Math.sin((i / 90) * Math.PI * 2) * ry]);
  const [hx, hy, hr] = CURL_H;
  const headLine = outside(ring(hx, hy, hr, hr), inBody);
  const tailPts = [
    [50, -26, 13],
    [60, -12, 12.6],
    [46, -3.6, 12],
    [24, -3, 10],
    [-2, -4, 8],
    [-20, -7, 5],
  ];
  const tail = limb(tailPts);
  // the line of his back stops where his head and his tail are in front of it
  const inTail = ([x, y]) => tailPts.some(([tx, ty, w], i) => i < tailPts.length - 1 && Math.hypot(x - tx, y - ty) < w / 2 + 3);
  const backLine = outside(ring(...CURL_B), (p) => inHead(p) || inTail(p));
  const fill = oval(hx, hy, hr, hr) + oval(...CURL_B);
  const ears = oval(hx - 15, hy - 19, 5, 5) + oval(hx + 12, hy - 21, 5, 5);
  const muzzle = oval(hx, hy + 11, 10.5, 7);
  const nose = `M${f(hx - 4.4)} ${f(hy + 6)}C${f(hx - 4.4)} ${f(hy + 3.4)} ${f(hx + 4.4)} ${f(hy + 3.4)} ${f(hx + 4.4)} ${f(hy + 6)}C${f(hx + 4.4)} ${f(hy + 8.6)} ${f(hx + 1.6)} ${f(hy + 9.4)} ${f(hx)} ${f(hy + 9.4)}C${f(hx - 1.6)} ${f(hy + 9.4)} ${f(hx - 4.4)} ${f(hy + 8.6)} ${f(hx - 4.4)} ${f(hy + 6)}Z`;
  const face = [
    `M${f(hx - 12)} ${f(hy - 4)}q3.6 3 7.2 0M${f(hx + 4.8)} ${f(hy - 4)}q3.6 3 7.2 0`,
    `M${f(hx)} ${f(hy + 9.4)}l0 3M${f(hx - 4.4)} ${f(hy + 14)}q4.4 2.8 8.8 0`,
    `M${f(hx - 8)} ${f(hy + 10)}l-14 -3M${f(hx - 8)} ${f(hy + 12)}l-13 4M${f(hx + 8)} ${f(hy + 10)}l14 -3M${f(hx + 8)} ${f(hy + 12)}l13 4`,
  ];
  const paws = dot(-26, -10, 4.4) + dot(-15, -8.4, 4.4);
  const foot = oval(38, -17, 6, 5);
  return {
    lines: [headLine, backLine, tail],
    fine: [ears, muzzle, nose, ...face, paws, foot, 'M30 -48l3 -2M48 -54l2 -3M58 -38l3 -1', 'M-25 -6l0 2M-27.6 -6.4l0 2M-14 -4.4l0 2M-16.6 -4.6l0 2'],
    washes: [
      ...OTTER_FUR.map((w) => ({ ...w, d: fill + ears + Z(tail) })),
      { c: PAL.ochre, o: 0.45, d: muzzle },
      { c: PAL.ink, o: 0.6, d: nose },
      { c: PAL.terracotta, o: 0.5, d: paws + foot },
    ],
    whites: ['M22 -56C34 -63 52 -64 62 -55C50 -58 36 -57 24 -53Z', `M${f(hx - 16)} ${f(hy - 15)}C${f(hx - 10)} ${f(hy - 21)} ${f(hx)} ${f(hy - 22)} ${f(hx + 6)} ${f(hy - 21)}C${f(hx)} ${f(hy - 19)} ${f(hx - 10)} ${f(hy - 18)} ${f(hx - 16)} ${f(hy - 15)}Z`],
  };
}

// ---------------------------------------------------------------------------------------------
// The reed pan-pipes, lying in the grass (bottom left at 0, 0): seven reeds, tallest on the left,
// bound with a red cord.
export function panPipes() {
  const reeds = [];
  const tops = [];
  for (let i = 0; i < 7; i++) {
    const x = i * 7;
    const h = 44 - i * 5;
    reeds.push(`M${x} 0L${x} ${-h}L${x + 7} ${-h}L${x + 7} 0Z`);
    tops.push(oval(x + 3.5, -h, 3.5, 1.4));
  }
  const body = reeds.join('');
  const cord = 'M-1 -10L50 -10M-1 -13L50 -13';
  return {
    lines: ['M0 0L0 -44L7 -44L7 -39L14 -39L14 -34L21 -34L21 -29L28 -29L28 -24L35 -24L35 -19L42 -19L42 -14L49 -14L49 0Z'],
    fine: [
      reeds
        .slice(1)
        .map((d) => d.split('L').slice(0, 2).join('L'))
        .join(''),
      tops.join(''),
      cord,
    ],
    washes: [
      { c: PAL.ochre, o: 0.85, d: body },
      { c: PAL.terracotta, o: 0.25, d: body },
      { c: PAL.red, o: 0.8, d: 'M-1 -10L50 -10L50 -13L-1 -13Z' },
    ],
    fills: [tops.map((_, i) => dot(i * 7 + 3.5, -(44 - i * 5), 1.1)).join('')],
  };
}

// ---------------------------------------------------------------------------------------------
// Willows: a leaning trunk and a round crown with long green strands hanging down (trunk foot at
// 0, 0, about h tall). side: 1 leans right, -1 left.
export function willow({ h = 120, side = 1, seed = 1, o = 0.6 } = {}) {
  const s = h / 120;
  const r = rng(seed);
  const t = `scale(${side * s} ${s})`;
  const trunk = transformPath('M-8 0C-4 -30 -10 -60 4 -90M8 0C6 -30 8 -56 16 -86', t);
  const trunkFill = transformPath('M-8 0C-4 -30 -10 -60 4 -90L16 -86C8 -56 6 -30 8 0Z', t);
  const crown = transformPath('M-40 -84C-46 -106 -22 -126 4 -120C18 -136 52 -130 56 -110C70 -104 70 -84 56 -76C42 -66 20 -70 8 -74C-10 -66 -30 -68 -40 -84Z', t);
  const strandPts = [];
  for (let i = 0; i < 9; i++) {
    const x = -38 + i * 11.5 + (r() - 0.5) * 4;
    const y = -80 + Math.abs(i - 4) * 1.5;
    const l = 40 + r() * 34;
    const b = 2 + r() * 4;
    strandPts.push(limb([[x, y, 6], [x + b * 0.6, y + l * 0.45, 4.6], [x + b, y + l * 0.8, 3.2], [x + b * 0.9, y + l, 1.8]]));
  }
  const strands = strandPts.map((d) => transformPath(d, t));
  return {
    lines: [trunk, crown],
    fine: [strands.join('')],
    washes: [
      { c: PAL.terracotta, o: 0.5, d: trunkFill },
      { c: PAL.slate, o: 0.25, d: trunkFill },
      { c: PAL.green, o: o, d: crown },
      { c: PAL.green, o: o * 0.9, d: strands.map(Z).join('') },
    ],
  };
}

/** A silver birch: a slim white trunk with dark marks and a light green crown (foot at 0, 0). */
export function birch({ h = 110, seed = 1 } = {}) {
  const r = rng(seed);
  const trunk = `M-4 0C-3 ${f(-h * 0.4)} -2 ${f(-h * 0.7)} 0 ${f(-h)}M4 0C3 ${f(-h * 0.4)} 3 ${f(-h * 0.7)} 2 ${f(-h)}`;
  let marks = '';
  for (let i = 0; i < 5; i++) marks += `M-3 ${f(-h * (0.12 + i * 0.16) - r() * 4)}l${f(3 + r() * 2)} 0`;
  const crown = oval(1, -h * 0.92, 22, 28);
  return {
    lines: [trunk],
    fine: [marks, crown],
    washes: [{ c: PAL.green, o: 0.4, d: crown }, { c: PAL.ochre, o: 0.25, d: crown }],
  };
}

/** Tall creamy meadowsweet, [x, y, h, lean, seed, size] each (foot at x, y): a stem with leaves and a frothy head. */
export function meadowsweet(list) {
  const fine = [];
  const washes = [];
  for (const [x, y, h = 90, lean = 4, seed = 1, size = 1] of list) {
    const r = rng(seed);
    const tx = x + lean;
    const ty = y - h;
    fine.push(`M${f(x)} ${f(y)}C${f(x + lean * 0.3)} ${f(y - h * 0.4)} ${f(tx - lean * 0.2)} ${f(y - h * 0.8)} ${f(tx)} ${f(ty + 6)}`);
    fine.push(`M${f(x + lean * 0.2)} ${f(y - h * 0.35)}q-8 -2 -12 -8M${f(x + lean * 0.4)} ${f(y - h * 0.55)}q8 -2 11 -9`);
    // the frothy head: a bumpy creamy cloud, taller than wide, speckled with tiny blossoms
    const n = 11;
    const rx = 11 * size;
    const ry = 15 * size;
    let head = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const px = tx + Math.cos(a) * rx;
      const py = ty + Math.sin(a) * ry;
      if (i === 0) head += `M${f(px)} ${f(py)}`;
      else {
        const m = a - Math.PI / n;
        const k = 1.32 + (r() - 0.5) * 0.16;
        head += `Q${f(tx + Math.cos(m) * rx * k)} ${f(ty + Math.sin(m) * ry * k)} ${f(px)} ${f(py)}`;
      }
    }
    head += 'Z';
    fine.push(head);
    washes.push({ c: PAL.ochre, o: 0.4, d: head });
    washes.push({ c: PAL.green, o: 0.5, d: `M${f(x - 1)} ${f(y)}L${f(tx - 1)} ${f(ty + 8)}L${f(tx + 1)} ${f(ty + 8)}L${f(x + 1)} ${f(y)}Z` });
  }
  return { fine, washes };
}

/** Purple loosestrife: tall spikes of little rose flowers (feet at the given points). */
export function loosestrife(list) {
  const fine = [];
  let spikes = '';
  for (const [x, y, h = 80] of list) {
    fine.push(`M${f(x)} ${f(y)}Q${f(x + 2)} ${f(y - h * 0.5)} ${f(x + 1)} ${f(y - h)}`);
    for (let i = 0; i < 7; i++) spikes += oval(x + 1 + (i % 2 ? 2.4 : -2.4), y - h + 4 + i * 5, 3, 3.4);
  }
  return { fine, washes: [{ c: PAL.rose, o: 0.75, d: spikes }, { c: PAL.slate, o: 0.25, d: spikes }] };
}

/** Golden morning mist: soft horizontal bands of ochre light lying on the water, [x0, x1, y, h] each. */
export const mist = (list, o = 0.3) =>
  list.map(([x0, x1, y, h]) => ({
    c: PAL.ochre,
    o,
    d: `M${f(x0)} ${f(y)}C${f(x0 + (x1 - x0) * 0.25)} ${f(y - h)} ${f(x0 + (x1 - x0) * 0.75)} ${f(y - h)} ${f(x1)} ${f(y)}C${f(x0 + (x1 - x0) * 0.75)} ${f(y + h * 0.6)} ${f(x0 + (x1 - x0) * 0.25)} ${f(y + h * 0.6)} ${f(x0)} ${f(y)}Z`,
  }));

/** The weir: a low stone wall across the water (from x0 to x1, its top at y) with white foam tumbling over it. */
export function weir(x0, x1, y) {
  const r = rng(7);
  const w = x1 - x0;
  const n = Math.round(w / 14);
  let top = `M${f(x0)} ${f(y)}`;
  let bottom = `M${f(x0)} ${f(y + 18)}`;
  let streaks = '';
  for (let i = 0; i < n; i++) {
    const xa = x0 + (i / n) * w;
    const xb = x0 + ((i + 1) / n) * w;
    top += `Q${f((xa + xb) / 2)} ${f(y - 7 - r() * 3)} ${f(xb)} ${f(y)}`;
    bottom += `Q${f((xa + xb) / 2)} ${f(y + 26 + r() * 4)} ${f(xb)} ${f(y + 18)}`;
    streaks += `M${f(xa + 4)} ${f(y + 4)}l${f(1)} ${f(9 + r() * 4)}`;
  }
  const foam = `${top}L${f(x1)} ${f(y + 20)}L${f(x0)} ${f(y + 20)}Z`;
  return {
    lines: [top, bottom],
    fine: [streaks, `M${f(x0 + 10)} ${f(y + 34)}c10 -3 20 -3 30 0M${f(x0 + w * 0.5)} ${f(y + 36)}c10 -3 20 -3 30 0`],
    washes: [
      { c: PAL.slate, o: 0.2, d: `M${f(x0)} ${f(y + 18)}L${f(x1)} ${f(y + 18)}L${f(x1)} ${f(y + 30)}L${f(x0)} ${f(y + 30)}Z` },
    ],
    whites: [foam],
  };
}

/** Sleeping marks: "z z z" drawn as paths, rising to the right from (x, y). */
export const zzz = (x, y, s = 10) =>
  [0, 1, 2]
    .map((i) => {
      const k = s * (0.7 + i * 0.3);
      const ox = x + i * s * 1.2;
      const oy = y - i * s * 1.3;
      return `M${f(ox)} ${f(oy)}L${f(ox + k)} ${f(oy)}L${f(ox)} ${f(oy + k)}L${f(ox + k)} ${f(oy + k)}`;
    })
    .join('');

/** A little heart (for a hug) with its point at (x, y), size s: path data. */
export const heart = (x, y, s = 1) =>
  `M${f(x)} ${f(y)}C${f(x - 4 * s)} ${f(y - 4 * s)} ${f(x - 10 * s)} ${f(y - 8 * s)} ${f(x - 10 * s)} ${f(y - 13 * s)}C${f(x - 10 * s)} ${f(y - 18 * s)} ${f(x - 3 * s)} ${f(y - 19 * s)} ${f(x)} ${f(y - 14 * s)}C${f(x + 3 * s)} ${f(y - 19 * s)} ${f(x + 10 * s)} ${f(y - 18 * s)} ${f(x + 10 * s)} ${f(y - 13 * s)}C${f(x + 10 * s)} ${f(y - 8 * s)} ${f(x + 4 * s)} ${f(y - 4 * s)} ${f(x)} ${f(y)}Z`;
