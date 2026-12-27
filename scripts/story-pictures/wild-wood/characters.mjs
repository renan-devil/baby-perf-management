import { PAL, rng } from '../lib.mjs';
import {
  MOLE_ARMS,
  MOLE_HEAD,
  RAT_ARMS,
  RAT_HEAD,
  arm,
  at,
  compose,
  dot,
  f,
  limb,
  merge,
  mole,
  moleHead,
  moleSit,
  molePaw,
  oval,
  place,
  rat,
  ratHead,
  ratPaw,
  ratSit,
  twinkle,
} from '../river-bank/characters.mjs';

// The Wild Wood: the Mole and the Water Rat are the ones from Mr Toad and the Open Road and The River
// Bank (drawn once there); this file adds what this winter chapter needs: Mr Badger in his long
// dressing gown and slippers, the Mole's scarf, the Rat's lantern and stick, Badger's candle, bare
// snowy trees, the hollow beech, the green door in the snowy bank (with its bell-pull and brass
// plate), the boot-scraper, snowflakes, footprints and the shy eyes peeping from holes in the trees.
// Standing characters have their feet at y = 0 and face us. The build only draws files named <n>.mjs,
// so this file is not a picture. Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export {
  MOLE_ARMS,
  MOLE_HEAD,
  RAT_ARMS,
  RAT_HEAD,
  arm,
  at,
  compose,
  dot,
  f,
  limb,
  merge,
  mole,
  moleHead,
  moleSit,
  molePaw,
  oval,
  place,
  rat,
  ratHead,
  ratPaw,
  ratSit,
  twinkle,
};

const Z = (d) => `${d}Z`;

// ---------------------------------------------------------------------------------------------
// Little marks on the friends' faces (in their own units, over moleHead / ratHead).
/** The Mole's worried brows, tilted up in the middle. */
export const moleWorry = () => ({ fine: ['M-10 -60L-3 -62.5M10 -60L3 -62.5'] });
/** The Rat calling out ("Moly!"): a round open mouth and little call marks by his face. */
export function ratCall({ side = 1 } = {}) {
  const mouth = oval(0, -66.6, 2.6, 2.2);
  const s = side;
  return {
    fine: [mouth, `M${18 * s} -70q${5 * s} 4 0 9M${23 * s} -73q${7 * s} 6 0 15`],
    washes: [{ c: PAL.red, o: 0.8, d: mouth }],
  };
}

