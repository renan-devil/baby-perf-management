import { PAL } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Clever Farmer's Daughter: the farmer, his daughter, the king, the donkey, the golden mortar,
// the spade and the fishing net, shared by the five pictures. Each is drawn once here and placed in
// each picture with a transform (place). The build only draws files named <n>.mjs, so this file is
// not a picture. Standing people have their feet at y = 0 and look at us; the donkey looks right.

export { compose, place, merge, at, dot, oval, limb } from '../stone-soup/characters.mjs';

const f = (n) => Math.round(n * 10) / 10;

/** An arm (limb along pts) with a round hand at its end. */
function arm(pts, sleeve, o = 0.62, hand = 4.6) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** A leg (limb along pts) with a shoe at its end, the toe pointing toe (+1 right, -1 left). */
function leg(pts, trousers, shoe, o = 0.6, toe = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = `M${f(x - toe * 5)} ${f(y - 4)}C${f(x + toe * 9)} ${f(y - 6)} ${f(x + toe * 13)} ${f(y + 2)} ${f(x + toe * 9)} ${f(y + 3)}L${f(x - toe * 6)} ${f(y + 3)}Z`;
  return { lines: [d, s], washes: [{ c: trousers, o, d: `${d}Z` }, { c: shoe, o: 0.85, d: s }] };
}

/**
 * Eyes, brows and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'laugh' (eyes squeezed,
 * mouth wide open), 'sad' (brows up in the middle, mouth turned down), 'sigh' (eyes shut, sad brows,
 * a little "o"), 'ask' (one brow up, a little "o"), 'wow' (eyes wide, mouth open).
 */
