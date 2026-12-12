import { PAL, hatch, transformPath, tufts } from '../lib.mjs';

// The Jay and the Peacocks, 1 (cover): the little brown Jay struts along, beak in the air, with five
// big blue-green peacock feathers stuck all over his back, much too big for him.
// The Jay, a borrowed feather and a Peacock are drawn here once and exported, so picture 2 places
// the same shapes with transforms. The Jay and the Peacock face right with their feet at y = 0.

const f = (n) => Math.round(n * 10) / 10;

/** A round or oval dot (eye, pupil, glint) as path data. */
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
const KEYS = ['lines', 'fine', 'washes', 'whites', 'fills', 'glints'];

/** Places a character with an SVG transform string (applied to the coordinates themselves). */
export function place(ch, t) {
  return Object.fromEntries(KEYS.map((k) => [k, (ch[k] ?? []).map((v) => (k === 'washes' ? { ...v, d: tr(v.d, t) } : tr(v, t)))]));
}

export const merge = (...chs) => Object.fromEntries(KEYS.map((k) => [k, chs.flatMap((c) => c[k] ?? [])]));

/** Joins placed characters with the scene's own shapes into the drawing that svg() takes. */
export function compose({ title, seed, washes = [], whites = '', lines = [], fine = [], once = '', fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k]);
  const pathTags = (list) => list.map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes')],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: pathTags([...lines, ...all('lines')]),
    fine: pathTags([...fine, ...all('fine')]),
    once,
    fills: fills + pathTags(all('fills')),
    glints: glints + pathTags(all('glints')),
  };
}

// ---------------------------------------------------------------------------------------------
// A peacock feather (its quill end at 0, 0, pointing straight up, len long): a thin quill, a long
// green vane and a round "eye" near the tip (gold ring, blue middle, dark centre).
export function feather(len = 80, w = 13) {
  const L = len;
  const y = (k) => f(-L * k);
  const quill = `M0 0C1 ${y(0.4)} -1 ${y(0.7)} 0 ${y(0.98)}`;
  const vane = `M0 ${y(0.3)}C${f(w * 0.55)} ${y(0.5)} ${f(w)} ${y(0.72)} ${f(w * 0.8)} ${y(0.9)}C${f(w * 0.5)} ${y(1.04)} ${f(-w * 0.5)} ${y(1.04)} ${f(-w * 0.8)} ${y(0.9)}C${f(-w)} ${y(0.72)} ${f(-w * 0.55)} ${y(0.5)} 0 ${y(0.3)}Z`;
  const barbs = `M0 ${y(0.45)}l${f(w * 0.45)} ${f(-L * 0.07)}M0 ${y(0.55)}l${f(-w * 0.6)} ${f(-L * 0.08)}M0 ${y(0.62)}l${f(w * 0.6)} ${f(-L * 0.06)}`;
  const ey = -L * 0.8;
  return {
    lines: [vane],
    fine: [quill, barbs, dot(0, ey, w * 0.55, w * 0.68)],
    washes: [
      { c: PAL.green, o: 0.7, d: vane },
      { c: PAL.sky, o: 0.7, d: vane },
      { c: PAL.ochre, o: 0.9, d: dot(0, ey, w * 0.55, w * 0.68) },
      { c: PAL.sky, o: 0.95, d: dot(0, ey, w * 0.36, w * 0.44) },
      { c: PAL.slate, o: 0.6, d: dot(0, ey, w * 0.36, w * 0.44) },
    ],
    fills: [dot(0, ey + w * 0.05, w * 0.17, w * 0.21)],
  };
}

// ---------------------------------------------------------------------------------------------
// The little Jay (feet at 0, 0, facing right): a plump pinkish-brown bird with a little crest, a
// black tail, a blue-and-black barred patch on his wing, a black moustache stripe and a pale eye.
// mood: 'proud' (eye shut, smug little smile) or 'surprised' (eye wide open).
const jBody = 'M-26 -34C-24 -50 -6 -58 10 -55C26 -51 32 -37 28 -24C24 -12 10 -8 -4 -10C-18 -12 -28 -22 -26 -34Z';
const jTail = 'M-20 -31L-50 -22C-55 -18 -54 -11 -49 -11L-17 -19';
const jTailFill = `${jTail}Z`;
// the head and its little swept-back crest, in one outline
const jHead = 'M32 -52C37 -58 36 -68 29 -72C24 -76 17 -77 12 -78C9 -82 5 -85 0 -87C2 -84 3 -82 4 -80C0 -81 -4 -80 -8 -78C-4 -76 1 -74 6 -72C4 -67 4 -58 8 -52C13 -46 27 -46 32 -52Z';
const jBeak = 'M33 -64L45 -60L33 -56';
const jMoustache = 'M33 -56C30 -51 25 -48 19 -48.5C23 -50.5 27 -53 30.5 -57.5Z';
const jWing = 'M-16 -42C-4 -49 12 -47 20 -39C14 -29 -2 -25 -18 -29C-22 -33 -21 -38 -16 -42Z';
const jPatch = 'M7 -45C13 -45 18 -42 20 -39C17 -35 12 -33 7 -34C6 -38 6 -42 7 -45Z';
const jBars = 'M10.5 -44.5l-1 10M14 -43.5l-1 9M17.5 -41.5l-1 6';
const jWingTip = 'M-18 -29C-22 -33 -21 -38 -16 -42L-6 -45C-10 -39 -10 -33 -6 -27Z';
const jWingMarks = 'M-8 -36C-2 -38 4 -38 6 -37';
const jHeadMarks = 'M14 -68l1.5 3M18 -70l0.5 3.2M22 -70.5l-0.5 3M4 -76l4 1';
const jLegs = 'M-4 -10L-6 0M6 -10L7 0';
const jToes = 'M-13 1L-6 0L-1 1.5M1 1L7 0L14 1.5';
/** Points on the Jay's back where the borrowed feathers are stuck, with each feather's lean (deg). */
export const JAY_BACK = [
  [-23, -36, -80, 60],
  [-19, -45, -62, 70],
  [-13, -50, -44, 78],
  [-6, -54, -27, 76],
  [1, -56, -11, 66],
];

