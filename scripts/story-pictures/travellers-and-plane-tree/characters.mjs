import { PAL, rng } from '../lib.mjs';
import { dot, limb, merge, oval } from '../peter-rabbit/characters.mjs';

// The Travellers and the Plane Tree: the two travellers (the same tall thin friend and short round
// friend as in The Bear and the Two Travellers, redrawn faithfully here with the new poses this story
// needs: wiping a hot brow, sitting on the ground, lying back and pointing) and the big plane tree with
// a gentle face in its bark. The build only draws files named <n>.mjs, so this file is not a picture.

export { compose, dot, merge, oval, place, tear } from '../peter-rabbit/characters.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

/** An arm or leg: a limb along pts, washed in colour, with a round end (hand) or none. */
function part(pts, c, o = 0.6, end = null) {
  const d = limb(pts);
  const out = { lines: [d], fine: [], washes: [{ c, o, d: `${d}Z` }] };
  if (end) {
    const [x, y] = pts[pts.length - 1];
    const h = dot(x, y, end.r);
    out.fine.push(h);
    out.washes.push({ c: end.c, o: end.o ?? 0.6, d: h });
  }
  return out;
}

/** A boot pointing right, heel at (x, y). */
const boot = (x, y, s = 1) =>
  `M${r1(x - 6 * s)} ${r1(y - 6 * s)}C${r1(x - 7 * s)} ${r1(y - 1 * s)} ${r1(x - 6 * s)} ${r1(y + 1 * s)} ${r1(x - 3 * s)} ${r1(y + 1 * s)}L${r1(x + 13 * s)} ${r1(y + 1 * s)}C${r1(x + 16 * s)} ${r1(y)} ${r1(x + 15 * s)} ${r1(y - 4 * s)} ${r1(x + 10 * s)} ${r1(y - 5 * s)}C${r1(x + 6 * s)} ${r1(y - 6 * s)} ${r1(x + 4 * s)} ${r1(y - 7 * s)} ${r1(x + 3 * s)} ${r1(y - 8 * s)}Z`;

/**
 * Eyes and mouth. mood: 'hot' (tired half-shut eyes, mouth open, puffing), 'up' (eyes looking up,
 * a little open mouth: wondering) or 'cross' (frowning brows, a down-turned mouth: grumbling).
 */
function face({ mood, ex, ey, my, dx = 0, r = 1.9, w = 4 }) {
  const out = { fine: [], fills: [], glints: [], whites: [], washes: [] };
  const eyes = [-ex + dx, ex + dx];
  if (mood === 'hot') {
    for (const x of eyes) {
      out.fills.push(dot(x, ey + 0.8, r * 0.85));
      out.fine.push(`M${r1(x - 3)} ${r1(ey - 0.6)}l6 0`);
    }
    const m = oval(dx + 1, my + 1, 2.2, 2.6);
    out.fine.push(m);
    out.fills.push(m);
  } else if (mood === 'up') {
    for (const x of eyes) {
      out.fills.push(dot(x + 0.6, ey - 1, r));
      out.glints.push(dot(x, ey - 1.6, 0.6));
    }
    out.fine.push(`M${r1(-ex + dx - 2.5)} ${r1(ey - 6)}q2.5 -2 5 0M${r1(ex + dx - 2.5)} ${r1(ey - 6)}q2.5 -2 5 0`);
    out.fine.push(oval(dx + 1, my + 1, 1.8, 2));
  } else {
    // cross
    for (const x of eyes) {
      out.fills.push(dot(x, ey, r));
      out.glints.push(dot(x - 0.6, ey - 0.6, 0.6));
    }
    out.fine.push(`M${r1(-ex + dx - 3)} ${r1(ey - 6)}l6 3M${r1(ex + dx + 3)} ${r1(ey - 6)}l-6 3`);
    out.fine.push(`M${r1(dx - w)} ${r1(my + 2)}q${w} -4 ${2 * w} 0`);
  }
  return out;
}

/** A sweat drop (round end down) at (x, y), about h tall. */
export const drop = (x, y, h = 6) =>
  `M${r1(x)} ${r1(y - h)}C${r1(x + h * 0.15)} ${r1(y - h * 0.5)} ${r1(x + h * 0.42)} ${r1(y - h * 0.2)} ${r1(x + h * 0.36)} ${r1(y + h * 0.05)}C${r1(x + h * 0.3)} ${r1(y + h * 0.36)} ${r1(x - h * 0.3)} ${r1(y + h * 0.36)} ${r1(x - h * 0.36)} ${r1(y + h * 0.05)}C${r1(x - h * 0.42)} ${r1(y - h * 0.2)} ${r1(x - h * 0.15)} ${r1(y - h * 0.5)} ${r1(x)} ${r1(y - h)}Z`;

