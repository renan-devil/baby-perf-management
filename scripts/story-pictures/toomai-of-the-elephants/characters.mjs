import { PAL, hatch, rays, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { orient, solid } from '../mowglis-brothers/characters.mjs';

// Toomai of the Elephants: Kala Nag the great grey elephant, Little Toomai and Petersen Sahib on his big
// brown horse, with the moon, the campfire, the lantern and the other small things of the story. Each
// is drawn once here and placed in each picture with a transform (place). The build only draws files
// named <n>.mjs, so this file is not a picture. Animals stand with their feet on y = 0 and face right
// (+x); flip them with scale(-1 1). People stand with their feet on y = 0 and face us.
// Original designs, retold from Rudyard Kipling's The Jungle Book.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;
const wash = (c, o, d, rule) => (rule ? { c, o, d, rule } : { c, o, d });

/** Points along a cubic Bézier (from p0 through c1, c2 to p1). */
function bezierPts([x0, y0], [x1, y1], [x2, y2], [x3, y3], n = 40) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3];
  });
}
/** A polyline through pts, left out wherever keep(x, y) is false (to leave room for a rider). */
function gapLine(pts, keep) {
  let d = '';
  let pen = false;
  for (const [x, y] of pts) {
    if (!keep(x, y)) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${f(x)} ${f(y)}`;
    pen = true;
  }
  return d;
}

// =============================================================================================
// KALA NAG (feet at y = 0, facing right), about 190 tall and 265 long: a huge, old, gentle grey
// elephant with a high domed head, an enormous ear hanging like a blanket, short strong tusks, a kind
// half-shut eye and four pillar legs. Little Toomai rides on his neck at K_SEAT.
//   trunk: a pose from TRUNK (or a centreline of [x, y, width] points);
//   rider: leaves room on his neck for Little Toomai (no back line under him);
//   stamp: lifts his near front foot (dancing); mud: muddy legs; simple: fewer lines (far-off elephants).
// =============================================================================================
export const K_SEAT = [38, -163];
export const K_EYE = [104, -134];
const TRUNK_ROOT = [110, -104, 26];
export const TRUNK = {
  // hanging down, the tip curling forward
  down: [TRUNK_ROOT, [116, -78, 21], [121, -52, 16], [123, -28, 13], [127, -12, 10], [137, -7, 8]],
  // raised up and curled back over his head (spraying water over his back)
  spray: [TRUNK_ROOT, [128, -122, 21], [140, -150, 17], [138, -178, 14], [124, -196, 11], [106, -202, 8.5]],
  // held up high, trumpeting
  up: [TRUNK_ROOT, [130, -120, 21], [146, -146, 17], [154, -176, 14], [158, -204, 11], [166, -220, 9]],
  // curled forward into a step (lifting Little Toomai)
  lift: [TRUNK_ROOT, [118, -76, 21], [134, -58, 17], [156, -53, 14], [175, -59, 11], [183, -73, 9]],
  // held forward above the water, tip up (wading deep)
  wade: [TRUNK_ROOT, [124, -84, 21], [140, -76, 17], [158, -80, 14], [172, -92, 11], [180, -108, 9]],
  // swinging forward, tip up (walking)
  swing: [TRUNK_ROOT, [122, -80, 21], [136, -58, 16], [150, -44, 13], [164, -42, 10], [172, -50, 8]],
};
/** Where the tip of a trunk pose is. */
export const trunkTip = (pose) => {
  const pts = TRUNK[pose] ?? pose;
  return pts[pts.length - 1].slice(0, 2);
};

const kBackA = 'M-108 -44C-122 -92 -88 -156 -24 -163';
const kBackB = [[-24, -163], [18, -167], [46, -162], [60, -154]];
const kHead = 'M60 -154C62 -180 104 -188 120 -160C128 -144 127 -122 120 -106';
const kChin = 'M98 -93C94 -85 90 -83 86 -84';
const kTusk = 'M93 -95C96 -86 100 -79 106 -74C108 -80 104 -90 100 -97';
const kEar = 'M82 -148C60 -158 32 -148 28 -120C24 -94 30 -70 48 -60C62 -54 76 -62 82 -76C86 -86 86 -96 88 -104';
const kEarIn = 'M74 -140C56 -146 42 -136 40 -116C38 -98 44 -84 56 -76';
const kFrontLeg = 'M52 -59C52 -40 52 -20 52 0L86 0C86 -30 86 -58 86 -84';
const kFrontLift = 'M52 -59C52 -44 52 -30 53 -16L87 -16C86 -40 86 -58 86 -84';
const kFarFront = 'M52 -4L34 -4L34 -53';
const kBelly = 'M34 -53C10 -59 -30 -59 -50 -53';
const kFarBack = 'M-50 -53L-50 -4L-68 -4';
const kBackLeg = 'M-68 -50L-68 0L-102 0C-104 -14 -106 -30 -108 -44';
const kTail = 'M-114 -104C-124 -92 -128 -74 -126 -58M-126 -58l-5 8M-126 -58l0 9M-126 -58l5 7';
const kToes = (lift) => `M${-99} 0q3 -4 7 0M-90 0q3 -4 7 0M-81 0q3 -4 7 0${lift ? 'M55 -16q3 -4 7 0M64 -16q3 -4 7 0M73 -16q3 -4 7 0' : 'M55 0q3 -4 7 0M64 0q3 -4 7 0M73 0q3 -4 7 0'}`;
const kWrinkles = (lift) =>
  `M-100 -24q16 5 30 0M-98 -34q14 4 26 0${lift ? 'M56 -36q14 4 28 0' : 'M56 -22q14 4 28 0M56 -32q12 3 26 0'}M-40 -142q8 4 16 2M-10 -150q6 3 12 1M-60 -112q6 4 12 3`;
const kBodyWash = (lift, b = 0) =>
  `M-108 -44C-122 -92 -88 -156 -24 -163C18 -167 46 -162 60 -154C62 -180 104 -188 120 -160C128 -144 127 -122 120 -106L98 -100L98 -93C94 -85 90 -83 86 -84L${lift ? '87 -16L53 -16' : `86 ${b}L52 ${b}`}L52 -53L34 -53C10 -59 -30 -59 -50 -53L-68 -50L-68 ${b}L${b ? -104 : -102} ${b}Z`;
const kFarWashAt = (b) => `M52 -53L52 ${b}L34 ${b}L34 -53ZM-50 -53L-50 ${b}L-68 ${b}L-68 -50Z`;
const kFarWash = kFarWashAt(-4);
const kEarWash = `${kEar}C86 -118 86 -136 82 -148Z`;

/** Rings across a trunk, along its centreline. */
function trunkRings(pts) {
  let d = '';
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y, w] = pts[i];
    const [px, py] = pts[i - 1];
    const [nx, ny] = pts[i + 1];
    const l = Math.hypot(nx - px, ny - py);
    const [tx, ty] = [(nx - px) / l, (ny - py) / l];
    const h = w * 0.42;
    d += `M${f(x - ty * h)} ${f(y + tx * h)}q${f(tx * 2.5)} ${f(ty * 2.5)} ${f(ty * h * 2)} ${f(-tx * h * 2)}`;
  }
  return d;
}

export function kalaNag({ trunk = 'down', rider = false, stamp = false, mud = false, simple = false, wade = 0, eye = 'open', look = [0, 0] } = {}) {
  const tp = TRUNK[trunk] ?? trunk;
  const trunkD = limb(tp);
  // rider: true (Little Toomai sits up at K_SEAT) or 'sleep' (he lies along the back, asleep)
  const [g0, g1] = rider === 'sleep' ? SLEEP_GAP : [K_SEAT[0] - 17, K_SEAT[0] + 25];
  const seat = ([x]) => x < g0 || x > g1;
  const backB = rider ? gapLine(bezierPts(...kBackB), (x, y) => seat([x, y])) : `M${kBackB[0].join(' ')}C${kBackB.slice(1).flat().join(' ')}`;
  const [ex, ey] = K_EYE;
  const body = solid(kBodyWash(stamp, -wade), Z(trunkD));
  // where Little Toomai sits: an empty patch in the coat, so his colours stay clean
  const hole = rider === 'sleep' ? orient(SLEEP_HOLE, false) : rider ? orient(transformPath(RIDE_HOLE, `translate(${K_SEAT.join(' ')})`), false) : '';
  const W = -wade;
  // wading: the legs end at the water line (y = -wade), and nothing of him is painted below it
  const legLines = wade
    ? [`M52 -59L52 ${W}M86 ${W}L86 -84`, `M34 ${W}L34 -53`, kBelly, `M-50 -53L-50 ${W}`, `M-68 -50L-68 ${W}M-104 ${W}C-105 -30 -106 -38 -108 -44`]
    : [stamp ? kFrontLift : kFrontLeg, kFarFront, kBelly, kFarBack, kBackLeg];
  const lines = [kBackA, backB, kHead, trunkD, kChin, kEar, ...legLines, kTail, kTusk];
  const fine = [
    `M${ex - 7} ${ey - 2}q7 -5.5 14 0`,
    `M${ex - 8} ${ey - 10}q8 -5 16 -1`,
    wade ? '' : kToes(stamp),
    'M92 -99q-3 5 -9 7',
  ].filter(Boolean);
  if (!simple) fine.push(kEarIn, wade ? 'M-40 -142q8 4 16 2M-10 -150q6 3 12 1M-60 -112q6 4 12 3' : kWrinkles(stamp), trunkRings(tp), 'M112 -168q5 5 5 12M72 -168q4 -6 10 -8');
  const washes = [
    wash(PAL.grey, 0.78, `${body}${hole}`, 'nonzero'),
    wash(PAL.slate, 0.36, `${body}${hole}`, 'nonzero'),
    wash(PAL.slate, 0.42, wade ? kFarWashAt(W) : kFarWash),
    wash(PAL.slate, 0.3, kEarWash),
  ];
  if (mud) {
    const m = `M-103 0L-68 0L-68 -40C-78 -36 -86 -44 -95 -38C-100 -36 -104 -40 -106 -36ZM52 0L86 0L86 -42C78 -36 70 -44 62 -38C58 -36 54 -40 52 -36Z${kFarWash}`;
    washes.push(wash(PAL.terracotta, 0.55, m), wash(PAL.ochre, 0.45, m));
    fine.push('M-96 -34l2 5M-84 -38l-1 6M-74 -32l2 4M60 -34l2 5M72 -38l-1 6M80 -32l2 4');
  }
  return {
    lines,
    fine,
    washes,
    whites: [Z(kTusk), eye === 'open' ? oval(ex, ey + 1, 4.6, 3.6) : ''].filter(Boolean),
    fills: eye === 'open' ? [dot(ex + 0.8 + look[0], ey + 1.3 + look[1], 2.6)] : [],
    glints: eye === 'open' ? [dot(ex - 0.2 + look[0], ey + 0.4 + look[1], 0.75)] : [],
    once: eye === 'open' ? [] : [`M${ex - 6} ${ey}q6 4 12 0`],
  };
}

/**
 * Kala Nag seen from the front (feet at y = 0), for close-ups: his high domed head, his two enormous
 * ears spread out like blankets, short tusks, the trunk hanging down between his two front legs.
 * look: pupil offset [dx, dy]. About 195 tall and 265 wide from ear to ear.
 */
const fDome = 'M-40 -118C-50 -160 -34 -190 -12 -188C-5 -193 5 -193 12 -188C34 -190 50 -160 40 -118';
const fCheek = 'M-40 -118C-40 -104 -34 -94 -22 -88';
const fEar = 'M-45 -158C-74 -182 -122 -170 -132 -130C-142 -94 -126 -56 -100 -44C-84 -38 -70 -48 -62 -64C-54 -80 -46 -98 -40 -112';
const fEarIn = 'M-52 -150C-76 -164 -108 -154 -116 -128C-124 -100 -112 -74 -96 -64';
const fTusk = 'M-20 -87C-24 -76 -28 -68 -35 -62C-35 -71 -31 -80 -27 -90';
const fChest = 'M-62 -64C-58 -56 -52 -50 -50 -46';
const fLeg = 'M-50 -46L-52 0L-18 0L-17 -34';
const fTrunk = [[0, -100, 40], [0, -72, 31], [-2, -46, 24], [-4, -24, 19], [0, -10, 15], [10, -5, 11]];
const mirrorX = (d) => transformPath(d, 'scale(-1 1)');
export function kalaNagFront({ look = [0, 0] } = {}) {
  const trunkD = limb(fTrunk);
  const face = `${fDome}${mirrorX(fCheek).replace('M', 'L')}L-22 -88C-34 -94 -40 -104 -40 -118Z`;
  const chest = 'M-62 -64C-58 -56 -52 -50 -50 -46L-52 0L-18 0L-17 -40L17 -40L18 0L52 0L50 -46C52 -50 58 -56 62 -64L40 -118L-40 -118Z';
  const ears = `${fEar}C-44 -130 -46 -146 -45 -158Z`;
  const body = solid(face, Z(trunkD), chest, ears, mirrorX(ears));
  const eyes = [-26, 26].map((x) => [x, -134]);
  return {
    lines: [fEar, mirrorX(fEar), fDome, fCheek, mirrorX(fCheek), trunkD, fChest, mirrorX(fChest), fLeg, mirrorX(fLeg), fTusk, mirrorX(fTusk)],
    fine: [
      fEarIn,
      mirrorX(fEarIn),
      trunkRings(fTrunk),
      ...eyes.map(([x, y]) => `M${x - 7} ${y - 2}q7 -5.5 14 0M${x - 8} ${y - 10}q8 -5 16 -1`),
      'M-49 0q3 -4 7 0M-41 0q3 -4 7 0M-33 0q3 -4 7 0M27 0q3 -4 7 0M35 0q3 -4 7 0M43 0q3 -4 7 0',
      'M-48 -22q14 4 28 0M20 -22q14 4 28 0M-10 -176q10 -4 20 0M-14 -160q14 -5 28 0',
    ],
    washes: [
      wash(PAL.grey, 0.78, body, 'nonzero'),
      wash(PAL.slate, 0.36, body, 'nonzero'),
      wash(PAL.slate, 0.3, solid(ears, mirrorX(ears)), 'nonzero'),
      wash(PAL.slate, 0.3, 'M-17 -40L17 -40L18 0L-18 0Z'),
    ],
    whites: [fTusk + 'Z', mirrorX(fTusk) + 'Z', ...eyes.map(([x, y]) => oval(x, y + 1, 4.6, 3.6))],
    fills: eyes.map(([x, y]) => dot(x + 0.4 + look[0], y + 1.3 + look[1], 2.6)),
    glints: eyes.map(([x, y]) => dot(x - 0.6 + look[0], y + 0.4 + look[1], 0.75)),
  };
}

// =============================================================================================
// LITTLE TOOMAI (feet at y = 0, facing us), about 100 tall: a ten-year-old boy with brown skin, black
// hair, a short white tunic tied with a red sash, bare arms and legs.
//   arms: [left, right] centrelines from the shoulders (±11, -60); legs: [left, right] from the hips.
//   ride: only his top half, sitting astride with his bottom on y = 0 (on Kala Nag's neck).
// =============================================================================================
const SKIN = (d, k = 1) => [wash(PAL.terracotta, 0.62 * k, d), wash(PAL.ochre, 0.45 * k, d), wash(PAL.slate, 0.1 * k, d)];

const tFace = oval(0, 0, 13, 13.6);
const tHair = 'M-13.6 1C-17 -10 -10 -20 0 -19C6 -23 14 -19 15 -12C17 -7 16 -2 13.6 1C12 -6 8 -8 4 -7C2 -10 -3 -11 -5 -8C-9 -8 -12 -5 -13.6 1Z';
const tEars = 'M-13 -1q-5 0 -4 5q1 3 4 2M13 -1q5 0 4 5q-1 3 -4 2';

/**
 * Little Toomai's face. mood: 'happy' | 'laugh' (eyes shut, mouth wide open) | 'wow' (eyes wide, a
 * small "o") | 'whisper' (eyes looking right, lips pursed) | 'sleep' (eyes shut, a small smile) |
 * 'proud' (eyes shut, a big smile). look / lookY: where his eyes look.
 */
export function toomaiHead({ mood = 'happy', look = 0, lookY = 0, leaves = false } = {}) {
  const fine = [tEars];
  const fills = [];
  const glints = [];
  const washes = [...SKIN(`${tFace}${tEars}`, 0.9)];
  const eyes = (r = 2) => {
    for (const x of [-5, 5]) {
      fills.push(dot(x + look, 1 + lookY, r));
      glints.push(dot(x + look - 0.6, 0.3 + lookY, 0.6));
    }
  };
  const shut = (up) => `M-8 1q3 ${up ? -3.4 : 3} 6 0M2 1q3 ${up ? -3.4 : 3} 6 0`;
  if (mood === 'laugh') {
    const mouth = 'M-6 6C-5 14 5 14 6 6C2 7.5 -2 7.5 -6 6Z';
    fine.push(shut(true), mouth);
    washes.push(wash(PAL.red, 0.8, mouth));
  } else if (mood === 'wow') {
    eyes(2.3);
    fine.push('M-8 -6q3 -2 6 -1M2 -7q3 -1 6 1');
    fills.push(dot(0, 8.5, 2.2));
  } else if (mood === 'whisper') {
    eyes(2);
    fine.push(oval(4, 8, 2.2, 1.8));
  } else if (mood === 'sleep') {
    fine.push(shut(false), 'M-2.5 8q2.5 1.8 5 0');
  } else if (mood === 'proud') {
    fine.push(shut(true), 'M-5.5 6.5q5.5 5.5 11 0');
    fine.push('M-9 -6q3 -2.4 6 -1M3 -7q3 -1.4 6 1');
  } else {
    eyes();
    fine.push('M-5 6.5q5 4.5 10 0');
  }
  washes.push(wash(PAL.rose, 0.5, dot(-8, 6, 2.4) + dot(8, 6, 2.4)), wash(PAL.ink, 0.88, tHair));
  const out = { lines: [tFace, tHair], fine, washes, fills, glints };
  if (leaves) {
    // little green leaves caught in his hair after the night in the forest
    const lf = (x, y, a) => transformPath('M0 0C2 -3 7 -3 9 0C7 3 2 3 0 0Z', `translate(${x} ${y}) rotate(${a})`);
    const L = lf(-14, -12, -150) + lf(-2, -20, -100) + lf(8, -20, -60) + lf(14, -10, -20);
    out.fine.push(L);
    out.washes.push(wash(PAL.green, 0.95, L));
  }
  return out;
}

export const T_HEAD = [0, -80];
export const T_ARMS = {
  down: [
    [[-11, -59, 8], [-16, -46, 7], [-18, -35, 6.5]],
    [[11, -59, 8], [16, -46, 7], [18, -35, 6.5]],
  ],
  // one hand cupped beside his mouth (whispering, towards our right), the other on his tummy
  whisper: [
    [[-11, -59, 8], [-17, -48, 7], [-8, -40, 6.5]],
    [[11, -59, 8], [25, -62, 7], [19, -74, 6.5]],
  ],
  // both arms up, cheering
  cheer: [
    [[-11, -59, 8], [-22, -74, 7], [-26, -92, 6.5]],
    [[11, -59, 8], [22, -74, 7], [26, -92, 6.5]],
  ],
  // scrubbing with a brush held up to our right (left arm on his hip)
  scrub: [
    [[-11, -59, 8], [-21, -50, 7], [-15, -40, 6.5]],
    [[11, -59, 8], [25, -64, 7], [36, -76, 6.5]],
  ],
  // holding a rope in front of him (both hands low, to our left)
  rope: [
    [[-11, -59, 8], [-18, -46, 7], [-12, -36, 6.5]],
    [[11, -59, 8], [14, -46, 7], [4, -38, 6.5]],
  ],
  // riding: hands down on the elephant's neck in front of him
  ride: [
    [[-11, -59, 8], [-6, -44, 7], [4, -32, 6.5]],
    [[11, -59, 8], [20, -46, 7], [26, -34, 6.5]],
  ],
  // riding, holding on tight: both hands forward on his neck, at the top of the ears
  hold: [
    [[-11, -59, 8], [0, -48, 7], [12, -30, 6.5]],
    [[11, -59, 8], [22, -46, 7], [22, -30, 6.5]],
  ],
  // waving one arm up high, the other holding on
  wave: [
    [[-11, -59, 8], [-6, -44, 7], [4, -32, 6.5]],
    [[11, -59, 8], [24, -72, 7], [30, -90, 6.5]],
  ],
  // one hand on his hip, the other raised a little (proud)
  proud: [
    [[-11, -59, 8], [-21, -50, 7], [-15, -40, 6.5]],
    [[11, -59, 8], [24, -56, 7], [32, -68, 6.5]],
  ],
};
export const T_LEGS = {
  stand: [
    [[-6, -26, 9.5], [-7, -13, 8.5], [-7, -3, 8]],
    [[6, -26, 9.5], [7, -13, 8.5], [7, -3, 8]],
  ],
  // standing on tiptoe, heels up (his body is lifted a little)
  tiptoe: [
    [[-6, -33, 9.5], [-6, -18, 8.5], [-5, -6, 7.5]],
    [[6, -33, 9.5], [6, -18, 8.5], [5, -6, 7.5]],
  ],
  // wading: the legs end at the water line (y = -12), with no feet
  wade: [
    [[-6, -26, 9.5], [-7, -18, 8.8], [-7, -10, 8.5]],
    [[6, -26, 9.5], [7, -18, 8.8], [8, -10, 8.5]],
  ],
};

/** The hand at the end of an arm centreline. */
export const handOf = (pts) => pts[pts.length - 1].slice(0, 2);

function tLimb(pts, end) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const [px] = pts[pts.length - 2];
  if (end === 'none') return { lines: [d], fine: [], washes: SKIN(`${d}Z`) };
  const tip = end === 'foot' ? oval(x + (x - px > 0 ? 2.5 : x - px < 0 ? -2.5 : 0), y + 1.5, 6.5, 3.6) : end === 'toe' ? oval(x, y + 2.5, 4.5, 4.2) : oval(x, y, 4.2, 4.2);
  return { lines: [d], fine: [tip], washes: SKIN(`${d}Z${tip}`) };
}

const tTunic = 'M-11 -63C-15 -60 -16 -50 -16 -42C-16 -34 -17 -26 -18 -19C-6 -16 6 -16 18 -19C17 -26 16 -34 16 -42C16 -50 15 -60 11 -63C6 -65 -6 -65 -11 -63Z';
const tNeck = 'M-6 -64C-3 -58 3 -58 6 -64';
const tSash = 'M-16.5 -38C-6 -35 6 -35 16.5 -38L16.6 -32C6 -29 -6 -29 -16.7 -32Z';
const tKnot = 'M10 -34C13 -30 14 -24 12 -20M13 -34C17 -31 19 -27 18 -22';

/** The boy's body: tunic, sash, arms and head (no legs). tunicD: the tunic outline. */
function toomaiBody({ tunicD, arms, mood, look, lookY, tilt, leaves }) {
  return [
    {
      lines: [tunicD],
      fine: [tNeck, tSash, tKnot, 'M-8 -26l1 -6M8 -26l-1 -6'],
      washes: [wash(PAL.grey, 0.22, Z(tunicD)), wash(PAL.sky, 0.12, Z(tunicD)), wash(PAL.red, 0.92, `${tSash}${tKnot}Z`)],
      whites: [],
    },
    ...arms.map((a) => tLimb(a)),
    place(toomaiHead({ mood, look, lookY, leaves }), `translate(${T_HEAD.join(' ')}) rotate(${tilt})`),
  ];
}

export function toomai({ arms = T_ARMS.down, legs = T_LEGS.stand, mood = 'happy', look = 0, lookY = 0, tilt = 0, leaves = false, tiptoe = false } = {}) {
  const neck = { lines: [], fine: [], washes: SKIN('M-5 -66L5 -66L5 -60L-5 -60Z') };
  const toe = tiptoe || legs === T_LEGS.tiptoe;
  const end = legs === T_LEGS.wade ? 'none' : toe ? 'toe' : 'foot';
  const lift = (ch) => (toe ? place(ch, 'translate(0 -7)') : ch);
  return merge(
    ...legs.map((l) => tLimb(l, end)),
    lift(neck),
    ...toomaiBody({ tunicD: tTunic, arms, mood, look, lookY, tilt, leaves }).map(lift),
  );
}

/**
 * Little Toomai sitting astride Kala Nag's neck, seen from the side a little, his bottom at (0, 0):
 * his top half, with his near knee showing over the elephant's neck. Put him at K_SEAT.
 */
export function toomaiRide({ arms = T_ARMS.ride, mood = 'happy', look = 1, lookY = 0, tilt = 0, leaves = false } = {}) {
  const thigh = limb([[2, -7, 12], [12, -2, 10.5], [20, 4, 9.5]]);
  const kneeCap = oval(20, 4.5, 5.2, 4.8);
  const up = (ch) => place(ch, 'translate(0 18)');
  const neck = { washes: SKIN('M-5 -48L5 -48L5 -42L-5 -42Z') };
  return merge(
    ...toomaiBody({ tunicD: tTunic, arms, mood, look, lookY, tilt, leaves }).map(up),
    neck,
    { lines: [thigh], fine: [kneeCap], washes: SKIN(`${thigh}Z${kneeCap}`) },
  );
}
/**
 * Little Toomai fast asleep, lying along Kala Nag's back with his head resting near his neck: place it
 * at SLEEP_AT in Kala Nag's units (kalaNag({ rider: 'sleep' }) leaves the room for him).
 */
export const SLEEP_AT = 'translate(-22 -160) rotate(76)';
const SLEEP_GAP = [-32, 48];
const SLEEP_HOLE = 'M-31 -164C-20 -168 20 -168 48 -162L44 -150C20 -153 -20 -152 -31 -148Z';
export function toomaiSleep() {
  const body = toomaiBody({ tunicD: tTunic, arms: T_ARMS.hold, mood: 'sleep', look: 0, lookY: 0, tilt: -20, leaves: true });
  return merge(...body.map((ch) => place(ch, 'translate(0 18)')), { washes: SKIN('M-5 -48L5 -48L5 -42L-5 -42Z') });
}
/** Where Little Toomai covers Kala Nag's neck when he rides (in his own units, bottom at 0,0). */
export const RIDE_HOLE = 'M-18 -8L10 -12L22 -4L27 4C26 10 18 12 14 8L4 2L-18 2Z';

// =============================================================================================
// PETERSEN SAHIB (feet at y = 0, facing us), about 175 tall: a big, broad man with a round tummy, a
// rosy face, a bushy moustache, a white pith helmet, a khaki jacket with a brown belt, khaki breeches
// and tall brown boots. mood: 'laugh' | 'wow' | 'smile'.
// =============================================================================================
export const P_HEAD = [0, -150];
const pFace = 'M-15 -8C-16 6 -9 17 0 17C9 17 16 6 15 -8';
const pFaceFill = `${pFace}C10 -11 -10 -11 -15 -8Z`;
const pHelmet = 'M-17 -9C-19 -26 -10 -34 0 -34C10 -34 19 -26 17 -9Z';
const pBrim = 'M-27 -8C-22 -13 -12 -13 0 -13C12 -13 22 -13 27 -8C22 -4 12 -5 0 -5C-12 -5 -22 -4 -27 -8Z';
const pBand = 'M-17 -11C-6 -14 6 -14 17 -11L17.5 -15C6 -18 -6 -18 -17.5 -15Z';
const pTache = 'M-1 5C-5 3 -12 3 -15 8C-11 8 -7 10 -1 8ZM1 5C5 3 12 3 15 8C11 8 7 10 1 8Z';

export function petersenHead({ mood = 'laugh' } = {}) {
  const fine = ['M-15 -2q-4 2 -1 6M15 -2q4 2 1 6', 'M-1 0q-1 4 1 5'];
  const fills = [];
  const glints = [];
  const washes = [wash(PAL.rose, 0.55, pFaceFill), wash(PAL.ochre, 0.2, pFaceFill), wash(PAL.rose, 0.6, dot(-9, 3, 3) + dot(9, 3, 3))];
  if (mood === 'laugh') {
    const mouth = 'M-6 10C-5 17 5 17 6 10C2 11 -2 11 -6 10Z';
    fine.push('M-9 -3q3.5 -3.6 7 0M2 -3q3.5 -3.6 7 0', mouth);
    washes.push(wash(PAL.red, 0.8, mouth));
  } else {
    const r = mood === 'wow' ? 2.2 : 1.9;
    for (const x of [-5.5, 5.5]) {
      fills.push(dot(x, -3, r));
      glints.push(dot(x - 0.6, -3.7, 0.6));
    }
    fine.push(mood === 'wow' ? 'M-9 -9q3 -2.5 6 -1M3 -10q3 -1.5 6 1' : 'M-9 -8q3 -2 6 0M3 -8q3 -2 6 0');
    if (mood === 'wow') fills.push(dot(0, 12.5, 2.2));
    else fine.push('M-4 12q4 2.5 8 0');
  }
  washes.push(wash(PAL.terracotta, 0.85, pTache), wash(PAL.ochre, 0.5, pTache));
  washes.push(wash(PAL.ochre, 0.32, `${pHelmet}${pBrim}`), wash(PAL.grey, 0.2, pHelmet), wash(PAL.terracotta, 0.55, pBand));
  return { lines: [pFace, pHelmet, pBrim], fine: [...fine, pTache, pBand], washes, fills, glints };
}

const KHAKI = (d, k = 1) => [wash(PAL.ochre, 0.55 * k, d), wash(PAL.grey, 0.32 * k, d)];
export const P_ARMS = {
  // hands on his round tummy, laughing
  tummy: [
    [[-24, -124, 13], [-34, -100, 11.5], [-20, -84, 10]],
    [[24, -124, 13], [34, -100, 11.5], [20, -84, 10]],
  ],
  // one hand on his tummy, the other up by his helmet (astonished)
  wow: [
    [[-24, -124, 13], [-34, -100, 11.5], [-20, -84, 10]],
    [[24, -124, 13], [40, -140, 11.5], [32, -160, 10]],
  ],
  // holding the reins in front of him (riding)
  reins: [
    [[-24, -124, 13], [-30, -102, 11.5], [-12, -92, 10]],
    [[24, -124, 13], [30, -102, 11.5], [12, -92, 10]],
  ],
  // pointing the way with one hand, the other on his tummy (riding, laughing)
  laugh: [
    [[-24, -124, 13], [-34, -100, 11.5], [-20, -86, 10]],
    [[24, -124, 13], [36, -104, 11.5], [22, -88, 10]],
  ],
};
const pCoat = 'M-24 -130C-34 -124 -38 -108 -38 -94C-38 -80 -36 -68 -34 -60C-14 -56 14 -56 34 -60C36 -68 38 -80 38 -94C38 -108 34 -124 24 -130C12 -134 -12 -134 -24 -130Z';
const pBelt = 'M-37 -82C-14 -78 14 -78 37 -82L37.2 -75C14 -71 -14 -71 -37.2 -75Z';
const pButtons = `${dot(0, -118, 1.6)}${dot(0, -104, 1.6)}${dot(0, -90, 1.6)}${dot(0, -66, 1.6)}`;
const pCollar = 'M-12 -133L0 -120L12 -133';
const pPockets = 'M-28 -112l12 0l0 8l-12 0ZM16 -112l12 0l0 8l-12 0Z';

function pArm(pts) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = oval(x, y, 6, 5.6);
  return { lines: [d], fine: [h], washes: [...KHAKI(Z(d)), wash(PAL.rose, 0.6, h), wash(PAL.ochre, 0.2, h)] };
}

function petersenTop({ arms, mood, tilt = 0 }) {
  return [
    {
      lines: [pCoat],
      fine: [pBelt, pCollar, pPockets, 'M-30 -124l4 10M30 -124l-4 10'],
      washes: [...KHAKI(pCoat), wash(PAL.terracotta, 0.85, pBelt), wash(PAL.ink, 0.25, pBelt)],
      fills: [pButtons],
      whites: ['M-12 -133L0 -120L12 -133C6 -135 -6 -135 -12 -133Z'],
    },
    ...arms.map(pArm),
    place(petersenHead({ mood }), `translate(${P_HEAD.join(' ')}) rotate(${tilt})`),
  ];
}

export function petersen({ arms = P_ARMS.tummy, mood = 'laugh', tilt = 0 } = {}) {
  const legs = [limb([[-14, -60, 17], [-15, -34, 14], [-15, -12, 13]]), limb([[14, -60, 17], [15, -34, 14], [15, -12, 13]])];
  const boots = 'M-22 -34L-8 -34L-8 -2C-10 2 -26 3 -28 -1C-28 -4 -24 -6 -22 -6ZM22 -34L8 -34L8 -2C10 2 26 3 28 -1C28 -4 24 -6 22 -6Z';
  return merge(
    { lines: [...legs, boots], fine: [], washes: [...KHAKI(legs.map(Z).join('')), wash(PAL.terracotta, 0.75, boots), wash(PAL.ink, 0.45, boots)] },
    ...petersenTop({ arms, mood, tilt }),
  );
}

// =============================================================================================
// THE BIG BROWN HORSE (hooves at y = 0, facing right), about 200 long and 190 tall at the ears: a
// brown coat, a dark mane and tail, a white blaze and a red saddle cloth. With rider (no saddle cloth: his
// leg covers it), Petersen Sahib sits at H_SEAT with his near leg and boot down the horse's side.
// =============================================================================================
export const H_SEAT = [-4, -118];
const hBack = 'M-66 -98C-50 -118 -20 -116 0 -114C22 -114 40 -118 52 -126';
const hBelly = 'M-64 -78C-60 -64 -40 -62 -20 -64C0 -66 24 -66 44 -70';
const hNeck = 'M52 -126C60 -146 68 -160 76 -168M100 -145C88 -130 76 -112 66 -92C62 -84 56 -76 44 -70';
const H_HEAD_T = 'translate(80 -168) scale(1.28) translate(-80 168)';
const hHead = transformPath('M76 -170C80 -180 92 -182 98 -172C106 -160 114 -146 118 -136C120 -128 114 -122 106 -126C98 -130 92 -138 86 -144C78 -152 72 -162 76 -170Z', H_HEAD_T);
const hEar = transformPath('M80 -176L78 -192L89 -178', H_HEAD_T);
const hMane = 'M80 -178C66 -170 56 -154 50 -128C54 -130 56 -134 58 -136C60 -130 62 -136 64 -142C66 -138 68 -144 70 -150C72 -146 74 -154 76 -160C78 -158 80 -166 80 -172Z';
const hTail = 'M-66 -100C-80 -102 -90 -84 -90 -54C-84 -62 -80 -64 -78 -62C-78 -52 -76 -44 -72 -40C-70 -58 -68 -76 -64 -92Z';
const hRump = 'M-66 -98C-74 -90 -72 -80 -64 -78';
const H_LEGS = [
  [[40, -74, 15], [46, -40, 11], [50, -8, 10]],
  [[26, -72, 15], [22, -40, 11], [18, -8, 10]],
  [[-50, -76, 18], [-58, -42, 12], [-54, -8, 10]],
  [[-34, -72, 16], [-30, -42, 11], [-34, -8, 10]],
];
const hHooves = H_LEGS.map(([, , [x]]) => `M${x - 7} -8L${x + 7} -8L${x + 8} 0L${x - 8} 0Z`).join('');
const hCloth = 'M-24 -116C-10 -118 10 -118 24 -117L22 -88C8 -86 -8 -86 -22 -88Z';
const hBlaze = transformPath('M94 -170C100 -162 106 -150 110 -138C106 -140 100 -150 94 -160Z', H_HEAD_T);
const hBridle = transformPath('M86 -144L110 -130M88 -168L92 -146', H_HEAD_T);

export function horse({ rider = false } = {}) {
  const legs = H_LEGS.map((l) => limb(l));
  const coatD = solid(
    `M-66 -98C-50 -118 -20 -116 0 -114C22 -114 40 -118 52 -126C60 -146 68 -160 76 -168L100 -145C88 -130 76 -112 66 -92C62 -84 56 -76 44 -70C24 -66 0 -66 -20 -64C-40 -62 -60 -64 -64 -78C-72 -80 -74 -90 -66 -98Z`,
    hHead,
    `${hEar}Z`,
    ...legs.map(Z),
  );
  const coat = [wash(PAL.terracotta, 0.72, coatD, 'nonzero'), wash(PAL.ochre, 0.32, coatD, 'nonzero'), wash(PAL.ink, 0.12, coatD, 'nonzero')];
  const back = rider ? 'M-66 -98C-56 -110 -40 -115 -26 -115M20 -115C34 -115 44 -120 52 -126' : hBack;
  return {
    lines: [hTail, legs[1], legs[3], back, hBelly, hRump, hNeck, hHead, hEar, hMane, legs[0], legs[2], ...(rider ? [] : [hCloth])],
    fine: [hHooves, hBridle, transformPath('M112 -131q3 1 5 -1', H_HEAD_T), ...(rider ? [] : ['M-22 -94l44 0']), 'M-44 -40q6 2 12 0M40 -40q6 2 12 0'],
    washes: [...coat, wash(PAL.ink, 0.62, `${hMane}${hTail}${hHooves}`), ...(rider ? [] : [wash(PAL.red, 0.85, hCloth)])],
    whites: [hBlaze],
    fills: [transformPath(`${dot(94, -160, 2.4)}${oval(113, -130, 1.2, 1.6)}`, H_HEAD_T)],
    glints: [transformPath(dot(93.3, -160.8, 0.7), H_HEAD_T)],
  };
}

/** Petersen Sahib riding his horse (hooves at y = 0, facing right): his near leg and boot down its side. */
export function petersenRiding({ arms = P_ARMS.laugh, mood = 'laugh', tilt = 0 } = {}) {
  const [sx, sy] = H_SEAT;
  const thigh = limb([[-12, -64, 22], [-18, -38, 18], [-17, -16, 15]]);
  const boot = 'M-24 -24L-8 -24L-8 2C-10 6 -28 7 -30 3C-30 0 -26 -2 -24 -2Z';
  const rider = merge(
    { lines: [thigh, boot], washes: [...KHAKI(Z(thigh)), wash(PAL.terracotta, 0.75, boot), wash(PAL.ink, 0.45, boot)] },
    ...petersenTop({ arms, mood, tilt }),
  );
  // sit him so that the hem of his coat rests on the saddle
  const T = `translate(${sx} ${sy + 62})`;
  const h = horse({ rider: true });
  // keep his colours clean where he covers the horse
  const hole = orient(transformPath(solid(Z(thigh), boot, 'M-34 -72L34 -72L34 -58C14 -54 -14 -54 -34 -58Z'), T), false);
  h.washes = h.washes.map((w) => (w.rule === 'nonzero' ? { ...w, d: `${w.d}${hole}` } : w));
  return merge(h, place(rider, T));
}

// =============================================================================================
// THINGS AND PLACES
// =============================================================================================

/** A big silver moon of radius r at (x, y): left as paper, with a faint grey face and a pale glow. */
export function moon(x, y, r = 26) {
  const m = oval(x, y, r, r);
  return {
    lines: [m],
    fine: [`${oval(x - r * 0.32, y - r * 0.22, r * 0.16, r * 0.13)}${oval(x + r * 0.3, y + r * 0.3, r * 0.11, r * 0.09)}M${f(x + r * 0.15)} ${f(y - r * 0.5)}q${f(r * 0.12)} ${f(r * 0.06)} ${f(r * 0.2)} 0`],
    washes: [wash(PAL.ochre, 0.16, oval(x, y, r * 1.5, r * 1.5)), wash(PAL.grey, 0.18, m)],
    whites: [m],
  };
}

/** A soft night sky over the shape d, with round holes where moons are ([x, y, r]), and a few stars. */
export function night(d, holes = [], stars = []) {
  const cut = holes.map(([x, y, r]) => orient(oval(x, y, r * 1.5, r * 1.5), false)).join('');
  const sky = `${solid(d)}${cut}`;
  return {
    washes: [wash(PAL.slate, 0.2, sky, 'nonzero'), wash(PAL.sky, 0.2, sky, 'nonzero')],
    once: stars.map(([x, y, s = 4]) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}`),
  };
}

