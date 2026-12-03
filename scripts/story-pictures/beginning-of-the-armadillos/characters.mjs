import { PAL, rays, transformPath } from '../lib.mjs';

// The Beginning of the Armadillos: the characters shared by all five pictures, drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture. Every character faces right with its feet (or the bottom of its ball) at
// y = 0; flip one with scale(-1 1).

const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, nose, spot) as path data. */
export const dot = (x, y, r, ry = r) => `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

/** A smooth limb (leg, tail) along a centreline of [x, y, width] points, open at the root. */
export function limb(pts) {
  const n = pts.length;
  const side = (s) =>
    pts.map(([x, y, w], i) => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(n - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [x - (s * (b[1] - a[1]) * w) / 2 / l, y + (s * (b[0] - a[0]) * w) / 2 / l];
    });
  const curve = (P) =>
    P.slice(1)
      .map((p2, j) => {
        const p0 = P[Math.max(0, j - 1)];
        const p1 = P[j];
        const p3 = P[Math.min(P.length - 1, j + 2)];
        return `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
      })
      .join('');
  const L = side(1);
  const R = side(-1).reverse();
  const [ex, ey, ew] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const k = (ew * 0.66) / Math.hypot(ex - px, ey - py);
  const cap = `C${f(L[n - 1][0] + (ex - px) * k)} ${f(L[n - 1][1] + (ey - py) * k)} ${f(R[0][0] + (ex - px) * k)} ${f(R[0][1] + (ey - py) * k)} ${f(R[0][0])} ${f(R[0][1])}`;
  return `M${f(L[0][0])} ${f(L[0][1])}${curve(L)}${cap}${curve(R)}`;
}

// A character: { lines: [d], fine: [d], washes: [{c, o, d}], whites: [d], fills: [d], glints: [d] }.
const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Places a character (or part of one) with an SVG transform string. */
export function place(ch, t) {
  return {
    lines: (ch.lines ?? []).map((d) => tr(d, t)),
    fine: (ch.fine ?? []).map((d) => tr(d, t)),
    washes: (ch.washes ?? []).map((w) => ({ ...w, d: tr(w.d, t) })),
    whites: (ch.whites ?? []).map((d) => tr(d, t)),
    fills: (ch.fills ?? []).map((d) => tr(d, t)),
    glints: (ch.glints ?? []).map((d) => tr(d, t)),
  };
}

/** Puts several parts together into one character. */
const merge = (...parts) => {
  const out = { lines: [], fine: [], washes: [], whites: [], fills: [], glints: [] };
  for (const p of parts) for (const k of Object.keys(out)) out[k].push(...(p[k] ?? []));
  return out;
};

/** Joins placed characters with the scene's own shapes into the drawing that svg() takes. */
export function compose({ title, seed, washes = [], after = [], whites = '', lines = [], fine = [], once = '', fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k]);
  const pathTags = (list) => list.map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes'), ...after],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: pathTags([...lines, ...all('lines')]),
    fine: pathTags([...fine, ...all('fine')]),
    once,
    fills: fills + pathTags(all('fills')),
    glints: glints + pathTags(all('glints')),
  };
}

