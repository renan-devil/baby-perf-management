import { PAL, hatch, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Magic Table, the Gold Donkey and the Stick in the Sack: the characters and props shared by the
// ten pictures, drawn once here and placed in each picture with a transform (place). The build only
// draws files named <n>.mjs, so this file is not a picture. Standing characters have their feet at
// y = 0 and face us; animals are seen from the side, facing right (flip with scale(-1 1)).
//
// Who is who, always in the same colours:
//  - the old tailor: white beard, round spectacles, white shirt, slate waistcoat, ochre tape measure;
//  - the eldest son (carpenter): red knitted cap with a pompom, ochre shirt;
//  - the second son (miller): slate flat cap, sky-blue shirt;
//  - the youngest son (woodturner): ochre straw hat with a red band, green shirt;
//  - the innkeeper: round and bald, big black moustache, rose shirt, white apron;
//  - the goat (white), the grey gold-donkey, the little ochre table with a carved heart, the sack.

export { at, compose, dot, f, limb, merge, oval, place };

const close = (list) => list.map((d) => `${d}Z`).join('');

/** A gold coin of radius r at (0,0). */
export function coin(r = 6) {
  const d = dot(0, 0, r);
  return { lines: [], fine: [d, dot(0, 0, r * 0.55)], washes: [{ c: PAL.ochre, o: 0.9, d }] };
}

// ---------------------------------------------------------------------------------------------
// Faces. Eyes at (±5, -1), mouth at y = my. mood: 'happy', 'beam' (eyes shut with joy), 'cross',
// 'sad', 'wow', 'shout' (mouth wide open), 'sleep', 'peek' (one eye open, pretending), 'sly'
// (sideways look, smirk), 'ow' (eyes squeezed, mouth open). look: eyes to the side (-2 … 2).
function faceMarks(mood, look = 0, my = 8, mouth = true) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eyes = (dx = look, r = 1.8) => {
    fills.push(dot(-5 + dx, -1, r), dot(5 + dx, -1, r));
    glints.push(dot(-5.5 + dx, -1.6, 0.55), dot(4.5 + dx, -1.6, 0.55));
  };
  const open = (w, h) => {
    const d = `M${-w} ${my - 1}C${-w} ${my + h} ${w} ${my + h} ${w} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w} ${my - 1}Z`;
    fine.push(d);
    washes.push({ c: PAL.red, o: 0.85, d });
  };
  if (mood === 'happy') {
    eyes();
    if (mouth) fine.push(`M-5 ${my - 1}q5 4.5 10 0`);
  } else if (mood === 'beam') {
    fine.push('M-8 0q3 -3.5 6 0M2 0q3 -3.5 6 0');
    open(5, 6);
  } else if (mood === 'cross') {
    eyes(look, 1.7);
    fine.push('M-10 -8l7 3.5M10 -8l-7 3.5');
    if (mouth) fine.push(`M-4.5 ${my + 1}q4.5 -4 9 0`);
  } else if (mood === 'sad') {
    eyes(look, 1.7);
    fine.push('M-9 -5l6 -3.5M9 -5l-6 -3.5');
    if (mouth) fine.push(`M-4 ${my + 1}q4 -3 8 0`);
  } else if (mood === 'wow') {
    eyes(look, 2.2);
    fine.push('M-9 -8q3 -3 6 -1M3 -9q3 -2 6 1');
    fills.push(oval(0, my + 1, 2.6, 3.4));
  } else if (mood === 'shout') {
    eyes(look, 2);
    fine.push('M-9 -8q3 -3 6 -1M3 -9q3 -2 6 1');
    open(5, 7);
  } else if (mood === 'sleep') {
    fine.push('M-8 -1q3 2.5 6 0M2 -1q3 2.5 6 0', `M-2 ${my}q2 1.5 4 0`);
  } else if (mood === 'peek') {
    fine.push('M-8 -1q3 2.5 6 0');
    fills.push(dot(6 + look, -1, 1.7));
    glints.push(dot(5.5 + look, -1.6, 0.5));
    fine.push('M2 -4.5l7 0.5', `M-3 ${my}q4 2 7 -2`);
  } else if (mood === 'sly') {
    eyes(look, 1.7);
    fine.push('M-8.5 -3.5l7 0.5M1.5 -3l7 -0.5');
    if (mouth) fine.push(`M-5 ${my}q5 3 9 -2`);
  } else if (mood === 'ow') {
    fine.push('M-9 -4l5 2.5l-5 2.5M9 -4l-5 2.5l5 2.5', 'M-10 -9l6 2M10 -9l-6 2');
    open(5.5, 8);
  }
  return { fine, fills, glints, washes };
}

/** A face oval with nose and rosy cheeks (centre 0,0). */
function faceBase(rx = 13, ry = 15) {
  const face = oval(0, 0, rx, ry);
  return {
    lines: [face],
    fine: ['M0.6 2c2.6 1.6 2.6 3.6 -0.6 4.2'],
    washes: [
      { c: PAL.rose, o: 0.32, d: face },
      { c: PAL.rose, o: 0.6, d: dot(-rx + 4, 5, 2.6) + dot(rx - 4, 5, 2.6) },
    ],
  };
}

