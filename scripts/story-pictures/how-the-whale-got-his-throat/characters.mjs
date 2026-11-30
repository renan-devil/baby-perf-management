import { PAL, transformPath } from '../lib.mjs';

// How the Whale Got His Throat: the characters and props shared by the five pictures, drawn once here
// and placed in each picture with a transform (place). The build only draws files named <n>.mjs, so
// this file is not a picture.

export const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, pupil, glint) as path data. */
export const dot = (x, y, r) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;

/** An ellipse as path data (no arcs, so it can be squashed by any transform). */
export const oval = (x, y, rx, ry) =>
  `M${f(x - rx)} ${f(y)}C${f(x - rx)} ${f(y - ry * 0.55)} ${f(x - rx * 0.55)} ${f(y - ry)} ${f(x)} ${f(y - ry)}C${f(x + rx * 0.55)} ${f(y - ry)} ${f(x + rx)} ${f(y - ry * 0.55)} ${f(x + rx)} ${f(y)}C${f(x + rx)} ${f(y + ry * 0.55)} ${f(x + rx * 0.55)} ${f(y + ry)} ${f(x)} ${f(y + ry)}C${f(x - rx * 0.55)} ${f(y + ry)} ${f(x - rx)} ${f(y + ry * 0.55)} ${f(x - rx)} ${f(y)}Z`;

/** A smooth limb along a centreline of [x, y, width] points, open at the root, round at the end. */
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

// A part: { lines: [d], fine: [d], once: [d], washes: [{c, o, d, rule?}], whites: [d], fills: [d], glints: [d] }.
const KEYS = ['lines', 'fine', 'once', 'washes', 'whites', 'fills', 'glints'];
const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Places a part with an SVG transform string (applied to the coordinates themselves). */
export function place(part, t) {
  const out = {};
  for (const k of KEYS) out[k] = (part[k] ?? []).map((v) => (k === 'washes' ? { ...v, d: tr(v.d, t) } : tr(v, t)));
  return out;
}

/** Puts several parts together into one. */
export const merge = (...parts) => {
  const out = Object.fromEntries(KEYS.map((k) => [k, []]));
  for (const p of parts) for (const k of KEYS) out[k].push(...(p[k] ?? []));
  return out;
};

/** Turns a scene (its own shapes plus placed parts) into the drawing svg() expects. */
export function compose({ title, seed, washes = [], after = [], whites = '', lines = [], fine = [], once = '', fills = '', glints = '', parts = [] }) {
  const all = (k) => parts.flatMap((p) => p[k] ?? []);
  const tags = (list) => list.filter(Boolean).map((d) => `<path d="${d}"/>`).join('');
  return {
    title,
    seed,
    washes: [...washes, ...all('washes'), ...after],
    whites: [whites, ...all('whites')].filter(Boolean).join(''),
    lines: tags([...lines, ...all('lines')]),
    fine: tags([...fine, ...all('fine')]),
    once: once + tags(all('once')),
    fills: fills + tags(all('fills')),
    glints: glints + tags(all('glints')),
  };
}

// ---------------------------------------------------------------------------------------------
// The Whale (facing left, the middle of his body at 0,0), about 360 long from snout to tail: a great
// round slate-blue head, a paler belly, a little eye and a big tail with two flukes.
// mouth: 'open' (back and back, a red throat and a pink tongue) or 'closed' (a long smile).
// eye: 'open', 'wow' (round, eyebrow up) or 'squeeze' (screwed shut, for the hiccups).
// belly: draw the belly line and fin (false when he is low in the water); grooves: the throat grooves;
// low: swimming low in the sea, mouth shut, his outline stopping at the waterline (y = 12).
const whTop = 'M-40 -72C10 -76 70 -56 110 -22C124 -10 138 -4 152 -6';
const whFluke = 'M152 -6C160 -22 170 -42 186 -54C190 -40 188 -26 180 -14C194 -22 208 -24 222 -18C208 -6 186 6 160 8';
const whBelly = 'M160 8C132 14 108 40 60 54C20 64 -30 62 -60 50';
const whHeadOpen =
  'M-40 -72C-90 -70 -128 -50 -138 -20C-138 -12 -130 -9 -122 -11C-102 -14 -82 -6 -64 2C-84 14 -106 30 -122 44C-126 54 -118 60 -104 58C-90 57 -74 55 -60 50';
