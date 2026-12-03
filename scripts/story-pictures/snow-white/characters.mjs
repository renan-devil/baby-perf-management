import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { bird, owl, trunk } from '../hansel-and-gretel/characters.mjs';

// Snow White: Snow White, the seven dwarfs, the Queen (and the Queen dressed up as an old woman), the
// huntsman, the prince, the magic mirror, the little cottage, the lanterns and the apple, drawn once
// here and placed in each picture with a transform (place); flip with scale(-1 1). The build only
// draws files named <n>.mjs, so this file is not a picture. Standing characters have their feet at
// y = 0 and look at us.

export { at, bird, compose, dot, f, limb, merge, oval, owl, place, trunk };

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
  return { lines: [d], fine: [h], washes: [{ c, o, d: Z(d) }, { c: hand, o: 0.45, d: h }] };
}

/** A leg (limb along pts) with a shoe pointing to dir (-1 left, 1 right). */
function leg(pts, skin, shoe, dir, size = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = oval(x + dir * 3 * size, y + 4 * size, 6.5 * size, 4 * size);
  return { lines: [d, s], washes: [...skin.map((w) => ({ ...w, d: Z(d) })), ...shoe.map((w) => ({ ...w, d: s }))] };
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'shut' (beaming, eyes closed),
 * 'sleep', 'wow' (eyes wide, mouth "o"), 'up' (looking up and right), 'peep' / 'peepL' (looking
 * right / left), 'laugh' (eyes shut, mouth open), 'calm' (eyes shut, gentle smile).
 */
function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4, mouth = true }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, dy = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, rr * 0.3), dot(ex + dx - 0.5, ey + dy - 0.6, rr * 0.3));
  };
  const smile = `M${-w} ${my}q${w} 5 ${2 * w} 0`;
  const grin = `M${-w - 1} ${my - 1}C${-w} ${my + 6.5} ${w} ${my + 6.5} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
  if (mood === 'laugh') {
    fine.push(shut(true));
    if (mouth) {
      fine.push(grin);
      washes.push({ c: PAL.red, o: 0.75, d: grin });
    }
  } else if (mood === 'shut' || mood === 'calm') {
    fine.push(shut(mood === 'shut'));
    if (mouth) fine.push(smile);
  } else if (mood === 'sleep') {
    fine.push(shut(false));
    if (mouth) fine.push(`M-1.5 ${my + 1}q1.5 1.2 3 0`);
  } else if (mood === 'wow') {
    eyes(0, 0, r + 0.4);
    if (mouth) fills.push(oval(0, my + 1.5, 2, 2.6));
  } else {
    const [dx, dy] = mood === 'up' ? [1.1, -1.1] : mood === 'peep' ? [1.3, 0] : mood === 'peepL' ? [-1.3, 0] : [0, 0];
    eyes(dx, dy);
    if (mouth) fine.push(smile);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// SNOW WHITE (feet at 0,0), about 100 tall, a little girl with a big round head (centre at SW_HEAD):
// short black hair cut in a bob with a fringe, a red ribbon tied in a bow, a pale face with rosy
// cheeks and red lips; a plain rose-red dress with a small white collar, slate shoes. Arms are limb
// centrelines from the shoulders (±13,-60); legs { pts, dir } from under the skirt.
// =============================================================================================
export const SW_HEAD = [0, -80];
export const SW_ARMS = {
  down: [
    [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
    [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
  ],
  folded: [
    [[-13, -60, 7], [-10, -48, 6.5], [-2, -44, 6]],
    [[13, -60, 7], [10, -48, 6.5], [3, -46, 6]],
  ],
};
export const SW_LEGS = {
  stand: [
    { pts: [[-6, -18, 5], [-6.5, -8, 4.5]], dir: -1 },
    { pts: [[6, -18, 5], [6.5, -8, 4.5]], dir: 1 },
  ],
  walk: [
    { pts: [[-7, -18, 5], [-11, -8, 4.5]], dir: -1 },
    { pts: [[7, -18, 5], [11, -8, 4.5]], dir: 1 },
  ],
  run: [
    { pts: [[-6, -18, 5], [-14, -13, 4.6], [-24, -16, 4.5]], dir: -1 },
    { pts: [[7, -18, 5], [14, -10, 4.6], [17, -5, 4.5]], dir: 1 },
  ],
};

const kidFace = 'M-11.5 6C-9 12.5 -4.5 15 0 15C4.5 15 9 12.5 11.5 6';
const kidFaceFill = 'M-13 -3C-13.6 9 -7 15 0 15C7 15 13.6 9 13 -3C10 -12 -10 -12 -13 -3Z';
const swHair =
  'M-10 9C-15.5 9.5 -18 5 -17 -2C-17 -14 -9 -21 0 -21C9 -21 17 -14 17 -2C18 5 15.5 9.5 10 9C12 4 13 -1 12 -5C8 -6 4 -8 2 -10C-1 -7 -6 -6 -12 -5C-13 -1 -12 4 -10 9Z';
const swBand = 'M-15.5 -10C-11 -17.5 11 -17.5 15.5 -10';
const swBow = 'M10 -15.5C6 -21 3 -21 3 -16C3 -11 6 -11 10 -15.5ZM10 -15.5C14 -22 18 -21 18 -16C18 -11 14 -10 10 -15.5Z';

/** Snow White's head, centre of the face at (0,0). */
export function snowHead({ mood = 'happy' } = {}) {
  // her own little red smile (red lips), unless her mouth is open
  const open = mood === 'wow' || mood === 'laugh';
  const m = faceMarks({ mood, ex: 4.6, ey: 2, my: 9, w: 3.2, mouth: open });
  const lips = mood === 'sleep' ? 'M-2 10q2 1.6 4 0q-2 -0.8 -4 0Z' : 'M-3.2 9C-1.5 12 1.5 12 3.2 9C1.5 9.8 -1.5 9.8 -3.2 9Z';
  return {
    lines: [kidFace, swHair],
    fine: [swBand, swBow, 'M0.5 4c1.4 1 1.4 2.2 -0.5 2.6', open ? '' : lips, ...m.fine].filter(Boolean),
    washes: [
      { c: PAL.rose, o: 0.16, d: kidFaceFill },
      { c: PAL.ink, o: 0.9, d: swHair },
      { c: PAL.slate, o: 0.35, d: swHair },
      { c: PAL.red, o: 0.95, d: swBow },
      { c: PAL.rose, o: 0.7, d: dot(-8.5, 7.5, 2.4) + dot(8.5, 7.5, 2.4) },
      ...(open ? [] : [{ c: PAL.red, o: 0.85, d: lips }]),
      ...m.washes,
    ],
    whites: [],
    fills: [...m.fills, dot(10, -15.5, 1.4)],
    glints: [...m.glints, 'M-11 -13C-8 -17 -4 -18.5 0 -18.5C-4 -17 -7 -15 -9 -12Z'],
  };
}

/**
 * Snow White. upper: only the part above her waist (y = -40). head: false leaves the head off (to
 * place it yourself, tilted, when she lies down). lace: 'tight' (a sky-blue lace tied round her
 * waist) or 'cut' (the lace snipped, its two ends springing loose).
 */
export function snowWhite({ mood = 'happy', tilt = 0, arms = SW_ARMS.down, legs = SW_LEGS.stand, upper = false, head = true, lace = '' } = {}) {
  const dress = upper
    ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40M6 -65C13 -63 15 -57 15 -50L15.5 -40'
    : 'M-6 -65C-13 -63 -15 -57 -15 -50C-17 -40 -20 -28 -22 -17C-8 -14 8 -14 22 -17C20 -28 17 -40 15 -50C15 -57 13 -63 6 -65';
  const fill = upper ? 'M-6 -65C-13 -63 -15 -57 -15 -50L-15.5 -40L15.5 -40L15 -50C15 -57 13 -63 6 -65Z' : Z(dress);
  const collar = 'M-8 -65C-7 -58 -2 -58 0 -61.5C2 -58 7 -58 8 -65C3 -66.5 -3 -66.5 -8 -65Z';
  const waist = 'M-15.3 -47C-5 -44.5 5 -44.5 15.3 -47';
  const legParts = upper ? [] : legs.map((l) => leg(l.pts, [{ c: PAL.rose, o: 0.25 }], [{ c: PAL.slate, o: 0.85 }], l.dir));
  const parts = [
    ...legParts,
    {
      lines: [dress, collar],
      fine: [waist, upper ? '' : 'M-10 -36q-2 10 -4 18M9 -34q2 9 3 16'].filter(Boolean),
      washes: [
        { c: PAL.red, o: 0.55, d: fill },
        { c: PAL.rose, o: 0.55, d: fill },
      ],
      whites: [collar],
    },
  ];
  if (lace === 'tight') {
    const band = 'M-15.6 -49C-5 -46 5 -46 15.6 -49L15.8 -44C5 -41 -5 -41 -15.8 -44Z';
    const bow = 'M2 -46l-7 -5l0 9ZM2 -46l7 -5l0 9Z';
    const ends = 'M1 -45l-4 9M3 -45l3 9';
    parts.push({ lines: [band], fine: [bow, ends], washes: [{ c: PAL.sky, o: 0.95, d: band + bow }] });
  } else if (lace === 'cut') {
    const left = 'M-15.6 -49C-10 -47 -6 -46.5 -3 -47L-3 -42C-6 -41.5 -10 -42 -15.8 -44Z';
    const right = 'M15.6 -49C10 -47 6 -46.5 4 -47L4 -42C6 -41.5 10 -42 15.8 -44Z';
    const loose = 'M-3 -47C-10 -52 -18 -50 -24 -56L-26 -52C-20 -46 -10 -46 -3 -42ZM4 -47C12 -50 20 -46 26 -52L28 -48C22 -42 12 -42 4 -42Z';
    parts.push({ lines: [left, right], fine: [loose], washes: [{ c: PAL.sky, o: 0.95, d: left + right + loose }] });
  }
  parts.push(...arms.map((a) => arm(a, PAL.red, 0.55, 4)));
  parts.push(...arms.map((a) => ({ washes: [{ c: PAL.rose, o: 0.55, d: Z(limb(a)) }] })));
  if (head) parts.push(place(snowHead({ mood }), `translate(${SW_HEAD[0]} ${SW_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

// =============================================================================================
// THE SEVEN DWARFS (feet at 0,0), about 86 tall to the tip of the cap at scale 1 (place them at
// about 0.72 next to Snow White): a pointed cap whose tip flops to the right, a round rosy nose, a big
// beard over a belted tunic, short legs and round boots. Each has his own colours (DWARVES[i]: cap,
// tunic, beard), so seven can stand together. Head centre at DW_HEAD; arms from the shoulders
// (±13,-36). legs: 'stand', 'sit' (sitting on the ground, legs to the front), 'dance' (one knee up).
// =============================================================================================
export const DWARVES = [
  { cap: PAL.red, coat: PAL.green, beard: 'white' },
  { cap: PAL.ochre, coat: PAL.slate, beard: PAL.terracotta },
  { cap: PAL.green, coat: PAL.terracotta, beard: 'white' },
  { cap: PAL.sky, coat: PAL.ochre, beard: PAL.grey },
  { cap: PAL.terracotta, coat: PAL.sky, beard: 'white' },
  { cap: PAL.slate, coat: PAL.red, beard: PAL.ochre },
  { cap: PAL.rose, coat: PAL.green, beard: PAL.grey },
];
export const DW_HEAD = [0, -50];
export const DW_ARMS = {
  down: [
    [[-13, -36, 6.5], [-17, -28, 6], [-18, -20, 5.6]],
    [[13, -36, 6.5], [17, -28, 6], [18, -20, 5.6]],
  ],
  up: [
    [[-13, -36, 6.5], [-21, -44, 6], [-26, -54, 5.6]],
    [[13, -36, 6.5], [21, -44, 6], [26, -54, 5.6]],
  ],
  // the right hand held up high (a lantern hangs from it), the left down
  lantern: [
    [[-13, -36, 6.5], [-17, -28, 6], [-18, -20, 5.6]],
    [[13, -36, 6.5], [23, -44, 6], [27, -58, 5.6]],
  ],
  lap: [
    [[-13, -36, 6.5], [-16, -26, 6], [-7, -20, 5.6]],
    [[13, -36, 6.5], [16, -26, 6], [7, -20, 5.6]],
  ],
};

/** A dwarf's head (centre of the face at 0,0) with his cap and beard. */
export function dwarfHead({ mood = 'happy', cap = PAL.red, beard = 'white' } = {}) {
  const face = 'M-11 -4C-12 2 -11 6 -9 8M11 -4C12 2 11 6 9 8';
  const faceFill = 'M-11 -6C-12 2 -9 9 0 9C9 9 12 2 11 -6C8 -10 -8 -10 -11 -6Z';
  const capD = 'M-12.5 -7C-13.5 -16 -7 -27 5 -34C11 -38 18 -37 17.5 -32C17 -29 13 -28 12 -25C11 -19 11.5 -13 12.5 -7C6 -10 -6 -10 -12.5 -7Z';
  const brim = 'M-12.5 -7C-6 -10 6 -10 12.5 -7L12.8 -3.5C6 -6.5 -6 -6.5 -12.8 -3.5Z';
  const beardD = 'M-11 0C-13.5 9 -10 21 0 26C10 21 13.5 9 11 0C9 5 5 7 0 7C-5 7 -9 5 -11 0Z';
  const tash = 'M-7 7C-4 4 -1 4.5 0 6C1 4.5 4 4 7 7C4 9.5 1.5 8.5 0 7.5C-1.5 8.5 -4 9.5 -7 7Z';
  const nose = oval(0, 3.5, 3.6, 3.2);
  const curls = 'M-6 13q2 2 0 4M0 15q2 2 0 4M6 13q-2 2 0 4M-3 20q1.5 2 0 3.5M3 20q-1.5 2 0 3.5';
  const m = faceMarks({ mood, ex: 4.6, ey: -0.6, my: 9, r: 1.7, w: 2.4, mouth: mood === 'wow' || mood === 'laugh' });
  const white = beard === 'white';
  const hair = white ? [{ c: PAL.grey, o: 0.3, d: beardD + tash }, { c: PAL.sky, o: 0.12, d: beardD }] : [{ c: beard, o: 0.8, d: beardD + tash }, { c: PAL.grey, o: 0.25, d: beardD }];
  return {
    lines: [face, beardD, capD, brim],
    fine: [tash, nose, curls, 'M-11 -2q-4 0 -2.5 5M11 -2q4 0 2.5 5', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.35, d: faceFill },
      ...hair,
      { c: cap, o: 0.85, d: capD + brim },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.red, o: 0.2, d: nose },
      { c: PAL.rose, o: 0.6, d: dot(-8, 2, 2.2) + dot(8, 2, 2.2) },
      ...m.washes,
    ],
    whites: white ? [beardD + tash] : [],
    fills: m.fills,
    glints: [...m.glints, dot(-1.2, 2.2, 0.9)],
  };
}

