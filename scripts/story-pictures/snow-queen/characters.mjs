import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Snow Queen: Gerda, Kai, the Snow Queen and her white sleigh, Kai's sledge, the little boat,
// the crow, the robber girl, the wood pigeons, the reindeer, the roses, the snowflakes and Gerda's
// breath helpers, drawn once here and placed in each picture with a transform (place); flip with
// scale(-1 1). The build only draws files named <n>.mjs, so this file is not a picture. Standing
// characters have their feet at y = 0 and look at us.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** An arm (limb along pts) in a sleeve of colour(s) c, with a round hand (or mitten) of radius r. */
function arm(pts, sleeve, r = 4, hand = [{ c: PAL.rose, o: 0.6 }]) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [...sleeve.map((w) => ({ ...w, d: Z(d) })), ...hand.map((w) => ({ ...w, d: h }))] };
}

/** A leg (limb along pts) with a shoe pointing to dir (-1 left, 1 right, 0 seen end on). */
function leg(pts, skin, shoe, dir) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = dir === 0 ? oval(x, y + 4, 4, 4.6) : oval(x + dir * 3, y + 4, 6.5, 4);
  return { lines: [d, s], washes: [...skin.map((w) => ({ ...w, d: Z(d) })), ...shoe.map((w) => ({ ...w, d: s }))] };
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'shut' (beaming, eyes closed),
 * 'wow' (eyes wide, mouth "o"), 'worried' (brows up, wobbly mouth), 'ouch' (the right eye squeezed
 * shut, mouth "o"), 'cry' (eyes shut, sad mouth), 'blank' (still eyes, flat mouth: frozen Kai),
 * 'peep' / 'peepL' (looking right / left), 'talk' (open little mouth), 'grin' (wide toothy grin).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eye = (x, y, rr = r) => {
    fills.push(dot(x, y, rr));
    glints.push(dot(x - 0.5, y - 0.6, 0.55));
  };
  const eyes = (dx = 0, dy = 0, rr = r) => {
    eye(-ex + dx, ey + dy, rr);
    eye(ex + dx, ey + dy, rr);
  };
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  if (mood === 'shut') {
    fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'wow') {
    eyes(0, 0, r + 0.5);
    fine.push(`M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`);
    fills.push(oval(0, my + 1.5, 2.2, 2.8));
  } else if (mood === 'worried') {
    eyes(0, 0.4);
    fine.push(`M${-ex - 3} ${ey - 3.5}l5 -2.5M${ex + 3} ${ey - 3.5}l-5 -2.5`, `M${-w} ${my + 2}q${w / 2} -2.5 ${w} 0q${w / 2} 2.5 ${w} 0`);
  } else if (mood === 'ouch') {
    eye(-ex, ey);
    fine.push(`M${ex - 3.5} ${ey - 2}L${ex + 2.5} ${ey}L${ex - 3.5} ${ey + 2}`, `M${-ex - 3} ${ey - 4}l5 -2`);
    fills.push(oval(1, my + 1.5, 2, 2.6));
  } else if (mood === 'cry') {
    fine.push(shut(false), `M${-ex - 3} ${ey - 4}l5 -2M${ex + 3} ${ey - 4}l-5 -2`, `M${-w} ${my + 2}q${w} -4 ${2 * w} 0`);
  } else if (mood === 'blank') {
    eyes(0, 0, r - 0.2);
    fine.push(`M${-w + 1} ${my + 1}l${2 * w - 2} 0`);
  } else if (mood === 'talk') {
    eyes(1, 0);
    const m = `M${-w + 1} ${my}C${-w + 1} ${my + 5} ${w - 1} ${my + 5} ${w - 1} ${my}C${w / 2} ${my + 1} ${-w / 2} ${my + 1} ${-w + 1} ${my}Z`;
    fine.push(m);
    washes.push({ c: PAL.red, o: 0.7, d: m });
  } else if (mood === 'grin') {
    eyes(-0.6, 0);
    const m = `M${-w - 2} ${my - 1}C${-w} ${my + 6} ${w} ${my + 6} ${w + 2} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 2} ${my - 1}Z`;
    fine.push(m, `M${-w + 1} ${my + 0.5}l0 2M${w - 1} ${my + 0.5}l0 2M0 ${my + 0.7}l0 2`);
    washes.push({ c: PAL.red, o: 0.55, d: m });
  } else {
    const [dx, dy] = mood === 'peep' ? [1.3, 0] : mood === 'peepL' ? [-1.3, 0] : [0, 0];
    eyes(dx, dy);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// THE CHILDREN (feet at 0,0), about 100 tall, big round heads (centre at KID_HEAD, face about 26
// wide). Arms are limb centrelines from the shoulders (±13,-60).
// GERDA: chestnut-brown hair to her shoulders with a fringe and a little pink rose clip, a red-brown
// dress with a round white collar, red shoes. mittens: red mittens (Lapland).
// KAI: fair (ochre) hair with a side fringe, a sky-blue jacket with two buttons over a white
// collar, slate trousers, brown shoes. cold: his face and hands turn pale blue (the ice palace).
// =============================================================================================
export const KID_HEAD = [0, -80];
export const KID_ARMS = {
  down: [
    [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
    [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
  ],
  // both hands at the mouth (breathing on them)
  breathe: [
    [[-13, -60, 7], [-19, -54, 6.5], [-5, -66, 6]],
    [[13, -60, 7], [19, -54, 6.5], [5, -66, 6]],
  ],
};
// Kai's legs start at the hips (±6,-36); Gerda's under her skirt (±6,-18). sit: dangling from a seat.
export const K_LEGS = {
  stand: [
    { pts: [[-6, -36, 9.5], [-6.5, -22, 9], [-7, -8, 8.5]], dir: -1 },
    { pts: [[6, -36, 9.5], [6.5, -22, 9], [7, -8, 8.5]], dir: 1 },
  ],
  sit: [
    { pts: [[-6, -36, 10], [-8, -30, 9.5], [-9, -18, 8.5]], dir: 0 },
    { pts: [[6, -36, 10], [8, -30, 9.5], [9, -18, 8.5]], dir: 0 },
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
  sit: [
    { pts: [[-7, -18, 5], [-8, -12, 4.5]], dir: 0 },
    { pts: [[7, -18, 5], [8, -12, 4.5]], dir: 0 },
  ],
};

export const KID_FACE = 'M-13 -3C-13.6 9 -7 15 0 15C7 15 13.6 9 13 -3';
const kidFaceFill = `${KID_FACE}C10 -12 -10 -12 -13 -3Z`;
const kidEars = 'M-13 0q-4.5 0 -3 6M13 0q4.5 0 3 6';
const kidNose = 'M0.5 3c1.6 1.2 1.6 2.4 -0.5 2.8';
const cheeks = dot(-8, 7, 2.3) + dot(8, 7, 2.3);

// Gerda's hair: a fringe over the forehead, falling to the shoulders on both sides.
export const GERDA_HAIR =
  'M-14.5 4C-17 -12 -8 -20 0 -20C8 -20 17 -12 14.5 4C16 11 18 16 17 21C13 22 11 18 12.5 9C12 2 10 -4 7 -6C3 -3.5 -3 -3.5 -7 -6C-10 -4 -12 2 -12.5 9C-11 18 -13 22 -17 21C-18 16 -16 11 -14.5 4Z';
const gerdaStrands = 'M-6 -16q-3 6 -2 10M2 -17q-1 6 0 11M8 -15q1 5 -1 9M-15 10q0 5 -1 8M15 10q0 5 1 8';
const roseClip = dot(-11, -12, 3.2);

export function gerdaHead({ mood = 'happy' } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 2, my: 9, w: 3.6 });
  return {
    lines: [KID_FACE, GERDA_HAIR],
    fine: [gerdaStrands, kidEars, kidNose, roseClip, 'M-12.5 -12.5q1.5 -1.5 3 0', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.terracotta, o: 0.85, d: GERDA_HAIR },
      { c: PAL.slate, o: 0.35, d: GERDA_HAIR },
      { c: PAL.rose, o: 0.95, d: roseClip },
      { c: PAL.red, o: 0.4, d: roseClip },
      { c: PAL.rose, o: 0.6, d: cheeks },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

// Kai's hair: short and fair, with a fringe swept to one side and a little tuft.
export const KAI_HAIR = 'M-14 1C-16 -12 -8 -19 1 -19C10 -19 16 -12 14 1C13 -4 11 -7 8 -6C4 -11 -4 -8 -9 -4C-11 -5 -13 -3 -14 1Z';
const kaiTuft = 'M2 -18.5C1 -23 4 -26 8 -25C5 -23 5 -21 5 -18.5';
const kaiStrands = 'M-6 -13q4 -2 9 -2M-2 -9q5 -3 10 -2';

export function kaiHead({ mood = 'happy', cold = false } = {}) {
  const m = faceMarks({ mood, ex: 4.6, ey: 2, my: 9, w: 3.6 });
  return {
    lines: [KID_FACE, KAI_HAIR],
    fine: [kaiTuft, kaiStrands, kidEars, kidNose, ...m.fine],
    washes: [
      { c: cold ? PAL.sky : PAL.rose, o: cold ? 0.32 : 0.3, d: kidFaceFill },
      { c: PAL.ochre, o: 0.85, d: KAI_HAIR + Z(kaiTuft) },
      { c: PAL.terracotta, o: 0.2, d: KAI_HAIR + Z(kaiTuft) },
      ...(cold ? [{ c: PAL.slate, o: 0.25, d: cheeks }] : [{ c: PAL.rose, o: 0.6, d: cheeks }]),
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

const JACKET = [{ c: PAL.sky, o: 0.9 }, { c: PAL.slate, o: 0.3 }];
const DRESS = [{ c: PAL.terracotta, o: 0.75 }, { c: PAL.red, o: 0.35 }];

/** Kai. upper: only the part above his belt (y = -34), to sit him inside something. */
export function kai({ mood = 'happy', tilt = 0, arms = KID_ARMS.down, legs = K_LEGS.stand, upper = false, cold = false } = {}) {
  const body = 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34C-5 -32 5 -32 14.5 -34C15 -40 15 -45 15 -50C15 -57 13 -63 6 -65C3 -66 -3 -66 -6 -65Z';
  const sides = upper
    ? 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34M6 -65C13 -63 15 -57 15 -50C15 -45 15 -40 14.5 -34'
    : 'M-6 -65C-13 -63 -15 -57 -15 -50C-15 -45 -15 -40 -14.5 -34C-5 -32 5 -32 14.5 -34C15 -40 15 -45 15 -50C15 -57 13 -63 6 -65';
  const collar = 'M-6 -65L-1 -58L0 -63L1 -58L6 -65Z';
  const front = 'M0 -60L0 -34';
  const hands = cold ? [{ c: PAL.sky, o: 0.6 }] : [{ c: PAL.rose, o: 0.6 }];
  const legParts = upper ? [] : legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.65 }, { c: PAL.grey, o: 0.3 }], [{ c: PAL.terracotta, o: 0.7 }, { c: PAL.grey, o: 0.55 }], l.dir));
  return merge(
    ...legParts,
    {
      lines: [sides],
      fine: [collar, front, upper ? '' : 'M-14.5 -38C-5 -36 5 -36 14.5 -38'].filter(Boolean),
      washes: body ? JACKET.map((w) => ({ ...w, d: body })) : [],
      whites: [collar],
      fills: [dot(-3.5, -53, 1.4), dot(-3.5, -44, 1.4)],
    },
    ...arms.map((a) => arm(a, JACKET, 4, hands)),
    place(kaiHead({ mood, cold }), `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`),
  );
}

/** Gerda. upper: only the part above her waist (y = -40). mittens: red mittens on her hands. */
export function gerda({ mood = 'happy', tilt = 0, arms = KID_ARMS.down, legs = G_LEGS.stand, upper = false, mittens = false } = {}) {
  const dress = upper
    ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40M6 -65C13 -63 15 -57 15 -50L15.5 -40'
    : 'M-6 -65C-13 -63 -15 -57 -15 -50C-17 -40 -20 -28 -22 -17C-8 -14 8 -14 22 -17C20 -28 17 -40 15 -50C15 -57 13 -63 6 -65';
  const fill = upper ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40L15.5 -40L15 -50C15 -57 13 -63 6 -65Z' : Z(dress);
  const collar = 'M-7 -65C-9 -59 -3 -57 0 -60C3 -57 9 -59 7 -65C3 -66 -3 -66 -7 -65Z';
  const hands = mittens ? [{ c: PAL.red, o: 0.85 }] : [{ c: PAL.rose, o: 0.6 }];
  const legParts = upper ? [] : legs.map((l) => leg(l.pts, [{ c: PAL.rose, o: 0.4 }], [{ c: PAL.red, o: 0.9 }], l.dir));
  return merge(
    ...legParts,
    {
      lines: [dress],
      fine: [collar, 'M-15 -46C-5 -44 5 -44 15 -46', upper ? '' : 'M-18 -26l3 1M17 -30l-2 1M-2 -30l2 1'].filter(Boolean),
      washes: DRESS.map((w) => ({ ...w, d: fill })),
      whites: [collar],
    },
    ...arms.map((a) => arm(a, DRESS, mittens ? 4.6 : 4, hands)),
    place(gerdaHead({ mood }), `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE ROBBER GIRL (feet at 0,0), about the children's size: wild dark hair everywhere, a green
// tunic with an ochre belt and patches, slate trousers, brown boots, a big grin.
// =============================================================================================
export function robberGirl({ mood = 'grin', arms = KID_ARMS.down } = {}) {
  const hair =
    'M-15 4C-22 0 -20 -8 -17 -10C-21 -16 -14 -22 -9 -20C-7 -26 2 -27 5 -22C10 -26 18 -22 16 -16C22 -14 22 -6 17 -3C22 2 20 10 15 10C14 4 13 0 11 -4C6 -2 -2 -6 -6 -4C-10 -2 -12 2 -13 8C-16 10 -20 8 -15 4Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 2, my: 9, w: 3.6 });
  const head = {
    lines: [KID_FACE, hair],
    fine: [kidEars, kidNose, 'M-12 -14q3 4 2 8M-2 -20q0 5 2 8M9 -18q-1 5 -3 8M14 -8q-2 3 -2 6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.35, d: kidFaceFill },
      { c: PAL.slate, o: 0.75, d: hair },
      { c: PAL.terracotta, o: 0.35, d: hair },
      { c: PAL.ink, o: 0.3, d: hair },
      { c: PAL.rose, o: 0.6, d: cheeks },
      ...m.washes,
    ],
    fills: [...m.fills, dot(-9, 3, 0.6), dot(10, 4, 0.6)],
    glints: m.glints,
  };
  const tunic = 'M-6 -65C-13 -63 -15 -57 -15 -50C-16 -42 -17 -34 -17 -26C-6 -23 6 -23 17 -26C17 -34 16 -42 15 -50C15 -57 13 -63 6 -65';
  const hem = 'M-17 -26l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3';
  const belt = 'M-16 -40C-5 -38 5 -38 16 -40L16 -35C5 -33 -5 -33 -16 -35Z';
  const patch = 'M-11 -56l5 -1l1 5l-5 1Z';
  const legs = [
    { pts: [[-6, -26, 9], [-6.5, -16, 8.5], [-7, -8, 8.5]], dir: -1 },
    { pts: [[6, -26, 9], [6.5, -16, 8.5], [7, -8, 8.5]], dir: 1 },
  ];
  return merge(
    ...legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.6 }], [{ c: PAL.terracotta, o: 0.7 }, { c: PAL.grey, o: 0.6 }], l.dir)),
    {
      lines: [tunic],
      fine: [belt, hem, patch, 'M-8 -54l1 1M-9 -52l1 1'],
      washes: [
        { c: PAL.green, o: 0.75, d: Z(tunic) },
        { c: PAL.slate, o: 0.2, d: Z(tunic) },
        { c: PAL.ochre, o: 0.9, d: belt },
        { c: PAL.terracotta, o: 0.7, d: patch },
      ],
    },
    ...arms.map((a) => arm(a, [{ c: PAL.green, o: 0.75 }, { c: PAL.slate, o: 0.2 }], 4)),
    place(head, `translate(${KID_HEAD[0]} ${KID_HEAD[1]})`),
  );
}

// =============================================================================================
// THE SNOW QUEEN, upper body only (she always sits in her sleigh), waist at (0,0), about 95 tall
// above it: a tall crown of ice, long pale hair, a white fur coat with a big collar, a calm, cool
// face. She looks to the right (her nose and eyes turned that way).
// =============================================================================================
export function snowQueen({ arms = 'reins' } = {}) {
  const face = 'M-10 -66C-11 -56 -6 -49 1 -49C8 -49 12 -56 11 -66C8 -72 -7 -72 -10 -66Z';
  const hair = 'M-12 -66C-14 -78 -6 -84 1 -84C9 -84 15 -78 13 -66C15 -56 17 -44 16 -32L9 -38C10 -48 11 -58 10 -66C6 -71 -6 -71 -9 -66C-10 -56 -9 -48 -7 -38L-15 -32C-16 -44 -14 -56 -12 -66Z';
  const crown = 'M-11 -80L-13 -98L-6 -87L-3 -108L1 -88L6 -106L8 -87L15 -97L12 -79C4 -82 -4 -82 -11 -80Z';
  // the coat is open at the bottom (y = -6): the sleigh hides the rest of her
  const coat = 'M-23 -6C-25 -18 -24 -30 -20 -38C-16 -44 -10 -46 -6 -48M8 -48C12 -46 18 -44 22 -38C26 -30 26 -18 25 -6';
  const coatFill = 'M-23 -6C-25 -18 -24 -30 -20 -38C-16 -44 -10 -46 -6 -48L8 -48C12 -46 18 -44 22 -38C26 -30 26 -18 25 -6Z';
  const collar = 'M-22 -40C-18 -52 -12 -52 -8 -47C-6 -42 6 -42 8 -47C12 -52 20 -52 25 -40C18 -33 8 -36 1 -33C-6 -36 -16 -33 -22 -40Z';
  const fur = 'M-18 -43l1 2M-12 -46l1 2M14 -46l-1 2M19 -43l-1 2M-4 -38l0 2M5 -38l0 2M-14 -24l0 2M16 -20l0 2M1 -18l0 2';
  const sleeve = arms === 'reins' ? limb([[18, -36, 10], [28, -26, 9], [38, -22, 8]]) : limb([[18, -36, 10], [26, -46, 9], [32, -58, 8]]);
  const hand = arms === 'reins' ? dot(41, -22, 3.6) : dot(33, -61, 3.6);
  const eyes = 'M1 -62q2.4 1.8 4.6 0M-6 -62q2.4 1.8 4.6 0';
  return {
    lines: [coat, face, hair, crown, sleeve],
    fine: [collar, fur, eyes, 'M5 -57q1 1.5 -1 2', 'M-1 -53q2 1 4 0', hand, 'M1 -33L1 -6'],
    washes: [
      { c: PAL.sky, o: 0.4, d: coatFill + Z(sleeve) },
      { c: PAL.slate, o: 0.15, d: coatFill + Z(sleeve) },
      { c: PAL.grey, o: 0.4, d: hair },
      { c: PAL.sky, o: 0.35, d: hair },
      { c: PAL.sky, o: 0.85, d: crown },
      { c: PAL.slate, o: 0.25, d: crown },
      { c: PAL.sky, o: 0.15, d: face },
      { c: PAL.rose, o: 0.3, d: dot(-6, -56, 2) + dot(7, -56, 2) },
      { c: PAL.rose, o: 0.35, d: hand },
    ],
    whites: [Z(collar)],
    glints: [],
  };
}

/** The great white sleigh, side view facing right, bottom of the runner at y = 0, about 190 long; its rim (where the Queen sits) at y = -46. */
export function sleigh() {
  const body = 'M-86 -70C-90 -52 -84 -30 -66 -22L50 -22C66 -24 76 -38 80 -54C84 -68 94 -76 104 -72C112 -68 110 -58 102 -58C98 -58 96 -62 98 -65';
  const rim = 'M-86 -70C-82 -78 -72 -78 -68 -72C-64 -60 -60 -50 -54 -46L44 -46C52 -46 58 -50 62 -56C70 -66 76 -72 84 -74';
  const fill = 'M-86 -70C-90 -52 -84 -30 -66 -22L50 -22C66 -24 76 -38 80 -54C84 -68 94 -76 104 -72C100 -64 92 -64 84 -60C74 -54 66 -48 56 -46L-54 -46C-60 -50 -64 -60 -68 -72C-72 -78 -82 -78 -86 -70Z';
  const runner = 'M-70 0L72 0C88 0 96 -10 96 -20C96 -28 90 -30 86 -26M-50 -22L-46 0M10 -22L14 0M52 -22L56 0';
  const swirl = 'M-56 -34q12 -8 24 0q12 8 24 0q12 -8 24 0q12 8 24 0';
  return {
    lines: [body, rim, runner],
    fine: [swirl, 'M-80 -62q4 -6 8 -2', 'M98 -66q-6 6 -14 6'],
    washes: [
      { c: PAL.sky, o: 0.45, d: fill },
      { c: PAL.slate, o: 0.2, d: fill },
      { c: PAL.sky, o: 0.7, d: 'M-56 -36q12 -6 24 0q12 6 24 0q12 -6 24 0q12 6 24 0L40 -30q-12 6 -24 0q-12 -6 -24 0q-12 6 -24 0q-12 -6 -24 0Z' },
      { c: PAL.slate, o: 0.45, d: 'M-70 0L72 0C88 0 96 -10 96 -20L92 -20C92 -10 86 -3 72 -3L-70 -3Z' },
    ],
    whites: [],
  };
}

/** Kai's little wooden sledge, side view facing right, runner bottom at y = 0, about 70 long. */
export function sledge() {
  const seat = 'M-34 -18L30 -18L30 -10L-34 -10Z';
  const runner = 'M-36 0L28 0C38 0 42 -8 40 -14C38 -18 34 -18 32 -14M-26 -10L-24 0M18 -10L20 0';
  return {
    lines: [seat, runner],
    fine: ['M-20 -14l12 0M0 -14l14 0'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: seat },
      { c: PAL.terracotta, o: 0.5, d: seat },
      { c: PAL.terracotta, o: 0.6, d: 'M-36 0L28 0C38 0 42 -8 40 -14L36 -14C38 -8 34 -3 28 -3L-36 -3Z' },
    ],
  };
}

/** The little river boat, side view, its waterline at y = 0, about 150 long, the bow on the right. */
export function boat() {
  const hull = 'M-74 -30C-62 -8 -40 4 0 4C40 4 64 -8 76 -34C50 -26 20 -26 0 -26C-24 -26 -50 -26 -74 -30Z';
  const rim = 'M-74 -30C-50 -24 -24 -22 0 -22C20 -22 50 -22 76 -34';
  const planks = 'M-62 -16C-40 -10 -20 -8 0 -8C24 -8 46 -10 66 -18';
  return {
    lines: [hull],
    fine: [rim, planks, 'M-30 -22l0 22M30 -22l0 22'],
    washes: [
      { c: PAL.ochre, o: 0.75, d: hull },
      { c: PAL.terracotta, o: 0.45, d: hull },
    ],
  };
}

// =============================================================================================
// THE CROW, side view facing right, standing, feet at (0,0), about 70 tall. talk: beak open.
// =============================================================================================
export function crow({ talk = true } = {}) {
  const body = 'M-30 -34C-26 -50 -10 -58 6 -56C12 -60 14 -68 20 -72C28 -76 38 -72 40 -64C42 -58 38 -52 34 -50C30 -36 22 -22 6 -18C-6 -16 -20 -18 -28 -24C-36 -26 -44 -24 -52 -28C-44 -30 -36 -30 -30 -34Z';
  const wing = 'M-26 -36C-16 -46 0 -48 14 -40C8 -30 -4 -24 -24 -26';
  const beak = talk ? 'M38 -68L56 -66L40 -63M39 -61L52 -56L37 -57' : 'M38 -68L56 -63L37 -59';
  const legs = 'M0 -18L-2 0M8 -19L8 0M-8 0l6 0l4 0M4 0l4 0l6 0M-2 0l-2 2M8 0l3 2';
  const feathers = 'M-16 -36q6 -2 10 2M-8 -32q6 -2 10 2M-42 -28l-6 -1';
  return {
    lines: [body, wing],
    fine: [beak, legs, feathers],
    washes: [
      { c: PAL.slate, o: 0.9, d: body },
      { c: PAL.ink, o: 0.45, d: body },
      { c: PAL.slate, o: 0.6, d: Z(wing) },
      { c: PAL.grey, o: 0.9, d: Z(beak) },
    ],
    whites: [dot(29, -65, 3.4)],
    fills: [dot(30, -65, 1.8)],
    glints: [dot(29.4, -65.6, 0.6)],
  };
}

/** A wood pigeon, side view facing right, centre of the body at (0,0), about 40 long. */
export function pigeon() {
  const body = 'M-12 -2C-12 -10 -2 -13 6 -12C12 -11 14 -6 13 0C11 7 3 9 -4 8C-9 7 -12 4 -12 -2Z';
  const head = dot(13, -11, 6);
  const beak = 'M18.5 -12L23 -10.5L18.5 -9';
  const tail = 'M-11 -2L-24 -4L-22 4L-10 4';
  const wing = 'M-7 -4C-2 -10 7 -8 8 -2C4 3 -4 3 -7 -4Z';
  const legs = 'M-1 8l-1 5l-2 1M4 8l0 5l2 1';
  const all = Z(body) + head + Z(tail);
  return {
    lines: [body, head, tail],
    fine: [wing, beak, legs, 'M10 -6q3 1 6 -1'],
    washes: [
      { c: PAL.grey, o: 0.5, d: all },
      { c: PAL.slate, o: 0.3, d: Z(wing) + Z(tail) },
      { c: PAL.rose, o: 0.55, d: 'M4 -4C10 -4 13 0 12 3C9 7 4 8 0 7C0 3 1 -2 4 -4Z' },
      { c: PAL.ochre, o: 0.9, d: Z(beak) },
    ],
    whites: ['M8 -7l5 -1l-1 2Z'],
    fills: [dot(15, -12.5, 1.3)],
    glints: [],
  };
}

// =============================================================================================
// THE REINDEER, side view facing right, hooves on y = 0, about 170 long and 175 high to the tip
// of the antlers. gallop: legs stretched out. BACK = the middle of its back, where Gerda sits.
// =============================================================================================
export const REIN_BACK = [-8, -94];
export function reindeer({ gallop = true } = {}) {
  const body = 'M-54 -84C-60 -96 -46 -104 -24 -102C0 -100 24 -100 40 -100C44 -112 50 -130 60 -138C68 -144 80 -142 84 -136L100 -122C104 -116 100 -110 94 -112L80 -114C74 -104 66 -84 54 -70C40 -62 20 -62 0 -62C-20 -62 -42 -64 -52 -72C-56 -76 -56 -80 -54 -84Z';
  const ruff = 'M54 -98C60 -88 62 -78 58 -72C64 -76 68 -82 68 -92';
  const tail = 'M-54 -88C-62 -92 -66 -88 -62 -82';
  const ear = 'M64 -136C58 -146 56 -150 52 -150C54 -144 56 -140 60 -134';
  const antler = 'M70 -142C68 -158 74 -172 84 -180M72 -154C64 -162 60 -170 62 -178M76 -166C82 -170 88 -172 94 -170M80 -174C80 -182 84 -186 88 -190M66 -140C58 -152 48 -158 38 -160M56 -150C54 -160 54 -166 58 -172M48 -156C42 -164 36 -166 30 -166';
  const nose = dot(97, -118, 3);
  const L = gallop
    ? [
        [[40, -74, 11], [60, -54, 9], [80, -42, 7]],
        [[32, -70, 11], [44, -48, 9], [52, -30, 7]],
        [[-36, -72, 12], [-56, -54, 9], [-76, -40, 7]],
        [[-28, -68, 12], [-36, -44, 9], [-30, -24, 7]],
      ]
    : [
        [[38, -70, 10], [40, -36, 8], [40, -4, 7]],
        [[28, -68, 10], [28, -36, 8], [28, -4, 7]],
        [[-36, -72, 12], [-40, -36, 8], [-40, -4, 7]],
        [[-26, -68, 12], [-26, -36, 8], [-26, -4, 7]],
      ];
  const legs = L.map((p) => limb(p));
  const hooves = L.map((p) => {
    const [x, y] = p[p.length - 1];
    return oval(x, y + 3, 5, 3.5);
  });
  const all = body + Z(tail) + legs.map(Z).join('');
  return {
    lines: [...legs, body, tail, ear, antler],
    fine: [ruff, nose, ...hooves, 'M82 -126q2 2 0 4'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: all + Z(ear) },
      { c: PAL.grey, o: 0.5, d: all },
      { c: PAL.ink, o: 0.4, d: nose + hooves.join('') },
    ],
    whites: ['M54 -98C60 -88 62 -78 58 -72C64 -76 68 -82 68 -92C64 -98 58 -102 54 -98Z', 'M-50 -76C-40 -66 -20 -64 0 -64L0 -68C-20 -68 -38 -70 -50 -76Z'],
    fills: [dot(80, -125, 2.2)],
    glints: [dot(79.4, -125.7, 0.7)],
  };
}

// =============================================================================================
// SMALL THINGS
// =============================================================================================

/** An open rose of radius r at (x, y): a round bloom with a spiral of petals. c: its colour. */
export function rose(x, y, r = 7, c = PAL.rose) {
  const bloom = oval(x, y, r, r * 0.9);
  const spiral = `M${f(x - r * 0.15)} ${f(y)}c${f(r * 0.2)} ${f(-r * 0.3)} ${f(r * 0.55)} ${f(-r * 0.1)} ${f(r * 0.45)} ${f(r * 0.25)}c${f(-r * 0.1)} ${f(r * 0.4)} ${f(-r * 0.75)} ${f(r * 0.45)} ${f(-r * 0.8)} ${f(-r * 0.05)}c${f(0)} ${f(-r * 0.5)} ${f(r * 0.65)} ${f(-r * 0.7)} ${f(r * 1.0)} ${f(-r * 0.3)}`;
  return { fine: [bloom, spiral], washes: [{ c, o: 0.85, d: bloom }, { c: PAL.red, o: c === PAL.red ? 0.3 : 0.25, d: oval(x, y, r * 0.5, r * 0.45) }] };
}

/** A rose leaf at (x, y), pointing at angle a (degrees), length l. */
export function leaf(x, y, a, l = 10) {
  const d = `M0 0C${f(l * 0.3)} ${f(-l * 0.35)} ${f(l * 0.75)} ${f(-l * 0.3)} ${l} 0C${f(l * 0.75)} ${f(l * 0.3)} ${f(l * 0.3)} ${f(l * 0.35)} 0 0Z`;
  return place({ fine: [d, `M0 0L${f(l * 0.8)} 0`], washes: [{ c: PAL.green, o: 0.8, d }] }, `translate(${x} ${y}) rotate(${a})`);
}

/** A snowflake: six little arms with a fork each, at (x, y), radius r. */
export function snowflake(x, y, r = 6, turn = 0) {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = ((i * 60 + turn) * Math.PI) / 180;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    d += `M${f(x)} ${f(y)}L${f(x + cx * r)} ${f(y + sy * r)}`;
    const mx = x + cx * r * 0.6;
    const my = y + sy * r * 0.6;
    for (const s of [-1, 1]) {
      const b = a + (s * 50 * Math.PI) / 180;
      d += `M${f(mx)} ${f(my)}l${f(Math.cos(b) * r * 0.35)} ${f(Math.sin(b) * r * 0.35)}`;
    }
  }
  return d;
}

/** One of Gerda's breath helpers: a small soft glowing puff with a face and two little arms, centre (0,0), about 26 wide. */
export function helper({ mood = 'happy' } = {}) {
  const puff = 'M-12 2C-16 -2 -14 -10 -8 -10C-6 -15 4 -16 7 -11C13 -12 16 -5 12 0C15 5 10 10 4 9C0 12 -8 12 -10 8C-14 8 -15 4 -12 2Z';
  const arms = 'M-13 3q-6 -1 -8 -6M12 2q6 -2 8 -7';
  const glow = oval(0, 0, 22, 20);
  const m = mood === 'shut' ? 'M-6 -2q2 -2 4 0M2 -2q2 -2 4 0M-3 3q3 3 6 0' : 'M-3 3q3 3 6 0';
  return {
    lines: [puff],
    fine: [arms, m],
    washes: [
      { c: PAL.ochre, o: 0.3, d: glow },
      { c: PAL.ochre, o: 0.4, d: puff },
      { c: PAL.rose, o: 0.2, d: puff },
      { c: PAL.rose, o: 0.6, d: dot(-7, 2, 1.8) + dot(7, 2, 1.8) },
    ],
    fills: mood === 'shut' ? [] : [dot(-4, -2, 1.4), dot(4, -2, 1.4)],
  };
}