const whHeadShut = 'M-40 -72C-90 -70 -132 -50 -138 -14C-140 10 -126 34 -104 46C-90 52 -74 54 -60 50';
const whSmile = 'M-137 -4C-118 2 -92 4 -68 -2C-64 -4 -62 -8 -64 -12';
const whFin = 'M-6 46C2 64 20 78 40 76C34 62 24 50 14 44';
export const WHALE_THROAT = 'M-122 -11C-102 -14 -82 -6 -64 2C-84 14 -106 30 -122 44C-132 30 -132 6 -122 -11Z';
const whTongue = 'M-116 40C-108 30 -94 18 -78 10C-82 22 -96 34 -110 46Z';
// the whole outline as one closed wash shape: head, back, tail, belly
const outline = (open) =>
  `${whTop}${whFluke.replace('M152 -6', '')}${'C132 14 108 40 60 54C20 64 -30 62 -60 50'}${open ? 'C-74 55 -90 57 -104 58C-118 60 -126 54 -122 44C-106 30 -84 14 -64 2C-82 -6 -102 -14 -122 -11C-130 -9 -138 -12 -138 -20C-128 -50 -90 -70 -40 -72Z' : 'C-74 54 -90 52 -104 46C-126 34 -140 10 -138 -14C-132 -50 -90 -70 -40 -72Z'}`;
export const WHALE_EYE = [-84, -30];
export const WHALE_EAR = [-52, -24];
export function whale({ mouth = 'open', eye = 'open', belly = true, grooves = belly, low = false, spout = false, cut = '' } = {}) {
  const open = mouth === 'open';
  // low: swimming with his chin in the water, so his outline stops at the waterline (y = 12)
  const head = low ? 'M-40 -72C-90 -70 -132 -50 -138 -14C-139 -4 -138 4 -136 12' : open ? whHeadOpen : whHeadShut;
  const lines = [whTop, whFluke, head];
  const fine = [
    'M168 -2C178 -14 184 -30 186 -48M178 -6C192 -14 204 -18 216 -18', // flukes
    'M-56 -26c2 -3 6 -3 7 1', // his ear, where the 'Stute Fish whispers
    'M-20 -66c6 -2 12 -2 16 0M10 -64c5 -1 10 0 14 2', // a wrinkle or two along his back
  ];
  const washes = [
    { c: PAL.slate, o: 0.62, d: outline(open) + cut, rule: cut ? 'evenodd' : undefined },
    { c: PAL.sky, o: 0.5, d: outline(open) + cut, rule: cut ? 'evenodd' : undefined },
  ];
  const whites = [];
  const fills = [];
  const glints = [];
  if (belly) {
    lines.push(whBelly, whFin);
    if (grooves) fine.push('M-96 52C-60 56 -20 58 20 54M-80 44C-50 48 -10 50 30 46M-60 36C-30 40 0 40 40 38');
    washes.push({ c: PAL.sky, o: 0.45, d: 'M-104 46C-60 30 20 30 90 38C70 50 40 60 0 62C-40 64 -80 58 -104 46Z' });
    washes.push({ c: PAL.slate, o: 0.45, d: `${whFin}Z` });
  }
  if (open) {
    washes.push({ c: PAL.red, o: 0.7, d: WHALE_THROAT }, { c: PAL.ink, o: 0.25, d: 'M-90 -6C-80 -4 -70 0 -64 2C-74 8 -84 12 -92 14C-96 8 -96 0 -90 -6Z' });
    washes.push({ c: PAL.rose, o: 0.85, d: whTongue });
    fine.push(whTongue);
  } else if (!low) {
    fine.push(whSmile);
  } else {
    fine.push('M-137 -4C-122 0 -106 2 -92 0');
  }
  const [ex, ey] = WHALE_EYE;
  if (eye === 'squeeze') {
    fine.push(`M${ex - 7} ${ey - 3}l7 3l-7 3M${ex + 7} ${ey - 3}l-7 3l7 3`);
  } else {
    const r = eye === 'wow' ? 7 : 5.5;
    whites.push(dot(ex, ey, r));
    fine.push(dot(ex, ey, r));
    fills.push(dot(ex - 1.5, ey + 0.5, eye === 'wow' ? 2.6 : 3));
    glints.push(dot(ex - 2.3, ey - 0.5, 0.8));
    fine.push(eye === 'wow' ? `M${ex - 10} ${ey - 13}q10 -6 18 2` : `M${ex - 9} ${ey - 9}q9 -4 16 1`);
  }
  if (spout) {
    fine.push('M-36 -76C-40 -94 -52 -104 -66 -106M-32 -76C-30 -96 -22 -106 -8 -110M-34 -76L-35 -114');
    fine.push('M-70 -102c-3 2 -3 6 0 7M-4 -106c3 2 3 6 0 7M-38 -118c0 -3 3 -3 3 0');
    washes.push({ c: PAL.sky, o: 0.45, d: 'M-34 -74C-46 -96 -60 -106 -72 -104C-60 -112 -44 -120 -34 -116C-24 -120 -10 -114 -2 -108C-16 -104 -28 -96 -34 -74Z' });
  }
  return { lines, fine, washes, whites, fills, glints };
}

