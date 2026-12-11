import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../jemima-puddle-duck/characters.mjs';

// The Tale of Tom Kitten: the characters shared by the five pictures, drawn once here and placed in
// each picture with a transform (place). The Puddle-Ducks are Jemima's own shapes, from The Tale of
// Jemima Puddle-Duck (../jemima-puddle-duck/characters.mjs), here without her bonnet and shawl. The
// build only draws files named <n>.mjs, so this file is not a picture.

export { at, compose, dot, f, limb, merge, oval, place };

// ---------------------------------------------------------------------------------------------
// Fur. Tom, Moppet and their mother are ginger tabbies; Mittens is a grey tabby.
export const FUR = {
  ginger: [
    { c: PAL.ochre, o: 0.72 },
    { c: PAL.terracotta, o: 0.38 },
  ],
  grey: [
    { c: PAL.grey, o: 0.7 },
    { c: PAL.slate, o: 0.32 },
  ],
};
const fur = (kind, d) => FUR[kind].map((w) => ({ ...w, d }));

// Tom's blue suit and the sisters' rose frocks.
const SUIT = [
  { c: PAL.sky, o: 0.95 },
  { c: PAL.slate, o: 0.35 },
];
const suit = (d) => SUIT.map((w) => ({ ...w, d }));

// ---------------------------------------------------------------------------------------------
// A cat's head, seen from the front (centre 0,0). `look` moves the face sideways (eyes, nose,
// mouth, whiskers) so the cat can look left or right.
// mood: 'plain', 'happy' (shut, smiling eyes), 'squeeze' (eyes screwed shut, cheeks puffed),
// 'surprised' (round eyes, open mouth), 'laugh' (shut eyes, wide open mouth), 'cross' (frowning).
const cHead =
  'M-16 -6C-17 -13 -10 -17 0 -17C10 -17 17 -13 16 -6C19 -4 21 0 18 3C17 8 10 12 0 12C-10 12 -17 8 -18 3C-21 0 -19 -4 -16 -6Z';
const cEarL = 'M-15.5 -9L-16 -28L-4 -16.5';
const cEarR = 'M15.5 -9L16 -28L4 -16.5';
const cEarInL = 'M-13.6 -12L-14 -23.5L-7.5 -16.5Z';
const cEarInR = 'M13.6 -12L14 -23.5L7.5 -16.5Z';
const cStripes = 'M0 -16.5l0 5M-5 -16l1.2 4.4M5 -16l-1.2 4.4M-19.4 -1l5 1M-19 3l5 -0.4M19.4 -1l-5 1M19 3l-5 -0.4';
/** The head and both ears as one closed outline (e.g. to keep a shadow off it). */
export const CAT_HEAD_SHAPE = `${cHead}${cEarL}Z${cEarR}Z`;

