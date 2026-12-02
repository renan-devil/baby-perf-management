import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Hansel and Gretel: Hansel, Gretel, the old woman (a comical, short-sighted witch), their mother
// and father, the snow-white bird, the little birds, the white duck, the owl and the pearls, drawn
// once here and placed in each picture with a transform (place); flip with scale(-1 1). The build
// only draws files named <n>.mjs, so this file is not a picture. Standing characters have their
// feet at y = 0 and look at us.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** An arm (limb along pts) in a sleeve of colour c, with a round hand of radius r. */
function arm(pts, c, o, r, hand = PAL.rose) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: hand, o: 0.6, d: h }] };
}

/**
 * A leg (limb along pts) in trousers (or bare, for a girl), with a shoe at the foot pointing to dir
 * (-1 left, 1 right, 0 tiptoe: the shoe seen end on, under the foot).
 */
function leg(pts, skin, shoe, dir, size = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = dir === 0 ? oval(x, y + 4 * size, 4 * size, 4.6 * size) : oval(x + dir * 3 * size, y + 4 * size, 6.5 * size, 4 * size);
  return { lines: [d, s], washes: [...skin.map((w) => ({ ...w, d: Z(d) })), ...shoe.map((w) => ({ ...w, d: s }))] };
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'laugh' (eyes shut, mouth open),
 * 'shut' (beaming, eyes closed), 'sleep', 'wow' (eyes wide, mouth "o"), 'up' (looking up and to the
 * right, smiling), 'peep' / 'peepL' (looking right / left), 'lick' (eyes shut, tongue out),
 * 'munch' (eyes shut, cheeks full), 'puff' (eyes squeezed, cheeks blown: pushing hard).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, dy = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, 0.55), dot(ex + dx - 0.5, ey + dy - 0.6, 0.55));
  };
  const grin = `M${-w - 1} ${my - 1}C${-w} ${my + 6.5} ${w} ${my + 6.5} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
  if (mood === 'laugh') {
    fine.push(shut(true), grin);
    washes.push({ c: PAL.red, o: 0.75, d: grin });
  } else if (mood === 'shut') {
    fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'sleep') {
    fine.push(shut(false), `M-1.5 ${my + 1}q1.5 1.2 3 0`);
  } else if (mood === 'lick') {
    const tongue = `M${w - 4} ${my + 1}C${w - 4} ${my + 7} ${w + 3} ${my + 7} ${w + 3} ${my + 1}Z`;
    fine.push(shut(true), `M${-w} ${my}q${w} 3.6 ${2 * w} 0`, tongue);
    washes.push({ c: PAL.red, o: 0.7, d: tongue }, { c: PAL.rose, o: 0.6, d: tongue });
  } else if (mood === 'munch') {
    fine.push(shut(true), `M-2.5 ${my + 1}q2.5 1.6 5 0`, `M${-ex - 6} ${my - 3}q-2 3 0 6M${ex + 6} ${my - 3}q2 3 0 6`);
  } else if (mood === 'puff') {
    fine.push(`M${-ex - 3} ${ey - 2}L${-ex + 2} ${ey}L${-ex - 3} ${ey + 2}M${ex + 3} ${ey - 2}L${ex - 2} ${ey}L${ex + 3} ${ey + 2}`);
    fine.push(`M-3 ${my}q3 -1.5 6 0q-3 2.5 -6 0Z`);
  } else if (mood === 'wow') {
    eyes(0, 0, r + 0.5);
    fine.push(`M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`);
    fills.push(oval(0, my + 1.5, 2.2, 2.8));
  } else {
    const [dx, dy] = mood === 'up' ? [1.1, -1.1] : mood === 'peep' ? [1.3, 0] : mood === 'peepL' ? [-1.3, 0] : [0, 0];
    eyes(dx, dy);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// THE CHILDREN (feet at 0,0), about 100 tall, with big round heads (centre at KID_HEAD, face about
// 26 wide). Arms are limb centrelines from the shoulders (±13,-60); legs { pts, dir } from the hips.
// HANSEL: short brown hair with a tuft on top, a green shirt, slate trousers, terracotta shoes.
// GRETEL: two ochre plaits with red ribbons, a red dress with a white apron, slate shoes.
// =============================================================================================
export const KID_HEAD = [0, -80];
export const KID_ARMS = {
  down: [
    [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
    [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
  ],
};
// Hansel's legs start at the hips (±6,-36); Gretel's under her skirt (±6,-17).
export const H_LEGS = {
  stand: [
    { pts: [[-6, -36, 9.5], [-6.5, -22, 9], [-7, -8, 8.5]], dir: -1 },
    { pts: [[6, -36, 9.5], [6.5, -22, 9], [7, -8, 8.5]], dir: 1 },
  ],
  walk: [
    { pts: [[-6, -36, 9.5], [-9, -22, 9], [-13, -8, 8.5]], dir: -1 },
    { pts: [[6, -36, 9.5], [9, -22, 9], [13, -8, 8.5]], dir: 1 },
  ],
  tiptoe: [
    { pts: [[-6, -36, 9.5], [-6, -22, 9], [-6, -10, 8.5]], dir: 0 },
    { pts: [[6, -36, 9.5], [6, -22, 9], [6, -10, 8.5]], dir: 0 },
  ],
};
export const G_LEGS = {
  stand: [
    { pts: [[-6, -18, 5], [-6.5, -8, 4.5]], dir: -1 },
    { pts: [[6, -18, 5], [6.5, -8, 4.5]], dir: 1 },
  ],
  walk: [
    { pts: [[-7, -18, 5], [-11, -8, 4.5]], dir: -1 },
    { pts: [[7, -18, 5], [11, -8, 4.5]], dir: 1 },
  ],
  tiptoe: [
    { pts: [[-6, -18, 5], [-6, -10, 4.5]], dir: 0 },
    { pts: [[6, -18, 5], [6, -10, 4.5]], dir: 0 },
  ],
};

const kidFace = 'M-13 -3C-13.6 9 -7 15 0 15C7 15 13.6 9 13 -3';
const kidFaceFill = `${kidFace}C10 -12 -10 -12 -13 -3Z`;
const kidEars = 'M-13 0q-4.5 0 -3 6M13 0q4.5 0 3 6';
const kidNose = 'M0.5 3c1.6 1.2 1.6 2.4 -0.5 2.8';

export function hanselHead({ mood = 'happy' } = {}) {
  const hair = 'M-14 0C-16 -12 -8 -19 0 -19C9 -19 16 -12 14 0C12 -5 9 -8 6 -5C4 -9 0 -9 -2 -5C-5 -9 -11 -7 -14 0Z';
  const tuft = 'M-1 -18.5C-1 -24 3 -27 7 -26C4 -24 3 -21 3 -18.5';
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, w: 3.6 });
  return {
    lines: [kidFace, hair],
    fine: [tuft, kidEars, kidNose, 'M-8 -12q2 2 2 5M4 -13q2 2 1 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.terracotta, o: 0.8, d: hair + Z(tuft) },
      { c: PAL.grey, o: 0.45, d: hair + Z(tuft) },
      { c: PAL.rose, o: 0.6, d: dot(-8, 7, 2.3) + dot(8, 7, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

export function gretelHead({ mood = 'happy', plaits = 'down' } = {}) {
  const hair = 'M-14 1C-16 -12 -8 -19 0 -19C8 -19 16 -12 14 1C12 -7 6 -11 0 -9.5C-6 -11 -12 -7 -14 1Z';
  const parting = 'M0 -19L0 -10';
  // plaits hang from behind the ears; 'fly' swings them out (walking, pushing)
  const P = plaits === 'fly' ? [[[-13, 2, 6.5], [-19, 9, 6], [-25, 14, 5.5]], [[13, 2, 6.5], [19, 9, 6], [25, 14, 5.5]]] : [[[-13, 2, 6.5], [-15, 11, 6], [-16, 20, 5.5]], [[13, 2, 6.5], [15, 11, 6], [16, 20, 5.5]]];
  const plaitD = P.map((p) => limb(p));
  const ends = P.map((p) => p[p.length - 1]);
  const bows = ends.map(([x, y]) => `M${x} ${y + 2}l-5 -3l0 6ZM${x} ${y + 2}l5 -3l0 6Z`).join('');
  const twists = P.map((p) => {
    let d = '';
    for (let i = 0; i < p.length - 1; i++) {
      const [x0, y0] = p[i];
      const [x1, y1] = p[i + 1];
      for (const t of [0.35, 0.85]) d += `M${f(x0 + (x1 - x0) * t - 2.5)} ${f(y0 + (y1 - y0) * t - 1)}q2.5 2 5 0`;
    }
    return d;
  }).join('');
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, w: 3.6 });
  return {
    lines: [kidFace, hair, ...plaitD],
    fine: [parting, bows, twists, kidEars, kidNose, ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.ochre, o: 0.9, d: hair + plaitD.map(Z).join('') },
      { c: PAL.red, o: 0.9, d: bows },
      { c: PAL.rose, o: 0.6, d: dot(-8, 7, 2.3) + dot(8, 7, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

const kidTorso = 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34';
const kidTorsoR = 'M6 -65C13 -63 15 -57 15 -50C15 -45 15 -40 14.5 -34';

/** Hansel. upper: only the part above his belt (y = -34), to sit him inside something. */
export function hansel({ mood = 'happy', tilt = 0, arms = KID_ARMS.down, legs = H_LEGS.stand, upper = false } = {}) {
  const body = 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34C-5 -32 5 -32 14.5 -34C15 -40 15 -45 15 -50C15 -57 13 -63 6 -65C3 -66 -3 -66 -6 -65Z';
  const sides = upper ? `${kidTorso}${kidTorsoR}` : 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34C-5 -32 5 -32 14.5 -34C15 -40 15 -45 15 -50C15 -57 13 -63 6 -65';
  const collar = 'M-6 -65L-2 -59L0 -63L2 -59L6 -65';
  const legParts = upper ? [] : legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.65 }, { c: PAL.grey, o: 0.3 }], [{ c: PAL.terracotta, o: 0.85 }, { c: PAL.grey, o: 0.35 }], l.dir));
  return merge(
    ...legParts,
    {
      lines: [sides],
      fine: [collar, upper ? '' : 'M-14.5 -38C-5 -36 5 -36 14.5 -38'].filter(Boolean),
      washes: [{ c: PAL.green, o: 0.8, d: body }],
      fills: [dot(0, -54, 1.2), dot(0, -46, 1.2)],
    },
    ...arms.map((a) => arm(a, PAL.green, 0.8, 4)),
    place(hanselHead({ mood }), `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`),
  );
}

/** The bib-and-skirt apron, its hem at y = hem (the pocket of pearls hangs from it in picture 10). */
export const G_APRON = 'M-6 -60L6 -60L7 -46C10 -46 11 -46 12 -44L14 -21C5 -19 -5 -19 -14 -21L-12 -44C-11 -46 -10 -46 -7 -46Z';

/** Gretel. upper: only the part above her waist (y = -40). */
export function gretel({ mood = 'happy', tilt = 0, arms = KID_ARMS.down, legs = G_LEGS.stand, plaits = 'down', upper = false } = {}) {
  const dress = upper
    ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40M6 -65C13 -63 15 -57 15 -50L15.5 -40'
    : 'M-6 -65C-13 -63 -15 -57 -15 -50C-17 -40 -20 -28 -22 -17C-8 -14 8 -14 22 -17C20 -28 17 -40 15 -50C15 -57 13 -63 6 -65';
  const fill = upper ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40L15.5 -40L15 -50C15 -57 13 -63 6 -65Z' : Z(dress);
  const apron = upper ? 'M-6 -60L6 -60L7 -46C10 -46 11 -46 12 -44L12.4 -40L-12.4 -40L-12 -44C-11 -46 -10 -46 -7 -46Z' : G_APRON;
  const legParts = upper ? [] : legs.map((l) => leg(l.pts, [{ c: PAL.rose, o: 0.4 }], [{ c: PAL.slate, o: 0.85 }], l.dir));
  return merge(
    ...legParts,
    {
      lines: [dress, apron],
      fine: ['M-11 -45l-6 2M11 -45l6 2', upper ? '' : 'M-17 -26l2 1M16 -30l-2 1'].filter(Boolean),
      washes: [{ c: PAL.red, o: 0.7, d: fill }],
      whites: [apron],
    },
    ...arms.map((a) => arm(a, PAL.red, 0.7, 4)),
    place(gretelHead({ mood, plaits }), `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE OLD WOMAN (feet at 0,0), about 128 tall, more funny than frightening: a grey bun with wisps,