/** A lantern hanging from a hand at (x, y): a ring, a little glass box with a flame, a warm glow. */
export function lantern(x, y, glow = 1) {
  const ring = `M${x - 2.5} ${y + 3}C${x - 3} ${y - 3} ${x + 3} ${y - 3} ${x + 2.5} ${y + 3}`;
  const top = `M${x - 6} ${y + 6}L${x} ${y + 2}L${x + 6} ${y + 6}Z`;
  const box = `M${x - 5} ${y + 6}L${x + 5} ${y + 6}L${x + 5.5} ${y + 19}L${x - 5.5} ${y + 19}Z`;
  const flame = `M${x} ${y + 9}C${x + 3} ${y + 12} ${x + 2.5} ${y + 16} ${x} ${y + 16}C${x - 2.5} ${y + 16} ${x - 3} ${y + 12} ${x} ${y + 9}Z`;
  return {
    lines: [box, top],
    fine: [ring, flame, `M${x - 5.5} ${y + 19}l11 0l-1 2.4l-9 0Z`],
    washes: [
      ...(glow ? [{ c: PAL.ochre, o: 0.32 * glow, d: dot(x, y + 12, 22) }, { c: PAL.ochre, o: 0.3 * glow, d: dot(x, y + 12, 13) }] : []),
      { c: PAL.ochre, o: 0.5, d: box },
      { c: PAL.slate, o: 0.7, d: top },
      { c: PAL.red, o: 0.75, d: flame },
      { c: PAL.ochre, o: 0.9, d: flame },
    ],
  };
}