/** A zigzag of spikes along an arc of a circle (angles in degrees, SVG-style: y down). */
function spikeArc(cx, cy, rin, rout, from, to, n) {
  const polar = (a, r) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)].map(f);
  let d = `M${polar(from, rin).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const a0 = from + ((to - from) * i) / n;
    const a1 = from + ((to - from) * (i + 1)) / n;
    const tip = polar((a0 + a1) / 2 + (i % 2 ? 2 : -2), rout + (i % 3 === 1 ? 3 : 0));
    d += `L${tip.join(' ')}L${polar(a1, rin).join(' ')}`;
  }
  return { d, start: polar(from, rin), end: polar(to, rin) };
}

// ---------------------------------------------------------------------------------------------
// Stickly-Prickly, the Hedgehog: a little brown dome of prickles on four short legs, a pale ochre
// face with a pointed snout and a black button nose.
const HS = spikeArc(-4, -18, 20, 29, -38, -205, 20);
const [s0x, s0y] = HS.start;
const [s1x, s1y] = HS.end;
const hhFront = `M${s0x} ${s0y}C20 -30 28 -21 34 -15L39 -12C41 -9 38 -6 35 -7C28 -6 20 -4 14 -3C10 -2 6 -3 4 -5`;
const hhBelly = `M${s1x} ${s1y}C-14 -4 -4 -3 4 -5`;
const hhEdge = `M${s0x} ${s0y}C9 -22 7 -12 4 -5`;
const hhCoat = `${HS.d}C-14 -4 -4 -3 4 -5C7 -12 9 -22 ${s0x} ${s0y}Z`;
const hhFace = `M${s0x} ${s0y}C20 -30 28 -21 34 -15L39 -12C41 -9 38 -6 35 -7C28 -6 20 -4 14 -3C10 -2 6 -3 4 -5C7 -12 9 -22 ${s0x} ${s0y}Z`;
const hhQuills = 'M-6 -32l-5 -5M-16 -24l-6 -3M-2 -22l-4 -5M-14 -12l-6 -1';
const hhEar = 'M12 -28C10 -33 15 -36 18 -31';
const hhLegs = [
  [[-12, -8, 7], [-13, -3, 6], [-9, 0, 6]],
  [[14, -6, 7], [16, -2, 6], [20, 0, 6]],
];

/** Stickly-Prickly walking or sitting. eye: open | happy. */
export function hedgehog({ eye = 'open', mouth = true } = {}) {
  const L = hhLegs.map(limb);
  return {
    lines: [HS.d, hhFront, hhBelly, ...L],
    fine: [hhEdge, hhEar, hhQuills, ...(mouth ? ['M28 -9Q32 -6 35 -8'] : []), ...(eye === 'happy' ? ['M19 -21Q22 -25 25 -21'] : [])],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: hhCoat },
      { c: PAL.slate, o: 0.3, d: hhCoat },
      { c: PAL.ochre, o: 0.45, d: `${hhFace}${L.join('Z')}Z` },
      { c: PAL.rose, o: 0.55, d: `${dot(15, -31, 2.5)}${dot(27, -13, 2.6, 2)}` },
    ],
    fills: [dot(39.5, -10, 2.3, 2), ...(eye === 'open' ? [dot(22, -20, 2.2)] : [])],
    glints: [dot(39, -11, 0.7), ...(eye === 'open' ? [dot(21.4, -20.8, 0.7)] : [])],
  };
}

/**
 * Only the top of Stickly-Prickly, swimming: prickles, eye and snout above a water line at y = 0.
 * .outline is his shape above the water, to cut out of the river's wash.
 */
export function hedgehogSwim() {
  // the same coat, lifted so the water cuts it at the middle
  const t = 'translate(0 10)';
  const h = hedgehog({ eye: 'happy', mouth: false });
  return {
      outline: transformPath(`${HS.d}L-22 -10L38 -10C41 -11 40 -13 37 -15C28 -21 20 -30 ${s0x} ${s0y}Z`, t),
      lines: [transformPath(HS.d, t), transformPath(`M${s0x} ${s0y}C20 -30 28 -21 34 -15L39 -12C41 -9 38 -6 35 -7C30 -6 26 -5 22 -4`, t)],
      fine: [hhEdge, hhEar, hhQuills, 'M19 -21Q22 -25 25 -21'].map((d) => transformPath(d, t)),
      washes: h.washes.slice(0, 3).map((w, i) => ({ ...w, d: transformPath(i === 2 ? hhFace : w.d, t) })),
      fills: [transformPath(dot(39.5, -10, 2.3, 2), t)],
      glints: [transformPath(dot(39, -11, 0.7), t)],
  };
}

/** Stickly-Prickly rolled up into a prickly ball (centre 0,-24), just the tip of his nose showing. */
export function hedgehogBall() {
  const S = spikeArc(0, -24, 20, 30, 0, 360, 26);
  const ball = `${S.d}Z`;
  return {
    lines: [ball],
    fine: ['M-8 -36l-5 -5M-14 -24l-7 -2M4 -38l-2 -6M-4 -14l-5 3M8 -26l5 -3', 'M6 -6C12 -8 16 -12 18 -16'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: ball },
      { c: PAL.slate, o: 0.3, d: ball },
      { c: PAL.ochre, o: 0.5, d: 'M6 -6C12 -8 16 -12 18 -16C14 -6 10 -4 6 -6Z' },
    ],
    fills: [dot(17, -14, 2, 1.8)],
    glints: [],
  };
}

// ---------------------------------------------------------------------------------------------
// Slow-Solid, the Tortoise: a green domed shell with ochre plates, ochre head, neck and legs
// (drawn round (0,0), between her feet).
const tShell = 'M-42 -6C-40 -36 -20 -48 0 -48C22 -48 40 -34 42 -6Z';
const tShellFill = 'M-40 -6C-38 -34 -20 -46 0 -46C22 -46 38 -32 40 -6Z';
const tRim = 'M-46 -5C-20 2 20 2 46 -5';
const tPlates = 'M-12 -36L10 -36L18 -22L8 -10L-10 -10L-18 -22ZM-12 -36L-18 -45M10 -36L16 -45M18 -22L38 -24M8 -10L14 -4M-10 -10L-16 -4M-18 -22L-38 -24';
const tPlateFill = 'M-12 -36L10 -36L18 -22L8 -10L-10 -10L-18 -22Z';
const tNeck = 'M36 -16C44 -22 52 -26 58 -28M38 -6C46 -10 54 -14 60 -18';
const tHead = 'M54 -30C56 -42 76 -44 82 -34C86 -26 78 -18 68 -18C60 -18 53 -22 54 -30Z';
const tLegs = 'M26 -2L24 8L36 8L36 -3M-30 -3L-34 7L-22 8L-20 -2';
const tTail = 'M-44 -8L-54 -4L-44 -2';
const tFaces = {
  smile: 'M63 -40l11-3M62 -25Q72 -17 83 -26',
  happy: 'M66 -33Q71 -38 76 -33M62 -25Q72 -17 83 -26',
};
const tBodyFill = 'M54 -30C56 -42 76 -44 82 -34C86 -26 78 -18 68 -18C60 -18 53 -22 54 -30ZM36 -16C46 -22 52 -26 58 -28L60 -18C52 -14 44 -10 38 -6ZM26 -2L24 8L36 8L36 -3ZM-30 -3L-34 7L-22 8L-20 -2Z';

/** Slow-Solid standing, feet at y = 8. face: smile | happy. */
export function tortoise({ face = 'smile' } = {}) {
  return {
    lines: [tShell, tNeck, tHead, tLegs, tTail],
    fine: [tRim, tPlates, tFaces[face]],
    washes: [
      { c: PAL.green, o: 0.7, d: tShellFill },
      { c: PAL.ochre, o: 0.6, d: `${tPlateFill}${tBodyFill}` },
    ],
    whites: face === 'smile' ? ['M66 -32C66 -38 76 -38 76 -32C76 -26 66 -26 66 -32Z'] : [],
    fills: face === 'smile' ? [dot(72, -32, 2.6)] : [],
    glints: face === 'smile' ? [dot(71, -33.2, 0.8)] : [],
  };
}

/** Slow-Solid tucked inside her shell (head, legs and tail pulled in), resting on y = 0. */
export function tortoiseTucked() {
  const t = 'translate(0 2)';
  return place(
    {
      lines: [tShell, 'M-46 -5C-20 2 20 2 46 -5'],
      fine: [tPlates, 'M34 -4C36 -8 42 -8 42 -3', 'M-40 -3C-38 -7 -33 -7 -32 -2'],
      washes: [
        { c: PAL.green, o: 0.7, d: tShellFill },
        { c: PAL.ochre, o: 0.6, d: tPlateFill },
        { c: PAL.slate, o: 0.5, d: 'M34 -4C36 -8 42 -8 42 -3ZM-40 -3C-38 -7 -33 -7 -32 -2Z' },
      ],
    },
    t,
  );
}

/**
 * Slow-Solid practising: her shell bent up into a high arch and her neck curled right round under it,
 * so that her nose comes back to meet her tail: she is curling up like a ball. Feet at y = 0.
 */
export function tortoiseCurl() {
  const shell = 'M-40 -2C-50 -40 -24 -66 2 -66C28 -66 50 -40 40 -2';
  const fill = 'M-38 -4C-48 -38 -24 -64 2 -64C28 -64 48 -38 38 -4C30 -24 16 -34 0 -34C-16 -34 -30 -24 -38 -4Z';
  const rim = 'M-44 -2C-34 -26 -18 -36 0 -36C18 -36 34 -26 44 -2';
  // bendy plates, following the arch
  const plates = 'M-12 -58L14 -58L20 -46L10 -40L-8 -40L-18 -46ZM-12 -58L-16 -64M14 -58L18 -64M20 -46L42 -30M-18 -46L-42 -30';
  const plateFill = 'M-12 -58L14 -58L20 -46L10 -40L-8 -40L-18 -46Z';
  // the neck curls in under the arch and her head looks back at her tail
  const H = 'translate(6 -15) rotate(10) scale(-0.8 0.8) translate(-69 31)';
  const head = transformPath(tHead, H);
  const neck = 'M36 -14C30 -24 20 -26 14 -22M38 -4C30 -14 22 -14 18 -10';
  const legs = 'M30 -4L28 6L40 6L40 -2M-30 -4L-34 6L-22 6L-20 -2';
  const tail = 'M-38 -10C-30 -14 -26 -20 -22 -18C-20 -14 -26 -10 -34 -6';
  return {
    lines: [shell, neck, head, legs, tail],
    fine: [rim, plates, transformPath('M62 -25Q72 -17 83 -26', H)],
    fills: [transformPath(dot(72, -33, 2.6), H)],
    washes: [
      { c: PAL.green, o: 0.7, d: fill },
      { c: PAL.ochre, o: 0.6, d: `${plateFill}${head}ZM36 -14C30 -24 20 -26 14 -22L18 -10C22 -14 30 -14 38 -4ZM30 -4L28 6L40 6L40 -2ZM-30 -4L-34 6L-22 6L-20 -2Z${tail}Z` },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Painted Jaguar: a young, round, friendly jaguar, ochre with dark rings for spots, sitting up on
// his haunches. His head is drawn on its own, face on (centre 0,0), so it can tilt.
const jHead = 'M-22 0C-23 -14 -12 -21 0 -21C12 -21 23 -14 22 0C21 13 11 20 0 20C-11 20 -21 13 -22 0Z';
const jEars = 'M-19 -10C-25 -20 -21 -29 -10 -20M19 -10C25 -20 21 -29 10 -20';
const jEarIn = 'M-18 -13C-21 -19 -19 -23 -13 -19ZM18 -13C21 -19 19 -23 13 -19Z';
const jMuzzle = 'M-11 9C-11 2 -2 1 0 4C2 1 11 2 11 9C11 16 -11 16 -11 9Z';
const jNose = 'M-4 3L4 3L0 8Z';
const jWhiskers = 'M-10 10l-13 -2M-10 13l-13 3M10 10l13 -2M10 13l13 3';
const jSpots = [dot(-9, -13, 1.6), dot(0, -16, 1.6), dot(9, -13, 1.6), dot(-15, -4, 1.3), dot(15, -4, 1.3)];
const jFaces = {
  // puzzled: one eyebrow up, eyes rolled up, a wobbly mouth
  puzzled: {
    fine: ['M-13 -14Q-8 -19 -3 -14', 'M4 -11l9 -1', 'M0 8L0 11M-5 14Q-2 12 0 14Q3 16 6 13'],
    whites: [dot(-8, -6, 4, 4.6), dot(8, -5, 4, 4.2)],
    eyeRings: [dot(-8, -6, 4, 4.6), dot(8, -5, 4, 4.2)],
    pupils: [dot(-6.5, -8, 2), dot(9.5, -7, 2)],
  },
  // OUCH: eyes squeezed shut, mouth wide open
  ouch: {
    fine: ['M-13 -9l7 4l-7 4M13 -9l-7 4l7 4', 'M-14 -14l7 2M14 -14l-7 2', 'M0 8L0 10'],
    mouth: 'M-6 11C-6 20 6 20 6 11C2 13 -2 13 -6 11Z',
  },
  // a wise, puzzled mother: half-shut eyes, a long "hmm" mouth
  hmm: {
    fine: ['M-13 -6Q-8 -2 -3 -6M3 -6Q8 -2 13 -6', 'M-12 -11l7 -1M5 -12l7 1', 'M0 8L0 11M-5 14Q0 12 6 15'],
    pupils: [dot(-8, -4.5, 1.8), dot(8, -4.5, 1.8)],
  },
};

function jaguarHead(face) {
  const fc = jFaces[face];
  return {
    lines: [jHead, jEars, ...(fc.mouth ? [fc.mouth] : [])],
    fine: [jWhiskers, jNose, ...fc.fine, ...(fc.eyeRings ?? [])],
    washes: [
      { c: PAL.ochre, o: 0.62, d: `${jHead}${jEars}Z` },
      { c: PAL.rose, o: 0.6, d: `${jEarIn}${jNose}Z` },
      { c: PAL.terracotta, o: 0.55, d: jSpots.join('') },
      ...(fc.mouth ? [{ c: PAL.red, o: 0.7, d: fc.mouth }] : []),
    ],
    whites: [jMuzzle, ...(fc.whites ?? [])],
    fills: [...(fc.pupils ?? [])],
    glints: [],
  };
}

// Sitting body, facing right, feet at y = 0.
const jBack = 'M-2 -80C-22 -74 -40 -50 -40 -26C-40 -10 -32 -2 -20 0';
const jChest = 'M20 -78C28 -64 26 -48 22 -36';
const jHaunch = 'M-36 -12C-40 -36 -10 -46 0 -28C4 -20 4 -8 0 -2';
const jFoot = 'M-20 0L10 0C17 0 17 -9 9 -9L1 -8';
const jBodyFill = 'M-2 -80C-22 -74 -40 -50 -40 -26C-40 -10 -32 -2 -20 0L10 0C17 0 17 -9 9 -9L22 -8L22 -36C26 -48 28 -64 20 -78Z';
const jBib = 'M17 -70C23 -60 22 -48 18 -38C12 -48 12 -60 17 -70Z';
const jFarLeg = [[4, -54, 12], [6, -28, 11], [8, -4, 11]];
const jTails = {
  // curled out along the ground behind him
  out: [[-36, -6, 9], [-54, -4, 8], [-68, -12, 7], [-70, -26, 6]],
  // curled up close behind his back
  up: [[-36, -8, 9], [-46, -16, 8], [-50, -32, 7], [-44, -46, 6]],
};
const jArms = {
  down: [[16, -58, 13], [18, -30, 12], [21, -4, 12]],
  // paw flung up and shaken, full of prickles
  up: [[16, -58, 13], [30, -64, 12], [42, -76, 11], [48, -88, 12]],
  // paw up on his head, scratching
  scratch: [[14, -60, 13], [32, -72, 12], [36, -92, 11], [27, -110, 12]],
};
const jRings = [
  [-26, -56], [-32, -36], [-14, -66], [-12, -48], [-24, -24], [-10, -16], [-30, -10], [4, -66], [0, -40],
];

/** Painted Jaguar (and, bigger, Mother Jaguar), sitting. face: puzzled | ouch | hmm; arm: down | up | scratch; tail: out | up. */
export function jaguar({ face = 'puzzled', arm = 'down', tilt = 0, tail = 'out' } = {}) {
  const jTail = jTails[tail];
  const A = limb(jArms[arm]);
  const far = limb(jFarLeg);
  const T = limb(jTail);
  const rings = jRings.map(([x, y]) => dot(x, y, 3.4, 3));
  const body = {
    lines: [jBack, jChest, jHaunch, jFoot, far, A, T],
    fine: [
      rings.join(''),
      tail === 'out' ? 'M-66 -24l6 -3M-58 -8l2 -6M-46 -2l1 -7' : 'M-54 -32l6 1M-52 -16l4 -4M-44 -8l1 -6',
      'M6 -2l0 -4M10 -2l0 -4',
      ...(arm === 'down' ? ['M19 -2l0 -5M24 -2l0 -5'] : []),
    ],
    washes: [
      { c: PAL.ochre, o: 0.62, d: `${jBodyFill}${far}Z${A}Z${T}Z` },
      { c: PAL.terracotta, o: 0.5, d: jRings.map(([x, y]) => dot(x, y, 1.6)).join('') },
      { c: PAL.ink, o: 0.45, d: limb(jTail.slice(-2)) + 'Z' },
    ],
    whites: [jBib],
  };
  return merge(body, place(jaguarHead(face), `translate(8 -98) rotate(${tilt})`));
}

/** A question mark (centre 0,0, about 30 tall), drawn as a path, for puzzled heads. */
export function questionMark(t) {
  return place({ lines: ['M-7 -12C-7 -22 8 -23 8 -13C8 -6 0 -6 0 3'], fills: [dot(0, 11, 2.4)] }, t);
}

/** The prickles stuck in a paw at (x, y), with little "ouch" burst marks around it. */
export function prickles(x, y) {
  return {
    lines: [rays(x, y, 17, 27, 7, 7, -150).split('M').slice(1, 6).map((s) => `M${s}`).join('')],
    fine: [`M${f(x - 5)} ${f(y - 5)}l-6 -7M${f(x)} ${f(y - 7)}l0 -9M${f(x + 5)} ${f(y - 4)}l7 -6M${f(x + 7)} ${f(y + 1)}l9 -1M${f(x - 7)} ${f(y)}l-8 -2`],
    washes: [],
  };
}

// ---------------------------------------------------------------------------------------------
// The two Armadillos, rolled up: a ball of curved bands. The one that was Stickly-Prickly is smaller
// and brown, with a few prickle tips left; the one that was Slow-Solid is bigger and grey-green, with
// little plates. Bottom of the ball at y = 0, head tucked in at the front (right).
export function armadillo({ was = 'hedgehog' } = {}) {
  const R = was === 'hedgehog' ? 24 : 30;
  const ball = dot(0, -R, R);
  const bands = [-0.62, -0.25, 0.12, 0.48]
    .map((u) => {
      const x = u * R;
      const h = Math.sqrt(R * R - x * x) * 0.97;
      return `M${f(x - 3)} ${f(-R - h)}Q${f(x + 7)} ${f(-R)} ${f(x - 3)} ${f(-R + h)}`;
    })
    .join('');
  const P = (x, y) => `${f(x * R)} ${f(y * R)}`;
  // a pointed, armoured head with one tall ear, tucked in at the front, and a banded tail
  const head = `M${P(0.62, -0.62)}C${P(0.9, -0.66)} ${P(1.3, -0.36)} ${P(1.5, -0.1)}C${P(1.52, -0.02)} ${P(1.44, 0)} ${P(1.36, -0.02)}L${P(0.6, -0.04)}`;
  const ear = `M${P(0.7, -0.62)}C${P(0.62, -1.02)} ${P(0.86, -1.12)} ${P(0.94, -0.96)}C${P(0.98, -0.84)} ${P(0.92, -0.7)} ${P(0.86, -0.6)}`;
  const tail = `M${P(-0.86, -0.3)}C${P(-1.3, -0.24)} ${P(-1.42, -0.7)} ${P(-1.2, -0.96)}C${P(-1.12, -1.04)} ${P(-1.04, -1.0)} ${P(-1.08, -0.92)}C${P(-1.24, -0.72)} ${P(-1.16, -0.46)} ${P(-0.92, -0.5)}`;
  const tailRings = `M${P(-1.3, -0.4)}l${f(0.14 * R)} ${f(-0.04 * R)}M${P(-1.34, -0.64)}l${f(0.14 * R)} ${f(0.02 * R)}`;
  const extra =
    was === 'hedgehog'
      ? rays(0, -R, R + 1, R + 7, 14, 5, -170).split('M').slice(1, 9).map((s) => `M${s}`).join('')
      : `M${f(-R * 0.45)} ${f(-R * 1.5)}l6 1M${f(-R * 0.55)} ${f(-R)}l7 0M${f(-R * 0.45)} ${f(-R * 0.5)}l6 -1M${f(R * 0.3)} ${f(-R * 1.55)}l6 1M${f(R * 0.32)} ${f(-R * 1.05)}l6 0`;
  const colours =
    was === 'hedgehog'
      ? [{ c: PAL.terracotta, o: 0.5, d: ball }, { c: PAL.ochre, o: 0.4, d: ball }]
      : [{ c: PAL.green, o: 0.5, d: ball }, { c: PAL.grey, o: 0.55, d: ball }];
  return {
    lines: [ball, head, tail, ear],
    fine: [bands, extra, tailRings, `M${P(0.86, -0.56)}l${f(0.1 * R)} ${f(0.16 * R)}`],
    washes: [...colours.map((w) => ({ ...w, d: `${w.d}${head}Z${tail}Z` })), { c: PAL.rose, o: 0.5, d: `${ear}Z` }],
    fills: [dot(R * 1.08, -R * 0.36, 1.8)],
    glints: [],
  };
}