function face({ mood, ex, ey, my, r = 1.8, w = 5 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const open = (dx = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey, rr), dot(ex + dx, ey, rr));
    glints.push(dot(-ex + dx - 0.5, ey - 0.6, 0.55), dot(ex + dx - 0.5, ey - 0.6, 0.55));
  };
  const sadBrows = `M${-ex - 4} ${ey - 4}L${-ex + 3} ${ey - 7}M${ex + 4} ${ey - 4}L${ex - 3} ${ey - 7}`;
  if (mood === 'laugh') {
    const mouth = `M${-w - 1} ${my - 1}C${-w} ${my + 9} ${w} ${my + 9} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
    fine.push(`M${-ex - 3} ${ey}q3 -3.4 6 0M${ex - 3} ${ey}q3 -3.4 6 0`, mouth);
    washes.push({ c: PAL.red, o: 0.75, d: mouth });
  } else if (mood === 'sad') {
    open(0, r * 0.9);
    fine.push(sadBrows, `M${-w + 1} ${my + 2}q${w - 1} -3.5 ${2 * w - 2} 0`);
  } else if (mood === 'sigh') {
    fine.push(`M${-ex - 3} ${ey}q3 2.6 6 0M${ex - 3} ${ey}q3 2.6 6 0`, sadBrows);
    const o = oval(0, my + 1, 2, 2.4);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.6, d: o });
  } else if (mood === 'ask') {
    open(0.9);
    fine.push(`M${-ex - 4} ${ey - 5}L${-ex + 3} ${ey - 5}M${ex - 3} ${ey - 7}Q${ex} ${ey - 10} ${ex + 4} ${ey - 7}`);
    const o = oval(1, my + 1, 2.2, 2.6);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.6, d: o });
  } else if (mood === 'wow') {
    open(0, r + 0.4);
    fine.push(`M${-ex - 3} ${ey - 6}q3 -2 6 0M${ex - 3} ${ey - 6}q3 -2 6 0`);
    const o = oval(0, my + 1, 3, 3.6);
    fine.push(o);
    washes.push({ c: PAL.red, o: 0.75, d: o });
  } else {
    open();
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

// ---------------------------------------------------------------------------------------------
// The farmer's head (centre of the face at 0,0): a wide ochre straw hat with a terracotta band, a
// big grey moustache, bushy grey eyebrows, a round rosy nose.
const fFace = 'M-13 -7C-14.5 6 -8 16 0 16C8 16 14.5 6 13 -7';
const fFaceFill = `${fFace}C9 -10 -9 -10 -13 -7Z`;
const fBrim = 'M-32 -8C-26 -15 -14 -17 0 -17C14 -17 26 -15 32 -8C28 -4 18 -7 0 -7C-18 -7 -28 -4 -32 -8Z';
const fCrown = 'M-15 -15C-17 -28 -10 -33 0 -33C10 -33 17 -28 15 -15';
const fBand = 'M-15.5 -15C-16 -18 -16 -20 -15.8 -22C-6 -24 6 -24 15.8 -22C16 -20 16 -18 15.5 -15C6 -17 -6 -17 -15.5 -15Z';
const fStraw = 'M-26 -11l3 -2M-18 -13l3 -2M18 -13l-3 -2M26 -11l-3 -2M-8 -28l2 3M4 -30l1 3';
const fMoustache = 'M0 6C-4 3 -11 3 -15 9C-10 9 -5 10 0 8.5C5 10 10 9 15 9C11 3 4 3 0 6Z';
const fEars = 'M-13 -2C-17 -3 -18 4 -13 5M13 -2C17 -3 18 4 13 5';
export function farmerHead({ mood = 'happy' } = {}) {
  const m = face({ mood, ex: 5.2, ey: -2, my: 11.5, w: 4 });
  return {
    lines: [fFace, fBrim, fCrown],
    fine: [fEars, fMoustache, fStraw, fBand, ...(mood === 'sad' || mood === 'sigh' ? [] : ['M-9 -7l5 -1M9 -7l-5 -1']), ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.35, d: fFaceFill },
      { c: PAL.ochre, o: 0.75, d: `${fBrim}${fCrown}Z` },
      { c: PAL.terracotta, o: 0.85, d: fBand },
      { c: PAL.grey, o: 0.9, d: fMoustache },
      { c: PAL.rose, o: 0.85, d: dot(0, 3, 3.4) },
      { c: PAL.rose, o: 0.5, d: dot(-9, 5, 2.4) + dot(9, 5, 2.4) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: [...m.glints, dot(-0.8, 1.8, 0.8)],
  };
}

// The farmer (feet at 0,0), about 160 tall: a green smock with an ochre patch and a rope belt, slate
// trousers, terracotta boots. Head at F_HEAD (drawn 1.15 times bigger); shoulders at (±21, -100);
// hips at (±9, -48).
export const F_HEAD = [0, -126];
export const F_ARMS = {
  down: [
    [[-21, -100, 10], [-27, -84, 9], [-29, -68, 9], [-28, -58, 9]],
    [[21, -100, 10], [27, -84, 9], [29, -68, 9], [28, -58, 9]],
  ],
  // both hands on the spade handle, to his right
  dig: [
    [[-21, -100, 10], [-14, -84, 9], [10, -78, 9], [34, -80, 9]],
    [[21, -100, 10], [32, -102, 9], [37, -110, 9], [38, -118, 9]],
  ],
  // both hands up, holding something above his head (between the hands)
  // both hands up to his right, holding something up between them, at about (56, -126)
  offer: [
    [[-21, -100, 10], [-4, -100, 9], [18, -108, 9], [34, -124, 9]],
    [[21, -100, 10], [44, -100, 9], [66, -106, 9], [78, -124, 9]],
  ],
  // chin in his hand, the other on his knee
  chin: [
    [[-21, -100, 10], [-26, -84, 9], [-22, -70, 9], [-12, -66, 9]],
    [[21, -100, 10], [28, -88, 9], [22, -102, 9], [12, -110, 9]],
  ],
  // one hand reaching out to his right, the other waving
  hand: [
    [[-21, -100, 10], [-30, -112, 9], [-38, -126, 9], [-42, -140, 9]],
    [[21, -100, 10], [28, -86, 9], [34, -72, 9], [38, -62, 9]],
  ],
};
export const F_LEGS = {
  stand: [
    [[-10, -48, 12], [-11, -26, 11], [-12, -4, 10]],
    [[10, -48, 12], [11, -26, 11], [12, -4, 10]],
  ],
  // on one knee (the whole farmer is then drawn 24 lower): the left knee on the ground, the right
  // knee raised to the side
  kneel: [
    [[-10, -48, 12], [-13, -36, 11], [-14, -30, 11], [-30, -28, 10]],
    [[10, -48, 12], [30, -58, 11], [33, -40, 11], [32, -26, 10]],
  ],
  // sitting on a low bench (the whole farmer is then drawn 22 lower, the seat at y = -26): knees
  // apart, shins straight down
  sit: [
    [[-10, -48, 12], [-24, -46, 11], [-26, -36, 11], [-26, -24, 10]],
    [[10, -48, 12], [24, -46, 11], [26, -36, 11], [26, -24, 10]],
  ],
};
const fSmock = 'M-12 -110C-24 -107 -27 -97 -27 -86C-28 -72 -30 -58 -31 -44C-12 -40 12 -40 31 -44C30 -58 28 -72 27 -86C27 -97 24 -107 12 -110';
const fCollar = 'M-12 -110C-6 -104 6 -104 12 -110';
const fPatch = 'M9 -72L21 -73L22 -60L10 -59Z';
const fBelt = 'M-29 -62C-10 -58 10 -58 29 -62';
export function farmer({ mood = 'happy', arms = F_ARMS.down, legs = 'stand', tilt = 0 } = {}) {
  const L = F_LEGS[legs].map((p, i) => leg(p, PAL.slate, PAL.terracotta, 0.62, i ? 1 : -1));
  const body = {
    lines: [fSmock],
    fine: [fCollar, fPatch, fBelt, 'M0 -104L0 -66', dot(-3, -94, 1.4), dot(-3, -82, 1.4), 'M-24 -44l2 -8M20 -45l-1 -9'],
    washes: [
      { c: PAL.green, o: 0.62, d: `${fSmock}C6 -113 -6 -113 -12 -110Z` },
      { c: PAL.ochre, o: 0.85, d: fPatch },
    ],
  };
  const A = arms.map((a) => arm(a, PAL.green, 0.62, 5));
  const head = place(farmerHead({ mood }), `translate(${F_HEAD[0]} ${F_HEAD[1]}) rotate(${tilt}) scale(1.15)`);
  const all = merge(...L, body, ...A, head);
  const lift = { kneel: 24, sit: 22 }[legs];
  return lift ? place(all, `translate(0 ${lift})`) : all;
}

// ---------------------------------------------------------------------------------------------
// The daughter's head (centre of the face at 0,0): terracotta hair parted in the middle, with two
// plaits tied with red ribbons, freckles and rosy cheeks.
const dFace = 'M-12 -3C-12.6 8 -6 14 0 14C6 14 12.6 8 12 -3';
const dFaceFill = `${dFace}C10 -9 5 -11 0 -9C-5 -11 -10 -9 -12 -3Z`;
const dHair = 'M-13 2C-16 -12 -9 -19 0 -19C9 -19 16 -12 13 2C12 -6 6 -11 0 -9C-6 -11 -12 -6 -13 2Z';
const dPlaitL = 'M-13 -2C-19 2 -20 12 -19 20C-19 26 -21 30 -22 34L-16 34C-15 28 -13 22 -13 14';
const dPlaitR = 'M13 -2C19 2 20 12 19 20C19 26 21 30 22 34L16 34C15 28 13 22 13 14';
const dPlaitMarks = 'M-19 8l5 2M-19 15l5 2M-19 22l5 2M19 8l-5 2M19 15l-5 2M19 22l-5 2';
const dBows = 'M-19 32l-6 -3l0 7ZM-19 32l6 -3l0 7ZM19 32l-6 -3l0 7ZM19 32l6 -3l0 7Z';
export function daughterHead({ mood = 'happy', plaits = true } = {}) {
  const m = face({ mood, ex: 4.6, ey: 0, my: 7, r: 1.7, w: 4 });
  const p = {
    lines: [dFace, dHair],
    fine: ['M0 -18L0 -10', 'M-6 5l0.1 0M-4 6.5l0.1 0M6 5l0.1 0M4 6.5l0.1 0', 'M0.5 2c1.5 1 1.5 2.2 -0.5 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: dFaceFill },
      { c: PAL.terracotta, o: 0.85, d: dHair },
      { c: PAL.rose, o: 0.7, d: dot(-8, 5, 2.3) + dot(8, 5, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  if (plaits) {
    p.lines.push(dPlaitL, dPlaitR);
    p.fine.push(dPlaitMarks, dBows);
    p.washes.push({ c: PAL.terracotta, o: 0.85, d: `${dPlaitL}Z${dPlaitR}Z` }, { c: PAL.red, o: 0.9, d: dBows });
  }
  return p;
}

// The daughter (feet at 0,0), about 118 tall: a sky-blue dress with a white apron, slate shoes. In her
// fine dress (fine: true): a long rose dress to the ground with an ochre trim and a golden necklace.
// Head at D_HEAD; shoulders at (±11, -70).
export const D_HEAD = [0, -90];
export const D_ARMS = {
  down: [
    [[-11, -70, 7], [-15, -60, 6.5], [-17, -50, 6.5], [-17, -44, 6.5]],
    [[11, -70, 7], [15, -60, 6.5], [17, -50, 6.5], [17, -44, 6.5]],
  ],
  // both arms up, the hands together above her head (at about (0, -124))
  // both arms up, holding something above her head between the hands (±19, -114)
  lift: [
    [[-11, -70, 7], [-21, -80, 6.5], [-24, -96, 6.5], [-20, -114, 6.5]],
    [[11, -70, 7], [21, -80, 6.5], [24, -96, 6.5], [20, -114, 6.5]],
  ],
  // her left hand reaching out to her left (to hold a hand), the right one waving
  hand: [
    [[-11, -70, 7], [-20, -62, 6.5], [-30, -56, 6.5], [-38, -54, 6.5]],
    [[11, -70, 7], [20, -80, 6.5], [26, -92, 6.5], [28, -104, 6.5]],
  ],
};
const dDress = 'M-7 -77C-13 -75 -15 -69 -15 -63C-18 -48 -22 -32 -25 -16C-9 -12 9 -12 25 -16C22 -32 18 -48 15 -63C15 -69 13 -75 7 -77';
const dApron = 'M-11 -52L11 -52C13 -40 15 -28 16 -19C6 -16 -6 -16 -16 -19C-15 -28 -13 -40 -11 -52Z';
const fineDress = 'M-7 -77C-13 -75 -15 -69 -15 -63C-19 -44 -26 -22 -32 -2C-12 3 12 3 32 -2C26 -22 19 -44 15 -63C15 -69 13 -75 7 -77';
const fineTrim = 'M-32 -2C-12 3 12 3 32 -2L31 -8C12 -3 -12 -3 -31 -8Z';
const fineWaist = 'M-15 -56C-6 -53 6 -53 15 -56L15 -51C6 -48 -6 -48 -15 -51Z';
export function daughter({ mood = 'happy', arms = D_ARMS.down, fine = false, tilt = 0 } = {}) {
  const lines = [];
  const fines = [];
  const washes = [];
  const whites = [];
  if (fine) {
    lines.push(fineDress);
    fines.push(fineTrim, fineWaist, 'M-8 -30q-2 12 -3 26M8 -36q2 14 3 32M0 -46l0 4', 'M-8 -76C-4 -70 4 -70 8 -76');
    washes.push(
      { c: PAL.rose, o: 0.8, d: `${fineDress}C4 -79 -4 -79 -7 -77Z` },
      { c: PAL.ochre, o: 0.9, d: fineTrim + fineWaist },
      { c: PAL.ochre, o: 0.95, d: dot(-4, -71, 1.6) + dot(0, -69.5, 1.8) + dot(4, -71, 1.6) },
    );
  } else {
    const legs = [limb([[-6, -15, 4.5], [-6, -4, 4]]), limb([[6, -15, 4.5], [6, -4, 4]])];
    const shoes = 'M-5 -4C-11 -4 -12 1 -8 1L-2 1L-2 -4ZM5 -4C11 -4 12 1 8 1L2 1L2 -4Z';
    lines.push(dDress, ...legs, shoes);
    fines.push(dApron, 'M-11 -52L-18 -50M11 -52L18 -50', 'M-6 -76C-3 -71 3 -71 6 -76');
    whites.push(dApron);
    washes.push(
      { c: PAL.sky, o: 0.68, d: `${dDress}C4 -79 -4 -79 -7 -77Z` },
      { c: PAL.rose, o: 0.4, d: legs.map((d) => `${d}Z`).join('') },
      { c: PAL.slate, o: 0.85, d: shoes },
    );
  }
  const sleeve = fine ? PAL.rose : PAL.sky;
  const A = arms.map((a) => arm(a, sleeve, fine ? 0.8 : 0.68, 3.7));
  const head = place(daughterHead({ mood }), `translate(${D_HEAD[0]} ${D_HEAD[1]}) rotate(${tilt})`);
  return merge({ lines, fine: fines, washes, whites }, ...A, head);
}

// ---------------------------------------------------------------------------------------------
// The king's head (centre of the face at 0,0): a tall golden crown with five points and red and blue
// jewels, a big curly white beard, a round rosy nose. crownTilt turns the crown about its base.
const kFace = 'M-14 -8C-15 2 -14 8 -12 10M14 -8C15 2 14 8 12 10';
const kFaceFill = 'M-14 -8C-15 2 -14 8 -12 10L12 10C14 8 15 2 14 -8C9 -12 -9 -12 -14 -8Z';
const kBeard = 'M-14 2C-20 10 -18 24 -10 30C-6 36 6 36 10 30C18 24 20 10 14 2C12 8 8 12 0 12C-8 12 -12 8 -14 2Z';
const kBeardCurls = 'M-12 16q3 3 6 0M-4 22q3 3 6 0M5 16q3 3 6 0M-8 28q3 2 5 0M3 28q3 2 5 0';
const kTash = 'M0 7C-4 4 -10 5 -12 9C-7 8 -3 10 0 9C3 10 7 8 12 9C10 5 4 4 0 7Z';
const kCrown = 'M-16 -9L-18 -34L-10 -24L-6 -38L0 -26L6 -38L10 -24L18 -34L16 -9C6 -12 -6 -12 -16 -9Z';
const kCrownBand = 'M-16.5 -14C-6 -17 6 -17 16.5 -14';
const kJewels = dot(-8, -12.5, 2) + dot(8, -12.5, 2);
const kJewel = dot(0, -13, 2.4);
const kTips = dot(-18, -35, 1.8) + dot(-6, -39, 1.8) + dot(6, -39, 1.8) + dot(18, -35, 1.8);
export function kingHead({ mood = 'happy', crownTilt = 0 } = {}) {
  const m = face({ mood, ex: 5.5, ey: -2, my: mood === 'laugh' ? 11 : 10, w: 4.5 });
  const crown = place(
    {
      lines: [kCrown],
      fine: [kCrownBand, kJewels, kJewel, kTips],
      washes: [
        { c: PAL.ochre, o: 0.95, d: kCrown },
        { c: PAL.red, o: 0.9, d: kJewels },
        { c: PAL.sky, o: 0.95, d: kJewel },
        { c: PAL.ochre, o: 0.9, d: kTips },
      ],
    },
    `rotate(${crownTilt} 0 -10)`,
  );
  return merge(
    {
      lines: [kFace, kBeard],
      fine: [kBeardCurls, kTash, 'M-14 -2C-18 -3 -19 4 -14 5M14 -2C18 -3 19 4 14 5', ...m.fine],
      washes: [
        { c: PAL.rose, o: 0.35, d: kFaceFill },
        { c: PAL.grey, o: 0.25, d: kBeard + kTash },
        { c: PAL.rose, o: 0.85, d: dot(0, 3.5, 3.5) },
        { c: PAL.rose, o: 0.55, d: dot(-9.5, 5, 2.4) + dot(9.5, 5, 2.4) },
        ...m.washes,
      ],
      whites: [kBeard],
      fills: m.fills,
      glints: [...m.glints, dot(-0.8, 2.3, 0.8)],
    },
    crown,
  );
}

// The king (feet at 0,0), about 180 tall with his crown: a long red robe with a white ermine trim
// (black tail-tips) down the front and round the hem, a round tummy with an ochre belt, slate shoes.
// Head at K_HEAD (drawn 1.2 times bigger); shoulders at (±23, -112).
export const K_HEAD = [0, -138];
export const K_ARMS = {
  down: [
    [[-23, -112, 12], [-32, -94, 11], [-36, -76, 11], [-34, -66, 10]],
    [[23, -112, 12], [32, -94, 11], [36, -76, 11], [34, -66, 10]],
  ],
  // pointing to his left (our left) with his right hand, the other on his tummy
  point: [
    [[-23, -112, 12], [-38, -110, 11], [-54, -110, 10], [-66, -112, 10]],
    [[23, -112, 12], [30, -96, 11], [24, -80, 11], [12, -74, 10]],
  ],
  // a hand cupped to his ear, the other on his tummy
  ear: [
    [[-23, -112, 12], [-34, -100, 11], [-34, -84, 11], [-22, -76, 10]],
    [[23, -112, 12], [36, -118, 11], [32, -134, 10], [24, -144, 10]],
  ],
  // both hands holding his tummy, laughing
  laugh: [
    [[-23, -112, 12], [-36, -96, 11], [-30, -80, 11], [-18, -76, 10]],
    [[23, -112, 12], [36, -96, 11], [30, -80, 11], [18, -76, 10]],
  ],
};
const kRobe = 'M-14 -122C-28 -118 -32 -106 -34 -92C-40 -64 -42 -30 -42 -6C-14 0 14 0 42 -6C42 -30 40 -64 34 -92C32 -106 28 -118 14 -122';
const kRobeFill = `${kRobe}C6 -126 -6 -126 -14 -122Z`;
const kTrimFront = 'M-7 -122L7 -122L9 -2L-9 -2Z';
const kTrimHem = 'M-42 -6C-14 0 14 0 42 -6L42 -15C14 -9 -14 -9 -42 -15Z';
const kBelt = 'M-37 -72C-14 -66 14 -66 37 -72L37 -64C14 -58 -14 -58 -37 -64Z';
const kSpots = [[-2, -110], [3, -96], [-3, -84], [2, -46], [-3, -32], [3, -20], [-32, -9], [-18, -6], [18, -6], [32, -9]]
  .map(([x, y]) => `M${x - 1.2} ${y - 1.5}L${x + 1.2} ${y - 1.5}L${x} ${y + 2}Z`)
  .join('');
const kShoes = 'M-18 -4C-26 -4 -28 3 -22 3L-8 3L-8 -4ZM18 -4C26 -4 28 3 22 3L8 3L8 -4Z';
export function king({ mood = 'happy', arms = K_ARMS.down, crownTilt = 0, tilt = 0 } = {}) {
  const A = arms.map((a) => {
    const d = limb(a);
    const [x, y] = a[a.length - 1];
    const [px, py] = a[a.length - 2];
    const ang = Math.atan2(y - py, x - px);
    const cx = x - Math.cos(ang) * 7;
    const cy = y - Math.sin(ang) * 7;
    const cuff = oval(cx, cy, 6.5, 6.5);
    const h = dot(x + Math.cos(ang) * 3, y + Math.sin(ang) * 3, 5.6);
    return { lines: [d], fine: [h, cuff], washes: [{ c: PAL.red, o: 0.72, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }], whites: [cuff] };
  });
  const head = place(kingHead({ mood, crownTilt }), `translate(${K_HEAD[0]} ${K_HEAD[1]}) rotate(${tilt}) scale(1.2)`);
  return merge(
    {
      lines: [kRobe, kShoes],
      fine: [kTrimFront, kTrimHem, kBelt, 'M-26 -52q-3 20 -4 40M26 -52q3 20 4 40'],
      washes: [
        { c: PAL.red, o: 0.72, d: kRobeFill },
        { c: PAL.ochre, o: 0.9, d: kBelt },
        { c: PAL.slate, o: 0.85, d: kShoes },
      ],
      whites: [kTrimFront, kTrimHem],
      fills: [kSpots],
    },
    ...A,
    head,
  );
}

// ---------------------------------------------------------------------------------------------
// The grey donkey (hooves at y = 0, facing right, body centred on x = 0), about 130 long and 120
// tall: long ears with pink insides, a dark mane, a pale muzzle and a tail with a dark tuft. Its tail
// end is at DONKEY_TAIL. legs: 'stand' | 'walk'.
const nBody = 'M-46 -74C-50 -88 -36 -96 -10 -96C14 -96 34 -94 44 -84C50 -74 48 -60 40 -52C24 -46 -20 -46 -36 -52C-44 -56 -46 -64 -46 -74Z';
const nBelly = 'M-26 -54C-10 -50 14 -50 30 -54C20 -58 -14 -58 -26 -54Z';
const nNeck = 'M24 -92C32 -106 42 -118 54 -126M74 -110C66 -96 58 -84 44 -66';
const nNeckFill = 'M24 -92C32 -106 42 -118 54 -126L74 -110C66 -96 58 -84 44 -66Z';
const nHead = 'M54 -126C62 -134 76 -132 86 -120C94 -110 100 -100 98 -92C96 -86 88 -84 82 -88C76 -94 66 -102 58 -108C52 -112 50 -120 54 -126Z';
const nMuzzle = 'M86 -102C92 -100 98 -96 98 -91C96 -86 88 -84 82 -88C80 -92 82 -98 86 -102Z';
const nEars = 'M58 -126C54 -144 52 -158 56 -166C62 -158 66 -142 66 -128ZM66 -130C68 -146 72 -160 78 -166C80 -156 76 -140 72 -126Z';
const nEarsIn = 'M59 -130C57 -144 56 -154 57 -160C60 -152 62 -142 63 -130ZM68 -132C70 -144 73 -154 76 -160C76 -152 74 -142 70 -130Z';
const nMane = 'M26 -94C34 -108 44 -120 54 -128L50 -131C40 -122 30 -110 21 -97Z';
const nManeHatch = 'M28 -100l-5 -4M34 -108l-5 -4M40 -115l-5 -4M46 -121l-5 -4';
const nTail = 'M-46 -78C-56 -76 -62 -66 -62 -52';
export const DONKEY_TAIL = [-62, -46];
const nTuft = 'M-62 -56C-67 -52 -68 -44 -64 -40C-62 -44 -58 -44 -58 -40C-55 -46 -57 -52 -62 -56Z';
const D_LEGS = {
  stand: [
    [[-28, -60, 10], [-30, -30, 8], [-30, -4, 7]],
    [[26, -60, 10], [28, -30, 8], [28, -4, 7]],
    [[-36, -60, 11], [-38, -30, 9], [-38, -4, 8]],
    [[34, -60, 11], [36, -30, 9], [36, -4, 8]],
  ],
  walk: [
    [[-28, -60, 10], [-22, -30, 8], [-16, -4, 7]],
    [[26, -60, 10], [20, -30, 8], [16, -4, 7]],
    [[-36, -60, 11], [-44, -30, 9], [-50, -4, 8]],
    [[34, -60, 11], [44, -32, 9], [48, -4, 8]],
  ],
};
export function donkey({ legs = 'walk', mood = 'happy' } = {}) {
  const L = D_LEGS[legs];
  const part = (pts, o) => {
    const d = limb(pts);
    const [x, y] = pts[pts.length - 1];
    const hoof = `M${x - 5} ${y - 1}L${x + 5} ${y - 1}L${x + 5} ${y + 4}L${x - 5} ${y + 4}Z`;
    return { lines: [d], washes: [{ c: PAL.grey, o, d: `${d}Z` }, { c: PAL.slate, o: 0.95, d: hoof }], fine: [hoof] };
  };
  const far = L.slice(0, 2).map((p) => part(p, 0.55));
  const near = L.slice(2).map((p) => part(p, 0.85));
  const eye = [74, -116];
  const head = {
    lines: [nNeck, nHead, nEars],
    fine: [nEarsIn, nManeHatch, dot(94, -95, 1.2)],
    washes: [
      { c: PAL.grey, o: 0.85, d: nNeckFill },
      { c: PAL.grey, o: 0.85, d: `${nHead}${nEars}` },
      { c: PAL.slate, o: 0.8, d: nMane },
      { c: PAL.rose, o: 0.6, d: nEarsIn },
    ],
    whites: [nMuzzle],
    fills: [],
    glints: [],
  };
  if (mood === 'bray') {
    const mouth = 'M84 -92L100 -96C100 -86 94 -80 88 -80C85 -82 84 -86 84 -92Z';
    head.fine.push(`M${eye[0] - 3} ${eye[1]}q3 2.6 6 0`, mouth);
    head.washes.push({ c: PAL.red, o: 0.8, d: mouth });
  } else {
    head.fills.push(dot(...eye, 2.2));
    head.glints.push(dot(eye[0] - 0.7, eye[1] - 0.7, 0.65));
    head.fine.push('M88 -88q4 1 7 -2');
  }
  return merge(
    ...far,
    {
      lines: [nBody, nTail],
      fine: [nTuft, nMuzzle],
      washes: [
        { c: PAL.grey, o: 0.85, d: nBody },
        { c: PAL.ink, o: 0.7, d: nTuft },
      ],
      whites: [nBelly],
    },
    head,
    ...near,
  );
}

// ---------------------------------------------------------------------------------------------
// The golden mortar (a footed bowl), its foot standing on (0,0), about 40 wide and 30 tall.
const mBowl = 'M-22 -24C-22 -12 -14 -5 -6 -4L-7 -1L-11 0C-11 2 11 2 11 0L7 -1L6 -4C14 -5 22 -12 22 -24Z';
const mRim = oval(0, -24, 22, 5);
const mInside = oval(0, -24, 17, 3.2);
export function mortar() {
  const p = {
    lines: [mBowl, mRim],
    fine: [mInside, 'M-15 -16q3 5 8 7'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: mBowl + mRim },
      { c: PAL.terracotta, o: 0.45, d: mInside },
      { c: PAL.terracotta, o: 0.35, d: 'M6 -19C12 -18 17 -15 19 -12C15 -7 10 -5 6 -4C8 -9 8 -14 6 -19Z' },
    ],
    glints: [oval(-13, -15, 1.8, 3.6), dot(14, -22, 1.1)],
  };
  return p;
}

/** The spade, its blade tip at (0,0), the handle going up (about 110 long). */
export function spade() {
  const shaft = limb([[0, -26, 4.5], [0, -104, 4.5]]);
  const grip = 'M-8 -104L8 -104L8 -112L-8 -112Z';
  const blade = 'M-10 -28L10 -28L10 -8C10 -2 4 2 0 2C-4 2 -10 -2 -10 -8Z';
  return {
    lines: [shaft, blade, grip],
    washes: [
      { c: PAL.ochre, o: 0.8, d: `${shaft}Z${grip}` },
      { c: PAL.slate, o: 0.75, d: blade },
    ],
  };
}

/**
 * The fishing net wrapped round a person lying along +x (local frame): an egg-shaped bundle a long
 * and b high centred on (0,0), crossed by a diamond mesh, with a gathered end and a rope at -x.
 */
export function netBundle(a = 60, b = 18) {
  const outline = oval(0, 0, a, b);
  // diagonal mesh lines clipped to the ellipse x²/a² + y²/b² = 1
  let mesh = '';
  const step = 11;
  for (const s of [1, -1]) {
    for (let c = -a - b; c <= a + b; c += step) {
      // line y = s * (x - c)
      const A = 1 / (a * a) + 1 / (b * b);
      const B = (-2 * c) / (b * b);
      const C = (c * c) / (b * b) - 1;
      const disc = B * B - 4 * A * C;
      if (disc <= 0) continue;
      const x1 = (-B - Math.sqrt(disc)) / (2 * A);
      const x2 = (-B + Math.sqrt(disc)) / (2 * A);
      const k = 0.94;
      const xm = (x1 + x2) / 2;
      const ax = xm + (x1 - xm) * k;
      const bx = xm + (x2 - xm) * k;
      if (bx - ax < 4) continue;
      mesh += `M${f(ax)} ${f(s * (ax - c))}L${f(bx)} ${f(s * (bx - c))}`;
    }
  }
  const knot = `M${-a + 2} -6C${-a - 8} -4 ${-a - 8} 4 ${-a + 2} 6`;
  const knots = [];
  return {
    lines: [outline, knot],
    fine: [mesh, ...knots],
    washes: [{ c: PAL.rose, o: 0.35, d: outline }],
  };
}

/** A hand-drawn question mark, about 30 tall, its dot at (0,0). */
export const QUESTION = { lines: ['M-9 -26C-9 -36 9 -37 9 -26C9 -18 0 -17 0 -9'], fills: [dot(0, 0, 2.6)] };