// The old tailor's head: bald and shiny, white tufts over the ears, bushy brows, round spectacles,
// a white beard and moustache.
export function tailorHead({ mood = 'happy', look = 0 } = {}) {
  const tufts = 'M-12 -8C-17 -10 -20 -6 -18 -2C-20 1 -18 5 -14 4C-13 0 -12 -4 -12 -8ZM12 -8C17 -10 20 -6 18 -2C20 1 18 5 14 4C13 0 12 -4 12 -8Z';
  const beard = 'M-11 5C-12 14 -6 22 0 25C6 22 12 14 11 5C7 9 3 10 0 9C-3 10 -7 9 -11 5Z';
  const tache = 'M0 6C-4 4 -8 5 -10 8C-6 9 -3 9 0 8C3 9 6 9 10 8C8 5 4 4 0 6Z';
  const specs = dot(-5, -1, 4.2) + dot(5, -1, 4.2);
  const m = faceMarks(mood, look, 13, false);
  return merge(faceBase(), {
    lines: [beard],
    fine: [
      tufts,
      tache,
      specs,
      'M-0.8 -1.5q0.8 -1 1.6 0',
      'M-2 15q0 4 1 7M3 14q1 4 0 6',
      mood === 'cross' || mood === 'sad' ? '' : 'M-10 -8q4 -3 8 -1M2 -9q4 -2 8 1',
      ...m.fine,
    ],
    washes: [{ c: PAL.grey, o: 0.4, d: tufts }],
    whites: [beard],
    // an open mouth sits on the white beard, so it is drawn in ink
    fills: [...m.fills, ...m.washes.map((w) => w.d)],
    glints: [...m.glints, 'M-7 -12q4 -3 8 -3.5q-4 1.5 -8 3.5Z'],
  });
}

// The eldest son's head: ginger fringe and a red knitted cap whose floppy tip ends in a pompom.
export function eldestHead({ mood = 'happy', look = 0 } = {}) {
  const fringe = 'M-13 -3C-15 -10 -10 -13 -4 -12C-2 -9 4 -9 6 -12C10 -12 15 -9 13 -3C9 -7 -9 -7 -13 -3Z';
  const cap = 'M-15 -8C-17 -22 -6 -28 2 -28C10 -28 17 -22 15 -8Z';
  const tip = 'M8 -26C20 -30 28 -24 28 -12';
  const band = 'M-15 -8C-6 -11 6 -11 15 -8L15 -13C6 -16 -6 -16 -15 -13Z';
  const m = faceMarks(mood, look);
  return merge(faceBase(), {
    lines: [cap, tip, band, dot(28, -10, 4)],
    fine: [fringe, 'M-10 -14l0 4M-5 -15l0 4M0 -15l0 4M5 -15l0 4M10 -14l0 4', ...m.fine],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: fringe },
      { c: PAL.red, o: 0.8, d: `${cap}${tip}C24 -20 18 -24 10 -22Z` },
      { c: PAL.red, o: 0.5, d: band + dot(28, -10, 4) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  });
}