// ---------------------------------------------------------------------------------------------
// The small 'Stute Fish (centre 0,0, facing left), about 38 long: terracotta and ochre with stripes,
// a knowing eye and a sly little smile.
const fiBody = 'M-16 0C-10 -9 6 -10 12 0C6 9 -10 9 -16 0Z';
const fiTail = 'M11 0L23 -8C22 -3 22 3 23 8Z';
export const FISH_SHAPE = `${fiBody}${fiTail}`;
export function fish() {
  return {
    lines: [fiBody, fiTail],
    fine: ['M-2 -7C-4 -3 -4 3 -2 7M4 -6C2 -2 2 2 4 6', 'M-14 2q3 2 6 0', 'M-4 -8l3 -5l4 4'],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: FISH_SHAPE },
      { c: PAL.ochre, o: 0.55, d: 'M-14 1C-8 7 4 7 10 1Z' },
    ],
    whites: [dot(-9, -2.5, 2.6)],
    fills: [dot(-9.5, -2.3, 1.4)],
  };
}

/** Little whisper marks: three short arcs fanning out from (x, y) towards the left. */
export const whisper = (x, y, s = 1) => transformPath('M-6 -4q-3 4 0 8M-12 -7q-5 7 0 14M-18 -10q-7 10 0 20', `translate(${x} ${y}) scale(${s})`);