/** A dwarf: n picks his colours from DWARVES; lantern: true hangs a lantern from his raised right hand. */
export function dwarf({ n = 0, mood = 'happy', tilt = 0, arms = DW_ARMS.down, legs = 'stand', lantern: withLantern = false } = {}) {
  const { cap, coat, beard } = DWARVES[n % 7];
  const tunic = 'M-8 -40C-15 -38 -18 -30 -18 -22C-18 -18 -18 -14 -17 -10C-6 -8 6 -8 17 -10C18 -14 18 -18 18 -22C18 -30 15 -38 8 -40C3 -41 -3 -41 -8 -40Z';
  const belt = 'M-18 -21C-6 -19 6 -19 18 -21L18 -16.5C6 -14.5 -6 -14.5 -18 -16.5Z';
  const buckle = 'M-3 -21.5L3 -21.5L3 -14.5L-3 -14.5Z';
  const LEGS = {
    stand: [
      { pts: [[-6, -11, 7], [-6.5, -5, 6.6]], dir: -1 },
      { pts: [[6, -11, 7], [6.5, -5, 6.6]], dir: 1 },
    ],
    dance: [
      { pts: [[-6, -11, 7], [-7, -5, 6.6]], dir: -1 },
      { pts: [[6, -11, 7], [14, -14, 6.6], [18, -9, 6.4]], dir: 1 },
    ],
  };
  // sitting on the ground: no legs to see, only the boots poking out in front, under the tunic
  const sitBoots = `${oval(-9, -1, 7.5, 4.5)}${oval(9, -1, 7.5, 4.5)}`;
  const legParts = legs === 'sit' ? [{ lines: [sitBoots], washes: [{ c: PAL.terracotta, o: 0.8, d: sitBoots }, { c: PAL.grey, o: 0.5, d: sitBoots }] }] : LEGS[legs].map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.55 }], [{ c: PAL.terracotta, o: 0.8 }, { c: PAL.grey, o: 0.5 }], l.dir, 0.9));
  const parts = [
    ...legParts,
    {
      lines: [tunic, belt],
      fine: [buckle],
      washes: [
        { c: coat, o: 0.8, d: tunic },
        { c: PAL.terracotta, o: 0.7, d: belt },
        { c: PAL.slate, o: 0.4, d: belt },
        { c: PAL.ochre, o: 0.9, d: buckle },
      ],
    },
    ...arms.map((a) => arm(a, coat, 0.8, 3.6)),
    place(dwarfHead({ mood, cap, beard }), `translate(${DW_HEAD[0]} ${DW_HEAD[1]}) rotate(${tilt})`),
  ];
  if (withLantern) {
    const [x, y] = arms[1][arms[1].length - 1];
    parts.push(lantern(x, y + 2));
  }
  if (legs === 'sit') return merge(parts[0], place(merge(...parts.slice(1)), 'translate(0 8)'));
  return merge(...parts);
}