/** The campfire (base centre 0,0): three crossed logs and a tall flame, with a warm glow. */
export function campfire({ glow = true } = {}) {
  const logs = 'M-28 -2L22 -14L25 -7L-25 5ZM28 -2L-22 -14L-25 -7L25 5Z';
  const flame = 'M-16 -12C-24 -28 -12 -40 -12 -56C-6 -46 -2 -50 2 -70C8 -52 12 -54 16 -62C24 -44 24 -26 16 -12C8 -8 -8 -8 -16 -12Z';
  const core = 'M-7 -13C-11 -22 -5 -28 -3 -36C0 -30 3 -30 5 -36C9 -26 9 -18 6 -13Z';
  const out = {
    lines: [logs, flame],
    fine: [core, 'M-20 -3l6 -2M10 -8l8 -2'],
    washes: [wash(PAL.terracotta, 0.75, logs), wash(PAL.ink, 0.3, logs), wash(PAL.ochre, 0.92, flame), wash(PAL.red, 0.7, flame), wash(PAL.ochre, 0.9, core)],
    whites: [core],
  };
  if (glow) {
    out.washes.unshift(wash(PAL.ochre, 0.28, oval(0, -34, 52, 46)));
    out.fine.push(rays(0, -36, 40, 52, 9, 6, -10));
  }
  return out;
}

