import { PAL, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Doctor Know-All: Crab the poor farmer (later in his long black doctor's coat and tall hat), his wife
// Grete, the town doctor, the rich Lord, the servants, the ABC book with the red cockerel, the door
// sign, the long dinner table, the dishes and the little red crabs. Each is drawn once here and placed
// in each picture with a transform (place); flip with scale(-1 1). The build only draws files named
// <n>.mjs, so this file is not a picture. Standing people have their feet at y = 0 and look at us.
// upper: only the part above y = cut is drawn (a person behind the dinner table, whose top edge is
// then placed on that line).

export { at, compose, dot, merge, oval, place };

const Z = (d) => `${d}Z`;
const close = (list) => list.map(Z).join('');

/** An arm (limb along pts) in a sleeve of colour c (null: a white shirt sleeve), with a round hand. */
function arm(pts, c, o = 0.6, r = 4.4) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, r);
  const washes = [{ c: PAL.rose, o: 0.6, d: h }];
  if (c) washes.unshift({ c, o, d: Z(d) });
  else washes.unshift({ c: PAL.sky, o: 0.12, d: Z(d) });
  return { lines: [d], fine: [h], washes };
}

/** Where a hand is: the last point of an arm. */
export const handOf = (arms, i) => arms[i][arms[i].length - 1].slice(0, 2);