export function catHead({ mood = 'plain', look = 0, kind = 'ginger' } = {}) {
  const x = look;
  const fine = [cStripes];
  const fills = [];
  const glints = [];
  const whites = [`M${x - 7.5} 3.5C${x - 7.5} -1 ${x + 7.5} -1 ${x + 7.5} 3.5C${x + 7.5} 8.5 ${x - 7.5} 8.5 ${x - 7.5} 3.5Z`];
  const eyes = [x - 6.5, x + 6.5];
  if (mood === 'plain' || mood === 'cross') {
    for (const ex of eyes) {
      fills.push(dot(ex, -3.5, 2.6));
      glints.push(dot(ex - 0.8, -4.3, 0.8));
    }
    if (mood === 'cross') fine.push(`M${x - 11} -10l6 2.6M${x + 11} -10l-6 2.6`);
  } else if (mood === 'surprised') {
    for (const ex of eyes) {
      whites.push(dot(ex, -3.5, 3.6));
      fine.push(dot(ex, -3.5, 3.6));
      fills.push(dot(ex, -3.2, 1.9));
    }
  } else if (mood === 'squeeze') {
    fine.push(`M${x - 10} -6l5 2.4l-5 2.4M${x + 10} -6l-5 2.4l5 2.4`);
  } else {
    // happy, laugh: shut, smiling eyes
    fine.push(`M${x - 9.5} -3q3 -3.6 6 0M${x + 3.5} -3q3 -3.6 6 0`);
  }
  const nose = `M${x - 2.4} 1.6L${x + 2.4} 1.6L${x} 4.4Z`;
  fine.push(nose);
  if (mood === 'surprised') {
    fine.push(oval(x, 8, 2, 2.2));
    fills.push(oval(x, 8, 1.4, 1.6));
  } else if (mood === 'laugh') {
    const m = `M${x - 5} 6C${x - 4} 12 ${x + 4} 12 ${x + 5} 6C${x + 2} 7 ${x - 2} 7 ${x - 5} 6Z`;
    fine.push(m);
    fills.push(m);
  } else if (mood === 'squeeze') {
    fine.push(`M${x - 3} 7.5q3 -2 6 0`);
  } else {
    fine.push(`M${x} 4.4q-1.4 2.8 -4.6 2M${x} 4.4q1.4 2.8 4.6 2`);
  }
  const once = `M${x - 8} 4.6l-12 -2.4M${x - 8} 6.6l-11.5 3.2M${x + 8} 4.6l12 -2.4M${x + 8} 6.6l11.5 3.2`;
  return {
    lines: [cEarL, cEarR, cHead],
    fine,
    once: [once],
    washes: [
      ...fur(kind, `${cHead}${cEarL}Z${cEarR}Z`),
      { c: PAL.rose, o: 0.75, d: cEarInL + cEarInR },
      { c: PAL.rose, o: 0.9, d: nose },
      ...(mood === 'squeeze' ? [{ c: PAL.rose, o: 0.4, d: oval(x - 10, 3, 4, 3) + oval(x + 10, 3, 4, 3) }] : []),
    ],
    whites,
    fills,
    glints,
  };
}

// ---------------------------------------------------------------------------------------------
// Tom's little straw hat with a red band (centre of the brim at 0,0).
const hCrown = 'M-8.5 0C-9.5 -8 -6 -11.5 0 -11.5C6 -11.5 9.5 -8 8.5 0';
const hBrim = oval(0, 0, 15, 3.6);
const hBand = 'M-8.8 -3.4C-3 -2 3 -2 8.8 -3.4';
/** The hat's outline, to leave out of a water wash. */
export const HAT_SHAPE = 'M-15 0C-15 2 -8 3.6 0 3.6C8 3.6 15 2 15 0C15 -1.6 11.4 -3 8.7 -3.2C9.2 -8.4 6 -11.5 0 -11.5C-6 -11.5 -9.2 -8.4 -8.7 -3.2C-11.4 -3 -15 -1.6 -15 0Z';
export function tomHat() {
  return {
    lines: [hBrim, hCrown],
    fine: [hBand, 'M-11 1.2c3 1 6 1.4 9 1.4'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: `${hCrown}Z${hBrim}` },
      { c: PAL.red, o: 0.85, d: 'M-9 -3.6C-3 -2 3 -2 9 -3.6L8.6 -0.6C3 0.6 -3 0.6 -8.6 -0.6Z' },
    ],
  };
}

// Moppet's white tucker: a frilled collar (its neck edge centred at 0,0).
const tShape = 'M-12 -1C-8 5 8 5 12 -1C15 3 13 8 8 9C4 11 -4 11 -8 9C-13 8 -15 3 -12 -1Z';
const tFrill = 'M-12.5 6c1 3 4 4 5 2c1 3 4 3.6 5 1.4c1 2.6 4 2.6 5 0c1 2.2 4 2 5 -1.4c1.6 1.6 4 0 4.4 -2.6';
export function tucker() {
  return {
    lines: [tShape],
    fine: [tFrill],
    washes: [{ c: PAL.grey, o: 0.25, d: tShape }],
    whites: [tShape],
  };
}

// A brass button (centre 0,0), flying off.
export function button(x, y, r = 2.6) {
  return { fine: [dot(x, y, r)], washes: [{ c: PAL.ochre, o: 0.95, d: dot(x, y, r) }], fills: [dot(x - 0.7, y - 0.4, 0.45), dot(x + 0.7, y + 0.4, 0.45)] };
}