/** A hanging lantern (ring at 0,0), about 40 tall, glowing. */
export function lantern() {
  const body = 'M-9 10L9 10L11 32L-11 32Z';
  const top = 'M-11 10C-11 2 11 2 11 10Z';
  const base = 'M-13 32L13 32L13 37L-13 37Z';
  const flame = 'M0 14C-5 20 -4 27 0 28C4 27 5 20 0 14Z';
  return {
    lines: [body, top, base, 'M0 0L0 3', oval(0, -2, 3, 3)],
    fine: ['M-5 11L-6 31M5 11L6 31'],
    washes: [wash(PAL.ochre, 0.3, oval(0, 22, 26, 26)), wash(PAL.ochre, 0.9, body), wash(PAL.red, 0.75, `${top}${base}`), wash(PAL.ink, 0.3, `${top}${base}`)],
    whites: [flame],
    once: [rays(0, 22, 18, 26, 8, 3, 0)],
  };
}

/**
 * The wooden peg Kala Nag is tied to (base 0,0), about 34 tall, with its rope. pulled: pulled up and
 * lying on the ground, beside the hole it came out of, with the rope trailing away to the left.
 */
export function peg({ pulled = false } = {}) {
  const post = 'M-5 0L-6 -30C-6 -34 6 -34 6 -30L5 0C3 4 -3 4 -5 0Z';
  if (!pulled) {
    return {
      lines: [post],
      fine: ['M-5 -22q5 3 10 0M-5 -18q5 3 10 0', 'M-6 -20C-16 -22 -30 -16 -42 -8C-50 -4 -60 -4 -66 -6', 'M-3 -28l2 6'],
      washes: [wash(PAL.terracotta, 0.7, post), wash(PAL.ochre, 0.5, post)],
    };
  }
  const lying = transformPath(post, 'translate(4 -5) rotate(-96)');
  const hole = oval(40, 8, 9, 3);
  return {
    lines: [lying],
    fine: [hole, 'M22 -8q-3 3 0 6M26 -8q-3 3 0 6'],
    washes: [wash(PAL.terracotta, 0.7, lying), wash(PAL.ochre, 0.5, lying), wash(PAL.ink, 0.55, hole)],
  };
}

