import { PAL, rays } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Hans in Luck: Hans, the lump of gold, the horse, the cow, the pig, the girl and her white goose,
// the well and Hans's mother's cottage, shared by the five pictures. Each is drawn once here and
// placed in each picture with a transform (place); flip with scale(-1 1). The build only draws files
// named <n>.mjs, so this file is not a picture. Standing characters have their feet at y = 0.

export { at, compose, dot, merge, oval, place };

const closed = (list) => list.map((d) => `${d}Z`).join('');

/** Little burst marks (a bump, a bonk, a splash of joy) around (cx, cy). */
export const burst = (cx, cy, r1, r2, n, seed = 3, offset = 0) => rays(cx, cy, r1, r2, n, seed, offset);

/** A jagged "bonk!" star (centre cx, cy, radii r1 inside and r2 outside, n points), as path data. */
export function bonk(cx, cy, r1, r2, n = 8, turn = 0) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = ((i / (n * 2)) * 360 + turn) * (Math.PI / 180);
    const r = i % 2 ? r1 : r2 * (i % 4 === 0 ? 1 : 0.8);
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`;
  }
  return `${d}Z`;
}

/** A small four-point sparkle (centre x, y, size s), as path data. */
export const sparkle = (x, y, s) =>
  `M${f(x)} ${f(y - s)}Q${f(x + s * 0.18)} ${f(y - s * 0.18)} ${f(x + s)} ${f(y)}Q${f(x + s * 0.18)} ${f(y + s * 0.18)} ${f(x)} ${f(y + s)}Q${f(x - s * 0.18)} ${f(y + s * 0.18)} ${f(x - s)} ${f(y)}Q${f(x - s * 0.18)} ${f(y - s * 0.18)} ${f(x)} ${f(y - s)}Z`;

/** Golden sparkles at [x, y, size] points: ink outline and an ochre wash. */
export function sparkles(list) {
  const d = list.map(([x, y, s]) => sparkle(x, y, s)).join('');
  return { fine: [d], washes: [{ c: PAL.ochre, o: 0.95, d }] };
}

/** A hand-drawn spiral (dizzy eye) centred on (x, y), radius r. */
const spiral = (x, y, r) =>
  `M${f(x)} ${f(y)}c${f(r * 0.4)} ${f(-r * 0.3)} ${f(r * 0.7)} ${f(r * 0.3)} ${f(r * 0.2)} ${f(r * 0.6)}c${f(-r * 0.7)} ${f(r * 0.4)} ${f(-r * 1.2)} ${f(-r * 0.3)} ${f(-r * 0.8)} ${f(-r * 0.9)}c${f(r * 0.4)} ${f(-r * 0.7)} ${f(r * 1.6)} ${f(-r * 0.6)} ${f(r * 1.6)} ${f(r * 0.4)}`;

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy' (open eyes, big smile), 'laugh'
 * (eyes squeezed shut, mouth wide open), 'wow' (eyes wide, mouth a small "o"), 'dizzy' (spiral eyes,
 * a wobbly mouth), 'cross' (eyebrows down, a small frown).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 9} ${w} ${my + 9} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(`M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`, mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'dizzy') {
    fine.push(spiral(-ex, ey, 2.6), spiral(ex, ey, 2.6), `M-4 ${my + 1}q1.4 -2 2.7 0q1.4 2 2.7 0q1.4 -2 2.7 0`);
  } else {
    const rr = mood === 'wow' ? r + 0.5 : r;
    fills.push(dot(-ex, ey, rr), dot(ex, ey, rr));
    glints.push(dot(-ex - 0.5, ey - 0.6, 0.55), dot(ex - 0.5, ey - 0.6, 0.55));
    if (mood === 'wow') {
      fills.push(oval(0, my + 1.5, 2.4, 3));
      fine.push(`M${-ex - 3} ${ey - 5.5}q3 -2.5 6 0M${ex - 3} ${ey - 5.5}q3 -2.5 6 0`);
    } else if (mood === 'cross') {
      fine.push(`M${-ex - 3} ${ey - 5}L${-ex + 3} ${ey - 3}M${ex + 3} ${ey - 5}L${ex - 3} ${ey - 3}`, `M-4 ${my + 2}q4 -3 8 0`);
    } else fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.55, hand = 4.4) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** The angle (degrees) of the last segment of a limb, for turning a boot or hoof along it. */
const endAngle = (pts) => {
  const [x1, y1] = pts[pts.length - 1];
  const [x0, y0] = pts[pts.length - 2];
  return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
};

// =============================================================================================
// HANS (feet at 0,0, facing us), about 134 tall to the top of his cap: a cheerful young man with
// ginger curls, freckles and a wide grin, a round red cap with a little peak and a button on top, a
// white shirt with the sleeves rolled up, a green waistcoat, a red neckerchief, slate trousers and
// brown boots. Head at H_HEAD; arms are two limb centrelines from the shoulders (±12,-90), legs two
// from the hips (±7,-46). cap: false leaves his cap off (it is drawn alone with hansCap()).
// =============================================================================================
export const H_HEAD = [0, -108];
const hFace = oval(0, 0, 13, 14);
const hCurls =
  'M-13 -6C-18 -6 -19 -1 -16 1C-19 3 -18 8 -14 7M13 -6C18 -6 19 -1 16 1C19 3 18 8 14 7';
const hCurlsWash = 'M-12 -7C-18 -7 -20 -1 -16 1C-20 3 -18 9 -13 7ZM12 -7C18 -7 20 -1 16 1C20 3 18 9 13 7Z';
const hFringe = 'M-11 -9C-8 -5 -5 -9 -2 -6C1 -9 4 -5 7 -8C9 -5 11 -6 12 -8';
const hFringeWash = 'M-12 -10C-8 -5 -5 -9 -2 -6C1 -9 4 -5 7 -8C9 -5 11 -6 13 -9L12 -12L-12 -12Z';
const hCapCrown = 'M-15 -8C-18 -20 -8 -27 2 -27C13 -27 19 -19 16 -8C6 -11 -5 -11 -15 -8Z';
const hCapPeak = 'M5 -10C11 -12 19 -11 23 -7C18 -5 10 -6 5 -7Z';
const hCapButton = dot(1, -28, 2.2);
const hFreckles = `${dot(-8, 4, 0.5)}${dot(-6, 6, 0.5)}${dot(-9.5, 6.5, 0.5)}${dot(8, 4, 0.5)}${dot(6, 6, 0.5)}${dot(9.5, 6.5, 0.5)}`;

/** Hans's red cap (as worn: the middle of its band at 0,0, i.e. the head's (0,-9)). */
export function hansCap() {
  const t = 'translate(0 9)';
  return place(
    {
      lines: [hCapCrown, hCapPeak],
      fine: [hCapButton, 'M-14 -10C-5 -13 6 -13 15 -10'],
      washes: [{ c: PAL.red, o: 0.8, d: hCapCrown + hCapPeak + hCapButton }],
    },
    t,
  );
}

export function hansHead({ mood = 'happy', cap = true } = {}) {
  const m = faceMarks({ mood, ex: 5, ey: 0, my: 6, r: 1.9, w: 5.5 });
  const head = {
    lines: [hFace, hCurls],
    fine: [hFringe, 'M0 1c2 1.5 2 3.4 -0.5 3.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: hFace },
      { c: PAL.terracotta, o: 0.85, d: hCurlsWash + hFringeWash },
      { c: PAL.rose, o: 0.65, d: dot(-8.5, 5.5, 2.6) + dot(8.5, 5.5, 2.6) },
      ...m.washes,
    ],
    fills: [...m.fills, hFreckles],
    glints: m.glints,
  };
  return cap ? merge(head, place(hansCap(), 'translate(0 -9)')) : head;
}

export const H_ARMS = {
  down: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [19, -74, 7], [21, -58, 7]],
  ],
  // our left arm swinging as he walks; our right arm up, holding the lump of gold on his shoulder
  carry: [
    [[-12, -90, 8], [-22, -76, 7], [-28, -62, 7]],
    [[12, -90, 8], [26, -80, 7], [36, -94, 7]],
  ],
  // our right arm held out in front, offering what he holds; our left arm down
  offer: [
    [[-12, -90, 8], [-19, -74, 7], [-21, -58, 7]],
    [[12, -90, 8], [26, -78, 7], [44, -76, 7]],
  ],
  // both arms flung up and out (tumbling, dancing)
  up: [
    [[-12, -92, 8], [-26, -104, 7], [-34, -122, 7]],
    [[12, -92, 8], [26, -104, 7], [34, -122, 7]],
  ],
  // flailing: one arm up, one out (knocked over)
  flail: [
    [[-12, -92, 8], [-28, -98, 7], [-40, -112, 7]],
    [[12, -92, 8], [28, -100, 7], [36, -116, 7]],
  ],
};
export const H_LEGS = {
  stand: [
    [[-7, -46, 10.5], [-9, -24, 9.5], [-10, -6, 8.5]],
    [[7, -46, 10.5], [9, -24, 9.5], [10, -6, 8.5]],
  ],
  walk: [
    [[-7, -46, 10.5], [-12, -24, 9.5], [-18, -6, 8.5]],
    [[7, -46, 10.5], [12, -24, 9.5], [16, -6, 8.5]],
  ],
  // legs kicking up in a V (upside down in the ditch, or tipped over on his back)
  kick: [
    [[-7, -46, 10.5], [-18, -26, 9.5], [-24, -8, 8.5]],
    [[7, -46, 10.5], [20, -28, 9.5], [30, -14, 8.5]],
  ],
  // sitting on the ground: knees up and apart, feet in front
  sit: [
    [[-7, -46, 10.5], [-22, -50, 9.5], [-28, -32, 8.5]],
    [[7, -46, 10.5], [22, -50, 9.5], [28, -32, 8.5]],
  ],
  // dancing: our left leg kicked up and out at the knee, our right leg standing
  dance: [
    [[-7, -46, 10.5], [-26, -40, 9.5], [-30, -22, 8.5]],
    [[7, -46, 10.5], [9, -24, 9.5], [9, -6, 8.5]],
  ],
};
const hShirt = 'M-12 -93C-15 -80 -16 -64 -15 -48L15 -48C16 -64 15 -80 12 -93C4 -96 -4 -96 -12 -93Z';
const hVestL = 'M-12 -93C-15 -80 -16 -64 -15 -48L-3 -48L-3 -84Z';
const hVestR = 'M12 -93C15 -80 16 -64 15 -48L3 -48L3 -84Z';
const hScarf = 'M-7 -94C-3 -91 3 -91 7 -94L2 -86L0 -80L-2 -86Z';
const hHips = 'M-15 -50L15 -50L16 -38L-16 -38Z';
// A boot along the leg's end, the leg running down (+y) into it and the toe to +x.
const hBoot = 'M-4.5 -3L-5 5C-1 7 7 7 10 5C11 1 7 -1 4.5 -2Z';

export function hans({ mood = 'happy', tilt = 0, arms = H_ARMS.down, legs = H_LEGS.stand, cap = true, toes = [-1, 1] } = {}) {
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const b = place({ lines: [hBoot] }, `translate(${x} ${y}) rotate(${endAngle(l) - 90}) scale(${toes[i]} 1)`).lines[0];
    return { lines: [d, b], washes: [{ c: PAL.slate, o: 0.7, d: `${d}Z` }, { c: PAL.terracotta, o: 0.8, d: b }, { c: PAL.ink, o: 0.3, d: b }] };
  });
  const body = {
    lines: [hShirt, hHips],
    fine: [hVestL, hVestR, hScarf, dot(-7, -70, 1.1), dot(-7, -60, 1.1), 'M-14 -42l3 0M11 -42l3 0'],
    washes: [
      { c: PAL.grey, o: 0.15, d: hShirt },
      { c: PAL.green, o: 0.85, d: hVestL + hVestR },
      { c: PAL.red, o: 0.8, d: hScarf },
      { c: PAL.slate, o: 0.7, d: hHips },
    ],
  };
  const armParts = arms.map((a) => arm(a, PAL.grey, 0.18));
  const head = place(hansHead({ mood, cap }), `translate(${H_HEAD[0]} ${H_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, body, ...armParts, head);
}