/** Sweat drops: little paper-white drops outlined in ink, washed sky blue. */
export function drops(list) {
  const d = list.map(([x, y, h]) => drop(x, y, h)).join('');
  return { fine: [d], washes: [{ c: PAL.sky, o: 0.8, d }] };
}

// ---------------------------------------------------------------------------------------------
// The tall thin friend (feet at 0,0, facing right), about 212 tall: a long green coat with three
// buttons, slate trousers, terracotta boots, a slate felt hat with a red band, ochre hair and a long nose.
// arms: 'wipe' (back arm hanging, front hand up at his hot brow) or 'rest' (hands in his lap).
// legs: 'walk' or 'sit' (sitting on the ground, legs stretched out: the ground is at y = -62).
const tHead = oval(0, -178, 12, 14);
const tNose = 'M10 -182C19 -181 22 -175 11 -172';
const tHair = 'M-12 -182C-17 -178 -16 -170 -11 -167M-12 -176l-5 2';
const tEar = 'M-8 -181C-12 -182 -12 -174 -8 -173';
const tHat = 'M-18 -188C-6 -193 12 -193 21 -188C10 -184 -6 -184 -18 -188ZM-11 -190C-12 -203 -7 -212 1 -212C9 -212 13 -203 12 -190';
const tHatFill = 'M-11 -190C-12 -203 -7 -212 1 -212C9 -212 13 -203 12 -190ZM-18 -188C-6 -193 12 -193 21 -188C10 -184 -6 -184 -18 -188Z';
const tBand = 'M-11.5 -195C-4 -197 6 -197 12.5 -195L12.3 -190.5C6 -192 -4 -192 -11.2 -190.5Z';
const tCoat =
  'M-8 -163C-15 -150 -16 -122 -17 -98C-18 -84 -19 -76 -21 -66C-8 -62 8 -62 21 -66C19 -78 17 -100 15 -124C14 -146 13 -158 8 -163C3 -161 -3 -161 -8 -163Z';
const tCollar = 'M-8 -163L0 -150L8 -163';
const tButtons = dot(1, -140, 1.6) + dot(1, -120, 1.6) + dot(1, -100, 1.6);
const T_ARMS = {
  wipe: [
    [[-9, -156, 8], [-15, -128, 7], [-17, -102, 6.5]],
    [[9, -156, 8], [28, -170, 7], [18, -190, 6.5]],
  ],
  rest: [
    [[-9, -156, 8], [-8, -124, 7], [12, -90, 6.5]],
    [[9, -156, 8], [16, -122, 7], [30, -86, 6.5]],
  ],
};
const T_LEGS = {
  walk: [
    [[-6, -70, 9], [-10, -36, 8], [-13, -5, 7]],
    [[6, -70, 9], [12, -36, 8], [16, -5, 7]],
  ],
  sit: [
    [[-4, -70, 9], [24, -88, 8], [46, -66, 7]],
    [[4, -70, 9], [36, -71, 8], [66, -67, 7]],
  ],
};

export function tall({ mood = 'hot', arms = 'wipe', legs = 'walk' } = {}) {
  const f = face({ mood, ex: 4.5, ey: -181, my: -170, dx: 3, r: 1.7, w: 3.5 });
  const [aB, aF] = T_ARMS[arms];
  const L = T_LEGS[legs];
  const feet = L.map((pts) => pts[pts.length - 1]);
  const boots = feet.map(([x, y]) => boot(x - 2, y + 4, 0.75)).join('');
  return merge(
    part(aB, PAL.green, 0.7, { r: 3.6, c: PAL.rose }),
    ...L.map((pts) => part(pts, PAL.slate, 0.6)),
    {
      lines: [tCoat, tHead, tHat],
      fine: [tCollar, tNose, tHair, tEar, tBand, boots, ...f.fine],
      washes: [
        { c: PAL.green, o: 0.72, d: tCoat },
        { c: PAL.rose, o: 0.35, d: tHead },
        { c: PAL.rose, o: 0.55, d: 'M10 -182C19 -181 22 -175 11 -172Z' },
        { c: PAL.ochre, o: 0.85, d: 'M-12 -182C-17 -178 -16 -170 -11 -167L-9 -180Z' },
        { c: PAL.slate, o: 0.8, d: tHatFill },
        { c: PAL.red, o: 0.8, d: tBand },
        { c: PAL.terracotta, o: 0.85, d: boots },
        { c: PAL.rose, o: mood === 'hot' ? 0.8 : 0.55, d: dot(4, -173, 2.6) },
      ],
      whites: f.whites,
      fills: [tButtons, ...f.fills],
      glints: f.glints,
    },
    part(aF, PAL.green, 0.7, { r: 3.6, c: PAL.rose }),
  );
}