// big round spectacles (she is short-sighted), a long rosy nose that points to the right with a
// wart, one tooth, a terracotta shawl with a fringe over a long slate dress, little pointed shoes.
// She leans on a crooked stick held in her right hand (screen right). Head at WI_HEAD; arms from
// the shoulders (±17,-84). mood: 'sweet' (eyes shut in a sugary smile), 'squint' (peering hard),
// 'happy'.
// =============================================================================================
export const WI_HEAD = [3, -110];
export const WI_ARMS = {
  stick: [
    [[-17, -84, 9], [-22, -70, 8.5], [-20, -58, 8]],
    [[17, -84, 9], [24, -72, 8.5], [30, -62, 8]],
  ],
};
export function witchHead({ mood = 'sweet' } = {}) {
  const face = 'M-12 -5C-13 8 -7 18 1 19C6 19 10 16 11 11.5M12 -5L12.2 1';
  const faceFill = 'M-12 -5C-13 8 -7 18 1 19C8 18 12 10 12 -5C9 -11 -9 -11 -12 -5Z';
  const hair = 'M-13 -3C-15 -14 -7 -19 0 -19C8 -19 15 -14 13 -3C9 -9 -9 -9 -13 -3Z';
  const bun = oval(0, -22, 8, 6);
  const wisps = 'M-13 -6q-6 -2 -8 2M-12 -1q-6 1 -6 6M13 -6q6 -3 8 1M12 -1q5 2 5 6M2 -28q2 -5 6 -5';
  const nose = 'M3 0C10 0 22 4 27 9C28 13 24 14 21 13C16 12 10 11 4 9';
  const noseFill = `${nose}Z`;
  const specs = dot(-5, -2, 4.6) + dot(8.5, -3, 4.6);
  const bridge = 'M-0.4 -3q1.6 -1.6 4.3 -0.6M-9.6 -2.5L-12.5 -4M13.1 -3.5L15 -5';
  const fine = [wisps, bridge, specs, 'M14 10.5q1 -1.4 0 -2.8'];
  const fills = [];
  const glints = [];
  const washes = [
    { c: PAL.rose, o: 0.35, d: faceFill },
    { c: PAL.grey, o: 0.65, d: hair + bun },
    { c: PAL.rose, o: 0.95, d: noseFill },
    { c: PAL.red, o: 0.25, d: noseFill },
    { c: PAL.rose, o: 0.55, d: dot(-7, 9, 2.6) },
    { c: PAL.sky, o: 0.25, d: specs },
  ];
  const tooth = 'M-3.4 15.4L-3 17.8L-0.8 17.8L-0.8 15.8';
  if (mood === 'squint') {
    // one eye screwed up tight, the other huge behind the lens, a pursed little mouth
    fine.push('M-8.5 -2.5L-2 -1.5M-8 -6L-2 -4', 'M5 -8.5q3.5 -2.5 7 0');
    fills.push(dot(9.5, -3, 2.6));
    glints.push(dot(8.7, -3.9, 0.8));
    fine.push('M-5 15q2.4 -1.6 4.8 0q-2.4 1.6 -4.8 0Z');
  } else if (mood === 'happy') {
    fills.push(dot(-5, -2, 1.7), dot(8.5, -3, 1.7));
    glints.push(dot(-5.5, -2.6, 0.55), dot(8, -3.6, 0.55));
    fine.push('M-9 13.5C-6 18 1 18 4 14.5', tooth);
  } else {
    // sweet: eyes shut in happy crescents, a wide sugary smile with one tooth, rosy cheeks
    fine.push('M-8 -1.5q3 -3.4 6 0M5.5 -2.5q3 -3.4 6 0', 'M-10.5 12.5C-7 19.5 1.5 19.5 6 14', tooth);
    washes.push({ c: PAL.rose, o: 0.5, d: dot(-7, 9, 3.4) });
  }
  return {
    lines: [face, nose, hair],
    fine: [bun, ...fine],
    washes,
    whites: [tooth],
    fills: [...fills, dot(18, 6.5, 1.3)],
    glints,
  };
}

