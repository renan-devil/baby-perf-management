import { PAL, transformPath } from '../lib.mjs';
import { nightSky, stars } from '../dulce-domum/characters.mjs';
import { table, toastPlate } from '../mr-badger/characters.mjs';
import { moleSit, moleWow, ratSit } from '../river-bank/characters.mjs';
import {
  CAR_WHEELS,
  MOLE_ARMS,
  MOLE_HEAD,
  RAT_ARMS,
  RAT_HEAD,
  TOAD_ARMS,
  TOAD_HEAD,
  at,
  car,
  compose,
  dot,
  dust,
  f,
  merge,
  mole,
  oval,
  place,
  rat,
  shakeMarks,
  toad,
  toadHead,
  twinkle,
} from '../toad-and-the-open-road/characters.mjs';
import { BADGER_ARMS, BADGER_HEAD, badger, glow } from '../wild-wood/characters.mjs';
import { limb } from '../stone-soup/characters.mjs';

// Mr Toad: Toad, the Rat, the Mole and the red motor car are the very ones from Mr Toad and the Open
// Road; Mr Badger is the one from The Wild Wood (in his long terracotta coat); the breakfast table and
// the toast come from Mr Badger and the night sky from Dulce Domum. This file adds what this chapter
// needs: Toad at the wheel of the car, Toad's faces (startled, stubborn, sorry, sly), his arms folded,
// the friends' stern and astonished faces, Toad Hall's steps, the row of chairs, Toad's grand bed,
// the bedroom window with its rope of knotted sheets, the hens, the judge in his curly wig and the
// old stone tower. Standing characters have their feet at y = 0 and face us. The build only draws
// files named <n>.mjs, so this file is not a picture.
// Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export {
  BADGER_ARMS,
  BADGER_HEAD,
  CAR_WHEELS,
  MOLE_ARMS,
  MOLE_HEAD,
  RAT_ARMS,
  RAT_HEAD,
  TOAD_ARMS,
  TOAD_HEAD,
  at,
  badger,
  car,
  compose,
  dot,
  dust,
  f,
  glow,
  limb,
  merge,
  mole,
  moleSit,
  moleWow,
  nightSky,
  oval,
  place,
  rat,
  ratSit,
  shakeMarks,
  stars,
  table,
  toad,
  toadHead,
  toastPlate,
  twinkle,
};

const Z = (d) => `${d}Z`;