// =============================================================================================
// THE LUMP OF GOLD (centre 0,0), about as big as Hans's head: a knobbly golden lump, partly wrapped
// in a slate-blue cloth knotted on top, with a shine on it.
// =============================================================================================
const gLump = 'M-17 0C-19 -11 -11 -19 -3 -18C3 -22 12 -18 15 -11C20 -7 20 3 16 8C10 15 -6 16 -12 11C-17 8 -18 4 -17 0Z';
const gCloth = 'M-17 3C-10 8 0 10 8 8C12 7 15 5 18 3C18 8 15 12 10 13C2 16 -6 16 -11 12C-15 9 -17 6 -17 3Z';
const gGold = 'M-17 0C-19 -11 -11 -19 -3 -18C3 -22 12 -18 15 -11C20 -7 20 0 18 3C15 5 12 7 8 8C0 10 -10 8 -17 3Z';
const gKnot = 'M15 6C19 2 24 2 26 5C23 7 20 8 17 8ZM16 9C20 10 23 14 22 18C19 16 17 13 15 11Z';
const gShine = 'M-11 -10C-8 -15 -2 -16 2 -15C-2 -13 -6 -10 -8 -6Z';
export function goldLump() {
  return {
    lines: [gLump, gCloth],
    fine: [gKnot, 'M-6 -6l4 3M5 -13l1 4M10 -4l4 -1', 'M-12 8C-6 12 2 13 10 10'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: gGold },
      { c: PAL.terracotta, o: 0.3, d: 'M-17 0C-12 5 -2 6 6 3C12 1 16 -3 18 -8C20 -3 20 1 18 3C12 7 0 10 -17 3Z' },
      { c: PAL.sky, o: 0.95, d: gCloth + gKnot },
    ],
    whites: [gShine],
  };
}