// The second son's head: straw-coloured hair and a soft slate miller's cap with a short peak.
export function secondHead({ mood = 'happy', look = 0 } = {}) {
  const hair = 'M-13 -2C-17 -6 -16 -11 -13 -10M13 -2C17 -6 16 -11 13 -10';
  const hairFill = 'M-13 -2C-17 -6 -16 -11 -13 -10L-12 -6ZM13 -2C17 -6 16 -11 13 -10L12 -6Z';
  const cap = 'M-15 -9C-18 -22 -8 -27 0 -27C10 -27 18 -22 15 -9C6 -12 -6 -12 -15 -9Z';
  const peak = 'M4 -11C10 -14 20 -14 24 -10C18 -7 10 -7 4 -8Z';
  const m = faceMarks(mood, look);
  return merge(faceBase(), {
    lines: [cap, peak, hair],
    fine: ['M-12 -6q4 -4 8 -2M4 -7q4 -3 8 0', 'M-4 -18l1 1M5 -21l1 1M-9 -14l1 1', ...m.fine],
    washes: [
      { c: PAL.ochre, o: 0.75, d: hairFill + 'M-12 -6C-10 -10 -4 -10 -2 -8L-12 -4ZM12 -6C10 -10 4 -10 2 -8L12 -4Z' },
      { c: PAL.slate, o: 0.75, d: cap + peak },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  });
}

// The youngest son's head: dark curls and a wide ochre straw hat with a red band.
export function youngestHead({ mood = 'happy', look = 0, hat = true } = {}) {
  const curls = 'M-13 -4C-17 -6 -17 -12 -13 -13C-14 -18 -8 -20 -5 -17C-3 -21 3 -21 5 -17C8 -20 14 -18 13 -13C17 -12 17 -6 13 -4C10 -9 -10 -9 -13 -4Z';
  const crown = 'M-12 -13C-13 -24 -7 -29 0 -29C7 -29 13 -24 12 -13Z';
  const brim = oval(0, -13, 25, 5);
  const bandD = 'M-12 -15C-4 -17 4 -17 12 -15L12 -19C4 -21 -4 -21 -12 -19Z';
  const m = faceMarks(mood, look);
  const head = {
    lines: [curls],
    fine: [...m.fine],
    washes: [{ c: PAL.slate, o: 0.8, d: curls }, ...m.washes],
    fills: m.fills,
    glints: m.glints,
  };
  if (hat) {
    head.lines.push(brim, crown);
    head.fine.push(hatch(-20, -12, 20, -12, 7, 4, 80, 4), bandD);
    head.washes.push({ c: PAL.ochre, o: 0.85, d: `${brim}${crown}` }, { c: PAL.red, o: 0.85, d: bandD });
  }
  return merge(faceBase(), head);
}

// The innkeeper's head: round and bald with a shiny dome, dark tufts over the ears, a red button nose
// and a big black moustache curled at the ends.
const IK_TACHE =
  'M0 5C-5 2 -11 3 -15 7C-17 9 -21 8 -20 4C-19 8 -14 10 -7 9C-4 9 -1 8 0 7C1 8 4 9 7 9C14 10 19 8 20 4C21 8 17 9 15 7C11 3 5 2 0 5Z';
export function innkeeperHead({ mood = 'sly', look = 0 } = {}) {
  const face = oval(0, 0, 15, 15);
  const tufts = 'M-14 -6C-19 -8 -21 -3 -18 0C-21 3 -18 7 -15 5ZM14 -6C19 -8 21 -3 18 0C21 3 18 7 15 5Z';
  const m = faceMarks(mood, look, 13);
  return {
    lines: [face, tufts],
    fine: ['M-7 -10q-2 1 -3 3', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.4, d: face },
      { c: PAL.rose, o: 0.7, d: dot(-10, 6, 3) + dot(10, 6, 3) },
      { c: PAL.red, o: 0.75, d: dot(0, 2.5, 3.4) },
      { c: PAL.ink, o: 0.8, d: tufts },
      ...m.washes,
    ],
    fills: [IK_TACHE, ...m.fills],
    glints: [...m.glints, 'M-6 -11q4 -3 9 -3q-5 1 -9 3Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// Bodies (feet at 0,0), about 145 tall to the top of the head. The head sits at HEAD (0, -130),
// turned by tilt. arms: two limb centrelines from the shoulders (about ±18, -108), each ending in a
// round hand. legs: a pose name from LEGS or two centrelines from the hips (±9, -60).
// upper: only the part above y = -58 (behind a table). belly: the innkeeper's round tummy.
export const HEAD = [0, -134];
export const ARMS = {
  down: [
    [[-18, -106, 10], [-23, -88, 9], [-25, -70, 9]],
    [[18, -106, 10], [23, -88, 9], [25, -70, 9]],
  ],
  up: [
    [[-18, -106, 10], [-30, -122, 9], [-38, -142, 9]],
    [[18, -106, 10], [30, -122, 9], [38, -142, 9]],
  ],
};
export const LEGS = {
  stand: [
    [[-9, -62, 13], [-10, -32, 11], [-10, -7, 10]],
    [[9, -62, 13], [10, -32, 11], [10, -7, 10]],
  ],
  walk: [
    [[-8, -62, 13], [-15, -32, 11], [-22, -7, 10]],
    [[8, -62, 13], [14, -32, 11], [20, -7, 10]],
  ],
  tiptoe: [
    [[-8, -62, 13], [-12, -34, 11], [-16, -9, 10]],
    [[8, -62, 13], [26, -44, 11], [30, -22, 10]],
  ],
  hop: [
    [[-8, -62, 13], [-22, -44, 11], [-16, -22, 10]],
    [[8, -62, 13], [24, -46, 11], [34, -34, 10]],
  ],
};

function shoe(pts, c) {
  const [x0, y0] = pts[pts.length - 2];
  const [x, y] = pts[pts.length - 1];
  const a = Math.round((Math.atan2(y - y0, x - x0) * 180) / Math.PI - 90);
  const dir = x >= 0 ? 1 : -1;
  const d = transformPath(`M-6 -2C-7 4 -4 7 2 7L${8 * dir} 7C${11 * dir} 7 ${11 * dir} 2 ${6 * dir} -1Z`, `translate(${x} ${y}) rotate(${a})`);
  return { lines: [d], washes: [{ c, o: 0.85, d }] };
}

function arm(pts, sleeve, o = 0.6) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, 4.8);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.5, d: h }] };
}

function body({ shirt, so = 0.6, trousers = PAL.slate, shoes = PAL.terracotta, arms, legs, upper, belly, extra = [], head, tilt = 0 }) {
  const torso = belly
    ? 'M-14 -114C-28 -110 -36 -96 -36 -80C-36 -68 -30 -60 -20 -57L20 -57C30 -60 36 -68 36 -80C36 -96 28 -110 14 -114Z'
    : 'M-14 -114C-20 -112 -22 -104 -22 -92C-22 -80 -21 -70 -20 -58L20 -58C21 -70 22 -80 22 -92C22 -104 20 -112 14 -114Z';
  const top = torso;
  const parts = [];
  if (!upper) {
    const L = typeof legs === 'string' ? LEGS[legs] : legs;
    for (const p of L) {
      const d = limb(p);
      parts.push({ lines: [d], washes: [{ c: trousers, o: 0.62, d: `${d}Z` }] }, shoe(p, shoes));
    }
  }
  parts.push({ lines: [top], washes: shirt ? [{ c: shirt, o: so, d: top }] : [], fine: ['M-4 -114l0 5M4 -114l0 5'] });
  parts.push(...extra);
  for (const a of arms) parts.push(arm(a, shirt ?? PAL.grey, shirt ? so : 0.25));
  parts.push(place(head, `translate(${HEAD[0]} ${HEAD[1]}) rotate(${tilt}) scale(1.25)`));
  return merge(...parts);
}