// =============================================================================================
// FACES: eyes at (±ex, ey), mouth at my, w half the mouth's width. mood:
//  'happy' (eyes open, a smile), 'grin' (eyes open, a big open grin with teeth), 'proud' (eyes shut
//  in happy arcs, a big open smile), 'wink' (our left eye shut in a wink, a sly smile), 'listen'
//  (eyes wide and eager, a little "o" mouth), 'plates' (eyes as round as plates, mouth a big "O"),
//  'scared' (wide white eyes with tiny pupils, worried brows, a wobbly mouth).
// =============================================================================================
function face({ mood, ex, ey, my, w = 6, r = 1.9, look = [0, 0] }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const whites = [];
  const [lx, ly] = look;
  const eyes = (rr = r, dy = 0, which = [-1, 1]) => {
    for (const s of which) {
      fills.push(dot(s * ex + lx, ey + ly + dy, rr));
      glints.push(dot(s * ex + lx - 0.5, ey + ly + dy - 0.6, 0.55));
    }
  };
  const openMouth = (h) =>
    `M${-w} ${my}C${-w * 0.7} ${my + h} ${w * 0.7} ${my + h} ${w} ${my}C${w * 0.4} ${my + 1.2} ${-w * 0.4} ${my + 1.2} ${-w} ${my}Z`;
  const brows = (dy = 0) => `M${-ex - 3} ${ey - 5.5 + dy}q3 -2.6 6 0M${ex - 3} ${ey - 5.5 + dy}q3 -2.6 6 0`;
  if (mood === 'grin' || mood === 'proud') {
    if (mood === 'grin') {
      eyes(r + 0.2);
      fine.push(brows());
    } else {
      fine.push(`M${-ex - 3} ${ey}q3 -3.6 6 0M${ex - 3} ${ey}q3 -3.6 6 0`, brows(-1.5));
    }
    const mouth = openMouth(9);
    fine.push(mouth);
    washes.push({ c: PAL.red, o: 0.8, d: mouth });
    whites.push(`M${-w + 0.8} ${my + 0.5}C${-w * 0.4} ${my + 1.6} ${w * 0.4} ${my + 1.6} ${w - 0.8} ${my + 0.5}L${w - 1.6} ${my + 2.6}C${w * 0.3} ${my + 3.6} ${-w * 0.3} ${my + 3.6} ${-w + 1.6} ${my + 2.6}Z`);
  } else if (mood === 'wink') {
    eyes(r, 0, [1]);
    fine.push(`M${-ex - 3.4} ${ey + 0.5}q3.4 2.6 6.8 0M${-ex - 3.4} ${ey + 0.5}l-1.6 -1.6`);
    fine.push(`M${-ex - 3} ${ey - 4}q3 1 6 0M${ex - 3} ${ey - 7}q3 -3 6 0`);
    fine.push(`M${-w} ${my + 1}q${w * 1.2} 4.5 ${2 * w} -2.5`);
  } else if (mood === 'listen') {
    eyes(r + 0.3);
    fine.push(brows(-1.5));
    const o = oval(lx * 0.5, my + 3, 2.3, 2.8);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.7, d: o });
  } else if (mood === 'plates') {
    const R = 5.6;
    const e = oval(-ex, ey, R, R) + oval(ex, ey, R, R);
    fine.push(e, `M${-ex - 4} ${ey - 9}q4 -4 8 -1M${ex - 4} ${ey - 10}q4 -3 8 1`);
    whites.push(e);
    fills.push(dot(-ex + lx, ey + ly, 1.7), dot(ex + lx, ey + ly, 1.7));
    const o = oval(0, my + 2.5, 3.4, 4.4);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.8, d: o });
  } else if (mood === 'scared') {
    const R = 3.6;
    const e = oval(-ex, ey, R, R + 0.4) + oval(ex, ey, R, R + 0.4);
    fine.push(e, `M${-ex - 3} ${ey - 5}l5 -2.4M${ex + 3} ${ey - 5}l-5 -2.4`);
    whites.push(e);
    fills.push(dot(-ex + lx, ey + ly, 1.3), dot(ex + lx, ey + ly, 1.3));
    fine.push(`M${-w + 1} ${my + 1.5}q1.2 -2 2.4 0q1.2 2 2.4 0q1.2 -2 2.4 0q1.2 2 2.4 0`);
  } else {
    eyes();
    fine.push(`M${-w} ${my}q${w} 5.5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes, whites };
}

// =============================================================================================
// CRAB (feet at 0,0), about 130 tall (170 with his tall hat): a round cheerful face with a big rosy
// nose, sticking-out ears, brown tufty hair and a stubbly chin. outfit: 'farmer' (a patched green
// smock with a rope belt, brown trousers and boots) or 'doctor' (a long black coat, a white shirt
// with a red bow tie, and a tall black hat with a red band). Head at CRAB_HEAD; shoulders (±17, -86).
// hat: the tall hat on his head (doctor; default true for the doctor).
// =============================================================================================
export const CRAB_HEAD = [0, -106];
const cFace = 'M-15.5 -7C-17 4 -10 17 0 17C10 17 17 4 15.5 -7';
const cFaceFill = `${cFace}C13 -19 -13 -19 -15.5 -7Z`;
const cEars = 'M-15.8 -3C-22 -5 -22 6 -15.5 5M15.8 -3C22 -5 22 6 15.5 5';
const cHair =
  'M-16.5 -3C-19 -13 -13 -21 -3 -21C8 -23 18 -17 17 -4C15 -8 12 -10 9 -10L8 -6L5 -11L1 -7L-2 -12L-5 -7L-8 -11L-10 -7C-13 -8 -15 -6 -16.5 -3Z';
const cHatTufts = 'M-15 -11C-19.5 -9 -20 -4 -16.6 -1L-15.6 -6ZM15 -11C19.5 -9 20 -4 16.6 -1L15.6 -6Z';
const cNose = 'M-2 -2C-5.5 1.5 -4 5.5 0.5 5.5C4.5 5.5 5.5 2.5 3 0';
const cStubble = 'M-13.5 5C-10 16.5 10 16.5 13.5 5C10 10.5 5 12.5 0 12.5C-5 12.5 -10 10.5 -13.5 5Z';
const cStubbleDots = [
  [-11, 9], [-9, 12], [-6, 14], [-3, 15], [0, 15.5], [3, 15], [6, 14], [9, 12], [11, 9], [-8, 10], [8, 10], [-4, 13], [4, 13],
]
  .map(([x, y]) => `M${x} ${y}l0.1 0`)
  .join('');
// the tall black hat (in head coordinates)
const hatBrim = 'M-24 -11C-18 -16 18 -16 24 -11C26 -8 22 -7 18 -8C8 -11 -8 -11 -18 -8C-22 -7 -26 -8 -24 -11Z';
const hatCrown = 'M-15 -14C-16 -28 -17 -42 -17 -55C-6 -58 6 -58 17 -55C17 -42 16 -28 15 -14';
const hatBand = 'M-15.2 -17C-6 -20 6 -20 15.2 -17L15.6 -24C6 -27 -6 -27 -15.6 -24Z';

export function crabHead({ mood = 'happy', hat = false, look = [0, 0] } = {}) {
  const m = face({ mood, ex: 6, ey: -4, my: 8.5, w: 6.5, look });
  const top = hat
    ? {
        lines: [hatCrown, hatBrim, cHatTufts],
        fine: ['M-17 -55C-6 -52 6 -52 17 -55', hatBand, 'M-11 -50C-12 -40 -12 -32 -11 -27'],
        washes: [
          { c: PAL.ink, o: 0.85, d: `${hatCrown}Z${hatBrim}` },
          { c: PAL.red, o: 0.9, d: hatBand },
          { c: PAL.terracotta, o: 0.8, d: cHatTufts },
          { c: PAL.ink, o: 0.35, d: cHatTufts },
        ],
      }
    : {
        lines: [cHair],
        fine: ['M-8 -17q4 -3 8 -2M2 -19q4 0 7 3'],
        washes: [
          { c: PAL.terracotta, o: 0.8, d: cHair },
          { c: PAL.ink, o: 0.35, d: cHair },
        ],
      };
  return merge(
    {
      lines: [cFace],
      fine: [cEars, cNose, ...m.fine],
      once: [cStubbleDots],
      washes: [
        { c: PAL.rose, o: 0.32, d: cFaceFill },
        { c: PAL.rose, o: 0.5, d: cEars },
        { c: PAL.grey, o: 0.55, d: cStubble },
        { c: PAL.rose, o: 0.85, d: Z(cNose) },
        { c: PAL.rose, o: 0.6, d: dot(-10.5, 3, 3) + dot(10.5, 3, 3) },
        ...m.washes,
      ],
      whites: m.whites,
      fills: m.fills,
      glints: m.glints,
    },
    top,
  );
}

export const CRAB_ARMS = {
  down: [
    [[-17, -86, 9], [-26, -68, 8.5], [-26, -50, 8]],
    [[17, -86, 9], [26, -68, 8.5], [26, -50, 8]],
  ],
  // holding the ABC book up high (our left), the other hand on his hip
  book: [
    [[-17, -86, 9], [-38, -94, 8.5], [-46, -118, 8]],
    [[17, -86, 9], [33, -72, 8.5], [24, -56, 8]],
  ],
  // holding his cap in front of his tummy with both hands
  cap: [
    [[-17, -86, 9], [-27, -72, 8.5], [-19, -60, 8]],
    [[17, -86, 9], [27, -72, 8.5], [19, -60, 8]],
  ],
  // at the table: a fork (our left) and a knife (our right) held up in his fists
  fork: [
    [[-17, -86, 9], [-34, -76, 8.5], [-40, -58, 8]],
    [[17, -86, 9], [34, -76, 8.5], [40, -58, 8]],
  ],
  // both hands up by his cheeks in surprise
  wow: [
    [[-17, -86, 9], [-34, -88, 8.5], [-31, -108, 8]],
    [[17, -86, 9], [34, -88, 8.5], [31, -108, 8]],
  ],
};

const smock = 'M-15 -90C-24 -87 -27 -74 -26 -58C-27 -50 -28 -44 -28 -38C-10 -35 10 -35 28 -38C28 -44 27 -50 26 -58C27 -74 24 -87 15 -90C6 -93 -6 -93 -15 -90Z';
const smockPatch = 'M-22 -50L-12 -51L-11 -41L-21 -40Z';
const coat = 'M-15 -90C-24 -87 -27 -74 -26 -58C-27 -42 -30 -28 -32 -15C-12 -11 12 -11 32 -15C30 -28 27 -42 26 -58C27 -74 24 -87 15 -90C6 -93 -6 -93 -15 -90Z';
const coatShirt = 'M-7 -91L0 -74L7 -91C3 -93 -3 -93 -7 -91Z';
const coatLapels = 'M-7 -91L-12 -79L0 -74M7 -91L12 -79L0 -74';
const bowTie = 'M-6 -89L0 -86.5L6 -89L6 -83L0 -85.5L-6 -83Z';
const cBoots = 'M-17 -7C-19 -1 -19 2 -14 2L-3 2C-2 -2 -3 -5 -4 -7ZM17 -7C19 -1 19 2 14 2L3 2C2 -2 3 -5 4 -7Z';

export function crab({ outfit = 'doctor', mood = 'happy', arms = CRAB_ARMS.down, hat = outfit === 'doctor', upper = false, cut = -48, tilt = 0, look = [0, 0] } = {}) {
  const doctor = outfit === 'doctor';
  const sleeve = doctor ? PAL.ink : PAL.green;
  const so = doctor ? 0.8 : 0.75;
  const shape = doctor ? coat : smock;
  let body;
  if (upper) {
    const L = 'M-15 -90C-24 -87 -27 -74 -26 -58';
    const R = 'M15 -90C24 -87 27 -74 26 -58';
    const top = 'M-15 -90C-6 -93 6 -93 15 -90';
    const fill = `M-15 -90C-24 -87 -27 -74 -26 -58L-26.5 ${cut}L26.5 ${cut}L26 -58C27 -74 24 -87 15 -90C6 -93 -6 -93 -15 -90Z`;
    body = { lines: [`${L}L-26.5 ${cut}`, `${R}L26.5 ${cut}`, top], fine: [], washes: [{ c: sleeve, o: so, d: fill }] };
  } else {
    body = { lines: [shape], fine: [], washes: [{ c: sleeve, o: so, d: shape }] };
  }
  const bottom = upper ? cut : doctor ? -15 : -38;
  if (doctor) {
    body.lines.push(coatLapels);
    body.fine.push(coatShirt, `M0 -74L0 ${bottom}`);
    body.whites = [coatShirt];
    body.lines.push(bowTie);
    body.washes.push({ c: PAL.red, o: 0.9, d: bowTie });
    body.glints = [[-66, -54, -42, -30].filter((y) => y < bottom - 3).map((y) => dot(-4, y, 1.5)).join('')];
  } else {
    body.fine.push('M-7 -91L0 -83L7 -91M-3 -87l6 0M-2 -85l4 0', smockPatch, 'M-20 -48l2 0M-20 -43l2 0M-14 -49l0 2M-14 -43l0 2');
    body.washes.push({ c: PAL.terracotta, o: 0.8, d: smockPatch });
    if (!upper || cut > -56) {
      const belt = 'M-26.5 -58C-10 -55 10 -55 26.5 -58L26.6 -54C10 -51 -10 -51 -26.6 -54Z';
      body.fine.push(belt, 'M-4 -55l-4 10M-2 -55l1 10');
      body.washes.push({ c: PAL.ochre, o: 0.9, d: belt });
    }
  }
  let legParts = {};
  if (!upper) {
    const top = doctor ? -20 : -40;
    const legD = [
      limb([[-9, top, doctor ? 11 : 12.5], [-10, -6, 10.5]]),
      limb([[9, top, doctor ? 11 : 12.5], [10, -6, 10.5]]),
    ];
    legParts = {
      lines: [...legD, cBoots],
      washes: [
        { c: doctor ? PAL.slate : PAL.terracotta, o: 0.7, d: close(legD) },
        ...(doctor ? [] : [{ c: PAL.ink, o: 0.3, d: close(legD) }]),
        { c: PAL.ink, o: 0.75, d: cBoots },
      ],
    };
  }
  const armParts = arms.map((a) => arm(a, sleeve, so));
  const head = place(crabHead({ mood, hat, look }), `translate(${CRAB_HEAD[0]} ${CRAB_HEAD[1]}) rotate(${tilt})`);
  return merge(legParts, body, ...armParts, head);
}

/** Crab's flat cap (centre at 0,0), about 34 wide, held in his hands. */
export function cap() {
  const c = 'M-14 1C-15 -8 -7 -11 0 -11C7 -11 15 -8 14 1Z';
  const visor = 'M-15 1C-9 9 9 9 15 1C9 4 -9 4 -15 1Z';
  return {
    lines: [c, visor],
    fine: ['M-7 -9C-5 -4 -5 -1 -6 2M7 -9C5 -4 5 -1 6 2', dot(0, -11, 1.5)],
    washes: [{ c: PAL.slate, o: 0.6, d: c }, { c: PAL.slate, o: 0.9, d: visor }, { c: PAL.ink, o: 0.3, d: visor }],
  };
}

/** A fork (handle end at 0,0, tines up along -y), about 30 long. */
export function fork() {
  const h = limb([[0, 6, 3], [0, -14, 2.6]]);
  const head = 'M-4.5 -14L4.5 -14L4.5 -19L-4.5 -19Z';
  return { lines: [h, head], fine: ['M-3.5 -19l0 -7M0 -19l0 -8M3.5 -19l0 -7'], washes: [{ c: PAL.grey, o: 0.8, d: `${Z(h)}${head}` }] };
}

/** A knife (handle end at 0,0, blade up along -y), about 30 long. */
export function knife() {
  const h = limb([[0, 6, 3.4], [0, -8, 3.4]]);
  const blade = 'M-2.2 -8L-2.6 -24C-2.6 -28 2.6 -28 3 -24L2.2 -8Z';
  return { lines: [h, blade], washes: [{ c: PAL.grey, o: 0.8, d: `${Z(h)}${blade}` }] };
}

// =============================================================================================
// THE ABC BOOK (centre of the front cover at 0,0), closed, facing us, about 36 wide and 44 tall: an
// ochre cover with a squiggly title and a big red cockerel on the front, white page edges on the side.
// =============================================================================================
const cockBody = 'M-9 -7C-10 -12 -5 -14 -2.5 -11C-0.5 -7 -1 -3 2 -2C5 -1 7 -4 7.5 -9C10 -13 14 -9 13.5 -3C13 4 8 9 2 9C-5 9 -9 3 -9 -7Z';
const cockTail = 'M7.5 -9C8 -15 13 -17 16 -13M10 -6C13 -12 18 -11 18 -6M12 -2C15 -6 19 -4 18 0';
const cockComb = 'M-8.5 -11.5L-8.5 -15.5L-6.5 -13.5L-5 -17L-3.5 -13L-2 -15L-2.5 -10.5Z';
const cockBeak = 'M-9.6 -9.5L-13 -8.2L-9.4 -7Z';
const cockWattle = 'M-9 -6.5C-10.5 -4 -8 -3 -7.6 -5.5Z';
const cockLegs = 'M0 9L-1 14M-4 14L2 14M5 8.5L6 14M3 14L9 14';
export function cockerel() {
  return {
    lines: [cockBody],
    fine: [cockTail, cockComb, cockBeak, cockLegs, 'M1 1C4 4 8 3 9 0'],
    washes: [
      { c: PAL.red, o: 0.92, d: `${cockBody}${cockComb}${cockWattle}` },
      { c: PAL.red, o: 0.85, d: 'M7.5 -9C8 -15 13 -17 16 -13C13 -12 11 -9 10 -6C13 -12 18 -11 18 -6C16 -5 14 -4 12 -2C15 -6 19 -4 18 0C15 1 13 0 12 -2Z' },
      { c: PAL.ochre, o: 1, d: cockBeak },
    ],
    fills: [dot(-6, -9.5, 0.9)],
  };
}
export function abcBook() {
  const cover = 'M-18 -22L18 -22L18 22L-18 22Z';
  const pages = 'M18 -22L22 -19L22 25L-14 25L-18 22L18 22Z';
  const spine = 'M-18 -22L-18 22M-14 -22L-14 22';
  return merge(
    {
      lines: [cover, pages],
      fine: [spine, 'M18 22L22 25', 'M-9 -16q1.5 -3 3 0q1.5 3 3 0q1.5 -3 3 0q1.5 3 3 0q1.5 -3 3 0'],
      washes: [{ c: PAL.ochre, o: 0.85, d: cover }],
      whites: [pages],
    },
    place(cockerel(), 'translate(0 4) scale(1.05)'),
  );
}

// =============================================================================================
// THE DOOR SIGN (centre at 0,0), about 96 wide and 40 tall: a wooden board hanging from a nail on two
// strings, painted with rows of scribbly writing ("I AM DOCTOR KNOW-ALL", not real letters).
// =============================================================================================
export function doorSign() {
  const board = 'M-48 -18L48 -20L49 18L-47 20Z';
  const squiggle = (x, y, n, s = 1) => {
    let d = `M${x} ${y}`;
    for (let i = 0; i < n; i++) d += `q${1.6 * s} ${(i % 2 ? 4 : -4) * s} ${3.2 * s} 0`;
    return d;
  };
  return {
    lines: [board, 'M-30 -19L0 -40L30 -20'],
    fine: [
      squiggle(-38, -8, 4) + squiggle(-20, -8, 7) + squiggle(8, -8, 9),
      squiggle(-38, 6, 10) + squiggle(-2, 6, 6) + 'M20 2l2 8' + squiggle(26, 6, 3),
      'M-40 14q10 3 30 0',
    ],
    washes: [
      { c: PAL.ochre, o: 0.7, d: board },
      { c: PAL.terracotta, o: 0.3, d: board },
    ],
    fills: [dot(0, -40, 2)],
  };
}

// =============================================================================================
// GRETE (feet at 0,0), about 120 tall: a red headscarf knotted under her chin, a golden fringe, rosy
// cheeks, a sky-blue dress and a white apron with a bib. Head at GRETE_HEAD; shoulders (±15, -84).
// =============================================================================================
export const GRETE_HEAD = [0, -100];
const gFace = 'M-11.5 -8C-13.5 4 -7 14 0 14C7 14 13.5 4 11.5 -8C8 -13 -8 -13 -11.5 -8Z';
const gScarf = 'M-13 11C-21 0 -21 -16 -11 -21C-4 -25 4 -25 11 -21C21 -16 21 0 13 11C11 4 14 -6 10 -11C4 -15 -4 -15 -10 -11C-14 -6 -11 4 -13 11Z';
const gKnot = 'M-3.5 13C-5 18 5 18 3.5 13C2 14.5 -2 14.5 -3.5 13Z';
const gTails = 'M-1.5 16.5L-6 25L-1 23.5ZM1.5 16.5L6 25L1 23.5Z';
const gFringe = 'M-10.5 -10C-6 -14.5 6 -14.5 10.5 -10C7 -8.5 3 -9 0 -7C-3 -9 -7 -8.5 -10.5 -10Z';
export function greteHead({ mood = 'happy', look = [0, 0] } = {}) {
  const m = face({ mood, ex: 4.8, ey: -1, my: 7, w: 4.5, r: 1.7, look });
  return {
    lines: [gFace, gScarf, gKnot],
    fine: [gTails, gFringe, 'M0.5 1c1.8 1.4 1.8 2.6 -0.6 3', 'M-15 -14q3 -4 7 -6M15 -14q-3 -4 -7 -6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: gFace },
      { c: PAL.red, o: 0.78, d: `${gScarf}${gKnot}${gTails}` },
      { c: PAL.ochre, o: 0.9, d: gFringe },
      { c: PAL.rose, o: 0.7, d: dot(-7.5, 5, 2.5) + dot(7.5, 5, 2.5) },
      ...m.washes,
    ],
    whites: [dot(-14, -8, 1.3) + dot(-9, -18, 1.3) + dot(0, -21, 1.3) + dot(9, -18, 1.3) + dot(14, -8, 1.3) + dot(-16, 2, 1.2) + dot(16, 2, 1.2), ...m.whites],
    fills: m.fills,
    glints: m.glints,
  };
}
export const GRETE_ARMS = {
  down: [
    [[-15, -84, 8], [-21, -66, 7.5], [-21, -50, 7]],
    [[15, -84, 8], [21, -66, 7.5], [21, -50, 7]],
  ],
  // hands folded on the table in front of her
  table: [
    [[-15, -84, 8], [-24, -66, 7.5], [-8, -56, 7]],
    [[15, -84, 8], [24, -66, 7.5], [8, -56, 7]],
  ],
};
export function grete({ mood = 'happy', arms = GRETE_ARMS.down, upper = false, cut = -48, tilt = 0, look = [0, 0] } = {}) {
  const L = 'M-12 -88C-20 -85 -22 -76 -22 -64';
  const R = 'M12 -88C20 -85 22 -76 22 -64';
  const top = 'M-12 -88C-5 -90 5 -90 12 -88';
  let body;
  if (upper) {
    const fill = `${L}L-22.5 ${cut}L22.5 ${cut}L22 -64C22 -76 20 -85 12 -88C5 -90 -5 -90 -12 -88Z`;
    body = { lines: [`${L}L-22.5 ${cut}`, `${R}L22.5 ${cut}`, top], washes: [{ c: PAL.sky, o: 0.65, d: fill }] };
  } else {
    const dress = `${L}C-23 -44 -28 -22 -30 -5C-12 -1 12 -1 30 -5C28 -22 23 -44 22 -64C22 -76 20 -85 12 -88C5 -90 -5 -90 -12 -88Z`;
    body = { lines: [dress, 'M-12 -3C-18 -3 -19 2 -14 2L-4 2L-4 -2M12 -3C18 -3 19 2 14 2L4 2L4 -2'], washes: [{ c: PAL.sky, o: 0.65, d: dress }] };
  }
  const bib = `M-9 -82L9 -82L10 ${upper ? cut : -60}L-10 ${upper ? cut : -60}Z`;
  const straps = 'M-9 -82L-11 -88M9 -82L11 -88';
  body.lines.push(`M-9 ${upper ? cut : -60}L-9 -82L9 -82L9 ${upper ? cut : -60}`);
  body.fine = [straps, 'M-4 -76l8 0M-4 -72l8 0'];
  body.whites = [bib];
  if (!upper) {
    const apron = 'M-14 -60L14 -60C16 -40 18 -22 18 -10C6 -8 -6 -8 -18 -10C-18 -22 -16 -40 -14 -60Z';
    body.lines.push(apron);
    body.whites.push(apron);
  }
  const armParts = arms.map((a) => arm(a, PAL.sky, 0.65, 4));
  const head = place(greteHead({ mood, look }), `translate(${GRETE_HEAD[0]} ${GRETE_HEAD[1]}) rotate(${tilt})`);
  return merge(body, ...armParts, head);
}

// =============================================================================================
// THE TOWN DOCTOR (feet at 0,0), about 140 tall: plump, a shiny bald head with grey tufts over the
// ears, round spectacles, a double chin, a big white napkin still tucked under his chin, a slate coat
// over an ochre waistcoat. Head at DOC_HEAD; shoulders (±20, -90). arms: 'count' (our left hand held
// up counting on three fingers, the other on his round tummy).
// =============================================================================================
export const DOC_HEAD = [0, -112];
const dFace = oval(0, 0, 16, 17.5);
const dTufts = 'M-15.5 -6C-22 -8 -23 2 -17 6C-20 2 -19 -3 -15.6 -2ZM15.5 -6C22 -8 23 2 17 6C20 2 19 -3 15.6 -2Z';
const dEars = 'M-16 -1C-20 -2 -20 6 -15.6 5M16 -1C20 -2 20 6 15.6 5';
const dSpecs = `${oval(-6.5, -2, 4.6, 4.2)}${oval(6.5, -2, 4.6, 4.2)}M-1.9 -2.4q1.9 -1.6 3.8 0M-11.1 -2.6l-4.5 -1.4M11.1 -2.6l4.5 -1.4`;
export function doctorHead({ mood = 'wink', look = [0, 0] } = {}) {
  const m = face({ mood, ex: 6.5, ey: -2, my: 9, w: 5.5, r: 1.6, look });
  return {
    lines: [dFace],
    fine: [dTufts, dEars, dSpecs, 'M-1 1q3 4 0 5', 'M-7 16q7 5 14 0', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.38, d: dFace },
      { c: PAL.grey, o: 0.9, d: dTufts },
      { c: PAL.rose, o: 0.7, d: dot(-10, 6, 3) + dot(10, 6, 3) },
      ...m.washes,
    ],
    whites: [...m.whites],
    fills: m.fills,
    glints: [...m.glints, 'M-8 -14C-5 -16 -1 -16.5 2 -16C-1 -15 -5 -14 -8 -12Z'],
  };
}
const FINGERS = [[-4, -3, -8, -14], [0, -4, 0, -17], [4, -3, 8, -14]];
export const DOC_ARMS = {
  count: [
    [[-20, -90, 9.5], [-36, -86, 9], [-40, -114, 8.5]],
    [[20, -90, 9.5], [32, -72, 9], [16, -60, 8.5]],
  ],
  down: [
    [[-20, -90, 9.5], [-32, -72, 9], [-30, -54, 8.5]],
    [[20, -90, 9.5], [32, -72, 9], [30, -54, 8.5]],
  ],
};
export function townDoctor({ mood = 'wink', arms = DOC_ARMS.count, look = [0, 0] } = {}) {
  const coatD = 'M-16 -94C-28 -90 -34 -72 -34 -58C-34 -46 -31 -38 -27 -32C-10 -29 10 -29 27 -32C31 -38 34 -46 34 -58C34 -72 28 -90 16 -94C6 -97 -6 -97 -16 -94Z';
  const vest = 'M-11 -92L-15 -56C-12 -40 12 -40 15 -56L11 -92Z';
  const napkin = 'M-14 -95L14 -95L1 -62Z';
  const legs = [limb([[-10, -34, 12], [-10, -6, 10.5]]), limb([[10, -34, 12], [10, -6, 10.5]])];
  const shoes = 'M-17 -6C-19 -1 -18 2 -14 2L-3 2C-2 -2 -3 -5 -4 -6ZM17 -6C19 -1 18 2 14 2L3 2C2 -2 3 -5 4 -6Z';
  const body = {
    lines: [...legs, shoes, coatD, vest, napkin],
    fine: ['M-14 -95L-18 -99M14 -95L18 -99M-14 -95l2 -4M14 -95l-2 -4', 'M-4 -84l6 6M2 -88l4 10', 'M-24 -40q2 4 2 8M24 -40q-2 4 -2 8'],
    washes: [
      { c: PAL.grey, o: 0.6, d: close(legs) },
      { c: PAL.ink, o: 0.8, d: shoes },
      { c: PAL.slate, o: 0.7, d: coatD },
      { c: PAL.ochre, o: 0.85, d: vest },
    ],
    whites: [napkin],
    fills: [dot(0, -56, 1.4), dot(0, -48, 1.4)],
  };
  const armParts = arms.map((a) => arm(a, PAL.slate, 0.7, 5.4));
  const extra = { lines: [], fine: [], washes: [] };
  if (arms === DOC_ARMS.count) {
    const [hx, hy] = handOf(arms, 0);
    for (const [x0, y0, x1, y1] of FINGERS) {
      const fd = limb([[hx + x0, hy + y0, 4], [hx + x1, hy + y1, 3.6]]);
      extra.fine.push(fd);
      extra.washes.push({ c: PAL.rose, o: 0.6, d: Z(fd) });
    }
  }
  const head = place(doctorHead({ mood, look }), `translate(${DOC_HEAD[0]} ${DOC_HEAD[1]})`);
  return merge(body, ...armParts, extra, head);
}

// =============================================================================================
// THE LORD (feet at 0,0), about 150 tall: a long face with a big curly black moustache and bushy
// brows, grey powdered curls over his ears, a fine red coat with gold trim and buttons and a white
// lace cravat. Head at LORD_HEAD; shoulders (±18, -94). arms: 'lid' (our right hand holding a lid
// up high, the other hand held out, palm up, towards the dish).
// =============================================================================================
export const LORD_HEAD = [0, -118];
const lFace = 'M-13 -10C-15 4 -9 20 0 20C9 20 15 4 13 -10C11 -18 -11 -18 -13 -10Z';
const lHair = 'M-14 -4C-17 -14 -10 -22 0 -22C10 -22 17 -14 14 -4C12 -10 8 -14 0 -14C-8 -14 -12 -10 -14 -4Z';
const lCurls = `${oval(-16, -3, 4.5, 4)}${oval(-16, 5, 4.5, 4)}${oval(16, -3, 4.5, 4)}${oval(16, 5, 4.5, 4)}`;
const lMoustache =
  'M0 8C-4 6 -10 7 -14 10C-18 12 -22 10 -21 6C-23 10 -20 15 -14 13C-9 12 -4 11 0 11C4 11 9 12 14 13C20 15 23 10 21 6C22 10 18 12 14 10C10 7 4 6 0 8Z';
export function lordHead({ mood = 'grin', look = [0, 0] } = {}) {
  const m = face({ mood, ex: 5.5, ey: -3, my: 13, w: 5.5, r: 1.8, look });
  return {
    lines: [lFace, lHair, lCurls, lMoustache],
    fine: ['M-1 -1q4 5 0 8', 'M-10 -8.5q4 -4.5 8.5 -2M10 -8.5q-4 -4.5 -8.5 -2', 'M-10 -9.5q4 -4 8.5 -1.6M10 -9.5q-4 -4 -8.5 -1.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.32, d: lFace },
      { c: PAL.grey, o: 0.75, d: `${lHair}${lCurls}` },
      { c: PAL.ink, o: 0.88, d: lMoustache },
      { c: PAL.rose, o: 0.6, d: dot(-9, 4, 2.6) + dot(9, 4, 2.6) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export const LORD_ARMS = {
  lid: [
    [[-18, -94, 9.5], [-34, -78, 9], [-44, -70, 8.5]],
    [[18, -94, 9.5], [40, -106, 9], [50, -134, 8.5]],
  ],
};
export function lord({ mood = 'grin', arms = LORD_ARMS.lid, upper = false, cut = -56, look = [0, 0] } = {}) {
  const L = 'M-16 -98C-26 -95 -28 -82 -27 -66';
  const R = 'M16 -98C26 -95 28 -82 27 -66';
  const topD = 'M-16 -98C-6 -101 6 -101 16 -98';
  const bottom = upper ? cut : -12;
  const coatD = upper
    ? `${L}L-27.5 ${cut}L27.5 ${cut}L27 -66C28 -82 26 -95 16 -98C6 -101 -6 -101 -16 -98Z`
    : `${L}C-28 -46 -30 -28 -32 -12C-12 -8 12 -8 32 -12C30 -28 28 -46 27 -66C28 -82 26 -95 16 -98C6 -101 -6 -101 -16 -98Z`;
  const cravat = 'M-7 -99C-10 -92 -6 -88 -9 -82C-4 -80 4 -80 9 -82C6 -88 10 -92 7 -99C3 -101 -3 -101 -7 -99Z';
  const trim = `M-9 -99L-9 ${bottom}M9 -99L9 ${bottom}`;
  const body = {
    lines: upper ? [`${L}L-27.5 ${cut}`, `${R}L27.5 ${cut}`, topD, cravat] : [coatD, cravat],
    fine: [trim, 'M-9 -82q-2 -3 -4 0M9 -82q2 -3 4 0M-5 -92q5 3 10 0M-5 -87q5 3 10 0'],
    washes: [
      { c: PAL.red, o: 0.75, d: coatD },
      { c: PAL.ochre, o: 0.95, d: `M-11 -99L-7 -99L-7 ${bottom}L-11 ${bottom}ZM7 -99L11 -99L11 ${bottom}L7 ${bottom}Z` },
    ],
    whites: [cravat],
    fills: [],
  };
  const buttons = [-74, -64].filter((y) => y < bottom - 3).flatMap((y) => [dot(-13.5, y, 1.8), dot(13.5, y, 1.8)]);
  body.fine.push(...buttons);
  body.washes.push({ c: PAL.ochre, o: 1, d: buttons.join('') });
  if (!upper) {
    const legs = [limb([[-10, -14, 11], [-10, -6, 10.5]]), limb([[10, -14, 11], [10, -6, 10.5]])];
    const shoes = 'M-17 -6C-19 -1 -18 2 -14 2L-3 2C-2 -2 -3 -5 -4 -6ZM17 -6C19 -1 18 2 14 2L3 2C2 -2 3 -5 4 -6Z';
    body.lines.unshift(...legs, shoes);
    body.washes.unshift({ c: PAL.slate, o: 0.6, d: close(legs) }, { c: PAL.ink, o: 0.8, d: shoes });
  }
  // lace cuffs at the wrists
  const armParts = arms.map((a) => {
    const p = arm(a, PAL.red, 0.75, 4.6);
    const n = a.length;
    const [x0, y0] = a[n - 2];
    const [x1, y1] = a[n - 1];
    const k = 0.78;
    const cx = x0 + (x1 - x0) * k;
    const cy = y0 + (y1 - y0) * k;
    p.fine.push(`M${f(cx - 4)} ${f(cy - 2)}q2 3 4 1q2 3 4 -1`);
    return p;
  });
  const head = place(lordHead({ mood, look }), `translate(${LORD_HEAD[0]} ${LORD_HEAD[1]})`);
  return merge(body, ...armParts, head);
}

// =============================================================================================
// THE SERVANTS (feet at 0,0), about 120 tall: a round face, a pudding-basin haircut (hair: its
// colour, so the four can be told apart), white shirt sleeves, an ochre waistcoat with a slate bow
// tie, slate breeches, black shoes. Head at SERV_HEAD; shoulders (±14, -84). legs: 'stand' or
// 'tiptoe' (knees bent, one foot up behind him). arms: 'tray' (our right hand holding a dish up high
// beside his head, a white napkin over the other arm). The dish sits at SERV_TRAY.
// =============================================================================================
export const SERV_HEAD = [0, -100];
const sFace = oval(0, 0, 13.5, 14.5);
const sHair = 'M-14.5 0C-16 -12 -9 -17 0 -17C9 -17 16 -12 14.5 0C14 -3 13 -5 12 -6L-12 -6C-13 -5 -14 -3 -14.5 0Z';
const sEars = 'M-13.6 -2C-18 -3 -18 5 -13.4 4M13.6 -2C18 -3 18 5 13.4 4';
export function servantHead({ mood = 'scared', hair = PAL.ink, look = [0, 0], peep = false } = {}) {
  const m = face({ mood, ex: 5, ey: 0, my: 7.5, w: 4.5, r: 1.6, look });
  // peep: only the part right of x = -8 shows (the rest is behind a door post)
  const faceD = peep ? 'M-8 -13C-3 -15 6 -15 10 -11C15 -6 15 6 10 11C6 15 -3 15 -8 13' : sFace;
  const faceFill = peep ? `${faceD}Z` : sFace;
  const hairD = peep ? 'M-8 -15.5C-5 -17 4 -17.5 9 -15C14 -12 15.5 -6 14.5 0C14 -3 13 -5 12 -6L-8 -6Z' : sHair;
  const ears = peep ? 'M13.6 -2C18 -3 18 5 13.4 4' : sEars;
  return {
    lines: [faceD, peep ? hairD.replace(/Z$/, '') : hairD],
    fine: [ears, 'M0.5 1.5c1.6 1.2 1.6 2.4 -0.5 2.8', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: faceFill },
      { c: PAL.rose, o: 0.45, d: ears },
      { c: hair, o: hair === PAL.ink ? 0.7 : 0.85, d: hairD },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export const SERV_ARMS = {
  tray: [
    [[-14, -84, 8], [-24, -68, 7.5], [-10, -60, 7]],
    [[14, -84, 8], [30, -82, 7.5], [33, -104, 7]],
  ],
};
export const SERV_TRAY = [33, -108];
export function servant({ mood = 'scared', hair = PAL.ink, legs = 'stand', arms = SERV_ARMS.tray, look = [0, 0], tilt = 0 } = {}) {
  const shirt = 'M-13 -86C-21 -83 -23 -72 -22 -58L-21 -42L21 -42L22 -58C23 -72 21 -83 13 -86C5 -89 -5 -89 -13 -86Z';
  const vest = 'M-21.5 -74C-22 -66 -22 -60 -22 -58L-21 -42L21 -42L22 -58C22 -62 22 -68 21.5 -74L12 -86L6 -86L0 -66L-6 -86L-12 -86Z';
  const tie = 'M-5 -86L0 -84L5 -86L5 -81L0 -83L-5 -81Z';
  const legD =
    legs === 'tiptoe'
      ? [limb([[-8, -44, 11], [-14, -24, 10], [-8, -6, 9]]), limb([[8, -44, 11], [20, -30, 10], [30, -20, 9]])]
      : [limb([[-8, -44, 11], [-8, -24, 10], [-8, -6, 9.5]]), limb([[8, -44, 11], [8, -24, 10], [8, -6, 9.5]])];
  const shoes =
    legs === 'tiptoe'
      ? `${transformPath('M-5 -2C-6 4 -4 9 0 9C4 9 6 4 5 -2Z', 'translate(-8 -6) rotate(-20)')}${transformPath('M-5 -2C-6 4 -4 9 0 9C4 9 6 4 5 -2Z', 'translate(30 -20) rotate(-60)')}`
      : 'M-15 -6C-17 -1 -16 2 -12 2L-3 2L-3 -6ZM15 -6C17 -1 16 2 12 2L3 2L3 -6Z';
  const body = {
    lines: [...legD, shoes, shirt, vest, tie],
    fine: [dot(-3, -58, 1.2), dot(-3, -50, 1.2), 'M-21 -46L21 -46'],
    washes: [
      { c: PAL.slate, o: 0.7, d: close(legD) },
      { c: PAL.ink, o: 0.85, d: shoes },
      { c: PAL.sky, o: 0.12, d: shirt },
      { c: PAL.ochre, o: 0.9, d: vest },
      { c: PAL.slate, o: 0.9, d: tie },
    ],
  };
  const armParts = arms.map((a) => arm(a, null, 0, 4));
  const extra = { lines: [], fine: [], whites: [] };
  if (arms === SERV_ARMS.tray) {
    // a white napkin folded over his bent arm
    const nap = 'M-24 -70L-14 -66L-16 -48L-26 -52Z';
    extra.lines.push(nap);
    extra.fine.push('M-20 -66l-1.5 16');
    extra.whites.push(nap);
  }
  const head = place(servantHead({ mood, hair, look }), `translate(${SERV_HEAD[0]} ${SERV_HEAD[1]}) rotate(${tilt})`);
  return merge(body, ...armParts, extra, head);
}

// =============================================================================================
// THE DISHES (middle of the platter's bottom at 0,0). platter: an oval silver platter about 56 wide.
// chicken: a roast chicken on it, with a wisp of steam. jelly: a wobbly red jelly on it. crabs: five
// little red crabs on it. lid: the domed silver lid alone (its knob at 0,0, hanging down).
// =============================================================================================
const platterD = 'M-28 -3C-28 3 28 3 28 -3C28 -8 -28 -8 -28 -3Z';
const platterRim = 'M-22 -4C-16 -1 16 -1 22 -4';
function platter() {
  return { lines: [platterD], fine: [platterRim], washes: [{ c: PAL.grey, o: 0.75, d: platterD }] };
}
export function chicken() {
  const bird = 'M-18 -6C-22 -16 -12 -26 0 -26C12 -26 22 -18 18 -6C10 -3 -10 -3 -18 -6Z';
  const legL = 'M-12 -8C-20 -8 -25 -10 -27 -13C-28 -16 -24 -18 -22 -16C-19 -14 -15 -15 -11 -17Z';
  const legR = 'M12 -8C20 -8 25 -10 27 -13C28 -16 24 -18 22 -16C19 -14 15 -15 11 -17Z';
  const bones = `${dot(-29.5, -15.5, 2.6)}${dot(29.5, -15.5, 2.6)}`;
  const p = platter();
  return merge(p, {
    lines: [bird, legL, legR],
    fine: [bones, 'M-8 -20q8 -4 16 0', 'M-4 -32q-3 -5 0 -9q3 -4 0 -8M6 -32q-3 -5 0 -9'],
    washes: [
      { c: PAL.ochre, o: 0.9, d: `${bird}${legL}${legR}` },
      { c: PAL.terracotta, o: 0.5, d: `${bird}${legL}${legR}` },
    ],
    whites: [bones],
  });
}
export function jelly() {
  const j = 'M-16 -4C-17 -10 -14 -14 -14 -19C-14 -26 -9 -31 0 -31C9 -31 14 -26 14 -19C14 -14 17 -10 16 -4C8 -2 -8 -2 -16 -4Z';
  const cherry = dot(0, -34, 3.4);
  const p = platter();
  return merge(p, {
    lines: [j, cherry],
    fine: ['M-8 -29C-10 -20 -10 -10 -9 -3M0 -31L0 -2.5M8 -29C10 -20 10 -10 9 -3', 'M0 -37q2 -5 6 -6'],
    washes: [{ c: PAL.red, o: 0.55, d: j }, { c: PAL.rose, o: 0.6, d: j }, { c: PAL.red, o: 0.95, d: cherry }],
    glints: ['M-12 -20C-12 -14 -12 -10 -11 -6C-9 -10 -9 -15 -10 -20Z'],
  });
}
/** One little red crab (centre at 0,0), about 26 wide, claws up. */
export function littleCrab() {
  const b = 'M-8 0C-8 -5 8 -5 8 0C8 4 -8 4 -8 0Z';
  const claws = 'M-6 -3C-10 -6 -12 -9 -12 -12M6 -3C10 -6 12 -9 12 -12';
  const pincers = 'M-12 -12C-16 -13 -16 -19 -12 -19L-11 -15L-9 -18C-8 -14 -9 -12 -12 -12ZM12 -12C16 -13 16 -19 12 -19L11 -15L9 -18C8 -14 9 -12 12 -12Z';
  const legs = 'M-7 2l-5 3M-6 3l-3 4M7 2l5 3M6 3l3 4';
  const stalks = 'M-2.5 -3.5l-1 -4M2.5 -3.5l1 -4';
  return {
    lines: [b, pincers],
    fine: [claws, legs, stalks],
    washes: [{ c: PAL.red, o: 0.92, d: `${b}${pincers}` }],
    fills: [dot(-3.5, -8, 1.3), dot(3.5, -8, 1.3)],
  };
}
export function crabs() {
  return merge(
    platter(),
    place(littleCrab(), 'translate(-14 -12) rotate(-10) scale(0.78)'),
    place(littleCrab(), 'translate(14 -12) rotate(8) scale(0.78)'),
    place(littleCrab(), 'translate(0 -22) scale(0.82)'),
  );
}
export function lid() {
  const dome = 'M-24 24C-24 8 -14 3 0 3C14 3 24 8 24 24C12 27 -12 27 -24 24Z';
  const knob = oval(0, 0, 4, 3.4);
  return {
    lines: [dome, knob],
    fine: ['M-24 24C-12 20 12 20 24 24'],
    washes: [{ c: PAL.grey, o: 0.75, d: `${dome}${knob}` }],
    glints: ['M-15 18C-15 12 -11 8 -6 7C-10 10 -12 14 -12 19Z'],
  };
}

// =============================================================================================
// THE DINNER TABLE, with a white cloth: its top edge (behind) along y = top from x0 to x1, its front
// edge at top + depth, the cloth hanging down to y = floor with a red band near the hem.
// =============================================================================================
export function table({ x0, x1, top, depth = 18, floor }) {
  const fy = top + depth;
  const topD = `M${x0 + 12} ${top}L${x1 - 12} ${top}L${x1} ${fy}L${x0} ${fy}Z`;
  const cloth = `M${x0} ${fy}L${x1} ${fy}L${x1 + 2} ${floor}C${(x0 + x1) / 2 + 40} ${floor + 3} ${(x0 + x1) / 2 - 40} ${floor - 3} ${x0 - 2} ${floor}Z`;
  const band = `M${x0 - 1} ${floor - 18}L${x1 + 1} ${floor - 18}L${x1 + 1.6} ${floor - 10}L${x0 - 1.6} ${floor - 10}Z`;
  const folds = [];
  for (let x = x0 + 30; x < x1 - 10; x += 46) folds.push(`M${x} ${fy + 4}C${x - 2} ${fy + 30} ${x + 2} ${floor - 40} ${x - 1} ${floor - 22}`);
  return {
    lines: [topD, cloth],
    fine: [folds.join(''), band],
    washes: [
      { c: PAL.sky, o: 0.15, d: topD },
      { c: PAL.red, o: 0.7, d: band },
      { c: PAL.grey, o: 0.18, d: cloth },
    ],
  };
}
/** A white dinner plate on the table (centre at 0,0), about 30 wide. */
export function plate() {
  const p = oval(0, 0, 15, 4.6);
  return { lines: [p], fine: [oval(0, 0, 9, 2.6)], washes: [{ c: PAL.sky, o: 0.25, d: p }] };
}
