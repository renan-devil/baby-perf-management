import { PAL, hatch, transformPath, tufts } from '../lib.mjs';

// The Peacock and the Crane, 1 (cover): by the lake, the proud Peacock spreads his shining tail like
// a great fan in front of the tall, plain grey Crane.
// The two characters are drawn here once and exported, so picture 2 places the same shapes with
// transforms. Both face right with their feet at y = 0; flip with scale(-1 1).

const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, pupil, glint) as path data. */
export const dot = (x, y, r, ry = r) => `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

/** A smooth limb (neck, leg, tail) along a centreline of [x, y, width] points, open at the root. */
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

// A character: { lines: [d], fine: [d], washes: [{c, o, d, rule?}], whites: [d], fills: [d], glints: [d] }.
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
export function compose({ title, seed, washes = [], whites = '', lines = [], fine = [], fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k]);
  const pathTags = (list) => list.map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes')],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: pathTags([...lines, ...all('lines')]),
    fine: pathTags([...fine, ...all('fine')]),
    fills: fills + pathTags(all('fills')),
    glints: glints + pathTags(all('glints')),
  };
}

// ---------------------------------------------------------------------------------------------
// The Peacock: a plump blue bird with a long blue neck, a little crest of three feathers, and a
// small brown wing. His head and neck are drawn around the neck's root (10, -58), so picture 2 can
// tip them back to look up.
const pBody = 'M8 -60C-6 -66 -26 -54 -28 -36C-29 -24 -20 -16 -6 -17C8 -18 20 -28 21 -44C21 -50 18 -54 16 -56';
const pNeck = limb([[13, -54, 15], [15, -68, 10], [17, -82, 8.5], [19, -90, 8]]);
const pHead = 'M12 -94C11 -102 22 -106 28 -99C31 -94 29 -88 23 -86C17 -85 12 -88 12 -94Z';
const pBeak = 'M28 -98L38 -94L28 -91';
const pCrest = 'M17 -102L13 -114M20 -103L20 -116M23 -103L27 -114';
const pCrestTips = [dot(13, -115, 2), dot(20, -117, 2), dot(27.5, -115, 2)];
const pEye = dot(22, -96, 2.8);
const pFace = 'M17 -92q4 2 8 0';
const pWing = 'M-20 -40C-12 -50 4 -50 12 -38C6 -30 -8 -26 -20 -40Z';
const pWingMarks = 'M-12 -42l4 6M-5 -44l4 6M2 -43l4 6';
const pLegs = 'M-8 -17L-9 -8L-8 0M4 -18L6 -8L7 0';
const pToes = 'M-16 1L-8 0L-2 2M0 1L7 0L14 1';
/** The neck root: picture 2 turns the head around this point. */
export const NECK_ROOT = [10, -58];

/** The peacock's head, neck and crest, optionally turned by t (around NECK_ROOT, before placing). */
function peacockHead(t) {
  const ch = {
    lines: [pNeck, pHead, pBeak],
    fine: [pCrest, pFace, pEye],
    washes: [
      { c: PAL.sky, o: 0.9, d: `${pNeck}Z${pHead}` },
      { c: PAL.slate, o: 0.45, d: `${pNeck}Z${pHead}` },
      { c: PAL.ochre, o: 0.9, d: `${pBeak}Z` },
      { c: PAL.slate, o: 0.8, d: pCrestTips.join('') },
    ],
    whites: [pEye],
    fills: [dot(22.6, -96, 1.6), ...pCrestTips],
    glints: [dot(23.1, -96.7, 0.6)],
  };
  return t ? place(ch, t) : ch;
}

function peacockBody() {
  return {
    lines: [pBody, pLegs],
    fine: [pWing, pWingMarks, pToes],
    washes: [
      { c: PAL.sky, o: 0.9, d: `${pBody}Z` },
      { c: PAL.slate, o: 0.45, d: `${pBody}Z` },
      { c: PAL.terracotta, o: 0.55, d: pWing },
      { c: PAL.ochre, o: 0.5, d: pWing },
    ],
  };
}

/** A round "eye" on a tail feather: gold ring, blue middle, dark centre. */
function tailEye(x, y, s) {
  return {
    fine: [dot(x, y, 6.5 * s, 7.5 * s)],
    washes: [
      { c: PAL.ochre, o: 0.85, d: dot(x, y, 6.5 * s, 7.5 * s) },
      { c: PAL.sky, o: 0.95, d: dot(x, y, 4 * s, 4.6 * s) },
      { c: PAL.slate, o: 0.7, d: dot(x, y, 4 * s, 4.6 * s) },
    ],
    fills: [dot(x, y + 0.6 * s, 1.9 * s, 2.2 * s)],
  };
}

// The spread tail: a scalloped green-and-gold fan behind him, with eyes in two rings.
const FC = [-12, -42];
const FR = 90;
const FN = 13;
const fanAt = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return [FC[0] + r * Math.cos(a), FC[1] - r * Math.sin(a)];
};
const A0 = -14;
const A1 = 194;
const angle = (i) => A0 + ((A1 - A0) * i) / FN;
const P = (deg, r) => fanAt(deg, r).map(f).join(' ');
const scallops = (r, k) =>
  Array.from({ length: FN }, (_, i) => `Q${P((angle(i) + angle(i + 1)) / 2, r * k)} ${P(angle(i + 1), r)}`).join('');
const fanRim = `M${P(A0, FR)}${scallops(FR, 1.1)}`;
const fanShape = `M${P(A0, 30)}L${P(A0, FR)}${scallops(FR, 1.1)}L${P(A1, 30)}Z`;
const goldBand = `M${P(A0, FR)}${scallops(FR, 1.1)}L${P(A1, FR * 0.86)}${Array.from({ length: FN }, (_, i) => `L${P(angle(FN - i - 1), FR * 0.86)}`).join('')}Z`;
const spokes = Array.from({ length: FN - 1 }, (_, i) => `M${P(angle(i + 1), 34)}L${P(angle(i + 1), FR - 6)}`).join('');
// the fan's sides, down to the body
const fanSides = `M${P(A0, FR)}L${P(A0, 30)}M${P(A1, FR)}L${P(A1, 32)}`;
// the peacock's own outline, cut out of the fan's washes so his blue stays clear
const silhouette = `${pBody}Z${pNeck}Z${pHead}`;

function fan() {
  const eyes = [
    ...Array.from({ length: FN }, (_, i) => fanAt((angle(i) + angle(i + 1)) / 2, FR * 0.8)),
    ...Array.from({ length: FN - 3 }, (_, i) => fanAt(angle(i + 2) - 0, FR * 0.56)),
  ].map(([x, y], i) => tailEye(x, y, i < FN ? 1 : 0.8));
  return {
    lines: [fanRim, fanSides],
    fine: [spokes, ...eyes.flatMap((e) => e.fine)],
    washes: [
      { c: PAL.green, o: 0.8, d: fanShape + silhouette, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.55, d: goldBand },
      ...eyes.flatMap((e) => e.washes),
    ],
    fills: eyes.flatMap((e) => e.fills),
  };
}

// The closed tail of picture 2: a long green train that hangs down behind him, with eyes along it.
const train = limb([[-24, -30, 22], [-44, -22, 24], [-58, -4, 24], [-64, 22, 22], [-66, 50, 18], [-66, 70, 12]]);
const trainEyes = [[-46, -18], [-58, 6], [-64, 32], [-66, 56]];
function closedTail() {
  const eyes = trainEyes.map(([x, y]) => tailEye(x, y, 0.75));
  return {
    lines: [train],
    fine: ['M-30 -24C-44 -14 -52 4 -56 24M-38 -32C-52 -22 -60 -4 -62 20', ...eyes.flatMap((e) => e.fine)],
    washes: [
      { c: PAL.green, o: 0.8, d: `${train}Z` },
      { c: PAL.ochre, o: 0.35, d: `${train}Z` },
      ...eyes.flatMap((e) => e.washes),
    ],
    fills: eyes.flatMap((e) => e.fills),
  };
}

const merge = (...chs) => {
  const k = ['lines', 'fine', 'washes', 'whites', 'fills', 'glints'];
  return Object.fromEntries(k.map((key) => [key, chs.flatMap((c) => c[key] ?? [])]));
};

/** The peacock with his tail spread ('fan') or closed and hanging ('train'); head turned by headTurn. */
export function peacock({ tail = 'fan', headTurn } = {}) {
  return merge(tail === 'fan' ? fan() : closedTail(), peacockBody(), peacockHead(headTurn));
}

// ---------------------------------------------------------------------------------------------
// The Crane: tall and thin, soft grey, long legs, a long neck, a dark bustle of tail feathers and
// a little red cap. The head is drawn around its own centre (0, 0), so picture 2 places the same
// head on the flying crane.
export const cHead = 'M-10 1C-10 -8 2 -11 9 -5C13 -1 11 6 4 7C-4 8 -10 6 -10 1Z';
export const cBeak = 'M9 -3L38 3L9 5';
export const cCap = 'M-6 -6C-4 -11 4 -12 7 -7C3 -6 -2 -5 -6 -6Z';
export const cEye = dot(2, -1, 2.3);
/** Where the standing crane's head sits. */
const C_HEAD = 'translate(34 -190)';

export function craneHead(t) {
  return place(
    {
      lines: [cHead, cBeak],
      fine: ['M-8 4q6 3 14 2'],
      washes: [
        { c: PAL.grey, o: 0.75, d: cHead },
        { c: PAL.ochre, o: 0.6, d: `${cBeak}Z` },
        { c: PAL.red, o: 0.85, d: cCap },
      ],
      whites: [cEye],
      fills: [dot(2.4, -1, 1.3)],
      glints: [dot(2.8, -1.6, 0.5)],
    },
    t,
  );
}

const cBody = 'M32 -116C34 -104 26 -92 8 -88C-10 -85 -30 -90 -38 -102C-42 -110 -34 -124 -14 -128C2 -131 18 -128 28 -122';
const cNeck = limb([[26, -118, 12], [34, -138, 8], [28, -158, 7], [30, -178, 7], [33, -186, 7]]);
const cWing = 'M-30 -108C-14 -118 10 -118 26 -108';
const cBustle = 'M-34 -98C-48 -94 -58 -84 -58 -70C-52 -78 -48 -82 -42 -84C-46 -76 -46 -68 -42 -60C-36 -70 -32 -80 -26 -86C-28 -78 -28 -72 -24 -66C-18 -76 -16 -84 -14 -88';
const cLegs = 'M-6 -88L-8 -50L-6 0M8 -88L10 -50L13 0';
const cKnees = 'M-11 -50l6 0M7 -50l6 0';
const cToes = 'M-17 1L-6 0L4 2M3 1L13 0L24 1';
const cFeathers = 'M-20 -104l6 4M-8 -106l6 4M4 -106l6 4M24 -140l5 2M24 -160l5 2';

export function crane() {
  return merge(
    {
      lines: [cBody, cNeck, cLegs, cBustle],
      fine: [cWing, cKnees, cToes, cFeathers],
      washes: [
        { c: PAL.grey, o: 0.75, d: `${cBody}Z${cNeck}Z` },
        { c: PAL.slate, o: 0.35, d: `${cBody}Z` },
        { c: PAL.slate, o: 0.75, d: `${cBustle}Z` },
        { c: PAL.ink, o: 0.25, d: `${cBustle}Z` },
      ],
    },
    craneHead(C_HEAD),
  );
}

// ---------------------------------------------------------------------------------------------
// The scene: garden grass on the left, the lake's edge on the right where the Crane stands.
const PT = 'translate(132 250) scale(1.15)';
const CT = 'translate(318 254) scale(-1 1)';
const ground = 'M0 252C60 249 120 253 180 251C214 250 232 252 246 256';
const shore = 'M246 256C270 262 320 264 400 262';
const ripples = 'M272 276c10 -2 22 -2 32 0M330 284c12 -2 24 -2 36 0M290 292c8 -1 16 -1 24 0M352 270c8 -1 14 -1 20 0';
const reeds = 'M384 262C382 240 386 222 384 206M376 262C372 246 370 232 366 220M392 262C394 246 396 236 398 228';
const reedHeads = 'M381 206C380 196 388 196 387 206C387 214 381 214 381 206Z';

export default compose({
  title: 'The Peacock and the Crane',
  seed: 57,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 248C60 245 120 249 180 247C214 246 232 248 246 252C240 266 236 284 240 300L0 300Z' },
    { c: PAL.sky, o: 0.55, d: 'M246 256C270 262 320 264 400 262L400 300L240 300C236 284 240 268 246 256Z' },
    { c: PAL.green, o: 0.6, d: 'M383 262C381 240 385 222 383 206L387 206C388 222 384 240 387 262Z' },
    { c: PAL.ochre, o: 0.7, d: reedHeads },
  ],
  lines: [ground, shore, reeds],
  fine: [
    ripples,
    reedHeads,
    hatch(10, 270, 220, 272, 10, 6, 160, 6),
    hatch(30, 290, 200, 292, 7, 6, 160, 8),
    tufts([[20, 251], [236, 254], [214, 251]], 9, 8),
  ],
  parts: [place(peacock(), PT), place(crane(), CT)],
});