/** The old tailor: white shirt, slate waistcoat, a tape measure round his neck, grey trousers. */
export function tailor({ mood = 'happy', look = 0, tilt = 0, arms = ARMS.down, legs = 'stand', upper = false } = {}) {
  const vest = 'M-21 -100C-22 -90 -22 -76 -21 -60L-4 -60L-2 -70L-10 -112C-16 -110 -20 -106 -21 -100ZM21 -100C22 -90 22 -76 21 -60L4 -60L2 -70L10 -112C16 -110 20 -106 21 -100Z';
  const tape = 'M-9 -113C-8 -100 -6 -88 -7 -78M9 -113C8 -100 6 -88 7 -80';
  const tapeFill = 'M-9 -113C-8 -100 -6 -88 -7 -78L-4 -78C-3 -88 -5 -100 -6 -113ZM9 -113C8 -100 6 -88 7 -80L4 -80C3 -88 5 -100 6 -113Z';
  const extra = [
    {
      lines: [vest],
      fine: [tape, 'M-8 -96l3 0M-8 -90l3 0M-7 -84l3 0M5 -96l3 0M5 -90l3 0', dot(0, -66, 1.4)],
      washes: [
        { c: PAL.slate, o: 0.7, d: vest },
        { c: PAL.ochre, o: 0.9, d: tapeFill },
      ],
    },
  ];
  return body({ shirt: null, trousers: PAL.grey, shoes: PAL.slate, arms, legs, upper, extra, head: tailorHead({ mood, look }), tilt });
}

/** The eldest son, the carpenter: ochre shirt and his red cap. */
export function eldest({ mood = 'happy', look = 0, tilt = 0, arms = ARMS.down, legs = 'stand', upper = false } = {}) {
  const belt = 'M-21 -66L21 -66';
  return body({ shirt: PAL.ochre, so: 0.65, arms, legs, upper, extra: [{ fine: [belt, 'M-6 -112l6 8l6 -8'] }], head: eldestHead({ mood, look }), tilt });
}

/** The second son, the miller: sky-blue shirt and his slate cap (a little flour on him). */
export function second({ mood = 'happy', look = 0, tilt = 0, arms = ARMS.down, legs = 'stand', upper = false } = {}) {
  return body({
    shirt: PAL.sky,
    so: 0.7,
    arms,
    legs,
    upper,
    extra: [{ fine: ['M-21 -66L21 -66', 'M0 -112l0 30', dot(0, -100, 1.2) + dot(0, -90, 1.2)] }],
    head: secondHead({ mood, look }),
    tilt,
  });
}

/** The youngest son, the woodturner: green shirt and his straw hat. */
export function youngest({ mood = 'happy', look = 0, tilt = 0, arms = ARMS.down, legs = 'stand', upper = false, hat = true } = {}) {
  return body({
    shirt: PAL.green,
    so: 0.7,
    arms,
    legs,
    upper,
    extra: [{ fine: ['M-21 -66L21 -66', 'M-7 -113q7 9 14 0'] }],
    head: youngestHead({ mood, look, hat }),
    tilt,
  });
}

// The innkeeper's legs start under his long apron.
export const IK_LEGS = {
  stand: [
    [[-11, -30, 12], [-11, -18, 11], [-11, -7, 10]],
    [[11, -30, 12], [11, -18, 11], [11, -7, 10]],
  ],
  tiptoe: [
    [[-11, -30, 12], [-13, -18, 11], [-15, -8, 10]],
    [[11, -30, 12], [24, -27, 11], [33, -18, 10]],
  ],
  hop: [
    [[-11, -30, 12], [-24, -22, 11], [-20, -9, 10]],
    [[11, -30, 12], [26, -28, 11], [36, -21, 10]],
  ],
};

/** The innkeeper: round tummy, rose shirt, long white apron, terracotta trousers. */
export function innkeeper({ mood = 'sly', look = 0, tilt = 0, arms = ARMS.down, legs = 'stand', upper = false } = {}) {
  if (typeof legs === 'string') legs = IK_LEGS[legs];
  const apron = upper
    ? 'M-24 -58C-28 -68 -30 -80 -26 -92L26 -92C30 -80 28 -68 24 -58Z'
    : 'M-26 -92C-30 -76 -30 -60 -28 -40C-27 -32 -26 -28 -25 -26C-10 -23 10 -23 25 -26C26 -28 27 -32 28 -40C30 -60 30 -76 26 -92Z';
  const strings = 'M-26 -92L-12 -112M26 -92L12 -112M-28 -78C-34 -78 -36 -72 -32 -70';
  const extra = [{ lines: [apron], fine: [strings, 'M-12 -64L12 -64L11 -50L-11 -50Z', 'M-18 -40q2 8 1 12M16 -42q-1 8 1 14'], washes: [{ c: PAL.grey, o: 0.25, d: 'M-26 -40C-26 -32 -26 -28 -25 -26C-10 -23 10 -23 25 -26C26 -28 27 -32 28 -40Z' }], whites: [apron] }];
  return body({ shirt: PAL.rose, so: 0.7, trousers: PAL.terracotta, shoes: PAL.slate, arms, legs, upper, belly: true, extra, head: innkeeperHead({ mood, look }), tilt });
}