// =============================================================================================
// THE HORSE (hooves on y = 0), galloping to the right: a big brown horse with a dark mane and tail,
// a white blaze and a red saddle with a dangling stirrup. About 200 tall and 230 long.
// =============================================================================================
export function horse() {
  const body = 'M-66 -118C-68 -136 -50 -144 -20 -142C10 -140 30 -144 46 -138C64 -128 66 -106 58 -94C48 -84 20 -86 -6 -86C-34 -86 -56 -86 -64 -98C-68 -104 -68 -112 -66 -118';
  const neck = 'M34 -140C46 -158 58 -172 72 -180M90 -150C80 -138 70 -120 62 -100';
  const head = 'M70 -180C74 -192 90 -194 100 -184C108 -174 118 -162 124 -152C127 -144 121 -137 112 -138C102 -140 94 -144 87 -149C80 -154 70 -166 70 -180Z';
  const ear = 'M76 -188L72 -204L86 -192';
  const blaze = 'M96 -184C102 -176 110 -164 116 -150C118 -146 114 -145 112 -148C106 -160 100 -172 94 -182Z';
  const mane = 'M76 -190C62 -186 50 -172 42 -156C38 -148 34 -142 30 -138C38 -138 42 -146 46 -150C48 -144 54 -150 56 -158C60 -154 63 -160 64 -168C68 -166 70 -174 72 -180C76 -180 80 -184 82 -190Z';
  const tail = 'M-62 -126C-80 -136 -100 -132 -116 -118C-108 -122 -100 -122 -96 -118C-108 -108 -114 -98 -116 -88C-102 -96 -88 -110 -64 -114Z';
  const legs = [
    limb([[44, -94, 19], [66, -72, 15], [88, -62, 13], [96, -50, 12]]),
    limb([[32, -92, 19], [42, -58, 15], [40, -28, 13], [46, -12, 12]]),
    limb([[-46, -96, 21], [-66, -68, 16], [-86, -46, 13], [-100, -34, 12]]),
    limb([[-36, -94, 21], [-44, -58, 16], [-40, -24, 13], [-34, -10, 12]]),
  ];
  const hooves = `${oval(100, -44, 7, 8)}${oval(48, -4, 8, 6)}${oval(-104, -30, 8, 7)}${oval(-32, -3, 8, 6)}`;
  const saddle = 'M-30 -140C-26 -152 14 -152 20 -140C22 -132 12 -128 -6 -128C-22 -128 -32 -132 -30 -140Z';
  const strap = 'M-6 -128L-6 -110M-10 -110L-2 -110L-3 -104L-9 -104Z';
  const reins = 'M30 -138C50 -150 80 -150 104 -150';
  const coat = `${body}Z${head}M34 -140C46 -158 58 -172 72 -180L90 -150C80 -138 70 -120 62 -100Z${closed(legs)}`;
  return {
    lines: [tail, ...legs, body, neck, head, ear, mane, saddle],
    fine: [blaze, hooves, strap, reins, 'M108 -142q6 1 10 -3', 'M-50 -100q16 10 40 10', 'M-90 -124q8 -2 14 2M-104 -108q8 -8 18 -10'],
    washes: [
      { c: PAL.terracotta, o: 0.78, d: coat },
      { c: PAL.ink, o: 0.16, d: coat },
      { c: PAL.ink, o: 0.55, d: `${mane}${tail}` },
      { c: PAL.slate, o: 0.6, d: `${mane}${tail}` },
      { c: PAL.ink, o: 0.4, d: `${ear}Z` },
      { c: PAL.slate, o: 0.9, d: hooves },
      { c: PAL.red, o: 0.85, d: saddle },
    ],
    whites: [blaze],
    fills: [dot(90, -174, 2.8), oval(118, -147, 1.4, 2)],
    glints: [dot(89.2, -175, 0.9)],
  };
}