/** Swaps ink paths of a character (in any of its lists) for others, or drops them (to = ''). */
function swap(ch, pairs) {
  const out = { ...ch };
  for (const k of ['lines', 'fine']) {
    out[k] = (ch[k] ?? []).flatMap((d) => {
      const p = pairs.find(([from]) => from === d);
      return p ? (p[1] ? [p[1]] : []) : [d];
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Toad's faces (in his own units). Each takes toad()'s options and changes his eyes or mouth.
const TOAD_SMILE = 'M-21 -77C-13 -67 13 -67 21 -77';
const TOAD_DIMPLES = 'M-22 -79l-1 3.2M22 -79l1 3.2';
const TOAD_SHUT = 'M-17 -98q5 3.4 10 0M7 -98q5 3.4 10 0';
const TOAD_SMALL = 'M-12 -72q12 4 24 0';

/** Startled: eyes wide, brows up and a small round "oh" of a mouth. */
export const toadStartled = (opts = {}) =>
  merge(swap(toad({ ...opts, mood: 'happy' }), [[TOAD_SMILE, oval(0, -72, 5, 4)], [TOAD_DIMPLES, '']]), {
    fine: opts.goggles ? [] : ['M-18 -107q6 -4 12 -1M18 -107q-6 -4 -12 -1'],
    washes: [{ c: PAL.red, o: 0.6, d: oval(0, -72, 5, 4) }],
  });

/** Stubborn: eyes shut tight, brows down and a firm, turned-down mouth ("No!"). */
export const toadStubborn = (opts = {}) =>
  merge(swap(toad({ ...opts, mood: 'sleep' }), [[TOAD_SMALL, 'M-14 -70C-8 -76 8 -76 14 -70']]), {
    fine: ['M-19 -106L-7 -103M19 -106L7 -103'],
  });

/** Sorry: eyes open and looking up, brows tipped up in the middle and a wobbly turned-down mouth. */
export const toadSorry = (opts = {}) =>
  merge(swap(toad({ ...opts, mood: 'happy' }), [[TOAD_SMILE, 'M-12 -69C-8 -74 -3 -75 0 -74C3 -75 8 -74 12 -69'], [TOAD_DIMPLES, '']]), {
    fine: ['M-19 -106L-8 -109M19 -106L8 -109'],
  });

/**
 * Sly: one eye shut, the other peeping sideways (look), with a small secret smile, or (poorly) a sad
 * little mouth for pretending to be ill. head: only his head (toadHead), else the whole Toad.
 */
export function toadSly({ head = false, poorly = false, ...opts } = {}) {
  const look = opts.look ?? 1;
  const base = head ? toadHead({ ...opts, mood: 'sleep' }) : toad({ ...opts, mood: 'sleep' });
  const ch = swap(base, [
    [TOAD_SHUT, 'M-17 -98q5 3.4 10 0'],
    [TOAD_SMALL, poorly ? 'M-10 -70q10 -5 20 0' : 'M-12 -73q8 4 16 0'],
  ]);
  const [x, y] = [12, -98];
  return merge(ch, {
    fine: [dot(x, y, 5.6)],
    whites: [dot(x, y, 5.6)],
    fills: [dot(x + look * 2, y + 0.6, 3)],
    glints: [dot(x + look * 2 - 1, y - 0.6, 1)],
  });
}

/**
 * Only Toad's top half, down to the hem of his coat at y = -20 (in a car, at a window, in bed): toad()
 * without his legs and feet (the first two lines, fine paths and washes of his body are his legs).
 */
export function upper(ch) {
  return { ...ch, lines: ch.lines.slice(2), fine: ch.fine.slice(2), washes: ch.washes.slice(2) };
}

export const MORE_TOAD_ARMS = {
  // arms folded across his puffed-out chest
  fold: [
    [
      [-25, -57, 9],
      [-34, -45, 8.5],
      [-10, -40, 8],
      [22, -44, 7],
    ],
    [
      [25, -57, 9],
      [35, -49, 8.5],
      [10, -53, 8],
      [-22, -54, 7],
    ],
  ],
  // both hands flung up by his face in surprise
  startle: [
    [
      [-25, -57, 9],
      [-38, -62, 8],
      [-42, -80, 7],
    ],
    [
      [25, -57, 9],
      [38, -62, 8],
      [42, -80, 7],
    ],
  ],
  // both hands gripping a steering wheel in front of his chest
  wheel: [
    [
      [-25, -57, 9],
      [-34, -48, 8],
      [-24, -52, 7],
    ],
    [
      [25, -57, 9],
      [30, -46, 8],
      [16, -54, 7],
    ],
  ],
  // both hands on a rope hanging at his right (to our right): one up high, one across his chest
  rope: [
    [
      [-25, -57, 9],
      [-26, -46, 8],
      [10, -52, 7.5],
      [44, -62, 7],
    ],
    [
      [25, -57, 9],
      [42, -74, 8],
      [46, -98, 7],
    ],
  ],
  // both hands clasped sadly in front of him
  clasp: [
    [
      [-25, -57, 9],
      [-30, -42, 8],
      [-6, -34, 7],
    ],
    [
      [25, -57, 9],
      [30, -42, 8],
      [6, -34, 7],
    ],
  ],
};

/** A steering wheel seen a little from above (centre at 0, 0), with four spokes and its column going down-left. */
export function steeringWheel(rx = 23, ry = 14) {
  const rim = oval(0, 0, rx, ry);
  const inner = oval(0, 0, rx - 5, ry - 4.4);
  return {
    lines: [rim, `M${f(-rx * 0.3)} ${f(ry - 1)}L${f(-rx * 0.6)} ${f(ry + 12)}`],
    fine: [inner, `M${f(-rx + 5)} 0L${f(rx - 5)} 0M0 ${f(-ry + 4.4)}L0 ${f(ry - 4.4)}`, dot(0, 0, 2.6)],
    washes: [{ c: PAL.ink, o: 0.75, d: rim + inner, rule: 'evenodd' }],
  };
}

// ---------------------------------------------------------------------------------------------
// Toad at the wheel of the red motor car (car units: wheels on the ground at y = 0, facing left). The
// car is the one of Mr Toad and the Open Road; Toad sits up in it, in front of its tall seat, so the
// car is drawn only below his coat (the cockpit line at y = -40) and its own little wheel is left out.
// the car's tall back, rising behind Toad's right shoulder (as in the car of Mr Toad and the Open Road)
const drBack = 'M44 -69C52 -71 58 -71 62 -70C68 -58 68 -40 64 -26';
const drBody =
  'M-78 -26L-80 -48C-60 -50 -36 -50 -22 -49L-14 -40L-6 -40L44 -40L44 -69C52 -71 58 -71 62 -70C68 -58 68 -40 64 -26L58 -26C58 -44 22 -44 22 -26L-34 -26C-34 -44 -70 -44 -70 -26Z';
const drOutline = 'M-6 -40L-14 -40L-22 -49C-36 -50 -60 -50 -80 -48L-78 -26M-70 -26C-70 -44 -34 -44 -34 -26M22 -26C22 -44 58 -44 58 -26';
// the buttoned seat inside the back
const drSeat = 'M44 -64C50 -66 54 -66 58 -65C61 -56 61 -48 59 -40L44 -40Z';
/** Where Toad sits (his own units placed in car units). s: his size. */
export const DRIVER = (s = 0.75) => `translate(19 ${-40 + 20 * s}) scale(${s})`;

export function drivingCar({ toadOpts = {}, s = 0.75 } = {}) {
  const c = car();
  // keep the car's own wheels, radiator, lamp, horn and trim; drop its body, seat and little wheel
  const body = {
    lines: [drOutline, ...c.lines.slice(1, 4)],
    fine: [c.fine[0], ...c.fine.slice(3)],
    washes: [{ c: PAL.red, o: 0.85, d: drBody }, { c: PAL.terracotta, o: 0.5, d: drSeat }, ...c.washes.slice(2)],
    whites: c.whites,
    fills: c.fills,
    glints: c.glints,
  };
  const driver = upper(toad({ mood: 'proud', look: -1, goggles: true, cap: true, arms: MORE_TOAD_ARMS.wheel, ...toadOpts }));
  return merge(body, place(merge(driver, place(steeringWheel(), 'translate(-4 -48)')), DRIVER(s)), {
    lines: [drBack],
    fine: [drSeat, 'M52 -58l0 0.1M52 -48l0 0.1'],
  });
}

/** "Poop-poop!": sound arcs bursting out to the left of the horn's bell at (x, y) (in picture units). */
export const poop = (x, y, n = 3, size = 7) =>
  [...Array(n).keys()].map((i) => {
    const r = size + i * size;
    return `M${f(x - r * 0.5)} ${f(y - r)}C${f(x - r * 1.1)} ${f(y - r * 0.6)} ${f(x - r * 1.1)} ${f(y + r * 0.2)} ${f(x - r * 0.7)} ${f(y + r * 0.6)}`;
  });
/** Where the horn's bell is, in car units. */
export const HORN = [-56, -59];

// ---------------------------------------------------------------------------------------------
// The friends' faces (in their own units). Mr Badger stern (brows down, mouth straight) or astonished
// (brows up, a round mouth); the Rat astonished (eyes gone round, a little "oh", surprise marks).
const BADGER_SMILE = 'M-3 -81.4q3 2.2 6 0';
export const badgerStern = (opts = {}) =>
  merge(swap(badger(opts), [[BADGER_SMILE, 'M-3.6 -80.4q3.6 -1.6 7.2 0']]), { fine: ['M-12.5 -111.5L-3 -108M12.5 -111.5L3 -108'] });
export const badgerWow = (opts = {}) =>
  merge(swap(badger(opts), [[BADGER_SMILE, oval(0, -80.6, 2.6, 2)]]), {
    fine: ['M-11 -110q4.5 -3 8 -1M11 -110q-4.5 -3 -8 -1', 'M-26 -130l-5 -6M0 -134l0 -8M26 -130l5 -6'],
  });

const RAT_SMILE = 'M-4.5 -67q4.5 3.4 9 0';
const ratWowMarks = {
  fine: [dot(-5.5, -82, 3.6), dot(5.5, -82, 3.6), 'M-9.5 -89q3.5 -2.6 7 -0.6M9.5 -89q-3.5 -2.6 -7 -0.6', 'M-22 -106l-5 -5M0 -108l0 -7M22 -106l5 -5'],
  whites: [dot(-5.5, -82, 3.6), dot(5.5, -82, 3.6)],
};
/** The Rat astonished. sit: sitting (as ratSit), else standing (as rat). */
export const ratWow = ({ sit = false, ...opts } = {}) =>
  merge(swap(sit ? ratSit(opts) : rat(opts), [[RAT_SMILE, oval(0, -66.4, 2.4, 2)]]), ratWowMarks);
/** The Rat worried: brows tipped up in the middle, a turned-down mouth. */
export const ratWorried = (opts = {}) =>
  merge(swap(rat(opts), [[RAT_SMILE, 'M-4 -65.6q4 -2.4 8 0']]), { fine: ['M-9.5 -87L-2.5 -90M9.5 -87L2.5 -90'] });
/** The Mole astonished (standing). */
export const moleAstonished = (opts = {}) => merge(mole(opts), moleWow());

// ---------------------------------------------------------------------------------------------
// Toad Hall's front (bottom centre of the steps at 0, 0): a grand old red-brick house with two stone
// columns, a pediment, a tall green double door and three wide stone steps (the top one at y = -42).
export const HALL_TOP_STEP = -42;
export function hallFront() {
  const steps = 'M-112 0L-112 -14L112 -14L112 0ZM-98 -14L-98 -28L98 -28L98 -14ZM-84 -28L-84 -42L84 -42L84 -28Z';
  const door = 'M-48 -42L-48 -172C-48 -200 48 -200 48 -172L48 -42Z';
  const cols = 'M-86 -42L-86 -214L-66 -214L-66 -42ZM66 -42L66 -214L86 -214L86 -42Z';
  const caps = 'M-90 -214L-90 -222L-62 -222L-62 -214ZM62 -214L62 -222L90 -222L90 -214Z';
  const pediment = 'M-104 -222L104 -222L0 -262Z';
  const wall = 'M-134 0L-134 -320L134 -320L134 0Z';
  const bricks = [
    [-126, -60],
    [-122, -120],
    [-128, -180],
    [-118, -250],
    [98, -80],
    [104, -140],
    [96, -200],
    [110, -270],
  ]
    .map(([x, y]) => `M${x} ${y}l18 0M${x + 5} ${y + 9}l18 0`)
    .join('');
  return {
    lines: [steps, door, cols, caps, pediment, 'M-134 0L-134 -320'],
    fine: [bricks, 'M-82 -196L-82 -60M-74 -196L-74 -60M70 -196L70 -60M78 -196L78 -60', dot(30, -110, 3.4), oval(0, -240, 10, 6)],
    washes: [
      { c: PAL.terracotta, o: 0.45, d: wall + door + cols + steps, rule: 'evenodd' },
      { c: PAL.rose, o: 0.25, d: wall + door + cols + steps, rule: 'evenodd' },
      { c: PAL.green, o: 0.42, d: door },
      { c: PAL.grey, o: 0.45, d: cols + caps + pediment + steps },
      { c: PAL.ochre, o: 0.9, d: dot(30, -110, 3.4) },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// A plain wooden bedroom chair seen from the side, facing left (feet on the floor at y = 0): the seat
// at y = -44 and the back on the right. occupied: only the legs under the seat (someone sits on it).
export function chair({ occupied = false } = {}) {
  const legs = 'M-20 0L-20 -40M-12 -4L-12 -40M20 0L20 -40M12 -4L12 -40';
  const seat = 'M-24 -40L24 -40L24 -47L-24 -47Z';
  const back = 'M18 -47L18 -112C18 -118 28 -118 28 -112L28 -40';
  const slats = 'M18 -100L28 -100M18 -82L28 -82';
  const wood = [
    { c: PAL.terracotta, o: 0.7 },
    { c: PAL.ochre, o: 0.4 },
  ];
  const legFill = 'M-22 0L-22 -40L-18 -40L-18 0ZM18 0L18 -40L22 -40L22 0ZM-14 -4L-14 -40L-10 -40L-10 -4ZM10 -4L10 -40L14 -40L14 -4Z';
  if (occupied) return { lines: ['M-20 0L-20 -34M20 0L20 -34'], fine: ['M-12 -4L-12 -34M12 -4L12 -34'], washes: wood.map((w) => ({ ...w, d: legFill })) };
  return {
    lines: [legs, seat, back],
    fine: [slats],
    washes: [...wood.map((w) => ({ ...w, d: seat + Z(back) + legFill })), { c: PAL.red, o: 0.4, d: 'M-22 -47C-14 -52 14 -52 22 -47Z' }],
  };
}

/** A round plate held up as a pretend steering wheel (centre at 0, 0). */
export function plateWheel(rx = 22, ry = 13) {
  return {
    lines: [oval(0, 0, rx, ry)],
    fine: [oval(0, 0, rx - 6, ry - 4)],
    washes: [{ c: PAL.sky, o: 0.6, d: oval(0, 0, rx, ry) }],
    whites: [oval(-6, -3, 5, 2)],
  };
}

/** "Brrm, brrm!": a wiggly line of engine noise from (x, y) going left, len long. */
export const brrm = (x, y, len = 40) => {
  let d = `M${f(x)} ${f(y)}`;
  for (let i = 1; i <= 6; i++) d += `L${f(x - (len * i) / 6)} ${f(y + (i % 2 ? -4 : 4))}`;
  return d;
};

// ---------------------------------------------------------------------------------------------
// Toad's own grand bed at Toad Hall, seen from the side (bottom centre at 0, 0, head on the left): a
// tall carved headboard, a big white pillow and a green quilt over a Toad-shaped bump. BED_PILLOW: where
// his head goes.
export const BED_PILLOW = [-48, -84];
export function toadBed() {
  const head = 'M-130 0L-130 -150C-130 -170 -112 -176 -104 -164C-96 -176 -78 -170 -78 -150L-78 0Z';
  const foot = 'M104 0L104 -100C104 -114 130 -114 130 -100L130 0Z';
  const rail = 'M-78 -40L104 -40L104 -28L-78 -28Z';
  const pillow = 'M-76 -62C-80 -92 -66 -100 -46 -96C-26 -94 -16 -82 -20 -62Z';
  const quilt = 'M-34 -68C-16 -84 20 -88 48 -78C70 -70 88 -70 104 -70L104 -40L-78 -40C-78 -50 -72 -58 -62 -62C-52 -66 -42 -68 -34 -68Z';
  const sheet = 'M-62 -62C-52 -66 -42 -68 -34 -68C-16 -84 20 -88 48 -78L46 -70C20 -80 -12 -76 -30 -60C-42 -60 -52 -58 -62 -54Z';
  return {
    lines: [head, foot, rail, quilt],
    fine: [pillow, 'M-62 -54C-52 -58 -42 -60 -30 -60C-12 -76 20 -80 46 -70', 'M10 -42l2 -28M60 -41l0 -26', 'M-116 -150l6 6M-92 -150l-6 6', dot(-104, -140, 4)],
    washes: [
      { c: PAL.sky, o: 0.3, d: pillow },
      { c: PAL.terracotta, o: 0.72, d: head + foot + rail },
      { c: PAL.ochre, o: 0.4, d: head + foot },
      { c: PAL.green, o: 0.62, d: quilt },
      { c: PAL.ochre, o: 0.35, d: quilt },
      { c: PAL.ochre, o: 0.9, d: dot(-104, -140, 4) },
    ],
    whites: [sheet],
  };
}

/** A folded wet cloth (cool sky blue) laid over the top of Toad's head, in his own units. */
export function coldCloth() {
  const cloth = 'M-24 -106C-16 -120 18 -122 26 -108L22 -103C12 -113 -12 -113 -20 -100Z';
  return {
    lines: [cloth],
    fine: ['M-16 -112C-6 -116 8 -116 18 -111', 'M29 -102q1 4 0 6', 'M-25 -96q-1 4 0 6'],
    washes: [{ c: PAL.sky, o: 0.7, d: cloth }],
    whites: [],
  };
}

// ---------------------------------------------------------------------------------------------
// The bedsheet rope: white sheets knotted end to end, along a centreline of [x, y] points, with a knot
// (and its two little ends) at each point given in knots.
export function sheetRope(pts, knots, w = 14) {
  const band = limb(pts.map(([x, y]) => [x, y, w]));
  const knot = knots.map(([x, y]) => oval(x, y, w * 0.8, w * 0.6)).join('');
  const ends = knots.map(([x, y]) => `M${f(x - w * 0.6)} ${f(y + 3)}l-6 9l5 1ZM${f(x + w * 0.6)} ${f(y + 3)}l7 8l-5 2Z`).join('');
  const folds = pts
    .slice(0, -1)
    .map(([x, y], i) => `M${f(x - 2)} ${f(y + 8)}L${f((x + pts[i + 1][0]) / 2 - 1)} ${f((y + pts[i + 1][1]) / 2)}`)
    .join('');
  return {
    lines: [band + 'Z', knot],
    fine: [ends, folds],
    washes: [{ c: PAL.sky, o: 0.3, d: `${knot}${ends}` }],
    // the sheets are white paper: a scene leaves this shape out of its wall wash
    hole: `${band}Z${knot}`,
  };
}

/** Toad's bedroom window in the wall of Toad Hall (bottom centre of the sill at 0, 0), thrown open. */
export function openWindow() {
  const frame = 'M-44 0L-44 -86L44 -86L44 0Z';
  const inside = 'M-36 -6L-36 -78L36 -78L36 -6Z';
  const sill = 'M-52 0L52 0L52 8L-52 8Z';
  const casement = 'M-44 -84L-70 -76L-70 -2L-44 -6Z';
  const curtain = 'M36 -78C26 -60 30 -30 36 -8Z';
  return {
    lines: [frame, sill, casement],
    fine: [inside, 'M-57 -80L-57 -4M-70 -40L-44 -42', curtain],
    washes: [
      { c: PAL.slate, o: 0.4, d: inside },
      { c: PAL.grey, o: 0.6, d: `${frame}${inside}${sill}`, rule: 'evenodd' },
      { c: PAL.sky, o: 0.45, d: casement },
      { c: PAL.red, o: 0.6, d: curtain },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// A brown hen (side on, facing right, feet at y = 0, about 50 tall), running for her life with her
// wings up and her legs flying (she is quite all right, only very cross). flap: wings raised high.
export function hen({ flap = true } = {}) {
  const body = 'M-20 -24C-22 -36 -8 -42 6 -38C12 -40 16 -42 18 -38C20 -30 18 -16 6 -12C-6 -8 -18 -12 -20 -24Z';
  const tail = 'M-18 -28C-28 -34 -32 -46 -26 -52C-22 -44 -16 -38 -12 -36';
  const head = oval(17, -44, 7.5, 7);
  const beak = 'M24 -46L31 -43L24 -40Z';
  const comb = 'M12 -50C12 -56 16 -57 17 -52C18 -58 22 -58 22 -51';
  const wattle = 'M24 -40C24 -35 21 -34 21 -38';
  const wing = flap ? 'M-4 -32C-14 -46 -10 -60 2 -62C2 -52 6 -42 6 -32Z' : 'M-10 -28C-4 -34 8 -32 10 -24C2 -20 -6 -22 -10 -28Z';
  const wing2 = flap ? 'M2 -34C8 -50 18 -56 26 -54C20 -46 14 -38 8 -30Z' : '';
  const legs = 'M-2 -12L-8 -2L-14 0M-8 -2L-6 2M6 -12L12 -4L18 -4M12 -4L12 2';
  return {
    lines: [tail, body, head, wing, ...(wing2 ? [wing2] : [])],
    fine: [beak, comb, wattle, legs, 'M-14 -26l3 2M-10 -18l3 2'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: body + head + Z(tail) + wing + wing2 },
      { c: PAL.ochre, o: 0.45, d: body + head + wing + wing2 },
      { c: PAL.red, o: 0.8, d: `${comb}Z${wattle}Z` },
      { c: PAL.ochre, o: 0.95, d: beak },
    ],
    fills: [dot(19, -46, 1.3)],
  };
}

/** A loose little feather floating down (centre at x, y, turned a degrees). */
export const feather = (x, y, a = 0) => {
  const d = transformPath('M-7 0C-4 -4 4 -4 8 0C4 3 -4 3 -7 0ZM-9 0L8 0', `translate(${x} ${y}) rotate(${a})`);
  return { fine: [d], washes: [{ c: PAL.terracotta, o: 0.45, d }] };
};

// ---------------------------------------------------------------------------------------------
// The judge, behind his tall wooden bench (the top of the bench at y = 0; he shows only above it): an
// old gentleman with a long grey curly wig, bushy eyebrows, little round glasses low on his nose (he
// looks over them, down to our right), a red robe and white bands.
export function judge() {
  const face = oval(0, -58, 19, 24);
  const wigTop = 'M-25 -62C-28 -92 -12 -102 0 -102C12 -102 28 -92 25 -62C22 -76 12 -84 0 -84C-12 -84 -22 -76 -25 -62Z';
  const curls = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const y = -70 + i * 10;
      curls.push([side * 25, y], [side * 33, y + 5]);
    }
  }
  const curlRims = curls.map(([x, y]) => dot(x, y, 5.6)).join('');
  const curlSpins = curls.map(([x, y]) => `M${f(x - 2)} ${f(y)}a2 2 0 1 1 2 2`).join('');
  const topCurls = 'M-20 -86q4 -5 8 0q4 -5 8 0q4 -5 8 0q4 -5 8 0q4 -5 8 0';
  const robe = 'M-44 0C-44 -14 -34 -26 -16 -30L16 -30C34 -26 44 -14 44 0';
  const bands = 'M-5 -32L-8 -14L-1 -14L0 -28L1 -14L8 -14L5 -32Z';
  const lenses = dot(-7.5, -53, 5.6) + dot(7.5, -53, 5.6);
  const eyes = [
    [-7.5, -65],
    [7.5, -65],
  ];
  return {
    lines: [face, wigTop, robe, curlRims],
    fine: [
      curlSpins,
      topCurls,
      lenses,
      'M-1.9 -54q1.9 -1.6 3.8 0',
      oval(0, -46, 4.2, 3.4),
      'M-8 -37q8 -2.4 16 0',
      'M-15 -73L-3 -69M15 -73L3 -69',
      'M-15 -71.5L-4 -68M15 -71.5L4 -68',
      ...eyes.map(([x, y]) => dot(x, y, 2.8)),
    ],
    washes: [
      { c: PAL.rose, o: 0.45, d: face },
      { c: PAL.ochre, o: 0.25, d: face },
      { c: PAL.rose, o: 0.55, d: oval(0, -46, 4.2, 3.4) },
      { c: PAL.grey, o: 0.38, d: wigTop + curlRims },
      { c: PAL.red, o: 0.78, d: `${robe}Z${bands}`, rule: 'evenodd' },
      { c: PAL.sky, o: 0.25, d: lenses },
    ],
    whites: [...eyes.map(([x, y]) => dot(x, y, 2.8)), bands],
    fills: eyes.map(([x, y]) => dot(x + 1.2, y + 0.8, 1.7)),
  };
}

/** The judge's tall wooden bench (top centre at 0, 0), w wide and h tall, with panels. */
export function bench(w = 240, h = 130) {
  const front = `M${-w / 2} 0L${w / 2} 0L${w / 2} ${h}L${-w / 2} ${h}Z`;
  const top = `M${-w / 2 - 8} -8L${w / 2 + 8} -8L${w / 2 + 8} 4L${-w / 2 - 8} 4Z`;
  const panels = [-1, 0, 1]
    .map((i) => {
      const x = (i * w) / 3;
      return `M${f(x - w / 7)} 22L${f(x + w / 7)} 22L${f(x + w / 7)} ${h - 16}L${f(x - w / 7)} ${h - 16}Z`;
    })
    .join('');
  return {
    lines: [front, top],
    fine: [panels],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: front + top },
      { c: PAL.ochre, o: 0.4, d: front + top },
      { c: PAL.terracotta, o: 0.3, d: panels },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The old stone castle's tall tower (bottom centre at 0, 0, about 100 wide and 210 tall) with
// battlements and one small window high up (WINDOW: the middle of its sill), lit from inside.
export const TOWER_SILL = [0, -124];
export const TOWER =
  'M-46 0L-46 -180L-50 -180L-50 -206L-36 -206L-36 -196L-22 -196L-22 -206L-8 -206L-8 -196L8 -196L8 -206L22 -206L22 -196L36 -196L36 -206L50 -206L50 -180L46 -180L46 0Z';
export function tower() {
  const win = 'M-30 -124L-30 -164C-30 -186 30 -186 30 -164L30 -124Z';
  const sill = 'M-36 -124L36 -124L36 -117L-36 -117Z';
  const blocks = [
    [-40, -20],
    [10, -40],
    [-30, -70],
    [20, -100],
    [-40, -100],
    [30, -104],
    [-10, -8],
    [30, -60],
  ]
    .map(([x, y]) => `M${x} ${y}l14 0l0 -9`)
    .join('');
  return {
    lines: [TOWER, win, sill, 'M-50 -180L50 -180'],
    fine: [blocks],
    washes: [
      { c: PAL.grey, o: 0.75, d: `${TOWER}${win}`, rule: 'evenodd' },
      { c: PAL.slate, o: 0.45, d: `${TOWER}${win}`, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.75, d: win },
      { c: PAL.grey, o: 0.5, d: sill },
    ],
  };
}

/** A fat crescent moon (centre at 0, 0, radius r), its dark side to the left. */
export const moon = (r = 20) => `M0 ${-r}A${r} ${r} 0 1 1 0 ${r}A${f(r * 0.72)} ${r} 0 1 0 0 ${-r}Z`;
/** Tears: little drops falling from Toad's eyes (in his own units). */
export const toadTears = () => {
  const d = 'M-16 -90q-2 5 0 7q2 -2 0 -7ZM16 -90q2 5 0 7q-2 -2 0 -7ZM-20 -78q-2 5 0 7q2 -2 0 -7ZM20 -78q2 5 0 7q-2 -2 0 -7Z';
  return { fine: [d], washes: [{ c: PAL.sky, o: 0.9, d }] };
};