/** The Mole's warm scarf (ochre with red stripes), wrapped round his neck, one end hanging down. */
const scarfBand = 'M-13.5 -43C-6 -36.5 6 -36.5 13.5 -43L14.5 -36.5C6 -30 -6 -30 -14.5 -36.5Z';
const scarfEnd = 'M5 -34L8 -17L15 -18L12.5 -35Z';
export function moleScarf() {
  return {
    fine: [scarfBand, scarfEnd, 'M8 -17l-0.6 2.4M10.4 -17.3l0 2.4M12.8 -17.6l0.6 2.4M15 -18l1 2.2', 'M6.8 -26.5L13.8 -27.4M-6 -36.8L-7 -31.5M6 -36.8L7 -31.5'],
    washes: [
      { c: PAL.ochre, o: 0.9, d: scarfBand + scarfEnd },
      { c: PAL.red, o: 0.6, d: 'M-7.4 -37.4L-8.2 -31.6L-5 -31L-4.4 -36.8ZM4.4 -36.8L5 -31L8.2 -31.6L7.4 -37.4ZM6.6 -28L7 -25.4L14 -26.3L13.6 -29Z' },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Mr Badger: big and grey, with the white face and two black stripes running from his ears over his
// eyes to his nose, small round dark ears, a long terracotta dressing gown with a shawl collar and a
// cord belt, and old red slippers. He is kind (a gentle smile). arms: BADGER_ARMS. mood: 'happy',
// 'sleepy' (heavy eyelids, just woken up). upper: only down to his belt (sitting behind a table).
const BADGER_GOWN = { c: PAL.terracotta, o: 0.72 };
const bgHead = 'M-20 -104C-21 -118 -11 -126 0 -126C11 -126 21 -118 20 -104C19 -94 11 -86 6 -82C4 -79.6 -4 -79.6 -6 -82C-11 -86 -19 -94 -20 -104Z';
const bgEars = dot(-17.5, -119, 5.4) + dot(17.5, -119, 5.4);
const stripeL = 'M-17 -121C-12.6 -110 -8.4 -96 -5.6 -86L-1.4 -87C-2.6 -98 -4.6 -112 -7.4 -124.6C-11 -124.6 -14.6 -123.4 -17 -121Z';
const stripes = stripeL + 'M17 -121C12.6 -110 8.4 -96 5.6 -86L1.4 -87C2.6 -98 4.6 -112 7.4 -124.6C11 -124.6 14.6 -123.4 17 -121Z';
// the white parts of the face (between and beside the stripes), painted over the head's grey
const faceWhite =
  'M-6.6 -124.4C-4 -112 -2.4 -98 -1.6 -86.4L1.6 -86.4C2.4 -98 4 -112 6.6 -124.4C3 -126.4 -3 -126.4 -6.6 -124.4Z' +
  'M-15.8 -119.4C-11.6 -108 -7.8 -95 -5.2 -85.6L-5.4 -82.2C-11 -86 -19 -94 -19.6 -104C-20 -111 -18.4 -116 -15.8 -119.4Z' +
  'M15.8 -119.4C11.6 -108 7.8 -95 5.2 -85.6L5.4 -82.2C11 -86 19 -94 19.6 -104C20 -111 18.4 -116 15.8 -119.4Z' +
  'M-5.4 -86C-3 -86.8 3 -86.8 5.4 -86L5.4 -82C3 -80.4 -3 -80.4 -5.4 -82Z';
const bgNose = 'M-3.8 -86.2C-3.8 -88.4 3.8 -88.4 3.8 -86.2C3.8 -84.2 1.6 -83.4 0 -83.4C-1.6 -83.4 -3.8 -84.2 -3.8 -86.2Z';
export const BADGER_HEAD = [0, -104];

export function badgerHead({ mood = 'happy', look = 0 } = {}) {
  const eyes = [-6.6, 6.6].map((x) => [x + look * 1, -104]);
  const fine = ['M-3 -81.4q3 2.2 6 0', 'M-17 -120.6l1.8 1.6M17 -120.6l-1.8 1.6'];
  if (mood === 'sleepy') fine.push(...eyes.map(([x, y]) => `M${f(x - 2.8)} ${f(y + 0.2)}q2.8 -1.6 5.6 0`));
  return {
    lines: [bgEars, bgHead],
    fine,
    washes: [
      { c: PAL.grey, o: 0.85, d: bgHead + bgEars },
      { c: PAL.ink, o: 0.55, d: bgEars },
      { c: PAL.ink, o: 0.82, d: stripes },
    ],
    whites: [faceWhite, ...eyes.map(([x, y]) => dot(x, y, 2.6))],
    fills: [bgNose, ...eyes.map(([x, y]) => dot(x, y + (mood === 'sleepy' ? 1 : 0), 1.6))],
    glints: [dot(-1.2, -86.8, 0.8), ...(mood === 'sleepy' ? [] : eyes.map(([x, y]) => dot(x - 0.5, y - 0.6, 0.55)))],
  };
}

const bgGown = 'M-14 -82C-26 -79 -32 -68 -32 -48C-33 -34 -35 -22 -36 -10C-20 -5 20 -5 36 -10C35 -22 33 -34 32 -48C32 -68 26 -79 14 -82';
const bgGownUpper = 'M-32 -40L-32 -48C-32 -68 -26 -79 -14 -82M14 -82C26 -79 32 -68 32 -48L32 -40';
const bgGownUpperFill = 'M-32 -40L-32 -48C-32 -68 -26 -79 -14 -82C-8 -84 8 -84 14 -82C26 -79 32 -68 32 -48L32 -40Z';
const bgChest = 'M-14 -82C-8 -72 -4 -63 0 -54C4 -63 8 -72 14 -82C8 -84.4 -8 -84.4 -14 -82Z';
const bgCollar = 'M-14 -82C-8 -72 -4 -63 0 -54C4 -63 8 -72 14 -82M-14 -82C-17 -72 -15 -62 -8 -56M14 -82C17 -72 15 -62 8 -56';
const bgBelt = 'M-32.4 -46C-12 -41.6 12 -41.6 32.4 -46';
const bgCord = 'M5 -43.4C4 -38 2 -33 1 -28M8 -43.6C9 -38 11 -33 12 -29';
const bgTassels = dot(1, -27, 1.8) + dot(12, -28, 1.8);
const bgSlippers = oval(-14, -4, 10, 4.4) + oval(14, -4, 10, 4.4);

export const BADGER_ARMS = {
  down: [
    [
      [-24, -74, 13],
      [-32, -57, 12],
      [-32, -42, 11],
    ],
    [
      [24, -74, 13],
      [32, -57, 12],
      [32, -42, 11],
    ],
  ],
  // holding a candle up by his shoulder with his right paw (at 28, -70), the left one down
  candle: [
    [
      [-24, -74, 13],
      [-32, -57, 12],
      [-32, -42, 11],
    ],
    [
      [24, -74, 13],
      [40, -60, 12],
      [30, -70, 11],
    ],
  ],
  // both arms open wide: "Come in, come in!"
  welcome: [
    [
      [-24, -74, 13],
      [-40, -72, 12],
      [-50, -86, 11],
    ],
    [
      [24, -74, 13],
      [40, -72, 12],
      [50, -86, 11],
    ],
  ],
  // both paws resting on the table in front of him
  table: [
    [
      [-24, -74, 13],
      [-34, -58, 12],
      [-22, -44, 11],
    ],
    [
      [24, -74, 13],
      [34, -58, 12],
      [22, -44, 11],
    ],
  ],
};

function badgerPaw(pts) {
  const [x, y] = pts[pts.length - 1];
  return merge(arm(pts, [BADGER_GOWN], { r: 5.6, hand: { c: PAL.ink, o: 0.55 } }), {
    fine: [`M${f(x - 3.2)} ${f(y + 4.4)}l-0.6 2.2M${f(x)} ${f(y + 5.4)}l0 2.2M${f(x + 3.2)} ${f(y + 4.4)}l0.6 2.2`],
  });
}

export function badger({ mood = 'happy', look = 0, arms = BADGER_ARMS.down, upper = false } = {}) {
  const gownFill = upper ? bgGownUpperFill : Z(bgGown);
  const body = {
    lines: [upper ? bgGownUpper : bgGown],
    fine: [bgCollar, bgBelt, ...(upper ? [] : [bgCord, bgTassels, 'M0 -54L3 -7', bgSlippers, 'M-20 -5q4 -3 8 0M8 -5q4 -3 8 0'])],
    washes: [
      { ...BADGER_GOWN, d: gownFill + bgChest, rule: 'evenodd' },
      { c: PAL.grey, o: 0.85, d: bgChest },
      { c: PAL.ochre, o: 0.8, d: 'M-32.4 -46C-12 -41.6 12 -41.6 32.4 -46L32.2 -43C12 -38.6 -12 -38.6 -32.2 -43Z' + (upper ? '' : bgTassels) },
      ...(upper ? [] : [{ c: PAL.red, o: 0.7, d: bgSlippers }]),
    ],
  };
  return merge(body, ...arms.map(badgerPaw), badgerHead({ mood, look }));
}

// ---------------------------------------------------------------------------------------------
// Lights. A soft warm glow (several layered washes) around (x, y).
export const glow = (x, y, r, o = 0.28) => [
  { c: PAL.ochre, o: o * 0.6, d: oval(x, y, r, r * 0.9) },
  { c: PAL.ochre, o: o * 0.7, d: oval(x, y, r * 0.7, r * 0.63) },
  { c: PAL.ochre, o: o * 0.8, d: oval(x, y, r * 0.4, r * 0.36) },
];

/** A little flame (a teardrop) with its foot at (x, y), of height h. */
export const flame = (x, y, h = 8) =>
  `M${f(x)} ${f(y - h)}C${f(x + h * 0.15)} ${f(y - h * 0.6)} ${f(x + h * 0.45)} ${f(y - h * 0.4)} ${f(x + h * 0.4)} ${f(y - h * 0.15)}C${f(x + h * 0.35)} ${f(y + h * 0.05)} ${f(x - h * 0.35)} ${f(y + h * 0.05)} ${f(x - h * 0.4)} ${f(y - h * 0.15)}C${f(x - h * 0.45)} ${f(y - h * 0.4)} ${f(x - h * 0.15)} ${f(y - h * 0.6)} ${f(x)} ${f(y - h)}Z`;

/** The Rat's lantern, hanging by its ring from (0, 0): a brass cap, glass sides and a bright flame. */
export function lantern() {
  const ring = 'M-3.4 6C-3.4 -1.6 3.4 -1.6 3.4 6';
  const cap = 'M-4.6 6L4.6 6L8.6 12L-8.6 12Z';
  const glass = 'M-7.6 12L7.6 12L6.6 30L-6.6 30Z';
  const base = 'M-8.6 30L8.6 30L7.6 35L-7.6 35Z';
  const fl = flame(0, 26, 10);
  return {
    lines: [cap, glass, base],
    fine: [ring, fl, 'M-3 12L-2.6 30M3 12L2.6 30'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: glass },
      { c: PAL.ochre, o: 0.95, d: fl },
      { c: PAL.red, o: 0.45, d: fl },
      { c: PAL.slate, o: 0.8, d: cap + base },
    ],
    glints: ['M-5.6 14.6L-5 26L-4 26L-4.4 14.6Z'],
  };
}

/** A walking stick from the paw at (x1, y1) down to the ground at (x2, y2), a little above the paw. */
export function stick(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = limb([
    [x1 - dx * 0.12, y1 - dy * 0.12, 3.4],
    [x2, y2, 3],
  ]);
  return { lines: [d], washes: [{ c: PAL.terracotta, o: 0.7, d: Z(d) }, { c: PAL.slate, o: 0.3, d: Z(d) }] };
}

/** Badger's candle in its little candlestick (a saucer with a ring handle), held at (0, 0). */
export function candle() {
  const saucer = oval(0, 0, 10, 3.2);
  const ring = 'M10 -0.6C15 -1.4 15 4 9 3';
  const wax = 'M-3 -1L-3 -18L3 -18L3 -1Z';
  const fl = flame(0, -20, 9);
  return {
    lines: [saucer],
    fine: [ring, wax, fl, 'M0 -18L0 -20'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: saucer },
      { c: PAL.terracotta, o: 0.4, d: saucer },
      { c: PAL.rose, o: 0.3, d: wax },
      { c: PAL.ochre, o: 0.95, d: fl },
      { c: PAL.red, o: 0.4, d: fl },
    ],
    whites: [wax],
  };
}

// ---------------------------------------------------------------------------------------------
// The winter wood.
/**
 * A bare winter tree standing at (0, 0), h tall, with twisty branches and (snow) little caps of snow
 * along their tops. seed varies the branches; lean bends the trunk; w is the trunk's width at the foot.
 */
export function bareTree({ h = 200, w = 22, lean = 0, seed = 1, snow = true, twist = 6, branches = 3, fill = [{ c: PAL.slate, o: 0.7 }] } = {}) {
  const r = rng(seed * 97 + 13);
  const n = 6;
  const trunkPts = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    trunkPts.push([lean * t * t + (i === 0 ? 0 : Math.sin(t * 5 + seed) * twist), -h * t, w * (1 - t * 0.7)]);
  }
  const trunkAt = (t) => {
    const i = Math.min(n - 1.001, t * (n - 1));
    const k = Math.floor(i);
    const u = i - k;
    return [trunkPts[k][0] + (trunkPts[k + 1][0] - trunkPts[k][0]) * u, -h * t, w * (1 - t * 0.7)];
  };
  const shapes = [limb(trunkPts)];
  const fine = [`M${f(-w * 0.5)} -5q-4 5 ${f(-w * 0.6)} 6M${f(w * 0.5)} -5q4 5 ${f(w * 0.6)} 5`];
  const snowCaps = [];
  const bough = (pts) => {
    shapes.push(limb(pts));
    if (snow) snowCaps.push(Z(limb(pts.slice(1).map(([x, y, ww]) => [x, y - ww * 0.62, Math.max(2.6, ww * 0.6)]))));
    const [ex, ey] = pts[pts.length - 1];
    const [px, py] = pts[pts.length - 2];
    const a = Math.atan2(ey - py, ex - px);
    const tw = (da, l) => `M${f(ex)} ${f(ey)}l${f(Math.cos(a + da) * l)} ${f(Math.sin(a + da) * l)}`;
    fine.push(tw(-0.6, 9 + r() * 5) + tw(0.5, 8 + r() * 5));
  };
  for (let b = 0; b < branches; b++) {
    const t = 0.34 + (b / branches) * 0.5 + r() * 0.04;
    const side = (b + seed) % 2 === 0 ? -1 : 1;
    const [bx, by, tw] = trunkAt(t);
    const bw = tw * 0.72;
    const len = h * (0.34 - b * 0.04) * (0.85 + r() * 0.3);
    const rise = 0.35 + r() * 0.3;
    const pts = [
      [bx, by + bw * 0.4, bw],
      [bx + side * len * 0.38, by - len * rise * 0.15, bw * 0.72],
      [bx + side * len * 0.72, by - len * rise * 0.55, bw * 0.5],
      [bx + side * len, by - len * rise * 1.1, bw * 0.34],
    ];
    bough(pts);
    // a smaller bough springing up from the middle of it
    const [mx, my] = pts[1];
    bough([
      [mx, my, bw * 0.5],
      [mx + side * len * 0.12, my - len * 0.28, bw * 0.38],
      [mx + side * len * 0.1, my - len * 0.5, bw * 0.26],
    ]);
  }
  const [tx, ty] = trunkPts[n - 1];
  fine.push(`M${f(tx)} ${f(ty)}l-6 -14M${f(tx)} ${f(ty)}l7 -12M${f(tx)} ${f(ty)}l1 -16`);
  if (snow) snowCaps.push(oval(0, 1, w * 1.3, 3.4));
  return {
    lines: shapes,
    fine,
    washes: fill.map((c) => ({ ...c, d: shapes.map(Z).join('') })),
    whites: snowCaps,
  };
}

