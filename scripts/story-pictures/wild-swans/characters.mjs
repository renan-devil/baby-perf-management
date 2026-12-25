import { PAL, hatch, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { arm } from '../sleeping-beauty/characters.mjs';
import { R_ARMS, R_HEAD, note, prince, princess, princessHead, oldWoman, O_HAND, tree } from '../twelve-dancing-princesses/characters.mjs';
import { flyingCut, flyingSwan, swan, swanCut } from '../ugly-duckling/characters.mjs';
import { QU_HEAD, queenHead } from '../snow-white/characters.mjs';
import { heart, star5, twinkle } from '../cinderella/characters.mjs';

// The Wild Swans: Elisa, her eleven brothers (as princes and as white swans with little golden
// crowns), the new queen, the kind old woman, the young king, and the props (the green cave, the
// nettles, the nettle shirts, the net, the cart). Each is drawn once here and placed in each picture
// with a transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
//
// Most characters come from other stories, so the whole book shares one family of faces:
//  - Elisa and her brothers are the princess and the prince of "The Twelve Dancing Princesses"
//    (Elisa: a rose dress, long ochre hair and a little crown; the brothers: slate curls, a thin gold
//    circlet and tunics of different colours; the youngest brother wears sky blue and is a little
//    smaller). The young king is the same prince in red, with a tall gold crown.
//  - The kind old woman is the old woman of "The Twelve Dancing Princesses".
//  - The new queen is the proud Queen of "Snow White" (only her head and shoulders, at a window).
//  - The swans are the white swans of "The Ugly Duckling", each with a little golden crown added.
// Standing characters have their feet at y = 0 and face us.

export { at, compose, dot, f, merge, note, O_HAND, oldWoman, oval, place, star5, tree, twinkle, heart };

const Z = (d) => `${d}Z`;
const W = (c, o, d) => ({ c, o, d });

// ---------------------------------------------------------------------------------------------
// ELISA (feet at 0,0), about 125 tall: the dancing princesses' sister with a rose dress and long
// ochre hair under a little crown. Shoulders at (±13, -83).
export const E_ARMS = {
  down: [
    [[-13, -83, 6], [-18, -70, 5.5], [-21, -58, 5.5], [-21, -52, 5.5]],
    [[13, -83, 6], [18, -70, 5.5], [21, -58, 5.5], [21, -52, 5.5]],
  ],
  // both arms up and open, welcoming
  welcome: [
    [[-13, -83, 6], [-24, -92, 5.5], [-32, -104, 5.5], [-36, -113, 5.5]],
    [[13, -83, 6], [24, -92, 5.5], [32, -104, 5.5], [36, -113, 5.5]],
  ],
  // both arms out to the sides, round the shoulders of the brothers beside her
  hug: [
    [[-13, -83, 6], [-24, -90, 5.5], [-36, -94, 5.5], [-44, -95, 5.5]],
    [[13, -83, 6], [24, -90, 5.5], [36, -94, 5.5], [44, -95, 5.5]],
  ],
  // both hands together in front of her chest (knitting)
  knit: [
    [[-13, -83, 6], [-20, -72, 5.5], [-12, -65, 5.5], [-6, -67, 5.5]],
    [[13, -83, 6], [20, -72, 5.5], [12, -65, 5.5], [6, -67, 5.5]],
  ],
  // left hand holding her knitting in her lap, right hand reaching up to the right
  reach: [
    [[-13, -83, 6], [-20, -72, 5.5], [-12, -64, 5.5], [-5, -64, 5.5]],
    [[13, -83, 6], [25, -86, 5.5], [36, -92, 5.5], [43, -97, 5.5]],
  ],
  // both arms down and out, holding hands with the brothers on each side
  hands: [
    [[-13, -83, 6], [-21, -73, 5.5], [-29, -64, 5.5], [-35, -59, 5.5]],
    [[13, -83, 6], [21, -73, 5.5], [29, -64, 5.5], [35, -59, 5.5]],
  ],
  // hands clapped together in front of her chest (laughing)
  clap: [
    [[-13, -83, 6], [-19, -72, 5.5], [-9, -72, 5.5], [-3, -76, 5.5]],
    [[13, -83, 6], [19, -72, 5.5], [9, -72, 5.5], [3, -76, 5.5]],
  ],
};
const ELISA = { who: 'elisa', dress: PAL.rose, hair: PAL.ochre };
export function elisa({ mood = 'happy', look = 0, arms = E_ARMS.down, upper = false, twirl = 0 } = {}) {
  return princess({ ...ELISA, mood, look, arms, upper, twirl });
}

/** Knitting needles crossed above her hands, a little green nettle shirt hanging below them. */
const KNIT = [[-9, -66], [9, -66], [16, -59], [13, -55], [9, -58], [9, -46], [-9, -46], [-9, -58], [-13, -55], [-16, -59]];
const poly = (pts) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
const knitPiece = poly(KNIT);
// the parts of the knitting in front of her bodice (above y = -50) and in front of her skirt
const knitTop = () => poly(band(KNIT, -99, -50.5));
const knitLow = () => poly(band(KNIT, -50, 0));
function knitting() {
  return {
    lines: [knitPiece],
    fine: ['M-6 -66L9 -84M6 -66L-9 -84', hatch(-7, -54, 7, -54, 4, 10, 92, 4, 0.2)],
    washes: [W(PAL.green, 0.95, knitPiece)],
    glints: [dot(9, -84, 0.8), dot(-9, -84, 0.8)],
  };
}
/** Leaves the knitting out of the washes of her bodice and sash, so it shows a clean green. */
const holeForKnitting = (ch) => ({
  ...ch,
  washes: ch.washes.map((w) => (/^M-7 -88C|^M-13.5 -63/.test(w.d) ? { ...w, d: w.d + knitTop(), rule: 'evenodd' } : w)),
});

// Elisa sitting on the ground, her skirt spread round her (ground at y = 0); her head is at about
// (0, -80). knit: her hands hold the needles and a piece of green knitting.
export const SIT = 20;
export function elisaSit({ mood = 'happy', look = 0, arms = E_ARMS.knit, knit = true } = {}) {
  const skirt = 'M-15 -30C-28 -26 -44 -12 -50 -1C-20 3 20 3 50 -1C44 -12 28 -26 15 -30';
  const folds = 'M-8 -26q-8 12 -16 24M8 -26q8 12 16 24M0 -26l0 24';
  const body = elisa({ mood, look, arms, upper: true });
  const top = knit ? merge(holeForKnitting(body), knitting()) : body;
  return merge(
    { lines: [skirt], fine: [folds], washes: [knit ? { ...W(PAL.rose, 0.85, Z(skirt) + transformPath(knitLow(), `translate(0 ${SIT})`)), rule: 'evenodd' } : W(PAL.rose, 0.85, Z(skirt)), W(PAL.ochre, 0.3, 'M-46 -6C-20 -2 20 -2 46 -6L50 -1C20 3 -20 3 -50 -1Z')] },
    place(top, `translate(0 ${SIT})`),
  );
}

/** Elisa from the waist up (down to y = -50, her feet would be at 0,0), knitting. */
export function elisaKnitting({ mood = 'happy', look = 0 } = {}) {
  return merge(holeForKnitting(elisa({ mood, look, arms: E_ARMS.knit, upper: true })), knitting());
}

// Elisa lying asleep on her back (her head at 0,0, turned towards us; her body stretching to the
// right, about 100 long, her feet at about (100, 0)): her long hair spread, her rose dress.
export function elisaAsleep() {
  const body = 'M8 -4C26 -16 50 -16 72 -12C84 -10 94 -8 98 -4C101 0 100 5 96 7L10 10C6 6 5 0 8 -4Z';
  const sash = 'M34 -14C33 -6 33 2 34 9L40 9C39 2 39 -6 40 -14Z';
  const folds = 'M48 -8q18 2 40 4M50 3q18 0 38 0';
  const shoes = `${oval(100, -4, 3, 4.5)}${oval(101, 4, 3, 4.5)}`;
  const armD = limb([[22, -6, 5.5], [34, -4, 5], [44, -2, 5]]);
  const hand = dot(46, -2, 3.6);
  return merge(
    { lines: [body, shoes], fine: [sash, folds], washes: [W(PAL.rose, 0.85, body), W(PAL.ochre, 0.55, sash), W(PAL.red, 0.85, shoes)] },
    { lines: [armD], fine: [hand], washes: [W(PAL.rose, 0.5, `${armD}Z`), W(PAL.rose, 0.55, hand)] },
    place(princessHead({ who: 'elisa', hair: PAL.ochre, mood: 'asleep' }), 'translate(-2 -6) rotate(-40) scale(1.2)'),
  );
}

// ---------------------------------------------------------------------------------------------
// THE BROTHERS: the dancing princesses' prince (feet at 0,0, about 145 tall). i picks the tunic
// colour; the youngest brother wears sky blue and is drawn a little smaller (youngest()).
export const TUNICS = [PAL.green, PAL.terracotta, PAL.slate, PAL.ochre, PAL.grey];
export const B_ARMS = {
  down: R_ARMS.down,
  // holding hands with the brothers on each side (80 apart at the same size)
  hands: [
    [[-16, -99, 7.5], [-24, -86, 6.5], [-32, -74, 6.5], [-39, -68, 6.5]],
    [[16, -99, 7.5], [24, -86, 6.5], [32, -74, 6.5], [39, -68, 6.5]],
  ],
  // right arm round the shoulders of someone on his right; left arm down
  hugR: [
    R_ARMS.down[0],
    [[16, -99, 7.5], [28, -104, 6.5], [40, -104, 6.5], [48, -100, 6.5]],
  ],
  // left arm round the shoulders of someone on his left; right arm down
  hugL: [
    [[-16, -99, 7.5], [-28, -104, 6.5], [-40, -104, 6.5], [-48, -100, 6.5]],
    R_ARMS.down[1],
  ],
  // both arms up, cheering
  cheer: [
    [[-16, -99, 7.5], [-27, -110, 6.5], [-33, -125, 6.5], [-35, -135, 6.5]],
    [[16, -99, 7.5], [27, -110, 6.5], [33, -125, 6.5], [35, -135, 6.5]],
  ],
  // one arm up waving (right), left down
  wave: [
    R_ARMS.down[0],
    [[16, -99, 7.5], [27, -110, 6.5], [33, -125, 6.5], [35, -135, 6.5]],
  ],
};
export function brother(i = 0, { mood = 'happy', look = 0, arms = B_ARMS.down, upper = false } = {}) {
  return prince({ tunic: TUNICS[i % TUNICS.length], mood, look, arms, upper });
}

// The youngest brother's white swan's wing, in place of his right arm (from the shoulder at 16,-99).
const wing = 'M13 -104C26 -110 38 -102 42 -88C46 -74 46 -56 42 -40C39 -44 37 -45 34 -44C34 -49 32 -51 29 -51C29 -56 27 -58 24 -58C24 -63 22 -66 19 -67C21 -76 20 -84 18 -92';
const wingMarks = 'M24 -96C32 -92 36 -80 37 -66M22 -86C28 -80 30 -70 30 -60M34 -44l3 -10M29 -51l3 -9M24 -58l3 -8';
const wingShade = 'M18 -92C20 -84 21 -76 19 -67C22 -66 24 -63 24 -58C27 -58 29 -56 29 -51C32 -51 34 -49 34 -44C37 -45 39 -44 42 -40C44 -52 42 -64 36 -70C30 -62 26 -76 18 -92Z';

/** The youngest brother (sky blue, a little smaller); wing: a white swan's wing instead of his right arm. */
export function youngest({ mood = 'happy', look = 0, arms = B_ARMS.down, wing: hasWing = false } = {}) {
  const body = prince({ tunic: PAL.sky, mood, look, arms: hasWing ? [arms[0]] : arms });
  const big = (d) => transformPath(d, 'translate(16 -100) scale(1.25) translate(-16 100)');
  const w = hasWing
    ? { lines: [big(Z(wing))], fine: [big(wingMarks)], washes: [W(PAL.grey, 0.3, big(wingShade)), W(PAL.sky, 0.15, big(Z(wing)))], whites: [big(Z(wing))] }
    : {};
  return place(merge(body, w), 'scale(0.9)');
}

// THE YOUNG KING: the same prince in a red tunic with a tall gold crown (feet at 0,0).
export const K_ARMS = {
  // left arm held out to the left, hand open (to Elisa), right arm down
  offer: [
    [[-16, -99, 7.5], [-30, -94, 6.5], [-44, -90, 6.5], [-54, -90, 6.5]],
    R_ARMS.down[1],
  ],
};
export function youngKing({ mood = 'happy', look = 0, arms = K_ARMS.offer } = {}) {
  const [hx, hy] = R_HEAD;
  const crown = place({ lines: ['M-11 -12L-12 -30L-6 -21L0 -33L6 -21L12 -30L11 -12C4 -15 -4 -15 -11 -12Z'] }, `translate(${hx} ${hy})`).lines[0];
  const collar = 'M-12 -103C-6 -97 6 -97 12 -103L14 -98C6 -92 -6 -92 -14 -98Z';
  return merge(prince({ tunic: PAL.red, mood, look, arms }), {
    lines: [crown],
    fine: [collar],
    washes: [W(PAL.ochre, 1, crown), W(PAL.paper, 1, collar)],
    whites: [collar],
    glints: [dot(hx, hy - 22, 1), dot(hx - 7, hy - 24, 0.8), dot(hx + 7, hy - 24, 0.8)],
  });
}

// ---------------------------------------------------------------------------------------------
// THE NEW QUEEN at a window: the Snow White Queen's head and shoulders (only what shows above the
// window sill at y = -88), her right arm pointing up to the right. Her feet would be at 0,0.
export const QUEEN_HAND = [52, -138];
export function queenBust() {
  const gown = 'M-21 -88C-20 -94 -20 -97 -20 -100C-20 -103 -20.5 -106 -20 -110C-19 -118 -15 -121 -9 -122M9 -122C17 -120 20 -112 20 -100C20 -97 20 -94 21 -88';
  const gownFill = 'M-21 -88C-20 -94 -20 -97 -20 -100C-20 -103 -20.5 -106 -20 -110C-19 -118 -15 -121 -9 -122L9 -122C17 -120 20 -112 20 -100C20 -97 20 -94 21 -88Z';
  const collar = 'M-10 -122L-16 -134L-7 -128L0 -130L7 -128L16 -134L10 -122C4 -124.5 -4 -124.5 -10 -122Z';
  const belt = 'M-20 -100C-7 -97 7 -97 20 -100L20.3 -95C7 -92 -7 -92 -20.3 -95Z';
  const pointing = arm([[18, -116, 9], [32, -124, 8.5], [44, -132, 8], QUEEN_HAND.concat(8)], [W(PAL.slate, 0.8)], 4.8);
  const finger = 'M55 -141l9 -6';
  const left = arm([[-18, -116, 9], [-22, -104, 8.5], [-23, -92, 8]], [W(PAL.slate, 0.8)], 4.6);
  return merge(
    {
      lines: [gown, collar],
      fine: [belt, 'M0 -120l0 32', finger],
      washes: [W(PAL.slate, 0.8, gownFill), W(PAL.grey, 0.25, gownFill), W(PAL.grey, 0.55, collar), W(PAL.ochre, 0.95, belt), W(PAL.rose, 0.55, Z(`${finger}l1 2`))],
    },
    left,
    pointing,
    place(queenHead({ mood: 'cross' }), `translate(${QU_HEAD[0]} ${QU_HEAD[1]}) rotate(4) scale(1.1)`),
  );
}

// ---------------------------------------------------------------------------------------------
// THE SWANS: the Ugly Duckling's white swans, each with a little golden crown on its head.
const crownD = (x, y, s = 1) =>
  place({ lines: ['M-5 0L-6 -8L-2.5 -4.5L0 -10L2.5 -4.5L6 -8L5 0C2 -1 -2 -1 -5 0Z'] }, `translate(${x} ${y}) scale(${s})`).lines[0];
function crownOn(x, y, s = 1, rot = 0) {
  const d = place({ lines: [crownD(0, 0, s)] }, `translate(${x} ${y}) rotate(${rot})`).lines[0];
  return { fine: [d], washes: [W(PAL.ochre, 1, d)], glints: [dot(x, y - 6 * s, 0.7 * s)] };
}
// The far wing and the tail of the flying swan (as drawn in the Ugly Duckling), to paint them white.
const farWing = 'M10 -12C12 -32 22 -50 38 -62C38 -50 36 -40 34 -32C32 -24 28 -16 24 -10Z';
const tail = 'M-52 2L-64 -4L-62 8Z';
/** A swan flying (centre of its body at 0,0, flying right), with its crown. white: painted paper
 * white over the sky behind it (its soft grey shading becomes a few ink strokes). */
export function crownedFlyingSwan({ white = true } = {}) {
  const s = merge(flyingSwan(), crownOn(76, -11.5, 1.05, 8));
  if (!white) return s;
  return merge(s, { whites: [flyingCut + farWing + tail], fine: ['M-40 10C-20 16 10 15 28 9M-36 6C-20 11 0 11 14 8'] });
}
/** A swan on the water or on the sand (waterline at y = 0, facing right), with its crown. */
export function crownedSwan({ neck = 'up', white = false } = {}) {
  return merge(swan({ neck }), neck === 'up' ? crownOn(33, -98.5, 1.1, -6) : crownOn(46, -67, 1.1, 30), white ? { whites: [swanCut(neck)] } : {});
}
/** A tiny far-away swan (a few strokes): wings up, flying right, centre (x, y), size s. */
export function farSwan(x, y, s = 1) {
  const d = place(
    { lines: ['M-8 0C-4 -1 4 -1 8 -1C10 -1 12 -2 13 -3', 'M-2 -0.5C-4 -6 -8 -9 -12 -10C-9 -6 -7 -3 -6 -0.5', 'M2 -0.8C3 -6 6 -9 9 -10'] },
    `translate(${x} ${y}) scale(${s})`,
  ).lines;
  return { fine: d };
}

/** A white swan feather floating down (centre x, y, about 22 long at s = 1), turned by rot. */
export function feather(x, y, rot = 0, s = 1) {
  const t = `translate(${x} ${y}) rotate(${rot}) scale(${s})`;
  const vane = 'M0 -11C6 -7 6 5 0 10C-5 5 -5 -7 0 -11Z';
  const p = place({ fine: [vane, 'M0 -9L0 14', 'M0 -2l4 -3M0 3l3.5 -3M0 0l-3.5 -3'] }, t);
  return { ...p, whites: [p.fine[0]], washes: [W(PAL.sky, 0.2, p.fine[0])] };
}

// ---------------------------------------------------------------------------------------------
// PROPS

/** A nettle leaf (base at 0,0, pointing up, about 14 long) with a jagged edge. */
const nettleLeaf = 'M0 0C-3 -2 -6 -5 -5 -7L-6.5 -8L-4.5 -9L-5.5 -11L-3 -11.5L-2.5 -14L0 -15C1 -14 2 -14 2.5 -14L3 -11.5L5.5 -11L4.5 -9L6.5 -8L5 -7C6 -5 3 -2 0 0Z';
/** A heap of stinging nettles, centred on (0, 0) at its foot, w wide. */
export function nettlePile(w = 60, seed = 1) {
  const n = Math.round(w / 6);
  const leaves = [];
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 6 + (i / (n - 1)) * (w - 12);
    const h = (1 - Math.abs(x / (w / 2)) ** 2) * w * 0.25;
    const y = -h * rnd() * 0.9;
    leaves.push(place({ lines: [nettleLeaf] }, `translate(${f(x)} ${f(y)}) rotate(${f((rnd() - 0.5) * 120)}) scale(${f(0.9 + rnd() * 0.4)})`).lines[0]);
  }
  const heap = `M${-w / 2} 0C${f(-w / 3)} ${f(-w * 0.32)} ${f(w / 3)} ${f(-w * 0.32)} ${w / 2} 0Z`;
  const stalks = hatch(-w / 3, -3, w / 3, -4, 5, 10, -60, seed + 3);
  return { lines: [heap], fine: [...leaves, stalks], washes: [W(PAL.green, 0.8, heap), W(PAL.green, 0.7, leaves.join('')), W(PAL.slate, 0.15, heap)] };
}