// ---------------------------------------------------------------------------------------------
// The short round friend (feet at 0,0, facing right), about 130 tall: a big round sky-blue tunic with a
// red belt, ochre trousers, slate boots, a red bobble cap and a round rosy nose.
// arms: 'wipe' (front hand up at his hot brow) or 'point' (front arm stretched out to the right, one
// finger pointing: lying on his back, that points up).
const sHead = oval(0, -101, 14, 15);
const sCap = 'M-14 -105C-16 -118 -7 -126 2 -126C11 -126 17 -118 15 -105C5 -109 -5 -109 -14 -105Z';
const sBobble = dot(-2, -129, 4.5);
const sNose = dot(14, -99, 3.6);
const sEar = 'M-12 -101C-17 -102 -17 -94 -12 -93';
const sBody = oval(0, -55, 29, 32);
const sBelt = 'M-28 -46C-10 -40 10 -40 28 -46L28 -40C10 -34 -10 -34 -28 -40Z';
const S_ARMS = {
  wipe: [
    [[-24, -74, 10], [-32, -58, 9], [-34, -44, 8]],
    [[24, -74, 10], [38, -92, 9], [24, -114, 8]],
  ],
  point: [
    [[-24, -74, 10], [-29, -58, 9], [-30, -42, 8]],
    [[24, -74, 10], [44, -82, 9], [62, -90, 8]],
  ],
};
const S_LEGS = [
  [[-10, -26, 11], [-12, -13, 10], [-13, -5, 9]],
  [[10, -26, 11], [13, -13, 10], [15, -5, 9]],
];

export function short({ mood = 'hot', arms = 'wipe' } = {}) {
  const f = face({ mood, ex: 4.5, ey: -103, my: -93, dx: 3, r: 1.8, w: 3.5 });
  const [aB, aF] = S_ARMS[arms];
  const boots = boot(-15, -1, 0.75) + boot(12, -1, 0.75);
  // the pointing finger, out from the hand
  const finger = arms === 'point' ? ['M64 -91L75 -96'] : [];
  return merge(
    part(aB, PAL.sky, 0.65, { r: 4, c: PAL.rose }),
    ...S_LEGS.map((pts) => part(pts, PAL.ochre, 0.7)),
    {
      lines: [sBody, sHead, sCap],
      fine: [sBelt, sBobble, sNose, sEar, boots, ...f.fine],
      washes: [
        { c: PAL.sky, o: 0.72, d: sBody },
        { c: PAL.rose, o: 0.35, d: sHead },
        { c: PAL.red, o: 0.8, d: sCap + sBobble },
        { c: PAL.red, o: 0.75, d: sBelt },
        { c: PAL.rose, o: 0.9, d: sNose },
        { c: PAL.rose, o: mood === 'hot' ? 0.8 : 0.55, d: dot(-4, -95, 2.6) + dot(9, -93, 2.4) },
        { c: PAL.slate, o: 0.85, d: boots },
      ],
      whites: f.whites,
      fills: f.fills,
      glints: [...f.glints, dot(13, -100.5, 1)],
    },
    { lines: finger },
    part(aF, PAL.sky, 0.65, { r: 4, c: PAL.rose }),
  );
}

// ---------------------------------------------------------------------------------------------
// The plane tree (trunk foot at 0,0), about 290 wide and 270 tall: a broad leafy green crown on a
// thick trunk with patchy, mottled bark (pale ochre with grey and green patches), a few big branches
// into the crown, and a gentle face in the bark at about (0, -80).
// face: 'asleep' (two closed, smiling eyes and a small smile) or 'surprised' (eyes open, brows up,
// a little round mouth).

/** A scalloped, leafy outline round an ellipse: n bumps, each pushed out by k. */
function crownPath(cx, cy, rx, ry, n, k, seed) {
  const r = rng(seed);
  const step = (2 * Math.PI) / n;
  const pt = (a, s = 1) => [cx + Math.cos(a) * rx * s, cy + Math.sin(a) * ry * s];
  const angles = Array.from({ length: n }, (_, i) => i * step + (r() - 0.5) * step * 0.3);
  let d = `M${pt(angles[0]).map(r1).join(' ')}`;
  for (let i = 0; i < n; i++) {
    const a0 = angles[i];
    const a1 = i + 1 < n ? angles[i + 1] : angles[0] + 2 * Math.PI;
    const s = 1 + k * (0.75 + r() * 0.5);
    const c1 = pt(a0 + (a1 - a0) * 0.12, s);
    const c2 = pt(a1 - (a1 - a0) * 0.12, s);
    const e = pt(a1);
    d += `C${[...c1, ...c2, ...e].map(r1).join(' ')}`;
  }
  return `${d}Z`;
}