export function jay({ mood = 'proud' } = {}) {
  const eye = [24, -62];
  const proud = mood === 'proud';
  const fur = `${jBody}${jHead}`;
  return {
    lines: [jTail, jBody, jHead, jBeak, jLegs],
    fine: [
      jWing,
      jBars,
      jWingMarks,
      jHeadMarks,
      jToes,
      proud ? 'M20.5 -61.5q3.5 -3.4 7 0' : dot(...eye, 4),
      proud ? 'M24 -54q3 1.5 5 -0.5' : 'M25 -53.5q2 -1.6 4 0',
      ...(proud ? [] : ['M19 -70l2 2.4M24 -71l0 3M29 -69.5l-1.6 2.6']),
    ],
    washes: [
      { c: PAL.terracotta, o: 0.5, d: fur },
      { c: PAL.grey, o: 0.6, d: fur },
      { c: PAL.rose, o: 0.35, d: jBody },
      { c: PAL.slate, o: 0.7, d: jTailFill },
      { c: PAL.ink, o: 0.4, d: jTailFill },
      { c: PAL.slate, o: 0.5, d: jWingTip },
      { c: PAL.ink, o: 0.2, d: jWingTip },
      { c: PAL.sky, o: 1, d: jPatch },
      { c: PAL.sky, o: 0.9, d: jPatch },
      { c: PAL.slate, o: 0.8, d: `${jBeak}Z` },
    ],
    whites: proud ? [] : [dot(...eye, 4)],
    fills: [jMoustache, ...(proud ? [] : [dot(eye[0] + 0.6, eye[1] + 0.2, 1.5)])],
    glints: [],
  };
}

/** The borrowed feathers stuck on the Jay's back (those listed in `which`, in the Jay's own coordinates). */
export function borrowed(which = JAY_BACK.map((_, i) => i)) {
  return merge(...which.map((i) => JAY_BACK[i]).map(([x, y, a, len]) => place(feather(len), `translate(${x} ${y}) rotate(${a})`)));
}

// ---------------------------------------------------------------------------------------------
// A Peacock (feet at 0, 0, facing right), much bigger than the Jay: a blue-green body and long neck,
// a little crest of three feathers, a brown barred wing and a long closed train of green feathers
// with eyes, trailing behind him to the ground. The head and neck are drawn around the neck's root
// (NECK_ROOT), so picture 2 can bend them down. mood: 'look' or 'cross' (a frowning brow).
export const NECK_ROOT = [12, -98];
const pBody = 'M-30 -70C-34 -96 -14 -110 6 -106C24 -102 30 -84 26 -66C22 -50 4 -42 -14 -46C-26 -50 -30 -60 -30 -70Z';
// the neck's two sides, open at both ends so no line crosses the head or the body
const pNeck = 'M4 -96C10 -112 16 -126 14 -150C13 -162 16 -170 20 -176M20 -101C26 -116 26 -132 24 -150C23 -160 26 -166 31 -169';
const pNeckFill = 'M4 -96C10 -112 16 -126 14 -150C13 -162 16 -170 20 -176L31 -169C26 -166 23 -160 24 -150C26 -132 26 -116 20 -101Z';
const pHead = 'M18 -178C18 -188 30 -191 36 -184C40 -179 38 -171 31 -169C24 -168 18 -171 18 -178Z';
const pBeak = 'M36 -183L48 -178L36 -174';
const pCrest = 'M24 -187L20 -201M28 -188L28 -203M32 -187L36 -201';
const pCrestTips = [dot(20, -202, 2.3), dot(28, -204, 2.3), dot(36.5, -202, 2.3)];
const pEyePatch = 'M25 -182C27 -186 33 -186 34 -181C32 -178 27 -178 25 -182Z';
const pWing = 'M-22 -78C-10 -92 10 -92 18 -78C10 -64 -8 -60 -22 -78Z';
const pWingMarks = 'M-12 -82l4 7M-4 -85l4 7M4 -85l4 7';
const pLegs = 'M-8 -28L-10 -14L-9 0M8 -27L10 -14L12 0';
const pToes = 'M-18 1L-9 0L-2 2M3 1L12 0L20 1.5';
const pTrain = limb([[-22, -62, 26], [-46, -52, 32], [-64, -34, 32], [-80, -24, 26], [-94, -18, 20]]);
const pTrainEyes = [[-44, -50, 0.85], [-61, -32, 0.95], [-76, -24, 0.85], [-90, -19, 0.65]];
const pTrainMarks = 'M-26 -54C-40 -46 -50 -36 -58 -22M-30 -68C-46 -62 -60 -50 -70 -38M-54 -26C-62 -20 -72 -18 -84 -16';