/**
 * The big old beech tree (foot at 0, 0), with a dark hollow at the bottom like a little cave and a
 * soft pile of dry leaves inside. The hollow is 76 wide and 70 tall; its floor is at y = -4.
 */
export const HOLLOW = 'M-38 -4C-40 -40 -24 -70 0 -70C24 -70 40 -40 38 -4Z';
export const LEAVES = 'M-36 -4C-34 -18 -18 -24 0 -22C18 -24 34 -18 36 -4Z';
export function beech({ snow = true } = {}) {
  const trunk = 'M-70 0C-62 -40 -60 -110 -66 -200M70 0C62 -40 60 -110 66 -200';
  const roots = 'M-70 0C-82 -2 -92 2 -100 8M70 0C84 -2 94 2 104 6M-48 2C-52 6 -56 10 -62 12M50 2C56 6 60 9 66 12';
  const fill = 'M-70 0C-62 -40 -60 -110 -66 -200L66 -200C60 -110 62 -40 70 0Z';
  const bark = 'M-46 -110q4 -14 0 -28M44 -120q-4 -14 0 -26M-30 -160q3 -10 0 -18M30 -96q-3 -8 0 -16M-50 -60q3 -8 0 -14M52 -150q-3 -8 0 -16';
  const leafMarks = 'M-24 -10l4 -3M-12 -14l4 -2M2 -16l3 -3M14 -12l4 -2M24 -8l3 -3M-6 -8l3 -2M8 -7l4 -2';
  return {
    lines: [trunk, roots, HOLLOW],
    fine: [bark, LEAVES, leafMarks],
    washes: [
      { c: PAL.grey, o: 0.75, d: fill + HOLLOW, rule: 'evenodd' },
      { c: PAL.slate, o: 0.2, d: fill + HOLLOW, rule: 'evenodd' },
      { c: PAL.slate, o: 0.35, d: 'M-70 0C-62 -40 -60 -110 -66 -200L-48 -200C-44 -110 -46 -40 -52 0ZM70 0C62 -40 60 -110 66 -200L48 -200C44 -110 46 -40 52 0Z' },
      { c: PAL.terracotta, o: 0.35, d: HOLLOW },
      { c: PAL.ochre, o: 0.25, d: HOLLOW },
      { c: PAL.ink, o: 0.2, d: HOLLOW },
      { c: PAL.terracotta, o: 0.85, d: LEAVES },
      { c: PAL.ochre, o: 0.6, d: LEAVES },
    ],
    whites: snow ? ['M-72 -2C-80 -6 -92 -2 -102 6C-92 4 -82 4 -72 4ZM72 -2C84 -6 94 -2 106 4C94 4 84 4 72 4Z'] : [],
  };
}