/** The scrubbing brush (handle end at 0,0), pointing along +x, about 40 long. */
export function brush() {
  const handle = 'M0 -3L24 -4L24 4L0 3C-3 2 -3 -2 0 -3Z';
  const head = 'M24 -9L40 -9L40 9L24 9Z';
  const bristles = 'M40 -7l6 0M40 -3l6 0M40 1l6 0M40 5l6 0';
  return { lines: [handle, head], fine: [bristles], washes: [wash(PAL.terracotta, 0.75, `${handle}${head}`), wash(PAL.ochre, 0.5, head)] };
}

/** A short wavy water stroke for each [x, y, length]. */
export const ripples = (list) => list.map(([x, y, l]) => `M${x} ${y}q${f(l / 4)} -2.5 ${f(l / 2)} 0q${f(l / 4)} 2.5 ${f(l / 2)} 0`).join('');

/** Water drops (little teardrops) at [x, y, size]. */
export function drops(list) {
  const d = list.map(([x, y, s = 3]) => `M${f(x)} ${f(y - s * 1.6)}C${f(x + s)} ${f(y - s * 0.2)} ${f(x + s)} ${f(y + s)} ${f(x)} ${f(y + s)}C${f(x - s)} ${f(y + s)} ${f(x - s)} ${f(y - s * 0.2)} ${f(x)} ${f(y - s * 1.6)}Z`).join('');
  return { fine: [d], washes: [wash(PAL.sky, 0.9, d)] };
}