/** "Ping!" marks: a little burst (4 short strokes) around (x, y). */
export const ping = (x, y, r = 5, s = 1) =>
  [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = (i / 6) * 2 * Math.PI + 0.3;
      return `M${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}l${f(Math.cos(a) * 4 * s)} ${f(Math.sin(a) * 4 * s)}`;
    })
    .join('');

// ---------------------------------------------------------------------------------------------
// A kitten standing on its hind legs, seen from the front (torso centre 0,0, feet at y = 40; head
// at KITTEN_HEAD). outfit: 'suit' (Tom: blue jacket with brass buttons and trousers), 'undone'
// (the suit with every button gone, his tummy showing), 'pinafore' (a rose frock under a white
// pinafore), 'fur' (no clothes). arms: a name from KITTEN_ARMS.
export const KITTEN_HEAD = [0, -29];
const kTorso = 'M-11 -17C-20 -12 -23 4 -18 16C-10 22 10 22 18 16C23 4 20 -12 11 -17C6 -20 -6 -20 -11 -17Z';
const kFrock =
  'M-11 -17C-18 -12 -20 0 -20 8C-21 18 -24 26 -27 32C-10 36 10 36 27 32C24 26 21 18 20 8C20 0 18 -12 11 -17C6 -20 -6 -20 -11 -17Z';
const kPinafore = 'M-7.5 -15L7.5 -15L8.5 2C13 10 16 20 19 31C6 34 -6 34 -19 31C-16 20 -13 10 -8.5 2Z';
const kPinFrill = 'M-19 31c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 2 4 1 4 -1';
const kStraps = 'M-7.5 -15L-10 -17.4M7.5 -15L10 -17.4M-8.5 2L8.5 2';
const kCollar = 'M-11 -17.4c1.6 3.4 4 3.4 5.4 0.4c1.4 3.4 4 3.4 5.6 0.2c1.6 3.2 4 3.2 5.6 -0.2c1.4 3 4 3 5.4 -0.4C6 -20 -6 -20 -11 -17.4Z';
const kLapels = 'M-6 -16L-1 -4M6 -16L1 -4';
export const TOM_BUTTONS = [[-1.8, -1], [-1.8, 6.4], [-1.8, 13.6]];
// little creases pulling away from each button, where the jacket is too tight
const STRAIN = ['M-4 1.4l-8 -3.4', 'M0.6 1.4l8 -3.4', 'M-4 9l-8 -2.6', 'M0.6 9l8 -2.6', 'M-4 16l-7 -1', 'M0.6 16l7 -1'];
// where the bottom button has burst off, the jacket parts over his tummy
const kGap = 'M-4.4 19.6C-3.6 16 -2 13 0 11C2 13 3.6 16 4.4 19.6';
const kTummy = 'M-4 -6C-9 2 -9 12 -6 19C-2 20.4 2 20.4 6 19C9 12 9 2 4 -6C2 -8 -2 -8 -4 -6Z';
const kTail = [[16.6, 17, 7], [24, 26, 6.5], [36, 30, 6], [45, 22, 5]];
const kTailStripes = 'M22 21l-4 5M30 25l-2 6.6M38 25.6l4 4.4';

export const KITTEN_ARMS = {
  // hanging down by its sides
  down: [
    [[-13, -12, 9], [-19.6, -1, 8], [-21.4, 9, 7]],
    [[13, -12, 9], [19.6, -1, 8], [21.4, 9, 7]],
  ],
  // proudly held out and back, chest puffed
  proud: [
    [[-13, -12, 9], [-23, -5, 8], [-30, 3, 7]],
    [[13, -12, 9], [23, -5, 8], [30, 3, 7]],
  ],
  // the left arm flung up in surprise, the right one down
  surprise: [
    [[-13, -12, 9], [-24, -20, 8], [-28, -32, 7]],
    [[13, -12, 9], [19.6, -1, 8], [21.4, 9, 7]],
  ],
  // both arms up in the air, laughing (falling off the wall)
  up: [
    [[-13, -12, 9], [-24, -21, 8], [-28, -33, 7]],
    [[13, -12, 9], [24, -21, 8], [28, -33, 7]],
  ],
  // holding a sister's paw on the right, the other arm down
  holdR: [
    [[-13, -12, 9], [-19.6, -1, 8], [-21.4, 9, 7]],
    [[13, -12, 9], [21, -3, 8], [28, 4, 7]],
  ],
  holdL: [
    [[-13, -12, 9], [-21, -3, 8], [-28, 4, 7]],
    [[13, -12, 9], [19.6, -1, 8], [21.4, 9, 7]],
  ],
};
const kLegs = [
  [[-8, 12, 14], [-9.4, 22, 12.5], [-9.8, 29, 11.5]],
  [[8, 12, 14], [9.4, 22, 12.5], [9.8, 29, 11.5]],
];