/** A hole in a tree trunk at (x, y), and in it two shy little eyes peeping out, looking to one side. */
export function peeper(x, y, { look = 1, r = 9 } = {}) {
  const hole = oval(x, y, r, r * 1.15);
  const k = r / 9;
  const eyes = [-3.4, 3.4].map((dx) => [x + dx * k, y - k]);
  return {
    fine: [hole],
    washes: [{ c: PAL.ink, o: 0.85, d: hole }],
    whites: eyes.map(([ex, ey]) => dot(ex, ey, 2.9 * k)),
    fills: eyes.map(([ex, ey]) => dot(ex + look * 0.9 * k, ey + 0.3 * k, 1.8 * k)),
    glints: eyes.map(([ex, ey]) => dot(ex + (look * 0.9 - 0.5) * k, ey - 0.3 * k, 0.6 * k)),
  };
}

/** Snowflakes: little paper-white dots (they show on the night washes), [x, y, r] each. */
export const flakes = (list) => ({ whites: list.map(([x, y, r = 2.4]) => dot(x, y, r)) });
/** Scattered snowflakes over a box, deterministic. */
export function flakeField(x0, y0, x1, y1, n, seed = 5, rmin = 1.6, rmax = 3) {
  const r = rng(seed);
  const list = [];
  for (let i = 0; i < n; i++) list.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), rmin + r() * (rmax - rmin)]);
  return flakes(list);
}