/** A nettle shirt with long sleeves, laid flat (centre 0,0, about 52 wide). */
const shirtD = 'M-8 -18L-3 -20C-1 -17 1 -17 3 -20L8 -18L26 -2L21 3L9 -7L10 18L-10 18L-9 -7L-21 3L-26 -2Z';
export function shirt() {
  return { lines: [shirtD], fine: ['M-3 -20C-1 -14 1 -14 3 -20', hatch(-7, 4, 7, 4, 4, 18, 90, 2, 0.2)], washes: [W(PAL.green, 0.8, shirtD)] };
}
/** A stack of n folded green shirts (bottom centre at 0,0), 40 wide, 6 high each. */
export function shirtStack(n = 10) {
  const lines = [];
  const fine = [];
  let d = '';
  for (let i = 0; i < n; i++) {
    const y = -i * 6;
    const dx = ((i * 7) % 5) - 2;
    const r = `M${-20 + dx} ${y}L${20 + dx} ${y}C${22 + dx} ${y - 3} ${22 + dx} ${y - 3} ${20 + dx} ${y - 6}L${-20 + dx} ${y - 6}C${-22 + dx} ${y - 3} ${-22 + dx} ${y - 3} ${-20 + dx} ${y}Z`;
    lines.push(r);
    fine.push(`M${-6 + dx} ${y - 6}q6 3 12 0`);
    d += r;
  }
  return { lines, fine, washes: [W(PAL.green, 0.8, d), W(PAL.slate, 0.12, d)] };
}