// =============================================================================================
// THE COW (hooves on y = 0), facing right: a white cow with big brown patches, a pink muzzle,
// little horns and a long tufted tail, about 110 tall and 190 long. kick: her back leg kicks out
// behind her (to the left), her ears back and her eyebrow down, cross; otherwise she stands calmly.
// =============================================================================================
export const COW_KICK_HOOF = [-104, -66];
export function cow({ kick = false } = {}) {
  const body = 'M-58 -78C-62 -96 -48 -104 -20 -102C10 -100 34 -104 50 -96C62 -90 64 -70 58 -58C50 -46 30 -46 0 -46C-26 -46 -48 -46 -56 -56C-60 -62 -60 -70 -58 -78Z';
  const head = 'M54 -104C56 -114 68 -118 78 -114C86 -110 90 -100 92 -90C94 -82 92 -74 84 -72C74 -70 64 -76 58 -84C54 -90 53 -98 54 -104Z';
  const muzzle = 'M80 -92C90 -95 97 -88 96 -80C95 -73 87 -70 80 -72C76 -77 76 -88 80 -92Z';
  const horns = [limb([[64, -112, 5], [64, -122, 4], [70, -128, 2.5]]), limb([[74, -114, 5], [78, -123, 4], [85, -125, 2.5]])];
  const ear = kick ? 'M58 -106C50 -116 40 -118 38 -112C44 -108 52 -104 58 -102Z' : 'M58 -104C48 -110 40 -106 42 -99C48 -98 54 -100 58 -102Z';
  const hind = kick
    ? [[-46, -62, 17], [-70, -58, 14], [-98, -64, 12]]
    : [[-42, -58, 17], [-44, -32, 14], [-44, -8, 12]];
  const legPts = [
    [[40, -56, 16], [42, -30, 13], [42, -8, 12]],
    [[24, -54, 16], [22, -30, 13], [22, -8, 12]],
    hind,
    [[-30, -54, 17], [-28, -30, 14], [-28, -8, 12]],
  ];
  const legs = legPts.map((p) => limb(p));
  const hooves = legPts.map((p) => {
    const [x, y] = p[p.length - 1];
    const a = endAngle(p) - 90;
    return place({ lines: [oval(0, 3, 7, 5)] }, `translate(${x} ${y}) rotate(${a})`).lines[0];
  });
  const udder = 'M-26 -48C-27 -38 -12 -37 -10 -48';
  const tail = kick ? 'M-58 -88C-70 -100 -74 -116 -84 -124' : 'M-58 -86C-66 -80 -68 -66 -70 -54';
  const tuft = kick ? 'M-84 -124C-90 -132 -98 -136 -104 -132C-99 -130 -97 -128 -96 -125C-101 -125 -106 -120 -106 -114C-99 -117 -92 -118 -83 -120Z' : 'M-70 -54C-76 -50 -74 -42 -70 -40C-66 -42 -64 -48 -68 -54Z';
  const spots =
    'M-40 -92C-30 -98 -18 -94 -20 -84C-22 -74 -36 -76 -42 -82C-44 -86 -43 -90 -40 -92ZM10 -97C20 -100 32 -96 30 -86C26 -80 14 -82 10 -88C8 -92 8 -95 10 -97ZM-6 -66C2 -72 14 -68 12 -60C8 -54 -2 -56 -6 -62ZM66 -110C72 -114 80 -112 82 -106C78 -102 70 -102 66 -106Z';
  const fine = [spots, 'M86 -76q4 2 8 -1', 'M66 -116q4 -6 10 -4', 'M-50 -60q10 6 24 6'];
  if (kick) fine.push('M64 -104L76 -99', 'M100 -88l8 -3M101 -82l8 0');
  return {
    lines: [...legs, body, udder, ear, head, muzzle, ...horns, tail, tuft, ...hooves],
    fine,
    washes: [
      { c: PAL.grey, o: 0.2, d: `${body}${closed(legs)}${head}` },
      { c: PAL.terracotta, o: 0.85, d: spots },
      { c: PAL.ink, o: 0.2, d: spots },
      { c: PAL.rose, o: 0.85, d: `${muzzle}${udder}Z` },
      { c: PAL.rose, o: 0.6, d: ear },
      { c: PAL.ochre, o: 0.7, d: closed(horns) },
      { c: PAL.slate, o: 0.9, d: hooves.join('') },
      { c: PAL.terracotta, o: 0.85, d: tuft },
    ],
    fills: [dot(71, -99, 2.6), oval(87, -84, 1.4, 2), oval(93, -83, 1.2, 1.8)],
    glints: [dot(70.3, -99.8, 0.8)],
  };
}

