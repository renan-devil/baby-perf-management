import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Leaping Match: the three jumpers (the Flea in his smart slate tailcoat, the big green
// Grasshopper in his green coat, and the Skipjack made from a goose's wishbone), the old King on his
// throne and the Princess on her chair, drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Everyone stands (or sits) with their feet at y = 0. The jumpers face right, towards the King.

export { at, compose, dot, merge, oval, place };

const Z = (d) => `${d}Z`;
const BROWN = [
  { c: PAL.terracotta, o: 0.9 },
  { c: PAL.ink, o: 0.22 },
];
const brown = (d) => BROWN.map((w) => ({ ...w, d }));

/** A thin insect leg along pts ([x, y, width] points), with a little foot pointing right at its end. */
function leg(pts, colour, foot = 5) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  return { lines: [d], fine: foot ? [`M${f(x - 1)} ${f(y + 1)}l${foot} 0.4`] : [], washes: colour.map((w) => ({ ...w, d: Z(d) })) };
}

// =============================================================================================
// THE FLEA (feet at 0,0), about 80 tall, in profile facing right: a round brown head with one big
// eye, a pointed little snout and two antennae; a slate tailcoat with gold buttons, a white shirt
// front and a red bow tie; thin brown legs, bent at the knee. pose: 'stand' or 'bow' (bent forward
// from the hips, one arm across his tummy and the other swept out behind him).
// =============================================================================================
export function flea({ pose = 'stand' } = {}) {
  const head = 'M-8 -64C-8 -74 2 -78 9 -75C16 -72 18 -64 15 -58C12 -53 4 -51 -1 -53C-6 -55 -8 -59 -8 -64Z';
  const snout = 'M13 -60L24 -53L12 -55.5';
  const antennae = 'M0 -75C-2 -84 -8 -90 -14 -91M6 -76C8 -86 14 -92 20 -92';
  const eye = dot(8, -66, 4.2);
  const coat = 'M-6 -52C-13 -49 -16 -40 -15 -30C-15 -26 -17 -20 -24 -11C-18 -11 -13 -14 -10 -21L9 -21C11 -30 11 -44 5 -52C1 -54 -3 -54 -6 -52Z';
  const shirt = 'M3 -52L9 -47L8 -36L4 -44Z';
  const bow = 'M6 -48L1 -51L1 -45ZM6 -48L11 -51L11 -45Z';
  const arms =
    pose === 'bow'
      ? [
          [[-8, -46, 4.4], [-18, -40, 3.8], [-28, -40, 3.4]],
          [[3, -46, 4.4], [8, -37, 3.8], [1, -31, 3.4]],
        ]
      : [
          [[-7, -46, 4.4], [-10, -36, 3.8], [-10, -28, 3.4]],
          [[3, -46, 4.4], [8, -37, 3.8], [11, -29, 3.4]],
        ];
  const upper = merge(
    {
      lines: [coat, head, snout],
      fine: [antennae, shirt, bow, eye, 'M-1 -73l-2 -4M4 -75l0 -4', 'M-12 -27q-4 6 -8 12', `${dot(-14, -91, 1.4)}${dot(20, -92, 1.4)}`],
      washes: [
        { c: PAL.slate, o: 0.9, d: coat },
        ...brown(`${head}${Z(snout)}`),
        { c: PAL.red, o: 0.95, d: bow },
        { c: PAL.ochre, o: 1, d: dot(9, -40, 1.6) + dot(9.4, -32, 1.6) },
        { c: PAL.rose, o: 0.6, d: dot(3, -58, 2.4) },
      ],
      whites: [eye, shirt],
      fills: [dot(9.6, -66, 2.2)],
      glints: [dot(9, -67, 0.8)],
    },
    // the back arm first, the front arm over the coat
    leg(arms[0], BROWN, 0),
    leg(arms[1], BROWN, 0),
  );
  const legs = merge(
    leg([[-4, -22, 4.6], [-14, -12, 4], [-6, -1, 3.4]], BROWN, 6),
    leg([[4, -22, 4.6], [12, -11, 4], [7, -1, 3.4]], BROWN, 6),
  );
  return merge(legs, pose === 'bow' ? place(upper, 'rotate(38 0 -22)') : upper);
}