// The green cave (fills the picture): a big rocky arch covered in soft green plants, its inside
// pale and shady, a sandy floor at y = 262. Characters inside stand between x = 80 and 320.
export function cave({ vines: show = [0, 1, 2, 3] } = {}) {
  const outer = 'M-10 300L-10 70C40 30 110 14 200 14C290 14 360 30 410 70L410 300Z';
  const inner = 'M58 262C54 170 112 74 200 74C288 74 346 170 342 262Z';
  const innerLine = 'M58 262C54 170 112 74 200 74C288 74 346 170 342 262';
  const floor = 'M0 262C60 258 140 264 200 261C270 258 340 264 400 260';
  const allVines = [
    'M120 98C118 120 124 140 120 160', 'M160 80C158 98 162 112 160 126', 'M244 80C246 96 242 110 246 124', 'M286 100C290 122 284 138 288 156',
  ];
  const vines = show.map((i) => allVines[i]);
  const leaf = (x, y, a) => place({ lines: ['M0 0C2 -5 7 -6 10 -4C8 0 3 2 0 0Z'] }, `translate(${x} ${y}) rotate(${a})`).lines[0];
  const leafSets = [
    [leaf(120, 110, 20), leaf(121, 126, 160), leaf(122, 142, 30), leaf(120, 158, 150)],
    [leaf(160, 92, 160), leaf(160, 108, 20), leaf(161, 122, 170)],
    [leaf(244, 92, 20), leaf(243, 106, 160), leaf(246, 120, 30)],
    [leaf(287, 114, 160), leaf(286, 130, 20), leaf(286, 146, 160)],
  ];
  const leaves = show.flatMap((i) => leafSets[i]).join('');
  const rocks = 'M20 120q14 -8 26 2M30 200q16 -6 24 4M360 130q12 -8 24 0M352 214q14 -6 26 2M90 40q16 -8 30 -2M280 36q14 -6 28 2';
  const moss = 'M-10 70C40 30 110 14 200 14C290 14 360 30 410 70L410 150C380 120 350 100 330 140C300 90 260 74 200 74C140 74 100 90 70 140C50 100 20 120 -10 150Z';
  return {
    lines: [innerLine],
    fine: [floor, ...vines, leaves, rocks, hatch(20, 282, 380, 284, 10, 7, 170, 12)],
    washes: [
      { c: PAL.grey, o: 0.55, d: `${outer}${inner}`, rule: 'evenodd' },
      { c: PAL.green, o: 0.75, d: moss },
      { c: PAL.green, o: 0.3, d: `${outer}${inner}`, rule: 'evenodd' },
      W(PAL.green, 0.22, inner),
      W(PAL.slate, 0.12, inner),
      W(PAL.green, 0.85, leaves),
      W(PAL.ochre, 0.4, 'M58 262C140 258 260 258 342 262L400 260L400 300L0 300L0 262Z'),
    ],
  };
}