function kittenArm(a, sleeve, kind) {
  const d = limb(a);
  const n = a.length;
  const [x, y] = a[n - 1];
  const [px, py] = a[n - 2];
  const l = Math.hypot(x - px, y - py);
  const paw = dot(f(x + ((x - px) / l) * 5.6), f(y + ((y - py) / l) * 5.6), 4.4);
  const covered = sleeve ? suit(`${d}Z`) : fur(kind, `${d}Z`);
  return { lines: [d], fine: [paw], washes: [...covered, ...fur(kind, paw)] };
}

export function kitten({ outfit = 'suit', arms = 'down', mood = 'plain', look = 0, kind = 'ginger', hat = false, tucker: wearsTucker = false, smears = false, head = '', buttons = TOM_BUTTONS.length } = {}) {
  const suited = outfit === 'suit' || outfit === 'undone';
  // legs: trousers for Tom, fur below a frock, fur when bare; feet at y ≈ 39
  const feet = oval(-10.4, 38.4, 7.6, 4.2) + oval(10.4, 38.4, 7.6, 4.2);
  const legParts = [];
  if (outfit !== 'pinafore') {
    for (const l of kLegs) {
      const d = limb(l);
      legParts.push({ lines: [d], washes: suited ? suit(`${d}Z`) : fur(kind, `${d}Z`) });
    }
  }
  legParts.push({ lines: [feet], fine: ['M-12 41l0 -2.6M-8.4 41l0 -2.6M8.4 41l0 -2.6M12 41l0 -2.6'], washes: fur(kind, feet) });
  const tailD = limb(kTail);
  const tail = { lines: [tailD], fine: [kTailStripes], washes: fur(kind, `${tailD}Z`) };

  let body;
  if (outfit === 'suit' || outfit === 'undone') {
    const undone = outfit === 'undone';
    body = {
      lines: [kTorso],
      fine: [kLapels, kCollar, ...(undone ? [kTummy, 'M-2 2l-1 4M2 10l1 4'] : [STRAIN.slice(0, buttons * 2).join(''), buttons < 3 ? `M0 -4L0 11${kGap}` : 'M0 -4L0 19'])],
      washes: undone
        ? [...SUIT.map((w) => ({ ...w, d: kTorso + kTummy, rule: 'evenodd' })), ...fur(kind, kTummy)]
        : [...suit(kTorso), ...(buttons < 3 ? fur(kind, `${kGap}Z`) : [])],
      whites: [kCollar],
    };
    const bs = undone ? [] : TOM_BUTTONS.slice(0, buttons).map(([x, y]) => button(x, y));
    body = merge(body, ...bs);
  } else if (outfit === 'pinafore') {
    body = {
      lines: [kFrock, kPinafore],
      fine: [kPinFrill, kStraps],
      washes: [
        { c: PAL.rose, o: 0.8, d: kFrock + kPinafore, rule: 'evenodd' },
        { c: PAL.grey, o: 0.12, d: kPinafore },
        ...(smears ? [{ c: PAL.green, o: 0.8, d: 'M-14 22c4 -3 9 -2 12 1c-3 3 -9 3 -12 -1ZM4 14c3 -2 7 -1 9 2c-3 2 -7 2 -9 -2ZM-6 28c3 -2 7 -2 9 1c-3 2 -6 2 -9 -1Z' }] : []),
      ],
    };
  } else {
    body = { lines: [kTorso], fine: ['M-6 -10l3 2M6 -10l-3 2M-4 4c2 4 6 4 8 0'], washes: fur(kind, kTorso) };
  }
  const armParts = KITTEN_ARMS[arms].map((a) => kittenArm(a, suited, kind));
  const h = place(catHead({ mood, look, kind }), `translate(${KITTEN_HEAD[0]} ${KITTEN_HEAD[1]}) ${head}`);
  const extras = [];
  if (wearsTucker) extras.push(place(tucker(), 'translate(0 -18.4)'));
  if (hat) extras.push(place(tomHat(), `translate(${KITTEN_HEAD[0]} ${KITTEN_HEAD[1]}) ${head} translate(0 -15) rotate(-8) scale(0.92)`));
  return merge(tail, ...legParts, body, ...armParts, ...extras, h);
}