// =============================================================================================
// THE QUEEN (feet at 0,0), about 168 tall: a long slate-grey gown with a high grey collar and an ochre
// belt, auburn hair pinned up under a small gold crown with a red stone, a pale proud face (heavy
// eyelids, one eyebrow raised, nose in the air, a small closed smile). Head at QU_HEAD (drawn 1.1
// times bigger); arms from the shoulders (±18,-116).
// =============================================================================================
export const QU_HEAD = [0, -144];
export const QU_ARMS = {
  down: [
    [[-18, -116, 9], [-22, -98, 8.5], [-23, -80, 8]],
    [[18, -116, 9], [22, -98, 8.5], [23, -80, 8]],
  ],
  hips: [
    [[-18, -116, 9], [-30, -104, 8.5], [-20, -94, 8]],
    [[18, -116, 9], [30, -104, 8.5], [20, -94, 8]],
  ],
};
export function queenHead({ mood = 'proud' } = {}) {
  const face = 'M-11.5 -4C-12 7 -6 15 0 15C6 15 12 7 11.5 -4';
  const faceFill = `${face}C9 -11 -9 -11 -11.5 -4Z`;
  const hair = 'M-13 4C-16 -9 -9 -17 0 -17C9 -17 16 -9 13 4C12 -4 8 -8 3 -8C1 -6 -1 -6 -3 -8C-8 -8 -12 -4 -13 4Z';
  const crown = 'M-9 -14L-10.5 -26L-5 -20L0 -29L5 -20L10.5 -26L9 -14C3 -16 -3 -16 -9 -14Z';
  const stone = dot(0, -18.5, 1.8);
  const fine = ['M0.5 0.5l1.6 4.5l-1.8 0.6', 'M-12 -1q-3.5 0 -2.5 4.5M12 -1q3.5 0 2.5 4.5', stone];
  const fills = [];
  const glints = [];
  if (mood === 'cross') {
    fine.push('M-8.5 -4.5l6 2M8.5 -4.5l-6 2', 'M-3 10q3 -1.6 6 0');
    fills.push(dot(-4.5, 0.5, 1.6), dot(4.5, 0.5, 1.6));
  } else {
    // proud: heavy lids half over the eyes, one brow raised, a small satisfied smile
    fine.push('M-7.5 -0.5q3 -1.6 6 0M1.5 -0.5q3 -1.6 6 0', 'M-8 -6q3 -1.4 6 -0.6M2 -6.6q3.5 -2.6 7 -0.2', 'M-3 9.5q3 1.6 6 -0.4');
    fills.push(dot(-4.5, 0.6, 1.4), dot(4.5, 0.6, 1.4));
  }
  glints.push(dot(-0.6, -19.2, 0.6));
  return {
    lines: [face, hair, crown],
    fine,
    washes: [
      { c: PAL.rose, o: 0.2, d: faceFill },
      { c: PAL.terracotta, o: 0.8, d: hair },
      { c: PAL.ochre, o: 0.3, d: hair },
      { c: PAL.ochre, o: 0.95, d: crown },
      { c: PAL.red, o: 0.95, d: stone },
      { c: PAL.rose, o: 0.45, d: dot(-7.5, 5, 2) + dot(7.5, 5, 2) },
      ...(mood === 'cross' ? [] : [{ c: PAL.red, o: 0.7, d: 'M-3 9.5q3 2.4 6 -0.4q-3 0 -6 0.4Z' }]),
    ],
    fills,
    glints,
  };
}
export function queen({ mood = 'proud', tilt = -4, arms = QU_ARMS.down } = {}) {
  const gown = 'M-9 -122C-15 -121 -19 -118 -20 -110C-20.5 -106 -20 -103 -20 -100C-21 -76 -28 -38 -40 0C-14 4 14 4 40 0C28 -38 21 -76 20 -100C20 -112 17 -120 9 -122';
  const collar = 'M-10 -122L-16 -134L-7 -128L0 -130L7 -128L16 -134L10 -122C4 -124.5 -4 -124.5 -10 -122Z';
  const belt = 'M-20 -100C-7 -97 7 -97 20 -100L20.3 -95C7 -92 -7 -92 -20.3 -95Z';
    return merge(
    {
      lines: [gown, collar],
      fine: [belt, 'M-8 -88q-6 40 -16 84M8 -88q6 40 14 84M0 -92l0 92', 'M-36 -10q4 2 8 0M26 -12q4 2 8 0'],
      washes: [
        { c: PAL.slate, o: 0.8, d: Z(gown) },
        { c: PAL.grey, o: 0.25, d: Z(gown) },
        { c: PAL.grey, o: 0.55, d: collar },
        { c: PAL.ochre, o: 0.95, d: belt },
      ],
    },
    ...arms.map((a) => arm(a, PAL.slate, 0.8, 4.8)),
    place(queenHead({ mood }), `translate(${QU_HEAD[0]} ${QU_HEAD[1]}) rotate(${tilt}) scale(1.1)`),
  );
}