// The wooden cart, side-on (its floor at y = 0, from x = -70 to 70; wheel below, shafts to the left).
// Someone sitting in it shows above the side board, whose top edge is at y = -30.
export const CART_TOP = -30;
export function cart() {
  const box = 'M-70 -30L70 -30L66 6L-66 6Z';
  const planks = 'M-69 -18L69 -18M-68 -6L68 -6';
  const shafts = 'M-66 -4L-130 10M-66 2L-128 16';
  const wheel = oval(10, 14, 26, 26);
  const hub = oval(10, 14, 5, 5);
  const spokes = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i * Math.PI) / 3 + 0.3;
    return `M${f(10 + Math.cos(a) * 5)} ${f(14 + Math.sin(a) * 5)}L${f(10 + Math.cos(a) * 25)} ${f(14 + Math.sin(a) * 25)}`;
  }).join('');
  return {
    lines: [box, wheel, shafts],
    fine: [planks, hub, spokes, 'M-50 -30l0 36M30 -30l0 36'],
    washes: [W(PAL.terracotta, 0.6, box), W(PAL.ochre, 0.35, box), W(PAL.terracotta, 0.55, `${wheel}${oval(10, 14, 20, 20)}`), W(PAL.terracotta, 0.55, limb([[-66, -1, 5], [-130, 13, 5]]))],
  };
}