// ---------------------------------------------------------------------------------------------
// The goat: a white nanny goat seen from the side, facing right, feet at y = 0, about 105 long. The
// head turns about the neck (30, -84): head 0 is up, positive bows it (sorry, hungry for grass).
// mood: 'happy', 'bleat' (mouth open, brows sad: the fib), 'sorry' (eye downcast).
const gTorso =
  'M-44 -58C-52 -70 -46 -86 -28 -86C-8 -88 12 -86 28 -88C42 -89 50 -78 48 -66C46 -54 36 -48 22 -48C4 -46 -16 -46 -32 -48C-40 -50 -42 -53 -44 -58Z';
const gShade = 'M-44 -58C-38 -50 -10 -46 22 -48C38 -48 46 -56 48 -66C38 -58 10 -56 -20 -56C-34 -56 -40 -57 -44 -58Z';
const gTail = 'M-42 -80C-48 -86 -50 -94 -46 -98C-42 -94 -38 -88 -36 -84';
const gUdder = 'M-18 -48C-18 -40 -8 -38 -4 -47';
const G_LEGS = {
  stand: [
    [[-36, -54, 11], [-38, -30, 6.5], [-37, -5, 5.5]],
    [[-24, -52, 10], [-24, -30, 6.5], [-23, -5, 5.5]],
    [[28, -54, 10], [29, -30, 6.5], [29, -5, 5.5]],
    [[40, -56, 11], [42, -30, 6.5], [42, -5, 5.5]],
  ],
};
function hoof(pts) {
  const [x0, y0] = pts[pts.length - 2];
  const [x, y] = pts[pts.length - 1];
  const a = (Math.atan2(y - y0, x - x0) * 180) / Math.PI - 90;
  const t = `translate(${x} ${y}) rotate(${f(a)})`;
  return { shape: transformPath('M-4 -3L4 -3L5 5L-5 5Z', t), split: transformPath('M0 1L0 5', t) };
}
// head, local to the neck joint
const gHead =
  'M-8 2C-6 -12 0 -24 8 -32C14 -40 26 -42 32 -36C38 -30 44 -24 47 -17C49 -11 43 -7 37 -10C32 -13 28 -14 24 -14C21 -8 18 -2 16 4';
const gEar = 'M16 -34C8 -34 0 -30 -4 -24C4 -24 12 -26 18 -30Z';
const gHorns = 'M20 -39C18 -48 12 -54 6 -56C10 -50 12 -45 14 -38ZM26 -40C26 -50 22 -56 16 -60C19 -53 20 -47 20 -40Z';
const gBeard = 'M34 -11C33 -4 34 2 37 6C39 0 40 -6 40 -10Z';
export function goat({ mood = 'happy', head = 0 } = {}) {
  const legs = G_LEGS.stand.map(limb);
  const hooves = G_LEGS.stand.map(hoof);
  const hoofShapes = hooves.map((h) => h.shape).join('');
  const bodyD = `${gTorso}${close(legs)}${gTail}Z`;
  const torso = {
    lines: [gTail, ...legs, gTorso, gUdder],
    fine: [...hooves.map((h) => h.split), hoofShapes, hatch(-34, -52, 34, -52, 8, 6, 100, 5), 'M-24 -82q12 -3 26 -1'],
    washes: [
      { c: PAL.ink, o: 0.85, d: hoofShapes },
      { c: PAL.grey, o: 0.25, d: gShade },
    ],
    whites: [bodyD],
    after: [{ c: PAL.rose, o: 0.7, d: `${gUdder}Z` }],
  };
  let face;
  if (mood === 'bleat') {
    const mouthD = 'M36 -15C38 -6 46 -4 50 -12C46 -13 40 -13 36 -15Z';
    face = {
      whites: [dot(24, -28, 3.8)],
      lines: [mouthD, 'M17 -37l12 5'],
      fine: [dot(24, -28, 3.8), 'M20.5 -29.5l7 0'],
      fills: [dot(24.5, -26.5, 2), mouthD],
      glints: [dot(23.8, -27.4, 0.6)],
    };
  } else if (mood === 'sorry') {
    const tear = 'M28 -10C25 -5 26 -2 29 -2C32 -2 32 -5 28 -10Z';
    face = { fine: ['M20 -28q4 3 8 0', 'M18 -33l10 4', 'M40 -12q3 1 6 -1', tear], washes: [{ c: PAL.sky, o: 0.9, d: tear }] };
  } else {
    face = {
      whites: [dot(24, -28, 3.6)],
      fine: [dot(24, -28, 3.6), 'M19 -33q5 -4 10 -1', 'M41 -12q3 2 6 -1'],
      fills: [dot(25, -28, 2)],
      glints: [dot(24.2, -29, 0.6)],
    };
  }
  const h = merge(
    {
      lines: [gHorns, gHead, gEar, gBeard],
      fine: ['M42 -20l1 1', 'M14 -46l-3 2M18 -50l-3 1'],
      washes: [
        { c: PAL.grey, o: 0.8, d: gHorns },
        { c: PAL.grey, o: 0.45, d: gBeard },
        { c: PAL.rose, o: 0.65, d: transformPath(gEar, 'translate(8 -29) scale(0.6) translate(-8 29)') },
      ],
      whites: [`${gHead}Z`],
      fills: [dot(45, -16, 1.2)],
    },
    face,
  );
  const out = merge(torso, place(h, `translate(30 -84) rotate(${head})`));
  out.washes.push(...torso.after);
  return out;
}