// =============================================================================================
// THE QUEEN DRESSED UP AS AN OLD WOMAN (feet at 0,0), about 130 tall, stooped and turned to the right:
// the same slate gown under a big grey hooded shawl; in the hood a powdered face with a long nose, a
// little sly smile and wisps of grey hair. Her right arm (screen right) reaches out to the right
// from the shoulder (14,-88) to OW_HAND; a basket hangs on her left arm.
// =============================================================================================
export const OW_HAND = [46, -84];
export function oldWoman({ hand = OW_HAND, basket = true, apples = false } = {}) {
  const gown = 'M-16 -88C-24 -76 -28 -50 -30 -30C-31 -18 -33 -8 -35 0C-14 4 12 4 30 0C27 -16 24 -36 22 -54C20 -70 16 -82 10 -90';
  const shawl = 'M30 -96C35 -108 33 -126 16 -132C-2 -136 -14 -124 -13 -108C-21 -100 -29 -84 -31 -64C-22 -56 -6 -58 6 -64C16 -72 25 -84 30 -96Z';
  const opening = 'M28 -98C32 -108 30 -120 20 -123C11 -125 5 -118 5 -110C5 -102 9 -95 16 -93C21 -92 26 -94 28 -98Z';
  const face = 'M8 -112C7 -104 10 -97 16 -95C20 -94 24 -96 26 -100';
  const nose = oval(20.5, -103.5, 3.2, 2.8);
  const hair = 'M7 -114C9 -120 16 -122 24 -120C26 -117 28 -115 28 -113C22 -117 14 -117 7 -114Z';
  const shoes = 'M-12 -1C-16 -3 -22 -2 -24 2L-12 2ZM10 -1C14 -3 20 -2 22 2L10 2Z';
  const fine = [
    'M-24 -80q6 6 14 6M-26 -70q8 4 18 4', 'M-10 -50q-3 24 -8 48M10 -50q3 24 6 48',
    face, nose, 'M14 -109q2.5 -1.6 5 0', 'M22 -110q2.5 -1.6 5 -0.4', 'M15.5 -99q5 3 10 -1', 'M10 -104q-1 2 0 4M12 -97q2 1 3 0',
  ];
  const parts = [
    {
      lines: [gown, shawl, opening, shoes],
      fine,
      washes: [
        { c: PAL.slate, o: 0.8, d: Z(gown) },
        { c: PAL.grey, o: 0.25, d: Z(gown) },
        { c: PAL.grey, o: 0.75, d: shawl + opening, rule: 'evenodd' },
        { c: PAL.slate, o: 0.15, d: shawl + opening, rule: 'evenodd' },
        { c: PAL.rose, o: 0.3, d: opening },
        { c: PAL.grey, o: 0.6, d: hair },
        { c: PAL.rose, o: 0.65, d: dot(13, -102, 2.4) },
        { c: PAL.rose, o: 0.9, d: nose },
        { c: PAL.slate, o: 0.8, d: shoes },
      ],
      fills: [dot(16.5, -107, 1.5), dot(24.6, -108, 1.4)],
    },
    arm([[14, -88, 9], [28, -82, 8.5], [hand[0] - 8, hand[1] + 1, 8], [hand[0], hand[1], 8]], PAL.grey, 0.75, 4.6),
  ];
  if (basket) {
    const b = 'M-38 -52L-8 -52L-11 -32C-16 -30 -30 -30 -35 -32Z';
    const handle = 'M-35 -52C-34 -72 -12 -72 -11 -52';
    parts.unshift({ lines: [b, handle], fine: ['M-36 -45l26 0M-35 -38l24 0M-30 -52l1 21M-23 -52l0 22M-16 -52l-1 21'], washes: [{ c: PAL.ochre, o: 0.75, d: b }, { c: PAL.terracotta, o: 0.35, d: b }] });
    if (apples) {
      const fruit = [[-31, -54], [-23, -56], [-15, -54]].map(([x, y]) => dot(x, y, 4.5)).join('');
      parts.unshift({ fine: [fruit], washes: [{ c: PAL.red, o: 0.85, d: fruit }] });
    }
    parts.push(arm([[-12, -86, 9], [-20, -78, 8.5], [-23, -69, 8]], PAL.grey, 0.75, 4.6));
  }
  return merge(...parts);
}