// ---------------------------------------------------------------------------------------------
// Mrs Tabitha Twitchit (torso centre 0,0, hem at y = 58; head at TABITHA_HEAD): a big ginger tabby
// in a long green dress, a white apron and a white frilled cap, seen from the front.
export const TABITHA_HEAD = [0, -42];
const tDress =
  'M-13 -30C-22 -25 -25 -8 -24 8C-25 28 -30 46 -34 58C-12 62 12 62 34 58C30 46 25 28 24 8C25 -8 22 -25 13 -30C6 -33 -6 -33 -13 -30Z';
const tApron = 'M-9 -26L9 -26L10 2C16 18 20 36 23 54C8 57 -8 57 -23 54C-20 36 -16 18 -10 2Z';
const tApronFrill = 'M-23 54c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 3 5 3 6 1c2 2 4 1 4 -1';
const tTies = 'M-10 2L10 2M-10 2l-7 4M-10 2l-6 -3';
const tCap = 'M-12 -14C-14 -24 -6 -28 0 -28C6 -28 14 -24 12 -14C6 -17 -6 -17 -12 -14Z';
const tCapFrill = 'M-12.6 -14c1 2.6 3.6 3 4.6 0.8c1.4 2.4 4 2.4 5 0.2c1.4 2.2 4 2.2 5 -0.2c1.2 2.2 3.8 1.8 4.8 -0.8c1.4 2 3.6 1.4 3.8 -1';
export const TABITHA_ARMS = {
  // her far paw reaching across to her left to pull a jacket together, the near paw on her hip
  // (her paw on her hip is hidden behind it)
  button: [
    [[-13, -24, 8.4], [-28, -13, 7.6], [-23.4, -2, 7]],
    [[13, -24, 8.4], [22, -16, 7.6], [31, -7, 7]],
  ],
  // both paws reaching up and out to her left, to lift a kitten down
  reach: [
    [[-13, -24, 8.4], [-28, -13, 7.6], [-23.4, -2, 7]],
    [[13, -24, 8.4], [26, -30, 7.6], [38, -36, 7]],
  ],
  down: [
    [[-14, -24, 8.4], [-21, -10, 7.6], [-23, 4, 7]],
    [[14, -24, 8.4], [21, -10, 7.6], [23, 4, 7]],
  ],
};
export function tabitha({ arms = 'button', mood = 'cross', look = 4, head = '' } = {}) {
  const feet = oval(-12, 59, 9, 4.4) + oval(12, 59, 9, 4.4);
  const tailD = limb([[-29, 50, 8], [-38, 46, 7], [-42, 36, 6.5], [-40, 24, 5.5]]);
  const parts = [
    { lines: [tailD], fine: ['M-35 42l-1 7M-40 39l-6 1M-41 30l-6 -1'], washes: fur('ginger', `${tailD}Z`) },
    { lines: [feet], washes: fur('ginger', feet) },
    {
      lines: [tDress, tApron],
      fine: [tApronFrill, tTies, 'M-9 -26L-12 -30M9 -26L12 -30'],
      washes: [
        { c: PAL.green, o: 0.8, d: tDress + tApron, rule: 'evenodd' },
        { c: PAL.slate, o: 0.15, d: tDress + tApron, rule: 'evenodd' },
        { c: PAL.grey, o: 0.12, d: tApron },
      ],
    },
  ];
  const armParts = TABITHA_ARMS[arms].map((a, i) => {
    const d = limb(a);
    const sleeve = [{ c: PAL.green, o: 0.8, d: `${d}Z` }, { c: PAL.slate, o: 0.15, d: `${d}Z` }];
    if (i === 0 && arms !== 'down') return { lines: [d], washes: sleeve };
    const [x, y] = a[a.length - 1];
    const [px, py] = a[a.length - 2];
    const l = Math.hypot(x - px, y - py);
    const paw = dot(f(x + ((x - px) / l) * 6), f(y + ((y - py) / l) * 6), 4.8);
    return { lines: [d], fine: [paw], washes: [...sleeve, ...fur('ginger', paw)] };
  });
  const h = place(
    merge(catHead({ mood, look }), { lines: [tCap], fine: [tCapFrill], washes: [{ c: PAL.grey, o: 0.15, d: tCap }], whites: [tCap] }),
    `translate(${TABITHA_HEAD[0]} ${TABITHA_HEAD[1]}) ${head} scale(1.12)`,
  );
  return merge(...parts, h, ...armParts);
}