// =============================================================================================
// THE GRASSHOPPER (feet at 0,0), about 120 tall, in profile facing right: a long green head with a
// big eye, a smile and two long antennae sweeping back; a dark green coat with gold buttons; a long
// striped abdomen behind; the big hind leg folded, its knee high above his back. pose: 'stand' or
// 'land' (just landed with a bump: abdomen tipped up and the hind leg kicked up behind him).
// =============================================================================================
export function grasshopper({ pose = 'stand' } = {}) {
  const GREEN = [{ c: PAL.green, o: 0.95 }];
  const DARK = [
    { c: PAL.green, o: 0.95 },
    { c: PAL.slate, o: 0.4 },
  ];
  const head = 'M-4 -98C0 -109 14 -108 19 -98C23 -90 23 -81 17 -77C11 -74 2 -77 -2 -83C-6 -88 -6 -94 -4 -98Z';
  const antennae = 'M2 -105C-4 -124 -22 -132 -38 -128M8 -106C8 -128 -4 -142 -20 -146';
  const eye = oval(9, -94, 4.2, 5);
  const land = pose === 'land';
  const abdomen = land
    ? 'M-6 -46C-14 -54 -24 -62 -34 -70C-40 -73 -43 -67 -39 -62C-28 -52 -16 -40 -6 -32Z'
    : 'M-6 -46C-18 -48 -32 -46 -44 -40C-50 -37 -50 -33 -44 -32C-30 -31 -16 -31 -6 -32Z';
  const coat = 'M-6 -78C-14 -74 -16 -62 -14 -48C-14 -44 -16 -38 -20 -30C-14 -30 -10 -33 -8 -38L10 -38C12 -48 12 -66 6 -78C2 -80 -2 -80 -6 -78Z';
  const thigh = land ? limb([[-6, -36, 14], [-14, -60, 11], [-20, -84, 6]]) : limb([[-6, -36, 14], [-18, -58, 11], [-30, -82, 6]]);
  const shin = land ? limb([[-20, -84, 4.6], [-36, -102, 3.8], [-50, -118, 3.2]]) : limb([[-30, -82, 4.6], [-34, -42, 3.8], [-36, -2, 3.2]]);
  const face = land ? 'M12 -80q4 -3 8 0' : 'M11 -81q5 3 9 -1';
  return merge(
    {
      lines: [abdomen],
      fine: [land ? 'M-16 -52q5 3 4 12M-30 -64q4 2 3 7' : 'M-20 -46q2 7 -1 14M-42 -40q2 4 -1 8'],
      washes: GREEN.map((w) => ({ ...w, d: abdomen })),
    },
    leg([[0, -38, 4.6], [-4, -20, 4], [-10, -1, 3.4]], GREEN, 6),
    leg([[6, -38, 4.6], [12, -19, 4], [8, -1, 3.4]], GREEN, 6),
    {
      lines: [coat],
      fine: ['M-14 -46q-3 8 -5 14'],
      washes: [...DARK.map((w) => ({ ...w, d: coat })), { c: PAL.ochre, o: 1, d: dot(8, -64, 1.8) + dot(8.6, -54, 1.8) + dot(9, -44, 1.8) }],
    },
    // the big folded hind leg, over the coat-tails
    {
      lines: [thigh, shin],
      fine: land
        ? ['M-12 -48l5 -2M-16 -62l5 -2', 'M-30 -96l2 -2M-40 -108l2 -2']
        : ['M-14 -48l5 -3M-20 -60l5 -3M-25 -70l4 -2', 'M-33 -60l3 -1M-34 -42l3 -1M-35 -24l3 -1', 'M-38 -1l7 0.4'],
      washes: [...GREEN.map((w) => ({ ...w, d: Z(thigh) })), ...GREEN.map((w) => ({ ...w, d: Z(shin) }))],
    },
    leg([[6, -72, 4.4], [14, -62, 3.8], [18, -52, 3.4]], GREEN, 0),
    {
      lines: [head],
      fine: [antennae, eye, face, 'M4 -84q1 2 0 4'],
      washes: [...GREEN.map((w) => ({ ...w, d: head })), { c: PAL.ochre, o: 0.35, d: head }],
      whites: [eye],
      fills: [dot(10.4, -94, 2.4)],
      glints: [dot(9.6, -95.2, 0.9)],
    },
  );
}