/** The apple, centre (0,0), radius r: red on the left side, white on the right, a stem and a leaf. */
export function apple(r = 9) {
  const k = r / 9;
  const body = transformPath0(`M0 -7C-4 -10 -10 -9 -10 -2C-10 6 -5 10 0 9C5 10 10 6 10 -2C10 -9 4 -10 0 -7Z`, k);
  const redHalf = transformPath0('M0 -7C-4 -10 -10 -9 -10 -2C-10 6 -5 10 0 9C-1 4 -1 -2 0 -7Z', k);
  const stem = transformPath0('M0 -7C0 -10 1 -12 2 -13', k);
  const leaf = transformPath0('M1 -11C4 -15 9 -15 10 -13C7 -10 3 -10 1 -11Z', k);
  return {
    lines: [body],
    fine: [stem, leaf],
    washes: [
      { c: PAL.red, o: 0.95, d: redHalf },
      { c: PAL.red, o: 0.4, d: redHalf },
      { c: PAL.rose, o: 0.3, d: body },
      { c: PAL.green, o: 0.9, d: leaf },
    ],
    glints: [transformPath0('M-6 -4C-6 -6 -4.6 -7 -3.4 -6.8C-4.4 -6 -5 -5 -5 -3.6Z', k)],
  };
}
const transformPath0 = (d, k) => (k === 1 ? d : place({ lines: [d] }, `scale(${k})`).lines[0]);