// ---------------------------------------------------------------------------------------------
// The gold-donkey: grey, with long ears, a pale muzzle, a dark mane and tail tuft. Facing right, feet
// at y = 0, about 135 long. The head turns about the neck (36, -92). mood: 'happy', 'coins' (eyes shut
// with joy, mouth open: Bricklebrit!), 'doze'.
const dTorso =
  'M-50 -64C-58 -78 -48 -94 -28 -94C-6 -96 18 -94 34 -94C50 -94 56 -82 54 -70C52 -58 42 -52 28 -52C6 -50 -16 -50 -34 -52C-44 -54 -48 -58 -50 -64Z';
const dBelly = 'M-48 -62C-40 -54 -12 -52 24 -54C40 -54 50 -60 54 -70C42 -62 12 -60 -18 -60C-34 -60 -44 -61 -48 -62Z';
const dTail = 'M-50 -78C-58 -72 -62 -60 -62 -48';
const dTuft = 'M-62 -50C-68 -44 -68 -34 -62 -30C-58 -36 -56 -44 -60 -50Z';
const D_LEGS = [
  [[-38, -56, 12], [-40, -30, 7.5], [-39, -5, 6.5]],
  [[-24, -54, 11], [-24, -30, 7.5], [-23, -5, 6.5]],
  [[28, -56, 11], [29, -30, 7.5], [29, -5, 6.5]],
  [[42, -58, 12], [44, -30, 7.5], [44, -5, 6.5]],
];
const dHead =
  'M-10 4C-6 -14 2 -30 14 -42C22 -50 34 -46 42 -36C50 -26 60 -20 68 -14C76 -8 74 4 64 6C58 8 52 6 46 2C40 -2 34 -6 30 -8C26 -2 24 2 22 8';
const dMuzzle = 'M58 -18C66 -15 74 -10 72 -1C70 6 62 8 54 4C51 -2 53 -12 58 -18Z';
const dEars = 'M14 -42C6 -56 2 -72 4 -82C12 -74 20 -58 24 -46ZM24 -46C22 -62 24 -78 30 -86C34 -74 34 -58 32 -42Z';
const dInner = 'M15 -48C10 -58 7 -68 7 -75C12 -68 16 -58 19 -49ZM26 -50C26 -62 28 -72 29 -78C31 -70 31 -60 30 -50Z';
const dMane = 'M10 -38L3 -42M6 -28L-1 -32M2 -18L-5 -21M-3 -6L-10 -9M16 -44L12 -51';
export function donkey({ mood = 'happy', head = 0 } = {}) {
  const legs = D_LEGS.map(limb);
  const hooves = D_LEGS.map(hoof);
  const hoofShapes = hooves.map((h) => h.shape).join('');
  const torso = {
    lines: [dTail, ...legs, dTorso, dTuft],
    fine: [...hooves.map((h) => h.split), hoofShapes, hatch(-40, -58, 40, -58, 7, 5, 100, 8)],
    washes: [
      { c: PAL.grey, o: 0.75, d: `${dTorso}${close(legs)}` },
      { c: PAL.slate, o: 0.35, d: dBelly },
      { c: PAL.ink, o: 0.8, d: hoofShapes + dTuft },
    ],
  };
  let face;
  if (mood === 'coins') {
    const mouthD = 'M52 4C55 12 64 15 69 6C63 7 57 6 52 4Z';
    face = { fine: ['M29 -30q4 -4 8 0', 'M28 -35l9 -1'], lines: [mouthD], fills: [mouthD] };
  } else if (mood === 'doze') {
    face = { fine: ['M29 -29q4 3 8 0', 'M56 5q6 2 11 -1'] };
  } else {
    face = {
      whites: [dot(33, -30, 4)],
      fine: [dot(33, -30, 4), 'M27 -36q6 -3 12 0', 'M56 5q6 2 11 -1'],
      fills: [dot(34, -30, 2.3)],
      glints: [dot(33.2, -31.2, 0.7)],
    };
  }
  const h = merge(
    {
      lines: [dEars, dHead, dMuzzle],
      washes: [
        { c: PAL.grey, o: 0.75, d: `${dHead}Z${dEars}` },
        { c: PAL.slate, o: 0.6, d: 'M-8 2C-4 -12 4 -28 14 -40L10 -43C0 -32 -6 -14 -11 2Z' },
        { c: PAL.rose, o: 0.6, d: dInner },
        { c: PAL.rose, o: 0.45, d: dMuzzle },
      ],
      fine: [dMane, dInner, 'M64 -10q3 -2 4 2'],
    },
    face,
  );
  return merge(torso, place(h, `translate(36 -92) rotate(${head})`));
}
/** Where the donkey's mouth is, in the donkey's own coordinates (for falling coins). */
export const DONKEY_MOUTH = [97, -80];

