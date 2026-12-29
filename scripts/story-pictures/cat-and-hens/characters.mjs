import { PAL } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Cat and the Hens: the sly ginger Cat dressed up as a doctor (a little black hat, round
// spectacles, a long slate coat with a red bow tie, a black doctor's bag) and the little wooden
// henhouse, shared by the two pictures. Each is drawn once here and placed in each picture with a
// transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// The Cat stands on her hind legs with her feet at y = 0, looking at us and a little to the right;
// the henhouse stands on its little legs at y = 0.

export { at, compose, merge, place } from '../stone-soup/characters.mjs';

const Z = (d) => `${d}Z`;
const FUR = [
  { c: PAL.ochre, o: 0.85 },
  { c: PAL.terracotta, o: 0.5 },
];
const furWash = (d) => FUR.map((w) => ({ ...w, d }));
const f = (n) => Math.round(n * 10) / 10;

/** Stripes across a limb: little bands (path data) at fractions ts of its centreline pts. */
function bands(pts, ts, k = 0.9, thick = 2.6) {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  return ts.map((t) => {
    let s = t * total;
    let i = 0;
    while (i < lens.length - 1 && s > lens[i]) s -= lens[i++];
    const [a, b] = [pts[i], pts[i + 1]];
    const u = s / lens[i];
    const x = a[0] + (b[0] - a[0]) * u;
    const y = a[1] + (b[1] - a[1]) * u;
    const w = (a[2] + (b[2] - a[2]) * u) * k * 0.5;
    const [tx, ty] = [(b[0] - a[0]) / lens[i], (b[1] - a[1]) / lens[i]];
    const [nx, ny] = [-ty, tx];
    const h = thick / 2;
    return `M${f(x - nx * w - tx * h)} ${f(y - ny * w - ty * h)}L${f(x + nx * w - tx * h * 0.4)} ${f(y + ny * w - ty * h * 0.4)}L${f(x + nx * w + tx * h * 0.4)} ${f(y + ny * w + ty * h * 0.4)}L${f(x - nx * w + tx * h)} ${f(y - ny * w + ty * h)}Z`;
  });
}

// ---------------------------------------------------------------------------------------------
// The little black hat, round the centre of her head (0,0): a small round-topped hat with a slate
// band, sitting between her ears.
const hatBrim = 'M-15 -15C-9 -19.5 9 -19.5 15 -15C13 -12 -13 -12 -15 -15Z';
const hatCrown = 'M-9.5 -17.5C-11 -30 -6.5 -35 0 -35C6.5 -35 11 -30 9.5 -17.5';
const hatBand = 'M-9.8 -18C-10 -20 -10 -21.5 -9.9 -23C-3 -24.5 3 -24.5 9.9 -23C10 -21.5 10 -20 9.8 -18C3 -19.5 -3 -19.5 -9.8 -18Z';
function hat() {
  return {
    lines: [hatBrim, hatCrown],
    washes: [
      { c: PAL.ink, o: 0.82, d: `${hatBrim}${hatCrown}C4 -19 -4 -19 -9.5 -17.5Z` },
      { c: PAL.slate, o: 0.9, d: hatBand },
    ],
    glints: ['M-6 -30C-4 -32.5 -1 -33 1 -32.5C-1.5 -31.5 -4 -30 -5 -27Z'],
  };
}

/**
 * Her head (centre 0,0), ginger with a striped forehead, round spectacles and the little hat.
 * mood: 'sly' (eyes narrowed, a sly grin, glancing right) or 'sweet' (eyes shut in a sugary smile).
 */
export function catHead({ mood = 'sly' } = {}) {
  const head = 'M-17 0C-18 -11 -10 -17 0 -17C10 -17 18 -11 17 0C20 3 19 8 16 9C12 14 6 17 0 17C-6 17 -12 14 -16 9C-19 8 -20 3 -17 0Z';
  const ears = 'M-14 -9L-17 -29L-9 -17.5M9 -17.5L17 -29L14 -9';
  const nose = 'M-2.2 4L2.2 4L0 6.6Z';
  const lens = (x) => dot(x, -1, 5.4);
  const fine = [
    nose,
    'M-1.2 -1.8q1.2 -1.6 2.4 0',
    'M-11.8 -2L-16.5 -4.5M11.8 -2L16.5 -4.5',
    'M-4 -13.5l1 4M0 -14.5l0 4M4 -13.5l-1 4',
    'M-8 7l-15 -3M-8 9l-14 4M8 7l15 -3M8 9l14 4',
  ];
  const fills = [];
  const glints = [];
  const washes = [
    ...furWash(Z(head)),
    ...furWash('M-14 -9L-17 -29L-9 -17.5ZM9 -17.5L17 -29L14 -9Z'),
    { c: PAL.rose, o: 0.75, d: 'M-13 -12L-15 -24L-10 -17ZM10 -17L15 -24L13 -12Z' },
    { c: PAL.rose, o: 0.9, d: nose },
    { c: PAL.rose, o: 0.5, d: dot(-12.5, 5, 2.4) + dot(12.5, 5, 2.4) },
  ];
  if (mood === 'sweet') {
    fine.push('M-9.5 0q3 -3.6 6 0M3.5 0q3 -3.6 6 0', 'M0 6.6q-2.6 4.6 -6 1.6M0 6.6q2.6 4.6 6 1.6');
  } else {
    // narrowed eyes glancing right, and a sly lopsided grin
    fine.push('M-10 -2.6L-2.6 -2.4M2.8 -2.4L10.2 -2.6', 'M0 6.6q-2.4 3.4 -5 1.6M0 6.6q3 5 7.5 0.6');
    fills.push('M-7.8 -2.5L-3.6 -2.5C-3.8 0.4 -7.4 0.4 -7.8 -2.5ZM5.2 -2.5L9.4 -2.5C9.2 0.4 5.6 0.4 5.2 -2.5Z');
    washes.push({ c: PAL.green, o: 0.85, d: 'M-10 -2.5C-8 1.5 -4 1.5 -2.6 -2.5ZM2.8 -2.5C4.6 1.5 8.6 1.5 10.2 -2.5Z' });
  }
  return merge(
    {
      lines: [head, ears, lens(-6.6), lens(6.6)],
      fine,
      washes,
      whites: [oval(-3.6, 9, 5, 4.2), oval(3.6, 9, 5, 4.2)],
      fills,
      glints: [...glints, 'M-9.8 -3.6q1.4 -2.2 3.4 -2.6l0.4 0.8q-2 0.6 -3 2.4ZM3.4 -3.6q1.4 -2.2 3.4 -2.6l0.4 0.8q-2 0.6 -3 2.4Z'],
    },
    place(hat(), 'translate(1 0) rotate(9)'),
  );
}

// ---------------------------------------------------------------------------------------------
// The black doctor's bag, the top of its handle at (0,0), hanging down.
export function bag() {
  const handle = 'M-6 7C-6 -1 6 -1 6 7';
  const body = 'M-15 7C-18 7 -20 10 -20 14L-22 32C-22 35 -20 36 -17 36L17 36C20 36 22 35 22 32L20 14C20 10 18 7 15 7Z';
  return {
    lines: [handle, body],
    fine: ['M-20.5 15C-8 17 8 17 20.5 15', 'M-3 13.5l0 5l6 0l0 -5'],
    washes: [
      { c: PAL.ink, o: 0.8, d: body },
      { c: PAL.ochre, o: 0.95, d: 'M-3 13.5L-3 18.5L3 18.5L3 13.5Z' },
    ],
    glints: ['M-17 20C-17 24 -17.6 28 -18 31L-16.6 31C-16 28 -15.6 24 -15.6 20Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// The Cat in her doctor's coat. Head centre at CAT_HEAD; arms from the shoulders (±19, -86).
// arms: [left, right] limb centrelines ([x, y, width] points), each ending at a paw.
// bag: 'left' or 'right' (the paw that carries the bag), or null. feet: 'stand' or 'walk'.
// tail: 'hidden' (tucked under the coat) or 'out' (the long striped tail sticking out to the left
// from under the coat and curling up).
export const CAT_HEAD = [2, -112];
export const CAT_ARMS = {
  bagLeft: [[-19, -86, 11], [-27, -66, 10], [-30, -48, 9]],
  bagRight: [[19, -86, 11], [27, -66, 10], [30, -48, 9]],
  swingLeft: [[-19, -86, 11], [-31, -70, 10], [-40, -58, 9]],
  knock: [[19, -86, 11], [38, -82, 10], [56, -80, 9]],
};
const coat = 'M-11 -95C-21 -92 -24 -72 -26 -44C-27 -28 -30 -16 -32 -8C-18 -4 18 -4 32 -8C30 -16 27 -28 26 -44C24 -72 21 -92 11 -95';
const TAIL = [[-27, -9, 9], [-46, -6, 8.5], [-64, -14, 8], [-74, -32, 7.5], [-70, -52, 7], [-58, -60, 6.5]];

function sleeve(pts) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const paw = dot(x, y + 2, 5.2);
  return {
    lines: [d],
    fine: [paw, `M${x - 1.6} ${y + 4.5}l0 2.4M${x + 1.6} ${y + 4.5}l0 2.4`],
    washes: [{ c: PAL.slate, o: 0.85, d: Z(d) }, ...furWash(paw)],
  };
}

export function cat({ mood = 'sly', arms = [CAT_ARMS.swingLeft, CAT_ARMS.bagRight], bag: bagIn = 'right', feet = 'walk', tail = 'hidden', tilt = 0 } = {}) {
  const paws =
    feet === 'walk'
      ? 'M10 -2C10 -9 24 -11 31 -6C34 -3 33 0 28 0L12 0C10 0 10 -1 10 -2ZM-22 0C-24 -6 -14 -9 -8 -6C-5 -4 -5 0 -8 0Z'
      : 'M-4 0C-4 -6 6 -8 14 -5C17 -3 16 0 13 0ZM-24 0C-26 -6 -16 -8 -10 -5C-7 -3 -8 0 -11 0Z';
  const parts = [];
  if (tail === 'out') {
    const t = limb(TAIL);
    parts.push({
      lines: [t],
      washes: [...furWash(Z(t)), { c: PAL.terracotta, o: 0.85, d: bands(TAIL, [0.2, 0.36, 0.52, 0.68, 0.84]).join('') }],
      fine: ['M-84 -40q-5 6 -4 14M-90 -44q-6 9 -4 20M-74 -70q8 -2 12 2'],
    });
  }
  parts.push({
    lines: [paws, coat],
    fine: ['M-9 -94L0 -74L9 -94', 'M0 -74L1 -6', 'M-24 -30q6 -2 10 -10', 'M14 -6l1 -4M18 -6l1 -4'],
    washes: [...furWash(paws), { c: PAL.slate, o: 0.85, d: `${coat}C6 -98 -6 -98 -11 -95Z` }],
    whites: ['M-7 -94.5L0 -80L7 -94.5Z'],
    fills: [dot(3.5, -64, 1.6), dot(3.6, -50, 1.6), dot(3.7, -36, 1.6)],
  });
  // the red bow tie
  const bow = 'M0 -90L-7 -94L-7 -86ZM0 -90L7 -94L7 -86Z';
  parts.push({ fine: [bow, dot(0, -90, 1.8)], washes: [{ c: PAL.red, o: 0.9, d: bow }] });
  for (const a of arms) parts.push(sleeve(a));
  if (bagIn) {
    const [x, y] = (bagIn === 'left' ? arms[0] : arms[1]).at(-1);
    parts.push(place(bag(), `translate(${x} ${y + 3})`));
  }
  parts.push(place(catHead({ mood }), `translate(${CAT_HEAD[0]} ${CAT_HEAD[1]}) rotate(${tilt})`));
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// The little wooden henhouse, standing on four short legs (feet at y = 0), about 124 wide and 152
// tall: ochre planks, a red roof, an arched door on the left (its middle at HEN_DOOR) and a round
// window up in the gable. peep: a crack in the planks on the right, and a hen's eye peeping
// through it (looking left).
export const HEN_DOOR = [-30, -54];
export function henhouse({ peep = false } = {}) {
  const walls = 'M-56 -20L-56 -104L0 -138L56 -104L56 -20Z';
  const roof = 'M-72 -96L0 -152L72 -96L64 -91L0 -140L-64 -91Z';
  const door = 'M-44 -21L-44 -80C-44 -92 -16 -92 -16 -80L-16 -21Z';
  const win = dot(0, -116, 8);
  const legs = 'M-50 -20L-51 0M-42 -20L-41 0M42 -20L41 0M50 -20L51 0';
  const planks = 'M-12 -42L54 -42M-12 -64L54 -64M-12 -86L54 -86M-54 -96C-50 -96 -48 -96 -46 -96M-30 -115L-14 -115M14 -115L30 -115';
  const out = {
    lines: [walls, roof, door, legs, win],
    fine: [planks, 'M-30 -88L-30 -22', dot(-21, -52, 1.6), 'M-58 -20L58 -20', 'M-40 -21l-6 -5M-20 -21l5 -6'],
    washes: [
      { c: PAL.ochre, o: 0.72, d: walls },
      { c: PAL.terracotta, o: 0.22, d: walls },
      { c: PAL.red, o: 0.75, d: roof },
      { c: PAL.terracotta, o: 0.8, d: door },
      { c: PAL.ink, o: 0.6, d: win },
      { c: PAL.terracotta, o: 0.6, d: 'M-52 -20L-52 0L-49 0L-49 -20ZM40 -20L40 0L43 0L43 -20Z' },
    ],
    fills: [],
    glints: [],
    whites: [],
  };
  if (peep) {
    // a crack between the planks, wide enough for one round, suspicious eye
    const gap = 'M23 -94L28 -86C33 -80 35 -72 33 -64C31 -58 27 -56 24 -60C20 -66 19 -74 22 -82L20 -88Z';
    out.lines.push(gap, 'M24 -60L27 -52L23 -44L26 -36');
    out.washes.push({ c: PAL.ink, o: 0.7, d: gap });
    const eye = dot(27, -74, 4.4);
    out.whites.push(eye);
    out.fine.push(eye, 'M22 -80q5 -3 10 0');
    out.fills.push(dot(25.4, -74, 2.2));
    out.glints.push(dot(24.8, -74.8, 0.7));
    // the tip of a red comb above the eye
    const comb = 'M23 -84C23 -88 26 -89 27 -86C28 -89 31 -88 31 -84Z';
    out.washes.push({ c: PAL.red, o: 0.95, d: comb });
    out.fine.push(comb);
  }
  return out;
}