/** The crooked stick, len long, from its knobbly top (0,0) down to the ground. */
export function stick(len = 80) {
  const k = len / 96;
  const d = limb([[0, 0, 6], [3, 14 * k, 5], [-2, 30 * k, 5], [4, 50 * k, 4.6], [1, 72 * k, 4.4], [5, 96 * k, 4.2]]);
  const knob = oval(0, -2, 5, 4.5);
  return { lines: [d, knob], fine: [`M1 ${f(22 * k)}l3 -2M2 ${f(60 * k)}l3 -1`], washes: [{ c: PAL.terracotta, o: 0.75, d: Z(d) + knob }, { c: PAL.grey, o: 0.3, d: Z(d) }] };
}

export function witch({ mood = 'sweet', tilt = 0, arms = WI_ARMS.stick, withStick = true } = {}) {
  const dress = 'M-11 -88C-20 -84 -24 -74 -25 -60C-27 -42 -31 -22 -34 -3C-12 1 12 1 34 -3C31 -22 27 -42 25 -60C24 -74 20 -84 11 -88';
  const shawl = 'M-13 -89C-25 -85 -29 -73 -28 -62C-16 -58 -6 -50 0 -40C6 -50 16 -58 28 -62C29 -73 25 -85 13 -89C7 -86 -7 -86 -13 -89Z';
  const fringe = 'M-28 -62l-1 5M-22 -59.5l-1 5M-16 -57l-1 5M-10 -52l-0.5 5M-5 -46.5l0 5M5 -46.5l0 5M10 -52l0.5 5M16 -57l1 5M22 -59.5l1 5M28 -62l1 5';
  const shoes = 'M-6 -1C-12 -2 -20 -1 -24 3C-18 5 -10 4 -6 3ZM6 -1C12 -2 20 -1 24 3C18 5 10 4 6 3Z';
  const patch = 'M-18 -26L-8 -27L-7 -16L-17 -15Z';
  const hand = arms[1][arms[1].length - 1];
  return merge(
    {
      lines: [shoes, dress, shawl],
      fine: [fringe, patch, 'M-20 -40q2 10 0 22M16 -36q2 10 0 20'],
      once: ['M-18 -24l-3 0M-8 -24l3 0M-17 -18l-3 0M-7 -18l3 0'],
      washes: [
        { c: PAL.slate, o: 0.6, d: Z(dress) },
        { c: PAL.ochre, o: 0.7, d: patch },
        { c: PAL.terracotta, o: 0.8, d: shawl },
        { c: PAL.slate, o: 0.8, d: shoes },
      ],
      fills: [dot(-12, -74, 1.3), dot(12, -74, 1.3), dot(-20, -68, 1.3), dot(20, -68, 1.3), dot(0, -60, 1.3), dot(-8, -64, 1.3), dot(8, -64, 1.3)],
    },
    withStick ? place(stick(-hand[1] + 10), `translate(${hand[0]} ${hand[1] - 10})`) : {},
    ...arms.map((a) => arm(a, PAL.slate, 0.6, 4.6)),
    place(witchHead({ mood }), `translate(${WI_HEAD[0]} ${WI_HEAD[1]}) rotate(${tilt}) scale(1.12)`),
  );
}