/** Little footprints in the snow: [x, y, s] for each, a pair of small toed ovals. */
export function footprints(list) {
  let d = '';
  for (const [x, y, s = 1] of list) d += oval(x - 4 * s, y, 2.6 * s, 1.5 * s) + oval(x + 4 * s, y - 3 * s, 2.6 * s, 1.5 * s);
  return { fine: [d], washes: [{ c: PAL.slate, o: 0.55, d }] };
}

// ---------------------------------------------------------------------------------------------
// Badger's front door, deep in a snowy bank (bottom centre at 0, 0): a round-topped green door with
// planks, a brass knob and a blank brass plate, and a bell-pull hanging at its side. open: the door
// swung back, the doorway glowing with warm candlelight (the scene puts Badger in it).
export const DOORWAY = 'M-28 0L-28 -58C-28 -79 28 -79 28 -58L28 0Z';
export function door({ open = false } = {}) {
  const frame = 'M-34 2L-34 -58C-34 -86 34 -86 34 -58L34 2';
  const bell = 'M40 -84L40 -50M40 -50C36 -48 36 -42 40 -40C44 -42 44 -48 40 -50';
  const bellTop = 'M36 -86L44 -86';
  const stones = 'M-34 -30l-6 0M-34 -64l-6 -2M34 -20l6 0M-20 -82l-3 -5M20 -82l3 -5';
  const plate = 'M-10 -60L10 -60L10 -51L-10 -51Z';
  if (!open) {
    return {
      lines: [frame, DOORWAY],
      fine: [bell, bellTop, 'M-14 -72L-14 0M0 -75.6L0 0M14 -72L14 0', plate, dot(18, -34, 2.6), stones],
      washes: [
        { c: PAL.green, o: 0.85, d: DOORWAY },
        { c: PAL.slate, o: 0.2, d: DOORWAY },
        { c: PAL.ochre, o: 0.95, d: plate + dot(18, -34, 2.6) },
        { c: PAL.grey, o: 0.8, d: `${frame}Z${DOORWAY}`, rule: 'evenodd' },
        { c: PAL.ochre, o: 0.8, d: 'M40 -50C36 -48 36 -42 40 -40C44 -42 44 -48 40 -50Z' },
      ],
      whites: ['M-36 -60C-36 -94 36 -94 36 -60C30 -84 -30 -84 -36 -60Z'],
    };
  }
  const leaf = 'M-28 0L-28 -58C-32 -68 -38 -72 -46 -72L-46 6Z';
  return {
    lines: [frame, DOORWAY, leaf],
    fine: [bell, bellTop, 'M-37 -66L-37 3', 'M-32 -60L-41 -61L-41 -53L-32 -52Z', stones],
    washes: [
      { c: PAL.ochre, o: 0.5, d: DOORWAY },
      { c: PAL.green, o: 0.85, d: leaf },
      { c: PAL.slate, o: 0.3, d: leaf },
      { c: PAL.ochre, o: 0.95, d: 'M-32 -60L-41 -61L-41 -53L-32 -52Z' },
      { c: PAL.grey, o: 0.8, d: `${frame}Z${DOORWAY}`, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.8, d: 'M40 -50C36 -48 36 -42 40 -40C44 -42 44 -48 40 -50Z' },
    ],
    whites: ['M-36 -60C-36 -94 36 -94 36 -60C30 -84 -30 -84 -36 -60Z'],
  };
}

/** The old iron boot-scraper (bottom centre at 0, 0): a blade between two curly posts. */
export function bootScraper() {
  const posts = 'M-16 0L-16 -16C-16 -24 -7 -24 -8 -17C-8.6 -14 -12 -14 -12 -17M16 0L16 -16C16 -24 7 -24 8 -17C8.6 -14 12 -14 12 -17';
  const blade = 'M-18 -12L18 -12L18 -8L-18 -8Z';
  const base = 'M-22 0L22 0';
  return {
    lines: [posts, blade, base],
    washes: [{ c: PAL.ink, o: 0.7, d: blade }, { c: PAL.slate, o: 0.6, d: blade + oval(0, 0, 22, 3) }],
  };
}