const crown = crownPath(0, -218, 150, 66, 15, 0.32, 11);
const trunk =
  'M-30 -2C-24 -40 -22 -100 -20 -146C-34 -158 -56 -168 -74 -184M30 -2C24 -40 22 -100 22 -144C36 -156 56 -168 76 -186M-4 -158C-6 -174 -4 -190 2 -206';
const trunkFill =
  'M-30 -2C-24 -40 -22 -100 -20 -146C-34 -158 -56 -168 -74 -184L-62 -194C-44 -178 -20 -168 -2 -166C16 -170 44 -178 66 -194L76 -186C56 -168 36 -156 22 -144C22 -100 24 -40 30 -2Z';
const roots = 'M-30 -2C-38 0 -46 2 -52 2M30 -2C38 0 46 2 54 2M-30 -2C-10 2 10 2 30 -2';
// patchy bark: soft, uneven patches of grey and olive, like a plane tree's peeling bark
const blob = (x, y, w, h) =>
  `M${x - w} ${y}C${x - w} ${y - h * 0.8} ${x - w * 0.2} ${y - h} ${x + w * 0.3} ${y - h * 0.7}C${x + w} ${y - h * 0.5} ${x + w * 0.8} ${y + h * 0.3} ${x + w * 0.4} ${y + h * 0.7}C${x} ${y + h * 1.1} ${x - w * 1.1} ${y + h * 0.6} ${x - w} ${y}Z`;
const patches = [blob(-12, -24, 10, 12), blob(14, -50, 8, 12), blob(-14, -128, 7, 12), blob(13, -136, 8, 10), blob(-44, -170, 9, 5), blob(46, -172, 9, 5)];
const patchesB = [blob(8, -12, 9, 7), blob(-14, -58, 6, 9), blob(4, -150, 9, 6), blob(-8, -40, 5, 6)];
// leaf marks: little three-pointed plane leaves dotted over the crown
function leaves(seed) {
  const r = rng(seed);
  const spots = [
    [-110, -236], [-70, -264], [-20, -274], [36, -266], [88, -252], [124, -220], [-128, -196],
    [-84, -212], [-40, -234], [10, -240], [58, -226], [100, -194], [-60, -178], [44, -176], [-6, -204],
  ];
  return spots
    .map(([x, y]) => {
      const a = (r() - 0.5) * 0.8;
      const pt = (dx, dy) => `${r1(x + dx * Math.cos(a) - dy * Math.sin(a))} ${r1(y + dx * Math.sin(a) + dy * Math.cos(a))}`;
      return `M${pt(-6, 0)}L${pt(-3, -3)}L${pt(0, -7)}L${pt(3, -3)}L${pt(6, 0)}M${pt(0, -7)}L${pt(0, 3)}`;
    })
    .join('');
}

export function planeTree({ face: mood = 'asleep' } = {}) {
  const fine = [roots, leaves(5)];
  const lines = [crown, trunk];
  const fills = [];
  const glints = [];
  const whites = [];
  if (mood === 'asleep') {
    lines.push('M-20 -92q7 -8 14 0M6 -92q7 -8 14 0', 'M-8 -72q8 7 16 0');
  } else {
    const eyes = [oval(-13, -92, 6, 7), oval(13, -92, 6, 7)];
    whites.push(...eyes);
    lines.push(...eyes, 'M-19 -108q6 -5 12 0M7 -108q6 -5 12 0', oval(0, -70, 4, 5.5));
    fills.push(dot(-13, -91, 3), dot(13, -91, 3), oval(0, -70, 4, 5.5));
    glints.push(dot(-14, -92.5, 1.1), dot(12, -92.5, 1.1));
  }
  return {
    lines,
    fine,
    washes: [
      { c: PAL.green, o: 0.75, d: crown },
      { c: PAL.slate, o: 0.18, d: crownPath(10, -196, 122, 46, 11, 0.3, 4) },
      { c: PAL.ochre, o: 0.45, d: trunkFill },
      { c: PAL.slate, o: 0.4, d: patches.join('') },
      { c: PAL.green, o: 0.55, d: patchesB.join('') },
      { c: PAL.rose, o: 0.45, d: dot(-21, -78, 4.5) + dot(21, -78, 4.5) },
    ],
    whites,
    fills,
    glints,
  };
}

/** Rustling marks: little curved strokes just outside the crown (tree frame). */
export const RUSTLE =
  'M-176 -236c-8 -4 -10 -12 -6 -20M-182 -206c-10 -2 -14 -8 -14 -16M178 -238c8 -4 10 -12 6 -20M184 -208c10 -2 14 -8 14 -16M-50 -312c-4 -8 0 -14 6 -16M44 -312c4 -8 0 -14 -6 -16M-6 -318c0 -6 0 -10 0 -14';