// =============================================================================================
// THE PARENTS (feet at 0,0). FATHER, about 152 tall, a woodcutter: brown hair and a short brown
// beard, an ochre shirt with rolled sleeves under a terracotta jerkin, slate trousers, brown boots.
// MOTHER, about 142 tall: ochre hair in a bun, a sky-blue dress, a little rose shawl, slate shoes.
// Heads at FA_HEAD / MO_HEAD (drawn 1.15 times bigger); arms from the shoulders.
// =============================================================================================
export const FA_HEAD = [0, -134];
export const FA_ARMS = {
  down: [
    [[-20, -110, 10], [-25, -92, 9.5], [-27, -74, 9]],
    [[20, -110, 10], [25, -92, 9.5], [27, -74, 9]],
  ],
};
export const FA_LEGS = [
  { pts: [[-9, -58, 13], [-10, -34, 12], [-11, -9, 11]], dir: -1 },
  { pts: [[9, -58, 13], [10, -34, 12], [11, -9, 11]], dir: 1 },
];
export function fatherHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -4C-13 8 -7 15 0 15C7 15 13 8 12.5 -4C10 -11 -10 -11 -12.5 -4Z';
  const hair = 'M-13.2 -3C-15 -12 -8 -18 0 -18C8 -18 15 -12 13.2 -3C12 -7 8 -9 2 -8C-4 -10 -10 -8 -13.2 -3Z';
  const beard = 'M-12.6 6C-14 14 -8 21 0 22C8 21 14 14 12.6 6C10 10 6 12 0 12C-6 12 -10 10 -12.6 6Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 0, my: 6.5, w: 3.4 });
  return {
    lines: [face, hair, beard],
    fine: ['M-12.6 -1q-4.5 0 -3 6M12.6 -1q4.5 0 3 6', 'M0.5 1c1.8 1.3 1.8 2.8 -0.6 3.2', 'M-8 -5q4 -2 6 0M2 -5q4 -2 6 0', 'M-6 15q1 3 0 5M6 15q-1 3 0 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.terracotta, o: 0.75, d: hair + beard },
      { c: PAL.slate, o: 0.35, d: hair + beard },
      { c: PAL.rose, o: 0.6, d: dot(-8, 4, 2.3) + dot(8, 4, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export function father({ mood = 'happy', tilt = 0, arms = FA_ARMS.down, legs = FA_LEGS } = {}) {
  const body = 'M-9 -117C-20 -115 -23 -105 -23 -92C-23 -80 -22 -68 -21 -56C-7 -52 7 -52 21 -56C22 -68 23 -80 23 -92C23 -105 20 -115 9 -117';
  const jerkin = 'M-21 -110C-22 -96 -22 -78 -21 -56C-12 -54 -6 -53 -3 -53L-4 -114ZM21 -110C22 -96 22 -78 21 -56C12 -54 6 -53 3 -53L4 -114Z';
  const legParts = legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.7 }], [{ c: PAL.terracotta, o: 0.8 }, { c: PAL.slate, o: 0.5 }], l.dir, 1.4));
  return merge(
    ...legParts,
    {
      lines: [body, jerkin],
      fine: ['M-21 -64C-7 -60 7 -60 21 -64', 'M-1 -110l2 4l-2 4'],
      washes: [
        { c: PAL.ochre, o: 0.75, d: Z(body) },
        { c: PAL.terracotta, o: 0.8, d: jerkin },
      ],
    },
    ...arms.map((a) => arm(a, PAL.ochre, 0.75, 5.4)),
    place(fatherHead({ mood }), `translate(${FA_HEAD[0]} ${FA_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

export const MO_HEAD = [0, -124];
export const MO_ARMS = {
  down: [
    [[-18, -102, 9], [-23, -86, 8.5], [-25, -70, 8]],
    [[18, -102, 9], [23, -86, 8.5], [25, -70, 8]],
  ],
};
export function motherHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -4C-13 8 -7 14 0 14C7 14 13 8 12.5 -4';
  const hair = 'M-14 2C-17 -12 -8 -18 0 -18C8 -18 17 -12 14 2C13 -6 8 -10 0 -9C-8 -10 -13 -6 -14 2Z';
  const bun = oval(0, -21, 8.5, 6.5);
  const m = faceMarks({ mood, ex: 4.6, ey: 0, my: 6.5, w: 3.4 });
  return {
    lines: [face, hair, bun],
    fine: ['M-12.6 0q-4 0 -2.5 5M12.6 0q4 0 2.5 5', 'M0.5 1c1.6 1.2 1.6 2.4 -0.5 2.8', 'M-4 -15q2 3 1 5M4 -15q-1 3 0 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: `${face}C10 -11 -10 -11 -12.5 -4Z` },
      { c: PAL.ochre, o: 0.85, d: hair + bun },
      { c: PAL.terracotta, o: 0.25, d: hair + bun },
      { c: PAL.rose, o: 0.6, d: dot(-8, 5, 2.3) + dot(8, 5, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export function mother({ mood = 'happy', tilt = 0, arms = MO_ARMS.down } = {}) {
  const dress = 'M-9 -109C-19 -106 -22 -96 -22 -84C-23 -60 -27 -32 -30 -5C-12 -1 12 -1 30 -5C27 -32 23 -60 22 -84C22 -96 19 -106 9 -109';
  const shawl = 'M-11 -110C-20 -107 -23 -98 -22 -90C-12 -87 -4 -82 0 -76C4 -82 12 -87 22 -90C23 -98 20 -107 11 -110C6 -107 -6 -107 -11 -110Z';
  const shoes = 'M-12 -3C-18 -3 -19 2 -14 2L-4 2L-4 -3ZM12 -3C18 -3 19 2 14 2L4 2L4 -3Z';
  return merge(
    {
      lines: [shoes, dress, shawl],
      fine: ['M-10 -50q1 14 0 30M10 -56q1 16 0 34', 'M-22 -30q-1 10 -2 20M22 -30q1 10 2 20'],
      washes: [
        { c: PAL.sky, o: 0.75, d: Z(dress) },
        { c: PAL.green, o: 0.7, d: shawl },
        { c: PAL.slate, o: 0.8, d: shoes },
      ],
    },
    ...arms.map((a) => arm(a, PAL.sky, 0.75, 5)),
    place(motherHead({ mood }), `translate(${MO_HEAD[0]} ${MO_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

// =============================================================================================
// BIRDS, side view, facing right, centre of the body at (0,0), about 34 long.
// bird({ c }): a little bird standing (c the colour: white for the snow-white bird, which is drawn
// in paper white with a touch of grey). peck: bent down to the ground. flying: wings up.
// =============================================================================================
export function bird({ c = 'white', pose = 'stand' } = {}) {
  const body = 'M-9 -1C-9 -8 -2 -10 4 -9C9 -8 12 -4 11 1C10 6 4 8 -2 7C-6 6 -9 3 -9 -1Z';
  const head = dot(10, -8, 5.6);
  const beak = 'M15 -10L21 -7.5L15.2 -5.5';
  const tail = 'M-8 -2L-18 -7L-17 1L-8 3';
  const wingUp = 'M-2 -6C-8 -20 -20 -28 -32 -26C-28 -22 -30 -18 -24 -14C-20 -10 -10 -6 -4 -2';
  const wingFold = 'M-5 -2C-1 -7 6 -6 7 -1C3 3 -2 3 -5 -2Z';
  const legs = pose === 'fly' ? 'M-4 6l-6 3M0 6l-5 4' : 'M-1 7l-1 6l-2 1M3 7l0 6l2 1';
  const wing = pose === 'fly' ? wingUp : wingFold;
  const wing2 = pose === 'fly' ? 'M2 -8C2 -22 -4 -34 -14 -40C-12 -34 -16 -30 -10 -24C-6 -18 -2 -12 0 -8' : '';
  const all = Z(body) + head + Z(tail) + Z(wing) + (wing2 ? Z(wing2) : '');
  const white = c === 'white';
  const out = {
    lines: [body, head, tail],
    fine: [wing, wing2, beak, legs].filter(Boolean),
    washes: white
      ? [{ c: PAL.grey, o: 0.18, d: all }, { c: PAL.sky, o: 0.2, d: Z(wing) + (wing2 ? Z(wing2) : '') }, { c: PAL.ochre, o: 0.95, d: Z(beak) }]
      : [{ c, o: 0.75, d: all }, { c: PAL.rose, o: 0.5, d: Z(body) }, { c: PAL.ochre, o: 0.95, d: Z(beak) }],
    whites: white ? [all] : [],
    fills: [dot(11.4, -9, 1.3)],
    glints: [],
  };
  if (pose === 'peck') return place(out, 'rotate(38 0 12)');
  return out;
}

/** The white duck, side view facing right, its waterline at y = 0, about 130 long. */
export const DUCK_BACK = [-6, -30];
export function duck() {
  const body = 'M-52 -22C-50 -8 -30 2 0 2C30 2 50 -4 56 -20C58 -28 52 -32 44 -30C32 -27 16 -32 -6 -32C-24 -32 -38 -30 -52 -22Z';
  const tail = 'M-48 -24C-56 -30 -64 -40 -62 -46C-54 -42 -44 -36 -36 -31';
  const neck = 'M38 -28C36 -44 38 -56 44 -64M58 -26C56 -40 56 -50 60 -60';
  const head = 'M42 -64C40 -78 50 -86 60 -84C70 -82 74 -72 70 -64C67 -58 60 -56 54 -58C50 -58 44 -60 42 -64Z';
  const bill = 'M69 -72C76 -74 84 -72 88 -68C84 -64 76 -63 70 -65';
  const wing = 'M-34 -20C-20 -30 6 -30 22 -18C8 -10 -18 -10 -34 -20Z';
  const fill = Z(body) + Z(tail) + 'M38 -28C36 -44 38 -56 44 -64L60 -60C56 -50 56 -40 58 -26Z' + head;
  return {
    lines: [body, tail, neck, head, bill],
    fine: [wing, 'M-24 -18q8 -4 16 -2M-16 -14q8 -3 16 -1', 'M71 -69l8 0.6'],
    washes: [
      { c: PAL.grey, o: 0.2, d: fill },
      { c: PAL.sky, o: 0.25, d: Z(wing) },
      { c: PAL.ochre, o: 0.95, d: Z(bill) },
      { c: PAL.rose, o: 0.4, d: dot(58, -66, 3) },
    ],
    whites: [fill],
    fills: [dot(61, -73, 2)],
    glints: [dot(60.4, -73.7, 0.7)],
  };
}

/** The owl sitting on a branch, centre of its body at (0,0), about 50 tall. */
export function owl() {
  const body = 'M-14 -8C-16 -22 -10 -30 0 -30C10 -30 16 -22 14 -8C14 8 8 16 0 16C-8 16 -14 8 -14 -8Z';
  const ears = 'M-12 -24L-14 -36L-5 -29M12 -24L14 -36L5 -29';
  const eyesW = dot(-6, -18, 6) + dot(6, -18, 6);
  const beak = 'M-2 -13L0 -8L2 -13Z';
  const wings = 'M-14 -6C-18 2 -14 12 -8 14M14 -6C18 2 14 12 8 14';
  const feet = 'M-5 16l-2 4M-3 16l0 4M3 16l0 4M5 16l2 4';
  return {
    lines: [body, ears],
    fine: [eyesW, beak, wings, feet, 'M-6 -2q2 2 4 0M2 -2q2 2 4 0M-4 4q2 2 4 0M0 4q2 2 4 0M-6 9q2 2 4 0M2 9q2 2 4 0'],
    washes: [
      { c: PAL.ochre, o: 0.7, d: body + 'M-12 -24L-14 -36L-5 -29ZM12 -24L14 -36L5 -29Z' },
      { c: PAL.terracotta, o: 0.4, d: body },
      { c: PAL.ochre, o: 0.95, d: beak },
    ],
    whites: [eyesW],
    fills: [dot(-5, -18, 2.6), dot(7, -18, 2.6)],
    glints: [dot(-5.8, -19, 0.9), dot(6.2, -19, 0.9)],
  };
}

/** A pearl of radius r at (x, y). */
export function pearl(x, y, r = 3.4) {
  const d = dot(x, y, r);
  return { fine: [d], washes: [{ c: PAL.grey, o: 0.3, d }, { c: PAL.sky, o: 0.2, d: dot(x + r * 0.3, y + r * 0.3, r * 0.6) }], whites: [d], glints: [dot(x - r * 0.35, y - r * 0.35, r * 0.3)] };
}

/** A tall forest tree trunk from (x, top) to the ground at (x, ground), width w, with a few branches. */
export function trunk(x, top, ground, w, seed = 1) {
  const s = seed % 2 ? 1 : -1;
  const l = `M${x - w / 2} ${ground}C${x - w / 2 + 2} ${f(ground - (ground - top) * 0.5)} ${x - w * 0.4} ${top + 20} ${x - w * 0.35} ${top}`;
  const r = `M${x + w / 2} ${ground}C${x + w / 2 - 2} ${f(ground - (ground - top) * 0.5)} ${x + w * 0.4} ${top + 20} ${x + w * 0.35} ${top}`;
  const roots = `M${x - w / 2} ${ground}q-6 2 -10 2M${x + w / 2} ${ground}q6 2 10 2`;
  const bark = `M${x - 3} ${f(ground - (ground - top) * 0.3)}q2 6 0 12M${x + 4} ${f(ground - (ground - top) * 0.6)}q-2 6 0 10`;
  const by = f(top + (ground - top) * 0.28);
  const branch = `M${f(x + (s * w) / 2.4)} ${by}C${f(x + s * w)} ${f(by - 10)} ${f(x + s * (w * 0.6 + 8))} ${f(by - 16)} ${f(x + s * (w * 0.6 + 14))} ${f(by - 22)}`;
  const fill = `M${x - w / 2} ${ground}C${x - w / 2 + 2} ${f(ground - (ground - top) * 0.5)} ${x - w * 0.4} ${top + 20} ${x - w * 0.35} ${top}L${x + w * 0.35} ${top}C${x + w * 0.4} ${top + 20} ${x + w / 2 - 2} ${f(ground - (ground - top) * 0.5)} ${x + w / 2} ${ground}Z`;
  return { lines: [l, r], fine: [roots, bark, branch], washes: [{ c: PAL.terracotta, o: 0.45, d: fill }, { c: PAL.grey, o: 0.4, d: fill }] };
}

/** A gingerbread child for the fence (feet at 0,0), about 40 tall, with white icing and two buttons. */
export function gingerbread() {
  const d =
    'M-4 -28C-9 -30 -9 -40 0 -40C9 -40 9 -30 4 -28L4 -26C10 -26 16 -26 18 -22C18 -18 12 -18 6 -19L7 -10L12 0L4 0L0 -7L-4 0L-12 0L-7 -10L-6 -19C-12 -18 -18 -18 -18 -22C-16 -26 -10 -26 -4 -26Z';
  const icing = 'M-15 -20q1.5 -2 3 0M12 -20q1.5 -2 3 0M-10 -3q1.5 -2 3 0M7 -3q1.5 -2 3 0M-3 -30q3 2 6 0';
  return {
    lines: [d],
    fine: [icing],
    washes: [
      { c: PAL.terracotta, o: 0.75, d },
      { c: PAL.ochre, o: 0.5, d },
    ],
    fills: [dot(-2.6, -34, 1), dot(2.6, -34, 1)],
    glints: [dot(0, -20, 1.3), dot(0, -14, 1.3)],
  };
}


/**
 * Leaving a character out of a wash behind it: outline is a list of [x, y] points (already placed),
 * rect is [x0, y0, x1, y1], the box of the wash. Returns the outline cut to the box as path data, to
 * add to a box-shaped wash with rule 'evenodd' (holes must not overlap each other).
 */
export function cutOut(outline, [x0, y0, x1, y1]) {
  const inside = [(p) => p[0] >= x0, (p) => p[0] <= x1, (p) => p[1] >= y0, (p) => p[1] <= y1];
  const cut = [
    (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])],
    (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1],
  ];
  let out = outline;
  inside.forEach((isIn, k) => {
    const src = out;
    out = [];
    src.forEach((b, i) => {
      const a = src[(i + src.length - 1) % src.length];
      if (isIn(b)) {
        if (!isIn(a)) out.push(cut[k](a, b));
        out.push(b);
      } else if (isIn(a)) out.push(cut[k](a, b));
    });
  });
  return out.length ? `M${out.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z` : '';
}

/** The children's outlines (their own coordinates): head, body and legs, arms down. */
export const KID_OUTLINE = [[-17, -78], [-14, -94], [0, -100], [14, -94], [17, -78], [16, -66], [21, -40], [23, -17], [10, -14], [10, 0], [-10, 0], [-10, -14], [-23, -17], [-21, -40], [-16, -66]];
/** Points to splice into an outline for an arm raised on the right (screen right) or left. */
export const ARM_UP_R = [[15, -70], [24, -92], [33, -90], [22, -62]];
export const ARM_UP_L = [[-22, -62], [-33, -90], [-24, -92], [-15, -70]];
/** An outline (arms raised if asked; trousers: Hansel's narrower legs), placed with the transform t. */
export function kidOutline(t, { left = false, right = false, upper = false, trousers = false } = {}) {
  let pts = KID_OUTLINE.slice(0, 5);
  pts.push([16, -66]);
  if (right) pts.splice(5, 0, ...ARM_UP_R);
  if (upper) pts.push([16, -34], [-16, -34]);
  else if (trousers) pts.push([22, -44], [21, -10], [20, 0], [-20, 0], [-21, -10], [-22, -44]);
  else pts.push(...KID_OUTLINE.slice(6));
  if (left) pts.push(...ARM_UP_L);
  pts.push([-16, -66]);
  pts = pts.filter((p, i) => i === 0 || p !== pts[i - 1]);
  return pts.map(([x, y]) => at(x, y, t));
}