// ---------------------------------------------------------------------------------------------
// The Puddle-Ducks: Jemima's shapes (body centre 0,0, facing right, feet at y = 38; head at
// DUCK_HEAD). Jemima and Rebeccah are plain white ducks; Mr Drake has a green head, a white collar
// ring and a curled tail feather.
// pose: 'stand', 'walk' (one foot forward), 'swim' (sitting on the water; waterline at y = 8).
// head mood: 'plain', 'proud' (eye shut, bill up), 'puzzled'.
export const DUCK_HEAD = [33, -62];
const dHead = oval(0, 0, 12, 11);
const dBill = 'M9 -5C17 -7 26 -4 28 1C23 5 15 5 9 3';
const dBillLine = 'M11 -0.5L25 0.5';
const dBody =
  'M27 -53C24 -42 20 -30 14 -22C4 -18 -10 -15 -22 -15C-32 -15 -38 -19 -46 -31C-43 -22 -42 -14 -41 -4C-39 10 -24 22 0 22C24 22 40 12 40 -6C40 -18 38 -34 41 -51';
const dBodySwim =
  'M27 -53C24 -42 20 -30 14 -22C4 -18 -10 -15 -22 -15C-32 -15 -38 -19 -46 -31C-43 -22 -42 -14 -41 -4C-40 2 -38 6 -35 8M38 6C39.6 2 40 -2 40 -6C40 -18 38 -34 41 -51';
const dShade = 'M-38 4C-30 16 -12 21 6 20C24 19 36 10 39 -4C34 8 20 14 2 14C-16 14 -30 10 -38 4Z';
const dShadeSwim = 'M-40 -2C-36 4 -34 6 -32 8L36 8C38 4 39 0 39 -4C34 2 20 4 2 4C-16 4 -30 2 -40 -2Z';
const dWingTips = 'M-38 -10C-30 -2 -22 2 -14 4M-34 -16C-28 -9 -22 -5 -16 -3';
const dLegs = 'M-6 21L-8 31M8 21L8 31';
const dFeet = 'M-8 31C-12 33 -17 36 -17 38L3 38C1 35 -4 32 -6 31ZM8 31C4 33 0 36 0 38L20 38C18 35 13 32 10 31Z';
const dToes = 'M-12 38l3 -4M-6 38l1 -4M5 38l3 -4M11 38l1 -4';
const dLegsWalk = 'M-6 21L-14 30M8 21L13 31';
const dFeetWalk = 'M-14 30C-18 30 -24 31 -28 33L-12 36C-12 34 -13 31 -14 30ZM13 31C9 33 5 36 5 38L25 38C23 35 18 32 15 31Z';
const dToesWalk = 'M-23 32l3 3M-18 31l1 4M10 38l3 -4M16 38l1 -4';
const drakeCurl = 'M-45 -30c-6 -4 -5 -11 0 -11c3 0 4 3 1 4';
const drakeRing = 'M26.4 -49.6C31 -47 37 -47 41.2 -49.6M26.8 -47.4C31 -44.8 37 -44.8 40.8 -47.4';