// =============================================================================================
// THE HUNTSMAN (feet at 0,0), about 150 tall, kind: a green hat with a red feather, a short brown
// beard, a brown coat to the knee with a belt, slate trousers, brown boots. Head at HU_HEAD (drawn
// 1.15 times bigger); arms from the shoulders (±20,-108).
// =============================================================================================
export const HU_HEAD = [0, -130];
export const HU_ARMS = {
  down: [
    [[-20, -108, 10], [-25, -90, 9.5], [-27, -72, 9]],
    [[20, -108, 10], [25, -90, 9.5], [27, -72, 9]],
  ],
};
export function huntsmanHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -4C-13 8 -7 15 0 15C7 15 13 8 12.5 -4C10 -11 -10 -11 -12.5 -4Z';
  const beard = 'M-12.6 4C-14 13 -8 20 0 21C8 20 14 13 12.6 4C10 9 6 11 0 11C-6 11 -10 9 -12.6 4Z';
  const crown = 'M-13 -6C-14 -14 -10 -22 0 -22C10 -22 14 -14 13 -6';
  const brim = 'M-22 -6C-14 -10 14 -10 22 -6C18 -2 -18 -2 -22 -6Z';
  const feather = 'M8 -14C14 -24 20 -30 28 -32C26 -24 20 -18 10 -12Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 7.5, w: 3.4 });
  return {
    lines: [face, beard, crown, brim],
    fine: [feather, 'M10 -13l10 -12', 'M-12.6 0q-4.5 0 -3 6M12.6 0q4.5 0 3 6', 'M0.5 2c1.8 1.3 1.8 2.8 -0.6 3.2', 'M-8 -3.5q3 -2.4 6 -0.6M2 -4q3 -1.8 6 0.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: face },
      { c: PAL.terracotta, o: 0.75, d: beard },
      { c: PAL.slate, o: 0.35, d: beard },
      { c: PAL.green, o: 0.85, d: `${crown}C10 -8 -10 -8 -13 -6Z${brim}` },
      { c: PAL.slate, o: 0.2, d: `${crown}Z` },
      { c: PAL.red, o: 0.9, d: feather },
      { c: PAL.rose, o: 0.6, d: dot(-8, 5, 2.3) + dot(8, 5, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export function huntsman({ mood = 'happy', tilt = 0, arms = HU_ARMS.down } = {}) {
  const coat = 'M-9 -116C-20 -113 -23 -103 -23 -90C-24 -72 -26 -56 -27 -42C-9 -38 9 -38 27 -42C26 -56 24 -72 23 -90C23 -103 20 -113 9 -116';
  const belt = 'M-23.5 -76C-8 -73 8 -73 23.5 -76L23.8 -70C8 -67 -8 -67 -23.8 -70Z';
  const legs = [
    { pts: [[-9, -44, 12], [-10, -24, 11], [-11, -9, 11]], dir: -1 },
    { pts: [[9, -44, 12], [10, -24, 11], [11, -9, 11]], dir: 1 },
  ];
  return merge(
    ...legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.7 }], [{ c: PAL.terracotta, o: 0.8 }, { c: PAL.ink, o: 0.35 }], l.dir, 1.4)),
    {
      lines: [coat],
      fine: [belt, 'M0 -114L0 -42', 'M-4 -104l8 0M-4 -92l8 0', 'M-12 -114l6 10M12 -114l-6 10'],
      washes: [
        { c: PAL.terracotta, o: 0.7, d: Z(coat) },
        { c: PAL.grey, o: 0.45, d: Z(coat) },
        { c: PAL.ink, o: 0.45, d: belt },
      ],
    },
    ...arms.map((a) => arm(a, PAL.terracotta, 0.7, 5.4)),
    ...arms.map((a) => ({ washes: [{ c: PAL.grey, o: 0.45, d: Z(limb(a)) }] })),
    place(huntsmanHead({ mood }), `translate(${HU_HEAD[0]} ${HU_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

// =============================================================================================
// THE PRINCE (feet at 0,0), about 150 tall: short brown hair under a simple gold crown, a sky-blue
// tunic with an ochre belt, slate hose, brown boots. Head at PR_HEAD (1.15 times bigger); arms
// from the shoulders (±19,-108).
// =============================================================================================
export const PR_HEAD = [0, -130];
export function princeHead({ mood = 'happy' } = {}) {
  const face = 'M-12.5 -4C-13 8 -7 15 0 15C7 15 13 8 12.5 -4C10 -11 -10 -11 -12.5 -4Z';
  const hair = 'M-13.5 2C-16 -10 -9 -18 0 -18C9 -18 16 -10 13.5 2C12 -4 9 -8 4 -8C0 -6 -6 -9 -10 -6C-12 -4 -13 -1 -13.5 2Z';
  const crown = 'M-10 -15L-11 -25L-6 -20L0 -26L6 -20L11 -25L10 -15C4 -17 -4 -17 -10 -15Z';
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, w: 3.6 });
  return {
    lines: [face, hair, crown],
    fine: ['M-12.6 0q-4.5 0 -3 6M12.6 0q4.5 0 3 6', 'M0.5 2c1.8 1.3 1.8 2.8 -0.6 3.2', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: face },
      { c: PAL.terracotta, o: 0.8, d: hair },
      { c: PAL.grey, o: 0.4, d: hair },
      { c: PAL.ochre, o: 0.95, d: crown },
      { c: PAL.rose, o: 0.6, d: dot(-8, 6, 2.3) + dot(8, 6, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export const PR_LEGS = {
  stand: [
    { pts: [[-8, -52, 11], [-9, -30, 10], [-10, -9, 9.5]], dir: -1 },
    { pts: [[8, -52, 11], [9, -30, 10], [10, -9, 9.5]], dir: 1 },
  ],
  dance: [
    { pts: [[-8, -52, 11], [-12, -30, 10], [-16, -9, 9.5]], dir: -1 },
    { pts: [[8, -52, 11], [20, -38, 10], [22, -18, 9.5]], dir: 1 },
  ],
};
export function prince({ mood = 'happy', tilt = 0, arms, legs = PR_LEGS.stand } = {}) {
  const tunic = 'M-9 -116C-19 -113 -22 -103 -22 -90C-23 -76 -24 -62 -25 -50C-9 -46 9 -46 25 -50C24 -62 23 -76 22 -90C22 -103 19 -113 9 -116';
  const belt = 'M-22.6 -80C-8 -77 8 -77 22.6 -80L22.9 -74C8 -71 -8 -71 -22.9 -74Z';
  const neck = 'M-9 -116C-4 -110 4 -110 9 -116';
  return merge(
    ...legs.map((l) => leg(l.pts, [{ c: PAL.slate, o: 0.7 }], [{ c: PAL.terracotta, o: 0.85 }, { c: PAL.grey, o: 0.4 }], l.dir, 1.3)),
    {
      lines: [tunic],
      fine: [belt, neck, 'M-12 -66q-2 8 -4 14M12 -66q2 8 4 14'],
      washes: [
        { c: PAL.sky, o: 0.9, d: Z(tunic) },
        { c: PAL.slate, o: 0.2, d: Z(tunic) },
        { c: PAL.ochre, o: 0.95, d: belt },
      ],
    },
    ...arms.map((a) => arm(a, PAL.sky, 0.9, 5)),
    place(princeHead({ mood }), `translate(${PR_HEAD[0]} ${PR_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

// =============================================================================================
// THE LITTLE COTTAGE (ground at y = 0, centre x = 0), 120 wide: rough terracotta walls, a big ochre
// thatched roof, a little round-topped door, two small windows, a crooked chimney with a curl of
// smoke. lit: warm light in the windows.
// =============================================================================================
export function cottage({ lit = false } = {}) {
  const walls = 'M-50 0L-50 -54L50 -54L50 0Z';
  const roof = 'M-62 -50C-40 -80 -20 -98 0 -104C20 -98 40 -80 62 -50C30 -56 -30 -56 -62 -50Z';
  const chimney = 'M24 -86L24 -110L36 -110L36 -76';
  const door = 'M-10 0L-10 -26C-10 -34 10 -34 10 -26L10 0';
  const win = (x) => `M${x - 9} -42L${x + 9} -42L${x + 9} -26L${x - 9} -26Z`;
  const panes = (x) => `M${x} -42L${x} -26M${x - 9} -34L${x + 9} -34`;
  const smoke = 'M30 -114C24 -122 36 -128 30 -136C26 -142 34 -148 30 -154';
  return {
    lines: [walls, roof, chimney, door, win(-32), win(32)],
    fine: [
      panes(-32), panes(32), smoke, 'M6 -14l0 2',
      'M-46 -60q10 -4 20 -2M-40 -70q8 -6 16 -6M10 -76q12 0 20 6M32 -62q10 2 18 6M-20 -88q8 -4 16 -4',
      'M-46 -12l8 0M30 -8l10 0M-30 -18l6 0M40 -18l6 0',
    ],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: walls },
      { c: PAL.ochre, o: 0.25, d: walls },
      { c: PAL.ochre, o: 0.85, d: roof },
      { c: PAL.terracotta, o: 0.3, d: roof },
      { c: PAL.slate, o: 0.6, d: 'M24 -86L24 -110L36 -110L36 -76L30 -80Z' },
      { c: PAL.green, o: 0.7, d: `${door}Z` },
      { c: lit ? PAL.ochre : PAL.sky, o: lit ? 0.95 : 0.6, d: win(-32) + win(32) },
      ...(lit ? [{ c: PAL.ochre, o: 0.5, d: win(-32) + win(32) }] : []),
    ],
  };
}

// =============================================================================================
// A DWARF'S LITTLE BED (feet on the floor at y = 0, centre x = 0), 44 wide, seen from the foot: a
// round-topped wooden headboard, a white pillow and a white cover with a stripe in its owner's colour.
// =============================================================================================
export function bed(trim = PAL.red) {
  const head = 'M-20 -36L-20 -64C-20 -76 20 -76 20 -64L20 -36';
  const pillow = 'M-15 -52C-15 -60 15 -60 15 -52C15 -47 -15 -47 -15 -52Z';
  const cover = 'M-22 -44C-10 -47 10 -47 22 -44L22 -10C10 -8 -10 -8 -22 -10Z';
  const stripe = 'M-22 -38C-10 -41 10 -41 22 -38L22 -33C10 -36 -10 -36 -22 -33Z';
  const legs = 'M-20 -10L-20 0M20 -10L20 0';
  const board = 'M-20 -44L-20 -64C-20 -76 20 -76 20 -64L20 -44Z';
  return {
    lines: [head, cover, legs],
    fine: [pillow, stripe, 'M-6 -20q6 3 12 0'],
    washes: [
      { c: PAL.terracotta, o: 0.65, d: board + pillow, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.35, d: board + pillow, rule: 'evenodd' },
      { c: PAL.grey, o: 0.15, d: pillow + cover },
      { c: trim, o: 0.85, d: stripe },
    ],
  };
}

// =============================================================================================
// THE COTTAGE WINDOW, seen close up (picture 6 and 8): the wall on the right of x = wx - 70 with
// a window centred at (wx, wy), 104 wide and 88 tall, green shutters open, a sill. inside: a list
// of characters to put behind the window (they are drawn before the sill).
// =============================================================================================
export function windowWall(wx, wy) {
  const x0 = wx - 52;
  const x1 = wx + 52;
  const y0 = wy - 44;
  const y1 = wy + 44;
  const hole = `M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}L${x0} ${y1}Z`;
  const wall = `M${wx - 84} 300L${wx - 84} 62C${wx} 56 ${wx + 100} 60 410 58L410 300Z`;
  const roof = `M${wx - 110} 72C${wx - 40} 56 ${wx + 60} 44 410 30L410 -10L${wx - 60} -10C${wx - 80} 20 ${wx - 100} 50 ${wx - 110} 72Z`;
  const sill = `M${x0 - 10} ${y1}L${x1 + 10} ${y1}L${x1 + 8} ${y1 + 10}L${x0 - 8} ${y1 + 10}Z`;
  const shutterL = `M${x0} ${y0}L${x0 - 30} ${y0 + 6}L${x0 - 30} ${y1 - 4}L${x0} ${y1}`;
  const shutterR = `M${x1} ${y0}L${x1 + 30} ${y0 + 6}L${x1 + 30} ${y1 - 4}L${x1} ${y1}`;
  const shutters = `${shutterL}Z${shutterR}Z`;
  return {
    back: {
      lines: [`M${wx - 84} 300L${wx - 84} 64`],
      fine: [
        `M${wx + 70} 150l12 0M${wx + 64} 230l14 0M${wx - 74} 240l12 0M${wx + 40} 276l12 0M${wx - 60} 110l10 0`,
        `M${wx - 90} 66C${wx - 30} 52 ${wx + 40} 42 410 30M${wx - 60} 40q10 -4 18 -2M${wx} 30q12 -6 24 -4M${wx + 70} 20q10 -4 20 -2`,
      ],
      washes: [
        { c: PAL.terracotta, o: 0.5, d: wall + shutters + hole, rule: 'evenodd' },
        { c: PAL.ochre, o: 0.2, d: wall + hole, rule: 'evenodd' },
        { c: PAL.ochre, o: 0.85, d: roof },
        { c: PAL.terracotta, o: 0.3, d: roof },
      ],
    },
    front: {
      lines: [hole, sill, shutterL, shutterR],
      fine: [`M${x0 - 30} ${wy}L${x0} ${wy}M${x1} ${wy}L${x1 + 30} ${wy}`],
      washes: [
        { c: PAL.green, o: 0.75, d: shutters },
        { c: PAL.terracotta, o: 0.7, d: sill },
        { c: PAL.grey, o: 0.3, d: sill },
      ],
    },
  };
}

/** Ribbons for sale hanging from a hand at (x, y): wavy bands in sky, ochre, green and rose. */
export function ribbons(x, y) {
  const cols = [PAL.sky, PAL.ochre, PAL.green, PAL.rose];
  const out = { lines: [], fine: [], washes: [] };
  cols.forEach((c, i) => {
    const dx = (i - 1.5) * 5;
    const len = 46 + (i % 2) * 10;
    const pts = [[x + dx * 0.4, y + 2, 4], [x + dx + 4, y + len * 0.3, 4], [x + dx - 3, y + len * 0.6, 4], [x + dx * 1.6 + 3, y + len, 4]];
    const d = limb(pts);
    out.fine.push(d + 'Z');
    out.washes.push({ c, o: 0.9, d: d + 'Z' });
  });
  return out;
}

/** Little scissors, the pivot at (0,0), the blades pointing down (open a little), rings at the top. */
export function scissors() {
  const blades = 'M-1 0L-6 26L-3 26L1 2ZM1 0L8 25L5 26L-1 2Z';
  const rings = `${oval(-5, -8, 4, 5)}${oval(5, -8, 4, 5)}`;
  return {
    lines: [blades],
    fine: [rings, 'M-3 -3L-1 0M3 -3L1 0'],
    washes: [{ c: PAL.grey, o: 0.5, d: blades }, { c: PAL.sky, o: 0.3, d: blades }, { c: PAL.red, o: 0.8, d: rings }],
    fills: [dot(0, 0.5, 1.2)],
  };
}