// =============================================================================================
// THE PIG (trotters on y = 0), side on, facing right: a fat pink pig with a round snout, a floppy
// ear, a curly tail and a string tied round his neck (the knot at PIG_COLLAR). About 56 tall, 84 long.
// =============================================================================================
export const PIG_COLLAR = [22, -34];
export function pig() {
  const body = 'M-30 -30C-34 -46 -20 -56 0 -56C16 -56 26 -52 32 -44C40 -42 46 -38 47 -32C48 -26 44 -22 38 -22C34 -14 22 -10 4 -10C-14 -10 -28 -16 -30 -30Z';
  const snout = oval(46, -32, 4, 6);
  const ear = 'M22 -52C24 -60 30 -62 34 -60C34 -54 30 -48 26 -46Z';
  const legs = 'M-20 -14L-20 0L-12 0L-12 -12M-6 -11L-6 0L2 0L2 -11M14 -12L14 0L22 0L22 -14M26 -16L28 0L36 0L34 -18';
  const legFill = 'M-20 -14L-20 0L-12 0L-12 -12ZM-6 -11L-6 0L2 0L2 -11ZM14 -12L14 0L22 0L22 -14ZM26 -16L28 0L36 0L34 -18Z';
  const tail = 'M-30 -34c-6 -2 -10 2 -7 6c3 3 7 0 5 -3c-2 -2 -7 -1 -8 3';
  const collar = 'M22 -52C26 -44 26 -30 22 -18';
  return {
    lines: [body, ear, legs, tail],
    fine: [snout, dot(45, -34, 0.9), dot(47.5, -30, 0.9), 'M38 -26q3 2 6 0', collar, 'M-24 -24q6 6 14 8'],
    washes: [
      { c: PAL.rose, o: 0.85, d: body + legFill },
      { c: PAL.rose, o: 0.9, d: ear + snout },
      { c: PAL.red, o: 0.25, d: ear },
      { c: PAL.ink, o: 0.4, d: 'M-20 -3L-12 -3L-12 0L-20 0ZM-6 -3L2 -3L2 0L-6 0ZM14 -3L22 -3L22 0L14 0ZM28 -3L36 -3L36 0L28 0Z' },
    ],
    fills: [dot(36, -42, 2)],
    glints: [dot(35.4, -42.6, 0.6)],
  };
}