export function duckHead({ mood = 'plain', drake = false } = {}) {
  const fine = [dBillLine];
  const fills = [];
  const glints = [];
  if (mood === 'proud') fine.push('M0.5 -2q3 -3.5 6 0');
  else {
    fills.push(dot(3.5, -2.5, 2.2));
    glints.push(dot(2.9, -3.2, 0.7));
    if (mood === 'puzzled') fine.push('M0 -8q4 -3 7 0');
  }
  if (!drake) fine.push('M-6 -9c2 -2 5 -3 7 -2');
  return {
    lines: [dHead, dBill],
    fine,
    washes: [
      ...(drake
        ? [
            { c: PAL.green, o: 0.9, d: dHead },
            { c: PAL.slate, o: 0.3, d: dHead },
          ]
        : [{ c: PAL.grey, o: 0.18, d: 'M-10 6C-4 12 6 12 10 6C4 9 -4 9 -10 6Z' }]),
      { c: PAL.ochre, o: 0.9, d: `${dBill}Z` },
      { c: PAL.terracotta, o: 0.3, d: `${dBill}Z` },
    ],
    whites: drake && mood !== 'proud' ? [dot(3.5, -2.5, 3.4)] : [],
    fills,
    glints,
  };
}

// Tom's suit on Mr Drake: the jacket far too small, stretched round his chest and back with every
// button gone, one sleeve pulled over his wing (the feathers poking out), and the trousers on his legs.
const djJacket = 'M15 -23C5 -18 -10 -15 -24 -16C-32 -17 -37 -20 -41 -24C-42 -15 -42 -7 -40 0C-28 7 -8 9 10 8C22 7 33 3 39 -3C40 -16 39 -28 38 -36C32 -30 24 -26 15 -23Z';
const djLapels = 'M38 -36L31 -22L32 -4M15 -23L20 -12';
const djCollar = 'M15 -23c3 -1 5 -3 6 -5M38 -36c-3 2 -6 3 -9 3';
const djStrain = 'M24 -10l8 -2M22 -4l9 0M-20 -6l6 4M-30 -10l4 5';
const djSleeve = [[-2, -12, 12], [-16, -6, 11], [-27, -3, 10]];
const djWing = 'M-31 -6l-9 -3M-31 -2l-10 0M-30 1l-8 3';
const djTrousers = (walk) =>
  walk
    ? [[[-6, 15, 12], [-9, 22, 10], [-11, 27, 9]], [[8, 16, 12], [10, 23, 10], [11.6, 28, 9]]]
    : [[[-6, 15, 12], [-7, 22, 10], [-7.6, 27, 9]], [[8, 16, 12], [8, 23, 10], [8, 28, 9]]];

/**
 * A duck's outline (body, head and bill) as placed by duck() with the same pose and tilt, to leave
 * a hole for it in a road or water wash so that the duck stays white.
 */
export function duckShape({ pose = 'stand', tilt = 0 } = {}) {
  const body = pose === 'swim' ? `${dBodySwim.replace('M38 6', 'L38 8L38 6')}Z` : `${dBody}Z`;
  const head = place({ lines: [dHead, `${dBill}Z`] }, `translate(${DUCK_HEAD[0]} ${DUCK_HEAD[1]}) rotate(${tilt} 0 8)`).lines.join('');
  return body + head;
}