/** The willow net carried by the swans: a hammock hanging from (-w/2, 0) and (w/2, 0), its bottom
 * sagging by sag; the woven mesh shows in a band along the bottom (under whoever lies in it). */
export function net(w = 200, sag = 40) {
  const B = (t) => [-w / 2 + w * t, sag * 4 * t * (1 - t)];
  const pts = Array.from({ length: 21 }, (_, i) => B(i / 20));
  const bottom = `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;
  const rim = `M${-w / 2} 0C${f(-w / 3)} ${f(sag * 0.7)} ${f(w / 3)} ${f(sag * 0.7)} ${w / 2} 0`;
  const fill = `${bottom}C${f(w / 3)} ${f(sag * 0.7)} ${f(-w / 3)} ${f(sag * 0.7)} ${-w / 2} 0Z`;
  let mesh = '';
  for (let i = 1; i < 14; i++) {
    const [x, y] = B(i / 14);
    const depth = Math.min(12, y * 0.45);
    mesh += `M${f(x - 7)} ${f(y - depth)}L${f(x + 3)} ${f(y)}M${f(x + 7)} ${f(y - depth)}L${f(x - 3)} ${f(y)}`;
  }
  return { lines: [bottom], fine: [mesh, `M${-w / 2} 0l12 6M${w / 2} 0l-12 6`], washes: [W(PAL.ochre, 0.5, fill), W(PAL.green, 0.3, fill)], rim };
}

/** A level line across the picture at y, left out over the [x1, x2] gaps (behind characters). */
export function brokenLine(y, gaps = []) {
  let d = '';
  let x = 0;
  for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) {
    d += `M${x} ${y}L${a} ${y}`;
    x = b;
  }
  return `${d}M${x} ${y}L400 ${y}`;
}

// Outlines as polygons, to leave characters out of a wash behind them: Elisa standing (skirt,
// bodice and head) and a brother standing (tunic, head and legs).
const E_OUTLINE = [
  [-37, -5], [-33, -22], [-26, -38], [-18, -50], [-14, -58], [-13, -72], [-12, -84], [-8, -88], [-13, -92], [-16, -102],
  [-14, -114], [-8, -120], [0, -122], [8, -120], [14, -114], [16, -102], [13, -92], [8, -88], [12, -84], [13, -72],
  [14, -58], [18, -50], [26, -38], [33, -22], [37, -5], [13, 1], [-13, 1],
];
const P_OUTLINE = [
  [-24, -50], [-20, -66], [-19, -86], [-16, -100], [-10, -104], [-14, -112], [-15, -124], [-11, -134], [0, -138],
  [11, -134], [15, -124], [14, -112], [10, -104], [16, -100], [19, -86], [20, -66], [24, -50], [15, -48], [15, 1],
  [4, 1], [4, -46], [-4, -46], [-4, 1], [-15, 1], [-15, -48],
];
const OUTLINES = { elisa: E_OUTLINE, brother: P_OUTLINE, youngest: P_OUTLINE.map(([x, y]) => [x * 0.9, y * 0.9]) };
/** Cuts a polygon [[x, y]] to the band y1 <= y <= y2 (Sutherland-Hodgman on two level lines). */
function band(poly, y1, y2) {
  const cut = (pts, inside, yy) => {
    const out = [];
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      const pi = inside(p[1]);
      const qi = inside(q[1]);
      if (pi) out.push(p);
      if (pi !== qi) out.push([p[0] + ((q[0] - p[0]) * (yy - p[1])) / (q[1] - p[1]), yy]);
    });
    return out;
  };
  return cut(cut(poly, (y) => y >= y1, y1), (y) => y <= y2, y2);
}
/** A character's outline ('elisa', 'brother' or 'youngest') placed with t, kept to the band y1..y2
 * of the picture: a hole to leave them out of a wash that covers that band (add it to the wash's
 * path, with rule evenodd). */
export function cutOut(who, t, y1 = 0, y2 = 300) {
  const pts = transformPath(`M${OUTLINES[who].map(([x, y]) => `${x} ${y}`).join('L')}Z`, t)
    .match(/-?[\d.]+/g)
    .map(Number);
  const poly = [];
  for (let i = 0; i + 1 < pts.length; i += 2) poly.push([pts[i], pts[i + 1]]);
  const b = band(poly, y1 + 0.5, y2 - 0.5);
  return b.length > 2 ? `M${b.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z` : '';
}
export const elisaCut = (t, y1, y2) => cutOut('elisa', t, y1, y2);

// The sea: a horizon at y, waves marks below it, washed sky blue (and slate at night).
export function sea(y = 180, { to = 300, night = false, hole = '', gaps = [] } = {}) {
  const d = `M0 ${y}L400 ${y}L400 ${to}L0 ${to}Z`;
  const waves = [];
  for (let i = 0; i < 9; i++) {
    const wx = 20 + ((i * 97) % 360);
    const wy = y + 12 + ((i * 37) % Math.max(10, to - y - 24));
    waves.push(`M${wx} ${wy}q6 -5 12 0q6 -5 12 0`);
  }
  const rule = hole ? 'evenodd' : undefined;
  return {
    lines: [brokenLine(y, gaps)],
    fine: waves,
    washes: [{ ...W(PAL.sky, night ? 0.7 : 0.6, d + hole), rule }, ...(night ? [{ ...W(PAL.slate, 0.55, d + hole), rule }] : [])],
  };
}

/** A soft cloud (centre 0,0, about 90 wide). */
export function cloud() {
  const d = 'M-44 8C-52 8 -52 -6 -40 -6C-40 -18 -22 -22 -14 -12C-10 -24 12 -26 18 -12C26 -20 44 -14 40 -2C52 -2 52 8 44 8Z';
  return { fine: [d], whites: [d], washes: [W(PAL.sky, 0.1, d)] };
}

/** A castle tower (base centre at 0,0): w wide, h tall, a pointed terracotta roof, and a flag. */
export function tower(w = 60, h = 140, { flag = true, window: win = true } = {}) {
  const x = w / 2;
  const wall = `M${-x} 0L${-x} ${-h}L${x} ${-h}L${x} 0`;
  const roof = `M${-x - 6} ${-h}L0 ${f(-h - w * 1.1)}L${x + 6} ${-h}Z`;
  const pole = flag ? `M0 ${f(-h - w * 1.1)}L0 ${f(-h - w * 1.1 - 20)}` : '';
  const flagD = flag ? `M0 ${f(-h - w * 1.1 - 20)}L16 ${f(-h - w * 1.1 - 15)}L0 ${f(-h - w * 1.1 - 10)}Z` : '';
  const w1 = win ? `M-5 ${f(-h * 0.7)}L-5 ${f(-h * 0.7 + 14)}L5 ${f(-h * 0.7 + 14)}L5 ${f(-h * 0.7)}C5 ${f(-h * 0.7 - 7)} -5 ${f(-h * 0.7 - 7)} -5 ${f(-h * 0.7)}Z` : '';
  const stones = hatch(-x + 6, -h * 0.35, x - 6, -h * 0.35, 3, 8, 0, w) + hatch(-x + 6, -h * 0.5, x - 6, -h * 0.5, 2, 8, 0, w + 3);
  return {
    lines: [wall, roof, pole].filter(Boolean),
    fine: [flagD, w1, stones].filter(Boolean),
    washes: [W(PAL.grey, 0.55, Z(wall)), W(PAL.terracotta, 0.75, roof), ...(flag ? [W(PAL.red, 0.85, flagD)] : []), ...(win ? [W(PAL.ink, 0.6, w1)] : [])],
  };
}

/** A little basket heaped with red berries (base centre at 0,0, about 34 wide). */
export function berryBasket() {
  const b = 'M-17 -14L17 -14C16 -8 14 -3 11 0L-11 0C-14 -3 -16 -8 -17 -14Z';
  const handle = 'M-14 -14C-15 -34 15 -34 14 -14';
  const pts = [[-11, -16], [-5, -18], [1, -19], [7, -18], [12, -16], [-8, -21], [-1, -23], [5, -22], [2, -27], [-4, -26]];
  const berries = pts.map(([x, y]) => dot(x, y, 3)).join('');
  return {
    lines: [b, handle],
    fine: ['M-16 -9L16 -9M-14 -4L14 -4', berries],
    washes: [W(PAL.ochre, 0.8, b), W(PAL.terracotta, 0.35, b), W(PAL.red, 0.9, berries), W(PAL.ochre, 0.55, limb([[-14, -14, 3], [-10, -28, 3], [0, -31, 3], [10, -28, 3], [14, -14, 3]]))],
    glints: pts.map(([x, y]) => dot(x - 1, y - 1, 0.7)),
  };
}

/** "z z z" over a sleeper: three little z marks rising to the upper left of (x, y). */
export function zzz(x, y) {
  const z = (zx, zy, s) => `M${f(zx)} ${f(zy)}L${f(zx + s)} ${f(zy)}L${f(zx)} ${f(zy + s)}L${f(zx + s)} ${f(zy + s)}`;
  return { fine: [z(x, y, 6), z(x - 10, y - 12, 7.5), z(x - 22, y - 26, 9)] };
}