// =============================================================================================
// THE WHITE GOOSE (the middle of her tummy at 0,0), held up, facing right: a plump white body with
// a little tail flicked up behind, a folded wing, a long neck and an orange beak. About 90 long and
// 80 tall. honk: her beak open.
// =============================================================================================
const sBack = 'M-34 2C-40 -6 -42 -14 -40 -20C-44 -24 -47 -30 -48 -34C-40 -34 -32 -34 -26 -32C-14 -38 0 -38 12 -33';
const sBelly = 'M-34 2C-24 10 10 12 29 0C32 -2 34 -1 35 -4';
const sBreast = 'M34 -24C37 -18 37 -10 35 -4';
const sNeckFront = 'M34 -26C40 -40 38 -52 32 -60C28 -66 30 -72 32.6 -76';
const sNeckBack = 'M12 -33C20 -44 20 -54 16 -62C13 -68 15 -74 19.5 -77.2';
const sFill = `${sBack}L34 -26C37 -18 37 -10 35 -4C34 -1 32 -2 29 0C10 12 -24 10 -34 2Z${sNeckFront}L19.5 -77.2C15 -74 13 -68 16 -62C20 -54 20 -44 12 -33Z`;
const sWing = 'M24 -18C14 -30 -10 -32 -26 -22C-32 -18 -36 -15 -42 -15C-34 -10 -26 -8 -16 -8C-2 -8 14 -10 24 -18Z';
const sFeathers = 'M-34 -14l8 -1M-26 -12l9 -1M-16 -12q8 -2 14 -6M-4 -12q8 -2 14 -6M-44 -30l6 2';
const gTop = 'M8 -4C6 -10 -2 -11 -7 -7C-10 -4 -10 1 -8 4';
const gHeadFill = 'M8 -4C6 -10 -2 -11 -7 -7C-11 -3 -10 4 -5 7C0 9 6 7 8 3Z';
function gooseHead({ honk = false } = {}) {
  const beak = honk ? 'M7 -4C13 -8 19 -10 24 -10C20 -6 14 -3 8 -1ZM8 2C14 3 19 6 23 9C18 9 12 7 7 4Z' : 'M7 -4C12 -5 18 -3 22 0C18 2 12 3 7 3Z';
  const knob = oval(8, -3.5, 2.6, 2.4);
  return {
    lines: [gTop, 'M8 3C7 5 6 6 5 6.5', beak],
    fine: [knob],
    washes: [{ c: PAL.terracotta, o: 0.9, d: beak }, { c: PAL.ochre, o: 0.9, d: beak }, { c: PAL.terracotta, o: 0.9, d: knob }],
    whites: [gHeadFill],
    fills: [dot(0, -2, 1.8)],
    glints: [dot(-0.5, -2.6, 0.5)],
  };
}
export function goose({ honk = false } = {}) {
  return merge(
    {
      lines: [sBack, sBelly, sBreast, sNeckFront, sNeckBack, sWing],
      fine: [sFeathers],
      washes: [{ c: PAL.grey, o: 0.22, d: sFill }, { c: PAL.sky, o: 0.15, d: sFill }, { c: PAL.grey, o: 0.35, d: sWing }],
    },
    place(gooseHead({ honk }), 'translate(27 -82) rotate(-6)'),
  );
}