export function duck({ pose = 'stand', mood = 'plain', tilt = 0, drake = false, hat = false, tucker: wearsTucker = false, suited = false } = {}) {
  const swim = pose === 'swim';
  const walk = pose === 'walk';
  const head = place(
    merge(duckHead({ mood, drake }), hat ? place(tomHat(), 'translate(-1 -9.6) rotate(-12) scale(0.95)') : {}),
    `translate(${DUCK_HEAD[0]} ${DUCK_HEAD[1]}) rotate(${tilt} 0 8)`,
  );
  const body = {
    lines: [swim ? dBodySwim : dBody, ...(drake ? [drakeCurl] : [])],
    fine: [suited ? '' : dWingTips, ...(drake ? [drakeRing] : [])],
    washes: [{ c: PAL.grey, o: 0.28, d: swim ? dShadeSwim : dShade }],
    whites: drake ? ['M26.6 -49C31 -46.4 37 -46.4 41 -49L41 -47.8C37 -45.4 31 -45.4 26.8 -47.8Z'] : [],
  };
  const legs = swim
    ? {}
    : walk
      ? { lines: [dLegsWalk, dFeetWalk], fine: [dToesWalk], washes: [{ c: PAL.ochre, o: 0.9, d: dFeetWalk }, { c: PAL.terracotta, o: 0.3, d: dFeetWalk }] }
      : { lines: [dLegs, dFeet], fine: [dToes], washes: [{ c: PAL.ochre, o: 0.9, d: dFeet }, { c: PAL.terracotta, o: 0.3, d: dFeet }] };
  const parts = [legs, body];
  if (suited) {
    for (const l of djTrousers(walk)) {
      const d = limb(l);
      parts.push({ lines: [d], washes: suit(`${d}Z`) });
    }
    const sl = limb(djSleeve);
    parts.push(
      { lines: [djJacket], fine: [djLapels, djCollar, djStrain], washes: suit(djJacket) },
      { lines: [sl], fine: [djWing], washes: suit(`${sl}Z`) },
    );
  }
  if (wearsTucker) parts.push(place(tucker(), `translate(33 -48) rotate(-12) scale(1.3)`));
  parts.push(head);
  return merge(...parts);
}

// A duck upended in the water, dabbling: only its white tail end and kicking feet show (waterline
// centre 0,0).
const upTail = 'M-20 0C-22 -12 -15 -25 -5 -31C-2 -33 2 -33 5 -31C15 -25 22 -12 20 0';
const upTip = 'M-4 -31.6L-5 -39L-1 -35L1 -41L3 -34L6 -37L5 -31';
const upLegs = 'M-6 -28L-12 -40M6 -28L13 -38';
const upFeet = 'M-12 -40C-17 -40 -21 -44 -22 -50L-8 -44C-9 -42 -10 -41 -12 -40ZM13 -38C14 -43 19 -47 25 -47L19 -33C17 -35 15 -36 13 -38Z';
/** The upended duck's outline (tail and feet), to leave out of a water wash. */
export const UPENDED_SHAPE = `${upTail}Z${upFeet}`;
export function duckUpended() {
  return {
    lines: [upTail, upTip, upLegs, upFeet],
    fine: ['M-12 -8C-8 -16 -3 -21 2 -23M-7 -2C-3 -9 2 -13 7 -15', 'M-18 -44l-2 -5M22 -50l2 -4M-28 -30l-3 -3M30 -28l4 -2M-24 -18l-4 0'],
    washes: [
      { c: PAL.grey, o: 0.25, d: 'M-20 0C-21 -6 -19 -12 -16 -16C-11 -8 0 -2 20 0Z' },
      { c: PAL.ochre, o: 0.9, d: upFeet },
      { c: PAL.terracotta, o: 0.3, d: upFeet },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Tom's clothes, lying flat (floating away on the pond): the jacket with its sleeves spread
// (centre 0,0), and the trousers (centre 0,0).
const fJacket = 'M-9 -12C-4 -9 4 -9 9 -12L20 -8L31 2L25 8L16 1L16 12C6 14 -6 14 -16 12L-16 1L-25 8L-31 2L-20 -8Z';
const fJacketLines = 'M-9 -12L-1 0L-1 13M9 -12L1 0M-16 1l-2 -6M16 1l2 -6';
const fTrousers = 'M-12 -10L12 -10L15 14L4 15L0 1L-4 15L-15 14Z';
/** The floating clothes' outlines, to leave out of a water wash. */
export const JACKET_SHAPE = fJacket;
export const TROUSERS_SHAPE = fTrousers;
export function floatingJacket() {
  return { lines: [fJacket], fine: [fJacketLines], washes: suit(fJacket) };
}
export function floatingTrousers() {
  return { lines: [fTrousers], fine: ['M-12 -6L12 -6M0 -10L0 1'], washes: suit(fTrousers) };
}