// =============================================================================================
// THE SKIPJACK (feet at 0,0), about 66 tall: a goose's wishbone standing on its two prongs like legs,
// a little ochre stick across them on a twist of string, a red blob of wax on top like a cap, and
// two small quiet eyes. He never says a word, so he has no mouth.
// =============================================================================================
const SKIP_STICK = 'M-27 -19L27 -22L27.4 -18.4L-26.6 -15.4Z';
const SKIP_WAX = 'M-8 -58C-10 -66 -4 -72 1 -71C7 -71 11 -65 8 -58C4 -55 -4 -55 -8 -58Z';
/** The Skipjack's coloured parts (stick and wax), to leave unpainted in whatever he sits on. */
export const SKIP_PAINT = SKIP_STICK + SKIP_WAX;
export function skipjack() {
  const bone =
    'M-21 0C-19 -20 -13 -42 -6 -56C-3 -61 3 -61 6 -56C13 -42 19 -20 21 0C19 2 15 2 13 0C11 -18 6 -34 0 -44C-6 -34 -11 -18 -13 0C-15 2 -19 2 -21 0Z';
  const stick = SKIP_STICK;
  const string = 'M-15 -18L15 -20M-15 -17C-10 -13 -5 -23 0 -18C5 -13 10 -23 15 -19';
  const wax = SKIP_WAX;
  return {
    lines: [bone, wax],
    fine: [stick, string, 'M-17 -2l0 -3M17 -2l0 -3'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: stick },
      { c: PAL.terracotta, o: 0.4, d: stick },
      { c: PAL.red, o: 0.92, d: wax },
    ],
    // the bone is clean paper white, painted round the stick so the stick stays in front
    whites: [
      'M-18 -21.5C-15 -36 -11 -48 -6 -56C-3 -61 3 -61 6 -56C11 -48 15 -36 18 -23L10.5 -22.5C7 -32 4 -39 0 -44C-4 -39 -7 -32 -10.5 -21.5Z',
      'M-18.5 -15.5L-10.2 -15.8C-11 -10 -12.5 -5 -13 0C-15 2 -19 2 -21 0C-20 -6 -19.5 -11 -18.5 -15.5Z',
      'M18.8 -17.6L10.6 -17.4C11.5 -11 12.6 -5 13 0C15 2 19 2 21 0C20 -6 19.6 -12 18.8 -17.6Z',
    ],
    fills: [dot(-3, -50, 1.5), dot(3, -50, 1.5)],
    glints: ['M-4 -66C-3 -68 -1 -69 1 -69L1 -67.8C-1 -67.6 -2.4 -66.6 -3 -65.4Z', dot(-3.4, -50.5, 0.5), dot(2.6, -50.5, 0.5)],
  };
}