// ---------------------------------------------------------------------------------------------
// The shipwrecked Mariner (facing right), about 116 tall standing: bare-chested, a big round cheerful
// face with stubble and a scruffy terracotta tuft, blue canvas trousers rolled up, red braces over his
// shoulders, bare feet. The seat of his trousers is at 0,0 when he sits; his feet are at y = 0 when he
// stands or dances.
// pose: 'sit' (legs over the edge of his raft, toes trailing in the water), 'stand' (stepping out,
// one foot forward, waving) or 'dance' (both arms up, one knee kicked high).
const maHead = 'M-14 -82C-15 -96 -6 -104 4 -103C15 -102 20 -92 19 -82C18 -72 10 -66 2 -66C-7 -66 -13 -72 -14 -82Z';
const maHair = 'M-13 -90C-14 -100 -4 -106 6 -104C10 -110 16 -106 14 -101C20 -100 21 -93 18 -89C14 -96 4 -98 -2 -95C-6 -94 -10 -92 -13 -90Z';
const maTorso = 'M-14 -64C-18 -46 -17 -24 -15 -10L15 -10C17 -24 18 -46 14 -64C8 -68 -8 -68 -14 -64Z';
const BRACES_WASH = 'M-10 -10C-11 -30 -12 -48 -11 -65L-6 -66C-7 -48 -6 -30 -5 -10ZM5 -10C6 -30 6 -48 6 -66L11 -65C12 -48 11 -30 10 -10Z';
const MA_ARMS = {
  // left hand back on the raft, right hand on his knee
  sit: [
    [[-13, -60, 9], [-22, -36, 8], [-26, -8, 7]],
    [[13, -60, 9], [24, -38, 8], [34, -18, 7]],
  ],
  // waving with his right hand high, left arm swinging
  wave: [
    [[-13, -60, 9], [-22, -40, 8], [-28, -22, 7]],
    [[13, -60, 9], [28, -74, 8], [32, -100, 7]],
  ],
  dance: [
    [[-13, -60, 9], [-30, -72, 8], [-34, -96, 7]],
    [[13, -60, 9], [30, -72, 8], [34, -96, 7]],
  ],
};
// legs from the hips (trousers, then bare shins), in the seated coordinates
const MA_LEGS = {
  sit: [
    [[[-7, -6, 15], [14, -8, 14], [32, -6, 13]], [[32, -6, 9], [34, 10, 8], [36, 26, 8]]],
    [[[7, -4, 15], [24, -4, 14], [42, -2, 13]], [[42, -2, 9], [44, 14, 8], [47, 30, 8]]],
  ],
  stand: [
    [[[-7, -12, 15], [-9, 6, 14], [-10, 22, 13]], [[-10, 22, 9], [-10, 30, 8], [-10, 34, 8]]],
    [[[7, -12, 15], [16, 6, 14], [22, 22, 13]], [[22, 22, 9], [24, 30, 8], [25, 34, 8]]],
  ],
  dance: [
    [[[-7, -12, 15], [-8, 6, 14], [-8, 22, 13]], [[-8, 22, 9], [-8, 30, 8], [-8, 34, 8]]],
    [[[7, -12, 15], [26, -14, 14], [36, -4, 13]], [[36, -4, 9], [38, 8, 8], [40, 16, 8]]],
  ],
};
export function mariner({ pose = 'sit', arms = pose === 'stand' ? 'wave' : pose, mood = 'happy' } = {}) {
  const lines = [maHead, maTorso];
  const fine = [
    maHair,
    'M-11 -84c-6 -2 -7 6 -1 7', // ear
    'M17 -86q6 3 1 7', // nose
    'M4 -93l8 -1', // eyebrow
    'M-7 -50q3 3 6 0M2 -50q3 3 6 0M0 -36l0 4', // chest
    'M-8 -10C-9 -30 -10 -48 -9 -65M8 -10C8 -30 9 -48 8 -65', // braces
    'M-15 -12C-5 -9 5 -9 15 -12', // waistband
    'M-3 -70l1 1M1 -68l1 1M6 -68l1 1M11 -70l1 1M-6 -73l1 1', // stubble
  ];
  const washes = [
    { c: PAL.rose, o: 0.45, d: `${maHead}${maTorso}` },
    { c: PAL.terracotta, o: 0.8, d: `${maHair}` },
    { c: PAL.red, o: 0.85, d: BRACES_WASH },
  ];
  const fills = [dot(9, -86, 2)];
  const glints = [dot(8.4, -86.7, 0.6)];
  fine.push(mood === 'wow' ? dot(11, -75, 2.6) : 'M4 -77q7 6 14 -2');
  for (const a of MA_ARMS[arms]) {
    const d = limb(a);
    lines.push(d);
    washes.push({ c: PAL.rose, o: 0.45, d: `${d}Z` });
  }
  for (const [trousers, shin] of MA_LEGS[pose]) {
    const t = limb(trousers);
    const s = limb(shin);
    lines.push(t, s);
    washes.push({ c: PAL.slate, o: 0.55, d: `${t}Z` }, { c: PAL.sky, o: 0.85, d: `${t}Z` }, { c: PAL.rose, o: 0.45, d: `${s}Z` });
  }
  if (pose !== 'sit') {
    // bare feet, pointing right
    const feet = 'M-14 34C-16 40 -2 41 2 37C1 34 -4 33 -6 33M21 34C19 40 33 41 37 37C36 34 31 33 29 33';
    lines.push(feet);
    washes.push({ c: PAL.rose, o: 0.45, d: 'M-14 34C-16 40 -2 41 2 37C1 34 -4 33 -6 33ZM21 34C19 40 33 41 37 37C36 34 31 33 29 33Z' });
  }
  const all = { lines, fine, washes, fills, glints };
  return pose === 'sit' ? all : place(all, 'translate(0 -40)');
}