// =============================================================================================
// THE GIRL (feet at 0,0, facing us), about 116 tall: ochre hair in two plaits with red ribbons, a
// rose dress under a white apron, a green kerchief tied on her head. Head at GIRL_HEAD; shoulders at
// (±9, -80).
// =============================================================================================
export const GIRL_HEAD = [0, -96];
const gFace = oval(0, 0, 12, 13);
const gHair = 'M-13 2C-16 -11 -8 -19 0 -19C8 -19 16 -11 13 2C11 -5 7 -9 1 -8C-4 -11 -10 -6 -13 2Z';
const gKerchief = 'M-14 -4C-16 -16 -8 -22 0 -22C8 -22 16 -16 14 -4C10 -12 -10 -12 -14 -4Z';
const gPlaitL = 'M-12 -4C-19 1 -22 10 -21 20C-20 23 -17 23 -17 20C-17 13 -16 7 -12 3';
const gPlaitR = 'M12 -4C19 1 22 10 21 20C20 23 17 23 17 20C17 13 16 7 12 3';
const gBraid = 'M-19 6l3 2M-21 11l4 2M-21 16l4 1M19 6l-3 2M21 11l-4 2M21 16l-4 1';
const gRibbons = 'M-21 21L-24 26L-19 24L-16 27L-16 21ZM21 21L24 26L19 24L16 27L16 21Z';
const gDress = 'M-9 -84C-12 -76 -12 -68 -11 -62C-17 -46 -24 -26 -27 -7C-10 -3 10 -3 27 -7C24 -26 17 -46 11 -62C12 -68 12 -76 9 -84C3 -87 -3 -87 -9 -84Z';
const gApron = 'M-10 -60C-13 -44 -16 -26 -16 -11C-5 -8 5 -8 16 -11C16 -26 13 -44 10 -60C3 -58 -3 -58 -10 -60Z';
export const GIRL_ARMS = {
  down: [
    [[-9, -80, 6.5], [-15, -68, 6], [-18, -56, 5.5]],
    [[9, -80, 6.5], [15, -68, 6], [18, -56, 5.5]],
  ],
  // both arms held out to our left, handing over what she carries
  give: [
    [[-9, -80, 6.5], [-24, -72, 6], [-40, -74, 5.5]],
    [[9, -80, 6.5], [0, -66, 6], [-22, -60, 5.5]],
  ],
};
export function girl({ mood = 'happy', arms = GIRL_ARMS.down, tilt = 0, front = null } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 0, my: 4.5, r: 1.7, w: 4.5 });
  const head = place(
    {
      lines: [gFace, gHair, gPlaitL, gPlaitR, gKerchief],
      fine: [gBraid, gRibbons, ...m.fine],
      washes: [
        { c: PAL.rose, o: 0.28, d: gFace },
        { c: PAL.ochre, o: 0.8, d: `${gHair}${gPlaitL}Z${gPlaitR}Z` },
        { c: PAL.green, o: 0.85, d: gKerchief },
        { c: PAL.red, o: 0.85, d: gRibbons },
        { c: PAL.rose, o: 0.6, d: dot(-8, 5.5, 2.2) + dot(8, 5.5, 2.2) },
        ...m.washes,
      ],
      fills: m.fills,
      glints: m.glints,
    },
    `translate(${GIRL_HEAD[0]} ${GIRL_HEAD[1]}) rotate(${tilt})`,
  );
  const shoes = 'M-6 -2C-12 -2 -13 2 -10 2L-3 2L-3 -2ZM6 -2C12 -2 13 2 10 2L3 2L3 -2Z';
  const body = {
    lines: [gDress, shoes],
    fine: [gApron, 'M-6 -5L-6 -1M6 -5L6 -1', 'M-10 -60C-14 -62 -16 -60 -15 -57M10 -60C14 -62 16 -60 15 -57'],
    washes: [
      { c: PAL.rose, o: 0.8, d: gDress },
      { c: PAL.ink, o: 0.6, d: shoes },
    ],
    whites: [gApron],
  };
  const armParts = arms.map((a) => arm(a, PAL.rose, 0.8, 3.4));
  // front: a part (the goose) held in front of her body, between her far and near arms
  return merge(body, armParts[0], front ?? {}, armParts[1], head);
}

// =============================================================================================
// THE WELL (the middle of its front bottom at 0,0), about 128 tall to the roof top: a low round
// wall of grey stones, two wooden posts, a little terracotta roof, a crank and a bucket on a rope
// (roof: false leaves out the posts, roof and bucket). The water's surface is at WELL_WATER.
// =============================================================================================
export const WELL_WATER = [0, -38];
const wWall = 'M-36 -38L-36 -2C-22 5 22 5 36 -2L36 -38';
const wRim = oval(0, -38, 36, 9);
const wWater = oval(0, -38, 30, 6);
const wStones =
  'M-36 -26C-22 -20 22 -20 36 -26M-36 -14C-22 -8 22 -8 36 -14M-22 -33L-22 -21M2 -29L2 -19M24 -32L24 -21M-30 -20L-30 -10M-10 -19L-10 -8M14 -19L14 -9M30 -16L30 -6M-24 -8L-24 1M0 -6L0 3M22 -7L22 1';