// =============================================================================================
// THE KING (head centre 0,0 in kingHead): a round rosy face under a tall bald dome, a big round nose,
// a long white beard and moustache, white tufts of hair, bushy grey brows and a gold crown with a
// red jewel. look: 'front' (dot eyes), 'up' (eyes wide, pupils up at the ceiling, one brow raised, a
// puzzled wavy mouth), 'cross' (eyes wide, both pupils squinting in at his nose, mouth an "o").
// Wide eyes are left unpainted in the face (holes in its wash) rather than painted paper white, so
// something in front of them, like a grasshopper on his nose, keeps its own colour.
// =============================================================================================
export const K_NOSE = [0, 2];
export function kingHead({ look = 'front' } = {}) {
  const face = 'M-16 -2C-16 -20 -9 -28 0 -28C9 -28 16 -20 16 -2C16 7 12 12 7 13L-7 13C-12 12 -16 7 -16 -2Z';
  const brow = 'M-16 2C-17 -20 -9 -28 0 -28C9 -28 17 -20 16 2';
  const beard = 'M-16 0C-20 16 -13 36 0 46C13 36 20 16 16 0C12 9 6 11 0 10C-6 11 -12 9 -16 0Z';
  const tache = 'M0 6C-4 3 -11 4 -14 8C-9 10 -3 10 0 8C3 10 9 10 14 8C11 4 4 3 0 6Z';
  const tufts = 'M-16 -9C-23 -11 -25 -2 -19 0C-24 3 -21 9 -16 7ZM16 -9C23 -11 25 -2 19 0C24 3 21 9 16 7Z';
  const nose = dot(K_NOSE[0], K_NOSE[1], 4.2);
  const ex = 6.4;
  const ey = -5;
  const fine = [tache, tufts, nose, 'M-6 22q-1 6 1 12M6 22q1 6 -1 12M0 26l0 10'];
  const fills = [];
  const glints = [];
  let holes = '';
  let brows;
  if (look === 'front') {
    fills.push(dot(-ex, ey, 1.9), dot(ex, ey, 1.9));
    glints.push(dot(-ex - 0.6, ey - 0.6, 0.6), dot(ex - 0.6, ey - 0.6, 0.6));
    brows = 'M-11 -12C-9 -16 -4 -16 -2 -13C-5 -14 -8 -14 -11 -12ZM11 -12C9 -16 4 -16 2 -13C5 -14 8 -14 11 -12Z';
  } else {
    const r = 3.6;
    holes = dot(-ex, ey, r) + dot(ex, ey, r);
    fine.push(dot(-ex, ey, r), dot(ex, ey, r));
    const [px, py] = look === 'up' ? [-1, -1.6] : [2, 0.2];
    fills.push(dot(-ex + px, ey + py, 1.7), dot(ex - (look === 'up' ? -px : px), ey + py, 1.7));
    if (look === 'up') {
      // one brow up high, the other flat: puzzled
      brows = 'M-12 -15C-10 -21 -4 -21 -2 -16C-5 -17 -9 -17 -12 -15ZM11 -12C8 -14 4 -14 2 -12C5 -12.5 8 -12.5 11 -12Z';
      fills.push('M-3.5 12.2q1.75 -1.6 3.5 0q1.75 1.6 3.5 0l0 1.2q-1.75 1.6 -3.5 0q-1.75 -1.6 -3.5 0Z');
    } else {
      brows = 'M-12 -13C-10 -19 -4 -19 -2 -14C-5 -15 -9 -15 -12 -13ZM12 -13C10 -19 4 -19 2 -14C5 -15 9 -15 12 -13Z';
      fills.push(oval(0, 13.5, 2.2, 2.8));
    }
  }
  fine.push(brows);
  const crown = 'M-11 -25L-13 -43L-5.5 -34L0 -47L5.5 -34L13 -43L11 -25C4 -27 -4 -27 -11 -25Z';
  return {
    lines: [brow, beard, crown],
    fine: [...fine, 'M-11.5 -29C-4 -31 4 -31 11.5 -29'],
    washes: [
      { c: PAL.rose, o: 0.4, d: `${face}${holes}`, rule: 'evenodd' },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.rose, o: 0.6, d: dot(-10, 3, 2.8) + dot(10, 3, 2.8) },
      { c: PAL.grey, o: 0.3, d: `${beard}${tufts}` },
      { c: PAL.grey, o: 0.6, d: brows },
      { c: PAL.ochre, o: 1, d: crown },
      { c: PAL.red, o: 0.95, d: dot(0, -33, 2.2) },
    ],
    whites: [beard, tache, tufts],
    fills,
    glints: [...glints, 'M-9 -39l1.2 -0.8l0.9 9l-1.2 0.4Z', dot(-1.4, 0.4, 1)],
  };
}

/**
 * The throne (feet at 0,0) with the King sitting in it: a tall ochre wooden chair with a rounded back,
 * a red panel, armrests and knobs. Only the parts that show round the King are drawn (paint and ink),
 * so his face and robe keep their own colours.
 */