/** A round eye on the Peacock's train: gold ring, blue middle, dark centre. */
function trainEye(x, y, s) {
  return {
    fine: [dot(x, y, 6.5 * s, 7.5 * s)],
    washes: [
      { c: PAL.ochre, o: 0.9, d: dot(x, y, 6.5 * s, 7.5 * s) },
      { c: PAL.sky, o: 0.95, d: dot(x, y, 4 * s, 4.6 * s) },
      { c: PAL.slate, o: 0.65, d: dot(x, y, 4 * s, 4.6 * s) },
    ],
    fills: [dot(x, y + 0.5 * s, 1.9 * s, 2.2 * s)],
  };
}

function peacockHead({ mood = 'look' } = {}, t) {
  const eye = [29.5, -182];
  const ch = {
    lines: [pNeck, pHead, pBeak],
    fine: [pCrest, mood === 'cross' ? 'M24 -188l9 3' : 'M25 -188q4 -2 8 0'],
    washes: [
      { c: PAL.sky, o: 0.95, d: `${pNeckFill}${pHead}` },
      { c: PAL.green, o: 0.35, d: `${pNeckFill}${pHead}` },
      { c: PAL.slate, o: 0.3, d: `${pNeckFill}${pHead}` },
      { c: PAL.ochre, o: 0.9, d: `${pBeak}Z` },
      { c: PAL.slate, o: 0.8, d: pCrestTips.join('') },
    ],
    whites: [pEyePatch],
    fills: [dot(eye[0] + 0.5, eye[1], 1.8), ...pCrestTips],
    glints: [dot(eye[0] + 1, eye[1] - 0.7, 0.6)],
  };
  return place(ch, t);
}

// Everything but the legs is drawn 18 too high and moved down onto the legs.
const DOWN = 'translate(0 18)';

/** Where the Peacock's beak tip is (feet at 0, 0) when his head is turned by `head`. */
export function peacockBeak(head = '') {
  const [x, y] = transformPath(transformPath('M48 -178', head || 'translate(0 0)'), DOWN).split(' ').slice(1).map(Number);
  return [x, y];
}

/** The Peacock; head: a transform that turns the head and neck about NECK_ROOT. */
export function peacock({ mood = 'look', head = '' } = {}) {
  const eyes = pTrainEyes.map(([x, y, s]) => trainEye(x, y, s));
  const upper = merge(
    {
      lines: [pTrain],
      fine: [pTrainMarks, ...eyes.flatMap((e) => e.fine)],
      washes: [
        { c: PAL.green, o: 0.85, d: `${pTrain}Z` },
        { c: PAL.ochre, o: 0.3, d: `${pTrain}Z` },
        ...eyes.flatMap((e) => e.washes),
      ],
      fills: eyes.flatMap((e) => e.fills),
    },
    {
      lines: [pBody],
      fine: [pWing, pWingMarks],
      washes: [
        { c: PAL.sky, o: 0.95, d: pBody },
        { c: PAL.green, o: 0.35, d: pBody },
        { c: PAL.slate, o: 0.35, d: pBody },
        { c: PAL.terracotta, o: 0.55, d: pWing },
        { c: PAL.ochre, o: 0.5, d: pWing },
      ],
    },
    peacockHead({ mood }, head),
  );
  return merge({ lines: [pLegs], fine: [pToes] }, place(upper, DOWN));
}

// ---------------------------------------------------------------------------------------------
// The scene: the Jay struts across the garden grass, chest out, beak up; a few strut marks behind.
const JT = 'translate(240 250) scale(1.75) rotate(-4)';
const ground = 'M20 248C90 245 170 250 250 247C310 245 350 248 384 246';
const strut = 'M132 236c-8 -2 -14 -2 -20 0M128 222c-10 -3 -18 -3 -26 0';
const sparkles = 'M118 52l0 10M113 57l10 0M70 112l0 8M66 116l8 0M330 70l0 8M326 74l8 0';

export default compose({
  title: 'The Jay and the Peacocks',
  seed: 6101,
  washes: [{ c: PAL.green, o: 0.38, d: `${ground}C392 260 380 280 360 290C260 298 120 298 40 290C20 280 14 262 20 248Z` }],
  lines: [ground],
  fine: [strut, sparkles, hatch(60, 270, 340, 272, 9, 6, 160, 6), tufts([[46, 247], [150, 249], [340, 246]], 9, 8)],
  parts: [place(merge(borrowed(), jay({ mood: 'proud' })), JT)],
});