/** Stamp marks: short curved strokes either side of a foot at (x, y), and a small puff of dust. */
export const stampMarks = (x, y, s = 1) =>
  `M${f(x - 22 * s)} ${f(y - 4 * s)}l${f(-10 * s)} ${f(-6 * s)}M${f(x - 24 * s)} ${f(y + 2 * s)}l${f(-12 * s)} 0M${f(x + 22 * s)} ${f(y - 4 * s)}l${f(10 * s)} ${f(-6 * s)}M${f(x + 24 * s)} ${f(y + 2 * s)}l${f(12 * s)} 0`;

/** Swaying marks: two curved strokes beside a shape (a motion hint), at (x, y), facing dir (±1). */
export const swayMarks = (x, y, dir = 1, s = 1) =>
  `M${f(x)} ${f(y)}q${f(dir * 6 * s)} ${f(10 * s)} 0 ${f(20 * s)}M${f(x + dir * 8 * s)} ${f(y + 4 * s)}q${f(dir * 5 * s)} ${f(7 * s)} 0 ${f(13 * s)}`;

/** Trumpeting marks: little fanned strokes out of a trunk tip at (x, y), towards angle a (deg). */
export function trumpet(x, y, a = -60, s = 1) {
  let d = '';
  for (const k of [-24, 0, 24]) {
    const r = ((a + k) * Math.PI) / 180;
    d += `M${f(x + Math.cos(r) * 10 * s)} ${f(y + Math.sin(r) * 10 * s)}L${f(x + Math.cos(r) * 24 * s)} ${f(y + Math.sin(r) * 24 * s)}`;
  }
  return d;
}

/** A simple round-topped tree (trunk foot at 0,0), about h tall. */
export function tree(h = 120, w = 60) {
  const trunkD = `M-5 0L-4 ${f(-h * 0.45)}L4 ${f(-h * 0.45)}L6 0Z`;
  const crown = `M${f(-w / 2)} ${f(-h * 0.5)}C${f(-w * 0.62)} ${f(-h * 0.8)} ${f(-w * 0.2)} ${-h} ${f(w * 0.05)} ${-h}C${f(w * 0.4)} ${-h} ${f(w * 0.66)} ${f(-h * 0.78)} ${f(w / 2)} ${f(-h * 0.5)}C${f(w * 0.36)} ${f(-h * 0.36)} ${f(-w * 0.34)} ${f(-h * 0.36)} ${f(-w / 2)} ${f(-h * 0.5)}Z`;
  return {
    lines: [crown, trunkD],
    fine: [hatch(-w * 0.2, -h * 0.55, w * 0.25, -h * 0.75, 4, 7, 120, 3)],
    washes: [wash(PAL.green, 0.55, crown), wash(PAL.slate, 0.15, crown), wash(PAL.terracotta, 0.55, trunkD)],
  };
}