// ---------------------------------------------------------------------------------------------
// The raft (middle of its deck at 0,0), about 150 wide: a few lashed planks, seen a little from above.
const raDeck = 'M-74 4L68 4L80 -8L-62 -8Z';
const raSide = 'M-74 4L-74 12L68 12L68 4M68 12L80 0L80 -8';
export function raft() {
  return {
    lines: [raDeck, raSide],
    fine: ['M-46 4L-34 -8M-18 4L-6 -8M10 4L22 -8M38 4L50 -8', 'M-74 8L68 8', 'M-56 8l0 4M-28 8l0 4M0 8l0 4M28 8l0 4M54 8l0 4'],
    washes: [
      { c: PAL.ochre, o: 0.6, d: `${raDeck}M-74 4L-74 12L68 12L80 0L80 -8L68 4Z` },
      { c: PAL.terracotta, o: 0.3, d: 'M-74 4L-74 12L68 12L80 0L80 -8L68 4Z' },
    ],
  };
}

/** The Mariner's jack-knife (closed, lying flat; centre 0,0), about 22 long. */
export function knife() {
  const handle = 'M-11 -2C-11 -4 -2 -4 4 -3L4 2C-2 3 -11 3 -11 1Z';
  const blade = 'M4 -2L12 -1C13 0 12 1 11 1L4 2';
  return {
    lines: [handle, blade],
    fine: ['M-8 0l1 0M-3 0l1 0'],
    washes: [{ c: PAL.terracotta, o: 0.8, d: handle }, { c: PAL.grey, o: 0.6, d: `${blade}Z` }],
  };
}

/** The grating (centre 0,0): the raft cut into a small criss-cross square, about 44 wide, tied with braces. */
export function grating() {
  const frame = 'M-22 -22L22 -22L22 22L-22 22Z';
  const bars = 'M-8 -22L-8 22M8 -22L8 22M-22 -8L22 -8M-22 8L22 8';
  return {
    lines: [frame, bars],
    fine: ['M-24 -14l4 -2l0 4ZM20 12l4 2l-4 2', 'M-24 -14c-4 2 -6 6 -4 10M24 14c4 -2 6 -6 4 -10'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: `M-22 -22L22 -22L22 22L-22 22Z${[-19, -5, 11].flatMap((x) => [-19, -5, 11].map((y) => `M${x} ${y}l9 0l0 9l-9 0Z`)).join('')}`, rule: 'evenodd' },
      { c: PAL.red, o: 0.85, d: 'M-25 -15l5 -2l0 6l-5 0ZM20 11l5 2l0 5l-5 -1Z' },
    ],
  };
}