export function throne() {
  const back =
    'M-40 -52L-40 -160C-40 -186 40 -186 40 -160L40 -52L35 -52L32 -104C29 -114 19 -116 19 -134C19 -180 -19 -180 -19 -134C-19 -116 -29 -114 -32 -104L-35 -52Z';
  const panel = 'M-30 -112L-30 -156C-30 -174 30 -174 30 -156L30 -112C24 -116 19 -120 19 -134C19 -180 -19 -180 -19 -134C-19 -120 -24 -116 -30 -112Z';
  const seat = 'M-46 -52L-35 -52L-35 -42L-46 -42ZM46 -52L35 -52L35 -42L46 -42Z';
  const arms = 'M-52 -66L-40 -66L-40 -58L-52 -58ZM40 -66L52 -66L52 -58L40 -58Z';
  const legs = 'M-44 -42L-44 0L-37 0L-37 -42ZM37 -42L37 0L44 0L44 -42ZM-48 -58L-48 -52M48 -58L48 -52';
  const knobs = dot(-40, -186, 5) + dot(40, -186, 5);
  // the ink keeps to the outer edges, so no line runs round the King himself
  const backLine = 'M-35 -52L-40 -52L-40 -160C-40 -186 40 -186 40 -160L40 -52L35 -52';
  const panelLine = 'M-30 -112L-30 -156C-30 -174 30 -174 30 -156L30 -112';
  return {
    lines: [backLine, seat, arms, legs, knobs],
    fine: [panelLine, 'M-40 -170L-40 -181M40 -170L40 -181'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: `${back}${seat}${arms}${legs}${knobs}` },
      { c: PAL.red, o: 0.8, d: panel },
    ],
  };
}