// ---------------------------------------------------------------------------------------------
// The little table: about 124 wide and 76 tall, seen a little from above, feet at y = 0, top surface
// at y = -66 … -76. The magic table is neat ochre wood with a carved heart; old: true is the ordinary
// old table the innkeeper swaps in (grey, wobbly, patched). laid: a white cloth, plates and a feast.
export const TABLE_TOP = -70;
export function table({ old = false, laid = false, low = false } = {}) {
  const top = 'M-62 -66L62 -66L54 -76L-54 -76Z';
  const edge = 'M-62 -66L62 -66L62 -57L-62 -57Z';
  const legsD = old
    ? 'M-56 -57L-54 0L-46 0L-46 -57M46 -57L44 -5L52 -5L54 -57M-42 -57L-40 -10M38 -57L37 -10'
    : 'M-56 -57L-56 0L-48 0L-48 -57M48 -57L48 0L56 0L56 -57M-44 -57L-44 -10M44 -57L44 -10';
  const legsFill = old
    ? 'M-56 -57L-54 0L-46 0L-46 -57ZM46 -57L44 -5L52 -5L54 -57Z'
    : 'M-56 -57L-56 0L-48 0L-48 -57ZM48 -57L48 0L56 0L56 -57Z';
  const parts = [];
  if (laid) {
    // under the cloth only the legs show
    parts.push({
      lines: [legsD],
      washes: [{ c: PAL.ochre, o: 0.75, d: legsFill }, { c: PAL.terracotta, o: 0.5, d: legsFill }],
    });
  } else {
    parts.push({
      lines: [top, edge, legsD],
      fine: old
        ? ['M-30 -71l14 2M10 -73l16 -1M-20 -61l12 1', 'M30 -70L40 -68L38 -64', hatch(46, -20, 54, -20, 3, 5, 0, 2)]
        : ['M-40 -71l20 0M0 -73l30 0M20 -69l24 0', 'M0 -64C-3 -67 -6 -63 0 -59C6 -63 3 -67 0 -64Z', 'M-30 -61.5l12 0M18 -61.5l12 0'],
      washes: [
        { c: old ? PAL.grey : PAL.ochre, o: old ? 0.65 : 0.75, d: `${top}${edge}${legsFill}` },
        ...(old
          ? [{ c: PAL.slate, o: 0.35, d: 'M28 -72L40 -72L40 -67L28 -67Z' }]
          : [{ c: PAL.terracotta, o: 0.5, d: `${edge}${legsFill}` }, { c: PAL.red, o: 0.8, d: 'M0 -64C-3 -67 -6 -63 0 -59C6 -63 3 -67 0 -64Z' }]),
      ],
    });
  }
  if (laid) parts.push(low ? lowFeast() : feast());
  return merge(...parts);
}

const CLOTH_DROP =
  'M-66 -66L66 -66L66 -52q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0Z';

/** A low feast for a table with people behind it: cloth, four plates of food, an apple pie and coins. */
export function lowFeast() {
  const cloth = feast().lines[0];
  const xs = [-46, 46];
  const plates = xs.map((x) => oval(x, -70, 13, 3.5)).join('');
  // a roast chicken leg and some peas on each plate
  const food = xs.map((x) => `M${x - 9} -71C${x - 9} -79 ${x + 1} -81 ${x + 3} -74C${x + 3} -72 ${x - 2} -70 ${x - 9} -71Z`).join('');
  const bone = xs.map((x) => `M${x + 2} -75L${x + 8} -78`).join('');
  const knobs = xs.map((x) => dot(x + 9, -78, 1.8)).join('');
  // a big apple pie in the middle, with a criss-cross top
  const pie = 'M-20 -72C-20 -86 20 -86 20 -72C10 -68 -10 -68 -20 -72Z';
  const lattice = 'M-14 -77l28 0M-10 -81l20 0M-12 -72l6 -12M-2 -70l6 -14M8 -71l5 -10';
  return {
    lines: [cloth, pie],
    fine: [plates, food, bone, knobs, lattice, 'M-62 -60l-3 6M62 -60l3 6'],
    washes: [
      { c: PAL.sky, o: 0.22, d: CLOTH_DROP },
      { c: PAL.terracotta, o: 0.75, d: food },
      { c: PAL.ochre, o: 0.9, d: pie },
      { c: PAL.terracotta, o: 0.35, d: pie },
    ],
    whites: [CLOTH_DROP, knobs],
  };
}