const wPosts = 'M-30 -40L-30 -104M-24 -42L-24 -104M30 -40L30 -104M24 -42L24 -104';
const wRoof = 'M-46 -100L0 -128L46 -100C30 -97 -30 -97 -46 -100Z';
const wBar = 'M-24 -86L34 -86';
const wCrank = 'M34 -86L42 -86L42 -76L48 -76';
const wRope = 'M-12 -86L-12 -66';
const wBucket = 'M-19 -66L-5 -66L-7 -54L-17 -54Z';
export function well({ roof = true } = {}) {
  const base = {
    lines: [wWall, wRim],
    fine: [wStones],
    washes: [
      { c: PAL.grey, o: 0.6, d: `${wWall}C22 -47 -22 -47 -36 -38Z` },
      { c: PAL.slate, o: 0.75, d: wWater },
    ],
  };
  if (!roof) return base;
  return merge(base, {
    lines: [wPosts, wRoof],
    fine: [wBar, wCrank, wRope, wBucket, 'M-30 -96l-6 -4M30 -96l6 -4', 'M-20 -108l40 0M-10 -116l20 0'],
    washes: [
      { c: PAL.ochre, o: 0.7, d: 'M-30 -40L-30 -104L-24 -104L-24 -42ZM30 -40L30 -104L24 -104L24 -42Z' },
      { c: PAL.terracotta, o: 0.8, d: wRoof },
      { c: PAL.ochre, o: 0.6, d: wBucket },
    ],
  });
}

/** A big splash of water rising out of the well (its foot on the water at 0,0), about 60 tall. */
export function splash() {
  const sheet =
    'M-28 0C-32 -12 -38 -22 -46 -28C-48 -31 -45 -33 -42 -31C-32 -26 -26 -18 -22 -10C-24 -24 -22 -38 -14 -48C-12 -50 -9 -49 -10 -46C-12 -36 -10 -24 -6 -14C-6 -30 -2 -46 4 -56C6 -58 9 -57 8 -54C6 -42 6 -28 6 -14C10 -26 16 -36 26 -42C28 -43 30 -41 29 -39C24 -30 20 -18 18 -8C24 -14 32 -18 42 -20C45 -20 46 -17 43 -16C36 -12 32 -6 30 0Z';
  const drops = [
    oval(-48, -46, 3, 4.5),
    oval(-30, -64, 2.6, 4),
    oval(-6, -76, 3, 4.5),
    oval(18, -70, 2.6, 4),
    oval(40, -56, 3, 4.5),
    oval(-58, -26, 2.4, 3.4),
    oval(56, -32, 2.4, 3.4),
    oval(-16, -88, 2, 3),
    oval(32, -82, 2, 3),
  ].join('');
  return {
    lines: [sheet],
    fine: [drops, 'M-50 -60q-4 -6 -2 -12M50 -66q4 -6 2 -12M-4 -96q0 -6 3 -10'],
    washes: [{ c: PAL.sky, o: 0.75, d: sheet + drops }],
    whites: ['M-12 -38C-10 -30 -9 -22 -8 -14C-10 -22 -12 -30 -12 -38ZM4 -46C4 -36 3 -26 2 -16C2 -26 2 -36 4 -46Z'],
  };
}

/** The grindstone (centre 0,0): a round grey stone wheel with a wooden axle through the middle. */
export function grindstone() {
  const wheel = oval(0, 0, 16, 16);
  const hole = oval(0, 0, 3.5, 3.5);
  return {
    lines: [wheel],
    fine: [hole, oval(0, 0, 11, 11), 'M-8 -10l3 2M6 7l3 2M9 -6l2 3'],
    washes: [{ c: PAL.grey, o: 0.85, d: wheel }, { c: PAL.slate, o: 0.3, d: wheel }, { c: PAL.ochre, o: 0.9, d: hole }],
  };
}

// =============================================================================================
// THE COTTAGE (the middle of its bottom at 0,0), about 60 wide and 64 tall to the chimney top:
// cream walls, a terracotta roof, a red door, a little window and a curl of smoke.
// =============================================================================================
export function cottage() {
  const walls = 'M-26 -30L-26 0L26 0L26 -30';
  const roof = 'M-32 -28L0 -52L32 -28Z';
  const chimney = 'M14 -42L14 -56L22 -56L22 -36';
  const door = 'M-6 0L-6 -16C-6 -21 6 -21 6 -16L6 0';
  const window = 'M12 -20L22 -20L22 -10L12 -10ZM17 -20L17 -10M12 -15L22 -15';
  const smoke = 'M18 -60C12 -66 22 -70 16 -76C12 -80 18 -86 14 -90';
  return {
    lines: [walls, roof, chimney, door],
    fine: [window, smoke, 'M-20 -18l0 6M-16 -18l0 6M-22 -18L-14 -18L-14 -10L-22 -10Z'],
    washes: [
      { c: PAL.ochre, o: 0.35, d: `${walls}Z` },
      { c: PAL.terracotta, o: 0.85, d: roof + 'M14 -42L14 -56L22 -56L22 -36Z' },
      { c: PAL.red, o: 0.8, d: `${door}Z` },
      { c: PAL.sky, o: 0.7, d: 'M12 -20L22 -20L22 -10L12 -10ZM-22 -18L-14 -18L-14 -10L-22 -10Z' },
      { c: PAL.grey, o: 0.35, d: 'M18 -60C12 -66 22 -70 16 -76C12 -80 18 -86 14 -90L18 -90C22 -86 16 -80 20 -76C26 -70 16 -66 22 -60Z' },
    ],
  };
}