// =============================================================================================
// THE KING seated (feet at 0,0, his seat at y = -44): a long red robe with a white fur collar and
// a white fur edge down the front, gold buttons, his hands resting on the armrests of his throne.
// Head at K_HEAD; tilt turns the head (positive: clockwise), lean tips it back (looking up).
// =============================================================================================
export const K_HEAD = [0, -132];
export function king({ look = 'front', tilt = 0, withThrone = true } = {}) {
  const robe = 'M-14 -116C-28 -112 -32 -98 -32 -82L-34 -46C-36 -30 -36 -14 -34 -4L34 -4C36 -14 36 -30 34 -46L32 -82C32 -98 28 -112 14 -116';
  const fur = 'M-24 -112C-30 -104 -24 -94 -16 -97C-10 -98 -6 -95 0 -92C6 -95 10 -98 16 -97C24 -94 30 -104 24 -112C14 -118 -14 -118 -24 -112Z';
  const edge = 'M-5 -94L-6 -4L6 -4L5 -94Z';
  const hem = 'M-35 -12C-12 -8 12 -8 35 -12L34 -4C12 -1 -12 -1 -34 -4Z';
  const spots = 'M-20 -106l0 2.6M-12 -100l0 2.6M12 -100l0 2.6M20 -106l0 2.6M0 -80l0 2.6M0 -60l0 2.6M0 -40l0 2.6M0 -20l0 2.6M-20 -8l0 2M20 -8l0 2';
  const shoes = 'M-20 -4C-26 -4 -28 0 -26 2L-10 2C-8 -2 -12 -4 -20 -4ZM20 -4C26 -4 28 0 26 2L10 2C8 -2 12 -4 20 -4Z';
  const ROBE = [{ c: PAL.red, o: 0.78 }];
  const sleeve = (pts) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const hand = dot(x, y + 2, 5.4);
    return { lines: [d], fine: [hand], washes: [...ROBE.map((w) => ({ ...w, d: Z(d) })), { c: PAL.rose, o: 0.6, d: hand }] };
  };
  return merge(
    withThrone ? throne() : {},
    {
      lines: [robe, shoes],
      fine: [edge, 'M-30 -48C-12 -44 12 -44 30 -48', 'M-22 -40q-3 16 -6 30M22 -40q3 16 6 30'],
      washes: [...ROBE.map((w) => ({ ...w, d: Z(robe) })), { c: PAL.slate, o: 0.85, d: shoes }],
      whites: [fur, edge, hem],
      once: [spots],
    },
    { lines: [fur, hem] },
    sleeve([[-24, -108, 12], [-36, -86, 11], [-42, -68, 10]]),
    sleeve([[24, -108, 12], [36, -86, 11], [42, -68, 10]]),
    place(kingHead({ look }), `translate(${K_HEAD[0]} ${K_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE PRINCESS (head centre 0,0 in princessHead): auburn hair in two long plaits tied with red
// ribbons, a little gold tiara, rosy cheeks. mood: 'happy' (dot eyes, smile) or 'laugh' (eyes
// squeezed shut, mouth wide open).
// =============================================================================================
export function princessHead({ mood = 'happy' } = {}) {
  const face = 'M-13 -2C-13 9 -7 14 0 14C7 14 13 9 13 -2C13 -12 7 -16 0 -16C-7 -16 -13 -12 -13 -2Z';
  const hair = 'M-14 3C-17 -12 -9 -20 0 -20C9 -20 17 -12 14 3C12 -4 8 -9 2 -10C-2 -7 -9 -5 -14 3Z';
  const plaits = 'M-13 0C-17 8 -18 18 -16 30L-11 30C-12 20 -11 10 -10 4ZM13 0C17 8 18 18 16 30L11 30C12 20 11 10 10 4Z';
  const ribbons = 'M-13.5 31L-19 28L-18 35ZM-13.5 31L-8 28L-9 35ZM13.5 31L8 28L9 35ZM13.5 31L19 28L18 35Z';
  const tiara = 'M-8 -17L-9 -25L-4 -21L0 -28L4 -21L9 -25L8 -17C3 -19 -3 -19 -8 -17Z';
  const fine = ['M-15 8l4 1M-15.5 15l4.5 0.5M-15.4 22l4 0.4M15 8l-4 1M15.5 15l-4.5 0.5M15.4 22l-4 0.4', 'M0.5 1.6c1.5 1.1 1.5 2.3 -0.5 2.6'];
  const fills = [];
  const glints = [];
  const washes = [];
  if (mood === 'laugh') {
    const mouth = 'M-5.5 6.5C-5 14 5 14 5.5 6.5C2 7.6 -2 7.6 -5.5 6.5Z';
    fine.push('M-8 -2q3 -3.6 6 0M2 -2q3 -3.6 6 0', mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else {
    fills.push(dot(-4.8, -1.5, 1.7), dot(4.8, -1.5, 1.7));
    glints.push(dot(-5.3, -2.1, 0.5), dot(4.3, -2.1, 0.5));
    fine.push('M-3.6 7q3.6 3.6 7.2 0');
  }
  return {
    lines: [face, hair, plaits, tiara],
    fine: [...fine, ribbons],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.terracotta, o: 0.9, d: `${hair}${plaits}` },
      { c: PAL.rose, o: 0.75, d: dot(-8, 4, 2.4) + dot(8, 4, 2.4) },
      { c: PAL.red, o: 0.9, d: ribbons },
      { c: PAL.ochre, o: 1, d: tiara },
      { c: PAL.sky, o: 0.9, d: dot(0, -22, 1.5) },
      ...washes,
    ],
    fills,
    glints,
  };
}

/** Her chair (feet at 0,0) with the Princess sitting in it: only its rounded ochre back round her and its legs show. */
export function chair() {
  const back =
    'M-28 -50L-28 -116C-28 -134 28 -134 28 -116L28 -50C24 -58 20 -64 16 -68L16 -86C23 -92 21 -126 0 -126C-21 -126 -23 -92 -16 -86L-16 -68C-20 -64 -24 -58 -28 -50Z';
  const legs = 'M-31 -10L-31 0L-25 0L-25 -10ZM25 -10L25 0L31 0L31 -10Z';
  return {
    lines: ['M-28 -50L-28 -116C-28 -134 28 -134 28 -116L28 -50', legs],
    fine: ['M-23 -60L-23 -114C-23 -126 -14 -129 -8 -129M23 -60L23 -114C23 -126 14 -129 8 -129'],
    washes: [{ c: PAL.ochre, o: 0.85, d: `${back}${legs}` }, { c: PAL.rose, o: 0.5, d: back }],
  };
}

// =============================================================================================
// THE PRINCESS seated (feet at 0,0, her seat at y = -38): a sky-blue dress with a gold sash, the skirt
// over her knees, little red shoes. Head at P_HEAD. arms: 'lap' (hands in her lap) or 'up' (both
// both arms flung up in delight). The top of her lap is at P_LAP. hole: path data inside her
// skirt left unpainted, so something sitting in her lap keeps its own colours.
// =============================================================================================
export const P_HEAD = [0, -104];
export const P_LAP = [0, -36];
export function princess({ mood = 'happy', arms = 'lap', tilt = 0, withChair = true, hole = '' } = {}) {
  const DRESS = [{ c: PAL.sky, o: 0.95 }];
  const bodice = 'M-9 -88C-14 -86 -15 -78 -14 -68L14 -68C15 -78 14 -86 9 -88C4 -90 -4 -90 -9 -88Z';
  const skirt = 'M-14 -68C-22 -58 -32 -46 -34 -34C-34 -24 -32 -16 -30 -9C-10 -5 10 -5 30 -9C32 -16 34 -24 34 -34C32 -46 22 -58 14 -68Z';
  const sash = 'M-15 -70C-5 -67 5 -67 15 -70L16 -64C5 -61 -5 -61 -16 -64Z';
  const shoes = 'M-10 -6C-16 -6 -18 -2 -16 1L-5 1C-4 -3 -6 -6 -10 -6ZM10 -6C16 -6 18 -2 16 1L5 1C4 -3 6 -6 10 -6Z';
  const collar = 'M-7 -88C-4 -83 4 -83 7 -88C3 -89.5 -3 -89.5 -7 -88Z';
  const sleeves =
    arms === 'up'
      ? [
          [[-11, -84, 7], [-30, -88, 6.5], [-42, -108, 5.5]],
          [[11, -84, 7], [30, -88, 6.5], [42, -108, 5.5]],
        ]
      : [
          [[-11, -84, 7], [-20, -66, 6.5], [-10, -50, 6]],
          [[11, -84, 7], [20, -66, 6.5], [10, -50, 6]],
        ];
  const arm = (pts) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const hand = dot(x, y - (arms === 'up' ? 3 : 0), 4.2);
    return { lines: [d], fine: [hand], washes: [...DRESS.map((w) => ({ ...w, d: Z(d) })), { c: PAL.rose, o: 0.55, d: hand }] };
  };
  return merge(
    withChair ? chair() : {},
    {
      lines: [skirt, bodice, shoes],
      fine: ['M-30 -34C-12 -30 12 -30 30 -34', 'M-20 -26q-2 8 -3 14M20 -26q2 8 3 14', collar],
      washes: [...DRESS.map((w) => ({ ...w, d: `${skirt}${bodice}${hole}`, rule: 'evenodd' })), { c: PAL.ochre, o: 1, d: sash }, { c: PAL.red, o: 0.85, d: shoes }],
      whites: [collar],
    },
    arm(sleeves[0]),
    arm(sleeves[1]),
    place(princessHead({ mood }), `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`),
  );
}

/** Little motion strokes (path data) fanning out behind a moving thing at (x, y), going in direction deg. */
export function whoosh(x, y, deg, n = 3, len = 14, gap = 6) {
  const a = (deg * Math.PI) / 180;
  const [ux, uy] = [-Math.cos(a), -Math.sin(a)];
  const [nx, ny] = [-uy, ux];
  let d = '';
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap;
    const sx = x + nx * o + ux * 4;
    const sy = y + ny * o + uy * 4;
    d += `M${f(sx)} ${f(sy)}l${f(ux * len)} ${f(uy * len)}`;
  }
  return d;
}
