import { PAL, transformPath } from '../lib.mjs';

// The Fox and the Cat: the two characters shared by both pictures, drawn once here and placed in
// each picture with a transform (place). The build only draws files named <n>.mjs, so this file is
// not a picture. Feet are at y = 0; the Fox faces right, the Cat faces left. Flip with scale(-1 1).

const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, nose) as path data. */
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

/** Places a character with an SVG transform string (applied to the coordinates themselves). */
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

// ---------------------------------------------------------------------------------------------
// The Fox: a red fox standing proudly on four black-stockinged legs, his white chest puffed out,
// nose in the air and big bushy tail held high. Faces right, feet at y = 0.
const fBack = 'M31 -93C22 -78 -6 -70 -36 -66C-50 -63 -56 -50 -50 -38';
const fBelly = 'M-28 -35C-14 -29 4 -30 18 -37';
const fChest = 'M38 -88C62 -82 64 -50 42 -38';
const fHead = 'M30 -93C28 -106 38 -115 50 -113L77 -119C78 -113 72 -106 63 -101C56 -91 45 -85 37 -87C33 -88 30 -90 30 -93Z';
const fEars = 'M33 -105L26 -128L42 -111M42 -112L48 -135L55 -114';
const fInnerEars = 'M32 -109L29 -121L37 -112ZM45 -114L48 -126L51 -115Z';
const fEye = 'M45 -105q4 -3 8 0';
const fSmile = 'M71 -108Q64 -100 55 -100';
const fCheek = 'M37 -89C47 -85 58 -94 66 -104C58 -98 50 -96 44 -96C39 -96 37 -93 37 -89Z';
const fBib = 'M38 -88C58 -81 60 -54 43 -41C33 -52 30 -70 38 -88Z';
const fLegs = [
  limb([[-42, -44, 16], [-44, -22, 9], [-45, -2, 7]]),
  limb([[-26, -38, 10], [-25, -20, 7], [-26, -2, 7]]),
  limb([[22, -42, 10], [23, -20, 7], [23, -2, 7]]),
  limb([[36, -42, 10], [37, -20, 7], [39, -2, 7]]),
];
// black stockings on the lower legs
const fSocks = 'M-49 -18L-41 -18L-41 0L-49 0ZM-30 -16L-22 -16L-22 0L-30 0ZM19 -16L27 -16L27 0L19 0ZM35 -16L43 -16L43 0L35 0Z';
const fTail = limb([
  [-44, -58, 16],
  [-62, -64, 22],
  [-78, -78, 24],
  [-84, -96, 18],
  [-80, -112, 9],
]);
const fTailTip = 'M-87 -100C-88 -108 -85 -116 -80 -118C-76 -114 -74 -108 -75 -102C-79 -100 -83 -99 -87 -100Z';
const fFur = 'M-10 -60l6 3M4 -64l6 3M-60 -70l7 -2M-72 -84l7 -1M44 -64l4 3M44 -54l4 3';

// worried face for picture 2: a wide-open eye under a raised brow, and a little open mouth
const fWorriedEye = dot(49, -104, 3.6);
const fWorriedBrow = 'M43 -112q6 -5 12 -1';
const fWorriedMouth = 'M70 -107Q66 -103 61 -104';

export function fox({ worried = false } = {}) {
  return {
    lines: [fTail, ...fLegs, fBack, fBelly, fChest, fHead, fEars],
    fine: [fCheek, ...(worried ? [fWorriedEye, fWorriedBrow, fWorriedMouth] : [fSmile, fEye]), fFur, 'M-75 -102C-80 -101 -84 -100 -87 -100'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: `${fBack}L-28 -35C-14 -29 4 -30 18 -37L42 -38C64 -50 62 -82 38 -88Z${fHead}${fEars}Z${fTail}Z${fLegs.join('Z')}Z` },
      { c: PAL.red, o: 0.25, d: `${fTail}Z${fLegs[0]}Z` },
      { c: PAL.ink, o: 0.6, d: `${fInnerEars}${fSocks}` },
      { c: PAL.rose, o: 0.55, d: dot(50, -95, 3.2) },
    ],
    whites: [fBib, fTailTip, fCheek, ...(worried ? [fWorriedEye] : [])],
    fills: [dot(76.5, -117.5, 2.8), ...(worried ? [dot(50, -104, 2)] : [])],
  };
}

// ---------------------------------------------------------------------------------------------
// The Cat: a small grey-and-ochre tabby sitting up calmly, tail curled up behind, eyes closed in
// a contented little smile. Faces left, feet at y = 0.
const cBody = 'M-9 -40C-21 -30 -24 -12 -18 0L18 0C25 -12 22 -32 7 -42';
const cHead = 'M-18 -53C-18 -63 -10 -69 -2 -69C6 -69 12 -63 12 -53C12 -45 6 -39 -3 -39C-12 -39 -18 -45 -18 -53Z';
const cEars = 'M-16 -61L-18 -78L-7 -68M2 -69L9 -79L11 -61';
const cInnerEars = 'M-15 -65L-16 -74L-10 -68ZM4 -68L8 -74L9 -65Z';
const cLegs = 'M-8 -30L-9 -1M1 -31L2 -1';
const cPaws = 'M-14 0C-14 -4 -8 -5 -6 0M-3 0C-3 -4 3 -5 5 0';
const cTail = limb([
  [16, -6, 8],
  [28, -10, 7],
  [35, -22, 6],
  [32, -34, 5],
  [26, -38, 4],
]);
const cFace = 'M-14 -54q3 2 6 0M-2 -54q3 2 6 0M-7 -48q1 2 2 0M-6 -46q-2 3 -5 2M-6 -46q2 3 5 2';
const cWhiskers = 'M-12 -47l-12 -2M-12 -45l-12 2M0 -47l11 -2M0 -45l11 2';
const cStripes =
  'M-6 -67l1 5M-2 -68l0 5M2 -67l-1 5M-19 -22c4 1 7 3 8 6M-20 -12c4 1 7 3 8 6M17 -28c-4 1 -7 3 -8 6M19 -16c-4 1 -7 3 -8 6M30 -12l-2 6M35 -20l-5 3M34 -30l-5 0';
const cStripeWash = 'M-7 -68l2 0l0 6l-2 0ZM-3 -69l2 0l0 6l-2 0ZM1 -68l2 0l-1 6l-2 0ZM-20 -24c5 1 9 4 10 8l-3 1c-1 -3 -4 -5 -8 -6ZM-21 -14c5 1 9 4 10 8l-3 1c-1 -3 -4 -5 -8 -6ZM18 -30c-5 1 -9 4 -10 8l3 1c1 -3 4 -5 8 -6ZM20 -18c-5 1 -9 4 -10 8l3 1c1 -3 4 -5 8 -6Z';

export function cat() {
  return {
    lines: [cTail, cBody, cHead, cEars, cLegs],
    fine: [cFace, cWhiskers, cStripes, cPaws],
    washes: [
      { c: PAL.grey, o: 0.9, d: `${cBody}Z${cHead}${cEars}Z${cTail}Z` },
      { c: PAL.ochre, o: 0.45, d: `${cBody}Z${cTail}Z` },
      { c: PAL.slate, o: 0.75, d: cStripeWash },
      { c: PAL.rose, o: 0.7, d: cInnerEars },
    ],
    whites: ['M-7 -40C-12 -32 -12 -12 -10 -2L6 -2C8 -14 8 -32 4 -40Z'],
    fills: [],
  };
}