/** The feast on the laid table: white cloth, plates, roast chicken, bread, apple pie and a big jug. */
export function feast() {
  const cloth =
    'M-58 -77L58 -77L66 -66L66 -52q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0q-6 5 -11 0L-66 -66Z';
  const plates = oval(-40, -71, 11, 3) + oval(40, -71, 11, 3);
  // roast chicken in the middle, on a platter
  const platter = oval(-2, -71, 22, 5);
  const chicken = 'M-18 -74C-20 -86 -10 -94 0 -94C12 -94 18 -86 16 -74C6 -71 -8 -71 -18 -74Z';
  const drum = 'M12 -84C18 -86 22 -88 24 -92M14 -78C20 -80 24 -84 26 -88';
  const bones = dot(26, -91, 2.4) + dot(28, -88, 2.4);
  // bread loaf (left), apple pie (right)
  const bread = 'M-52 -74C-54 -84 -46 -90 -38 -90C-30 -90 -24 -84 -26 -74C-34 -72 -44 -72 -52 -74Z';
  const pie = 'M28 -74C28 -82 52 -82 52 -74C46 -71 34 -71 28 -74Z';
  // jug at the back right
  const jug = 'M44 -76C40 -84 40 -96 44 -104L42 -108L56 -108L54 -104C58 -96 58 -84 54 -76Z';
  const handle = 'M56 -100C64 -100 64 -86 55 -84';
  return {
    lines: [cloth, jug, handle, chicken, bread, pie, platter],
    fine: [plates, drum, bones, 'M-46 -84l6 -3M-40 -86l6 -3M-34 -84l5 -3', 'M32 -77l16 0M34 -79l3 3M40 -79l3 3M46 -79l2 2', 'M-8 -86q6 -4 12 0', 'M44 -96l10 0', 'M-62 -60l-3 6M62 -60l3 6'],
    washes: [
      { c: PAL.sky, o: 0.22, d: CLOTH_DROP },
      { c: PAL.ochre, o: 0.85, d: chicken + bread },
      { c: PAL.terracotta, o: 0.55, d: `${chicken}${drum}Z` },
      { c: PAL.ochre, o: 0.9, d: pie },
      { c: PAL.terracotta, o: 0.4, d: bread },
      { c: PAL.sky, o: 0.8, d: jug },
      { c: PAL.ochre, o: 0.7, d: 'M44 -104L54 -104L54 -100L44 -100Z' },
    ],
    whites: [CLOTH_DROP, bones],
  };
}

// ---------------------------------------------------------------------------------------------
// The sack (bottom at y = 0, about 62 tall): rough ochre cloth tied with string. stick: the wooden
// stick peeking out of the top. open: the string undone and the mouth wide (picture 9).
export function sack({ stick: withStick = true, open = false, tilt = 10 } = {}) {
  const bag = open
    ? 'M-24 0C-32 -10 -32 -30 -24 -44C-18 -52 18 -52 24 -44C32 -30 32 -10 24 0C10 4 -10 4 -24 0Z'
    : 'M-22 0C-30 -10 -32 -34 -20 -52L-10 -58L10 -58L20 -52C32 -34 30 -10 22 0C10 4 -10 4 -22 0Z';
  const neck = open ? 'M-24 -44C-14 -50 14 -50 24 -44C14 -38 -14 -38 -24 -44Z' : 'M-10 -58C-14 -64 -12 -70 -6 -68C-2 -72 4 -72 6 -68C12 -70 14 -64 10 -58';
  const parts = [
    {
      lines: [bag, neck],
      fine: [
        hatch(-18, -30, 18, -30, 6, 10, 75, 3),
        'M-14 -10l4 3M8 -14l5 2M-2 -40l3 3',
        open ? 'M30 -36C40 -32 44 -22 40 -12' : 'M-12 -56C-4 -53 4 -53 12 -56M12 -56C18 -50 20 -44 16 -40',
      ],
      washes: [
        { c: PAL.ochre, o: 0.62, d: bag },
        { c: PAL.terracotta, o: 0.35, d: 'M-22 0C-30 -10 -32 -30 -26 -42C-20 -30 -18 -14 -10 2C-14 2 -18 1 -22 0Z' },
        ...(open ? [{ c: PAL.ink, o: 0.45, d: neck }] : [{ c: PAL.ochre, o: 0.62, d: `${neck}Z` }]),
      ],
    },
  ];
  if (withStick && !open) parts.unshift(place(stick(), `translate(2 -56) rotate(${tilt}) scale(0.72)`));
  return merge(...parts);
}

/** The stick: a knobbly wooden cudgel, about 80 long, from its handle (0,0) up to its knob (0,-80). */
export function stick() {
  const d = 'M-4 0C-5 -20 -6 -46 -8 -66C-10 -74 -6 -82 0 -82C7 -82 10 -74 8 -66C6 -46 5 -20 4 0C2 2 -2 2 -4 0Z';
  return {
    lines: [d],
    fine: ['M-2 -20l3 -2M0 -44l-3 -2M2 -70q2 -4 0 -7', 'M-4 -8l8 0M-4 -12l8 0'],
    washes: [
      { c: PAL.ochre, o: 0.8, d },
      { c: PAL.terracotta, o: 0.55, d: 'M-4 0C-5 -20 -6 -46 -8 -66C-10 -74 -6 -82 0 -82C-4 -76 -4 -70 -2 -64C-1 -40 -1 -20 0 1C-2 1 -3 1 -4 0Z' },
    ],
  };
}

/** Little sparkle star (four points) at (x, y) of size s, as fine ink. */
export const sparkle = (x, y, s = 6) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}M${f(x - s * 0.45)} ${f(y - s * 0.45)}L${f(x + s * 0.45)} ${f(y + s * 0.45)}M${f(x - s * 0.45)} ${f(y + s * 0.45)}L${f(x + s * 0.45)} ${f(y - s * 0.45)}`;
