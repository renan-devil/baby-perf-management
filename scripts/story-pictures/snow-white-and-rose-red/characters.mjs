import { PAL, rng } from '../lib.mjs';
import { at, compose, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Snow-White and Rose-Red: the two sisters, the big black bear, the grumpy dwarf, the prince, the
// mother, the two rose bushes and the cottage, drawn once here and placed in each picture with a
// transform (place); flip with scale(-1 1). The build only draws files named <n>.mjs, so this file is
// not a picture. Standing characters have their feet at y = 0 and look at us.
//
// Ink lines are always drawn on top of every wash, so characters stand side by side, and where one
// overlaps another, an outline is drawn in pieces.

export { at, compose, f, limb, merge, oval, place };

/** A round dot without arcs (so it can be squashed by any transform). */
export const dot = (x, y, r) => oval(x, y, r, r);
const Z = (d) => `${d}Z`;
/** Mirrors a limb centreline left to right. */
export const mirror = (pts) => pts.map(([x, y, w]) => [-x, y, w]);

/** An arm (limb along pts) in a sleeve of colour c (washes), with a round hand. */
function arm(pts, washes, hand = 3.3) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [...washes.map((w) => ({ ...w, d: Z(d) })), { c: PAL.rose, o: 0.5, d: h }] };
}

/**
 * Eyes, brows and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'smile' (eyes closed,
 * smiling), 'laugh' (eyes closed, mouth open), 'wow' (eyes wide, brows up, mouth "o"), 'worried',
 * 'grumpy' (brows down, frown), 'cross' (brows down, shouting), 'sad'.
 */
function faceMarks(mood, { ex = 4.6, ey = 1, my = 7.5, r = 1.8, w = 3.6 } = {}) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const eyes = (rr = r) => {
    fills.push(dot(-ex, ey, rr), dot(ex, ey, rr));
    glints.push(dot(-ex - 0.5, ey - 0.6, rr * 0.3), dot(ex - 0.5, ey - 0.6, rr * 0.3));
  };
  const closedUp = `M${f(-ex - 2.8)} ${f(ey + 0.6)}q2.8 -3.2 5.6 0M${f(ex - 2.8)} ${f(ey + 0.6)}q2.8 -3.2 5.6 0`;
  const smile = `M${-w} ${my}q${w} ${w * 1.1} ${2 * w} 0`;
  const browsIn = `M${f(-ex - 3.2)} ${f(ey - 5)}l5.2 2.2M${f(ex + 3.2)} ${f(ey - 5)}l-5.2 2.2`;
  const browsUp = `M${f(-ex - 3)} ${f(ey - 5)}q3 -2.6 6 0M${f(ex - 3)} ${f(ey - 5)}q3 -2.6 6 0`;
  const browsSad = `M${f(-ex - 3.2)} ${f(ey - 3.4)}l5.2 -2M${f(ex + 3.2)} ${f(ey - 3.4)}l-5.2 -2`;
  if (mood === 'smile') fine.push(closedUp, smile);
  else if (mood === 'laugh') {
    const m = `M${-w - 0.5} ${my - 0.5}C${-w} ${my + 6} ${w} ${my + 6} ${w + 0.5} ${my - 0.5}C${w / 2} ${my + 0.4} ${-w / 2} ${my + 0.4} ${-w - 0.5} ${my - 0.5}Z`;
    fine.push(closedUp, m);
    washes.push({ c: PAL.red, o: 0.8, d: m });
  } else if (mood === 'wow') {
    eyes(r + 0.35);
    fine.push(browsUp);
    fills.push(oval(0, my + 1, w * 0.45, w * 0.62));
  } else if (mood === 'worried') {
    eyes();
    fine.push(browsSad, `M${f(-w * 0.8)} ${my + 1}q${f(w * 0.4)} -1.6 ${f(w * 0.8)} 0q${f(w * 0.4)} 1.6 ${f(w * 0.8)} 0`);
  } else if (mood === 'sad') {
    eyes();
    fine.push(browsSad, `M${f(-w * 0.7)} ${my + 1.6}q${f(w * 0.7)} -2.2 ${f(w * 1.4)} 0`);
  } else if (mood === 'grumpy') {
    eyes(r - 0.1);
    fine.push(browsIn, `M${f(-w * 0.8)} ${my + 1.5}q${f(w * 0.8)} -2.6 ${f(w * 1.6)} 0`);
  } else if (mood === 'cross') {
    eyes(r - 0.1);
    fine.push(browsIn);
    const m = `M${f(-w * 0.8)} ${my}C${f(-w * 0.6)} ${my + 5} ${f(w * 0.6)} ${my + 5} ${f(w * 0.8)} ${my}C${f(w * 0.4)} ${my - 1.4} ${f(-w * 0.4)} ${my - 1.4} ${f(-w * 0.8)} ${my}Z`;
    fills.push(m);
  } else {
    eyes();
    fine.push(smile);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// THE TWO SISTERS (feet at 0,0), about 108 tall: a big round head (centre at G_HEAD), a simple
// A-line dress with a small white collar, rosy stockings and slate shoes. Arms are limb centrelines
// from the shoulders (±9, -72); legs are [pts, pts] centrelines from under the skirt (y = -16).
//   Snow-White ('snow'): long, straight fair hair (ochre) to her shoulders, parted in the middle,
//   and a pale dress (cream paper under a light sky wash) with a sky-blue sash.
//   Rose-Red ('rose'): curly terracotta hair in two bunches tied with red ribbons, a red dress.
// upper: only the part above y = -50 (to lean on a window sill there); crown: a little gold crown
// (the sisters grown up, as princesses).
// =============================================================================================
export const G_HEAD = [0, -88];
export const G_ARMS = {
  down: [
    [[-9, -72, 6], [-14, -61, 5.5], [-16, -50, 5]],
    [[9, -72, 6], [14, -61, 5.5], [16, -50, 5]],
  ],
  // folded on a window sill at y = -50
  sill: [
    [[-9, -72, 6], [-15, -57, 5.5], [-4, -53, 5]],
    [[9, -72, 6], [15, -57, 5.5], [4, -54, 5]],
  ],
};
export const G_LEGS = {
  stand: [
    [[-6, -16, 5], [-6.5, -4, 4.6]],
    [[6, -16, 5], [6.5, -4, 4.6]],
  ],
};

const gFace = oval(0, 0, 12, 13);
const snowHair =
  'M0 -19.5C9 -19.5 17 -12 15 2C16 10 17 18 15 25C12 26.5 9 26 7.5 24C10 18 12 12 12 4C11 -5 5 -10 0 -12C-5 -10 -11 -5 -12 4C-12 12 -10 18 -7.5 24C-9 26 -12 26.5 -15 25C-17 18 -16 10 -15 2C-17 -12 -9 -19.5 0 -19.5Z';
const snowStrands = 'M-2 -16q-6 3 -9 10M3 -16q6 3 9 10M-14 8q-1 7 0 13M14 8q1 7 0 13';
const roseCap = 'M-13.5 3C-16.5 -12 -7 -19.5 0 -19.5C7 -19.5 16.5 -12 13.5 3C12 -5 7 -9 3 -10C0 -7 -5 -7 -7 -9C-10 -7 -12.5 -3 -13.5 3Z';
const roseBunL = 'M-12.5 -7C-21 -12 -27 -3 -24 5C-22 11 -16 10 -13.5 3Z';
const roseBunR = 'M12.5 -7C21 -12 27 -3 24 5C22 11 16 10 13.5 3Z';
const roseCurls = 'M-21 -4c2 -2 4 0 2 2M-22 3c2 -2 4 0 2 2M21 -4c-2 -2 -4 0 -2 2M22 3c-2 -2 -4 0 -2 2M-4 -16c2 -2 4 0 2 2M4 -15c2 -2 4 0 2 2';
const roseBows = 'M-13 -7l-3 -4l-1 6ZM-13 -7l4 -4l0 6ZM13 -7l3 -4l1 6ZM13 -7l-4 -4l0 6Z';
const crownD = 'M-9 -16L-10 -27L-5 -21L0 -29L5 -21L10 -27L9 -16C4 -18 -4 -18 -9 -16Z';

/** A sister's head, centre of the face at (0,0). who: 'snow' or 'rose'. */
export function sisterHead({ who = 'snow', mood = 'happy', crown = false } = {}) {
  const m = faceMarks(mood, { ex: 4.6, ey: 1, my: 7.2, r: 1.8, w: 3.4 });
  const head = {
    lines: [gFace],
    fine: ['M0.4 3c1.4 1 1.4 2.2 -0.4 2.6', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.22, d: gFace },
      { c: PAL.rose, o: 0.65, d: dot(-8, 6, 2.3) + dot(8, 6, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
  const hair =
    who === 'snow'
      ? { lines: [snowHair], fine: [snowStrands], washes: [{ c: PAL.ochre, o: 0.55, d: snowHair }] }
      : {
          lines: [roseCap, roseBunL, roseBunR],
          fine: [roseCurls, roseBows],
          washes: [
            { c: PAL.terracotta, o: 0.9, d: roseCap + roseBunL + roseBunR },
            { c: PAL.red, o: 0.9, d: roseBows },
          ],
        };
  const parts = [head, hair];
  if (crown) parts.push({ lines: [crownD], fine: [dot(0, -21, 1.3)], washes: [{ c: PAL.ochre, o: 0.95, d: crownD }, { c: PAL.red, o: 0.9, d: dot(0, -21, 1.3) }] });
  return merge(...parts);
}

const dressSides = 'M-8 -76C-11 -72 -11 -66 -11 -62C-16 -48 -21 -32 -23 -18C-8 -14 8 -14 23 -18C21 -32 16 -48 11 -62C11 -66 11 -72 8 -76';
const dressTop = 'M-8 -76C-11 -72 -11 -66 -11 -62L-12 -50M8 -76C11 -72 11 -66 11 -62L12 -50';
const dressTopFill = 'M-8 -76C-11 -72 -11 -66 -11 -62L-12 -50L12 -50L11 -62C11 -66 11 -72 8 -76Z';
const collar = 'M-8 -76C-7 -70 -2 -70 0 -73C2 -70 7 -70 8 -76C3 -78 -3 -78 -8 -76Z';
const sash = 'M-11.3 -61C-4 -58.5 4 -58.5 11.3 -61L11.8 -56.5C4 -54 -4 -54 -11.8 -56.5Z';

/** The colours of each sister's dress. */
export const DRESS = {
  snow: [{ c: PAL.sky, o: 0.3 }],
  rose: [{ c: PAL.red, o: 0.72 }],
};

/**
 * A sister. who: 'snow' or 'rose'. arms: [left, right] centrelines (G_ARMS). legs: [left, right]
 * centrelines (G_LEGS). tilt: head turn (deg).
 */
export function sister({ who = 'snow', mood = 'happy', tilt = 0, arms = G_ARMS.down, legs = G_LEGS.stand, upper = false, crown = false } = {}) {
  const dress = DRESS[who];
  const fill = upper ? dressTopFill : Z(dressSides);
  const body = {
    lines: [upper ? dressTop : dressSides],
    fine: [collar, upper ? '' : 'M-9 -44q-3 12 -6 24M9 -42q3 11 5 22'].filter(Boolean),
    washes: dress.map((w) => ({ ...w, d: fill })),
    whites: [collar],
  };
  if (who === 'snow') {
    body.fine.push(sash);
    body.washes.push({ c: PAL.sky, o: 0.85, d: sash });
  }
  const legParts = upper
    ? []
    : legs.map((pts, i) => {
        const d = limb(pts);
        const [x, y] = pts[pts.length - 1];
        const dir = i === 0 ? -1 : 1;
        const shoe = oval(x + dir * 2.5, y + 2, 5.5, 3.2);
        return { lines: [d, shoe], washes: [{ c: PAL.rose, o: 0.28, d: Z(d) }, { c: PAL.slate, o: 0.85, d: shoe }] };
      });
  const armParts = arms.map((a) => arm(a, dress));
  const head = place(sisterHead({ who, mood, crown }), `translate(${G_HEAD[0]} ${G_HEAD[1]}) rotate(${tilt})`);
  return merge(...legParts, body, ...armParts, head);
}

// =============================================================================================
// THE MOTHER, at a window (the sill at y = 0), about 64 tall above it: grey hair in a bun, a kind
// face with rosy cheeks, a green dress with a white collar, her arms folded on the sill.
// =============================================================================================
const mFace = oval(0, 0, 12, 13.5);
const mHair = 'M-13 3C-16 -12 -8 -19 0 -19C8 -19 16 -12 13 3C11 -6 6 -10 0 -10C-6 -10 -11 -6 -13 3Z';
const mBun = oval(0, -21, 7.5, 5.5);
export function mother({ mood = 'smile' } = {}) {
  const m = faceMarks(mood, { ex: 4.8, ey: 1, my: 7.5, r: 1.7, w: 3.6 });
  const head = place(
    {
      lines: [mFace, mHair, mBun],
      fine: ['M-6 -14q3 2 6 3M2 -16q4 2 7 5M-4 -23q4 -1 8 0', 'M0.4 3c1.4 1 1.4 2.2 -0.4 2.6', ...m.fine],
      washes: [
        { c: PAL.rose, o: 0.24, d: mFace },
        { c: PAL.grey, o: 0.8, d: mHair + mBun },
        { c: PAL.rose, o: 0.65, d: dot(-8.5, 6, 2.4) + dot(8.5, 6, 2.4) },
        ...m.washes,
      ],
      fills: m.fills,
      glints: m.glints,
    },
    'translate(0 -46)',
  );
  const dress = 'M-8 -32C-18 -30 -24 -22 -25 -8L-25 0M8 -32C18 -30 24 -22 25 -8L25 0';
  const dressFill = 'M-8 -32C-18 -30 -24 -22 -25 -8L-25 0L25 0L25 -8C24 -22 18 -30 8 -32Z';
  const mCollar = 'M-9 -32C-7 -25 -2 -25 0 -28C2 -25 7 -25 9 -32C3 -34 -3 -34 -9 -32Z';
  const arms = [
    [[-17, -26, 8], [-21, -8, 7], [-6, -5, 6.5]],
    [[17, -26, 8], [21, -8, 7], [6, -6, 6.5]],
  ].map((a) => arm(a, [{ c: PAL.green, o: 0.75 }], 3.6));
  return merge({ lines: [dress], fine: [mCollar], washes: [{ c: PAL.green, o: 0.75, d: dressFill }], whites: [mCollar] }, ...arms, head);
}

// =============================================================================================
// THE PRINCE (feet at 0,0), about 157 tall with his crown: a young man with dark hair swept to one
// side, a little gold crown, a gold tunic with a terracotta belt and gold buttons, gold hose and
// terracotta boots. Head at P_HEAD; arms from the shoulders (±15, -108).
// =============================================================================================
export const P_HEAD = [0, -128];
export const P_ARMS = {
  down: [
    [[-15, -108, 8], [-21, -90, 7], [-23, -72, 6.5]],
    [[15, -108, 8], [21, -90, 7], [23, -72, 6.5]],
  ],
  // both arms held out wide and low, palms open: "Don't be afraid"
  open: [
    [[-15, -108, 8], [-30, -94, 7], [-46, -88, 6.5]],
    [[15, -108, 8], [30, -94, 7], [46, -88, 6.5]],
  ],
};
const pFace = oval(0, 0, 12.5, 14);
const pHair = 'M-13.5 2C-16 -12 -7 -19.5 1 -19.5C9 -19.5 16 -12 13.5 2C12.5 -5 9 -9 4 -10C1 -6 -5 -5 -11 -5C-12.5 -2 -13.5 0 -13.5 2Z';
const pCrown = 'M-10 -15L-11 -26L-5.5 -20L0 -28L5.5 -20L11 -26L10 -15C4 -17 -4 -17 -10 -15Z';
export function princeHead({ mood = 'happy' } = {}) {
  const m = faceMarks(mood, { ex: 5, ey: 1, my: 8, r: 1.8, w: 3.8 });
  return {
    lines: [pFace, pHair, pCrown],
    fine: ['M0.4 3c1.6 1.2 1.6 2.4 -0.4 2.8', dot(0, -21, 1.4), ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.25, d: pFace },
      { c: PAL.ink, o: 0.75, d: pHair },
      { c: PAL.ochre, o: 0.95, d: pCrown },
      { c: PAL.red, o: 0.9, d: dot(0, -21, 1.4) },
      { c: PAL.rose, o: 0.55, d: dot(-8.5, 6.5, 2.3) + dot(8.5, 6.5, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export function prince({ mood = 'happy', tilt = 0, arms = P_ARMS.down } = {}) {
  const tunic = 'M-10 -113C-18 -110 -21 -102 -21 -92C-22 -80 -22 -66 -24 -52C-8 -48 8 -48 24 -52C22 -66 22 -80 21 -92C21 -102 18 -110 10 -113C4 -115 -4 -115 -10 -113Z';
  const belt = 'M-21.6 -80C-8 -77 8 -77 21.6 -80L21.8 -74C8 -71 -8 -71 -21.8 -74Z';
  const legs = [
    [[-7, -52, 10], [-8, -28, 9], [-9, -8, 8]],
    [[7, -52, 10], [8, -28, 9], [9, -8, 8]],
  ].map((l) => limb(l));
  const boots = 'M-14 -12L-14 2L1 2C1 -3 -2 -6 -4 -7L-4 -12ZM14 -12L14 2L-1 2C-1 -3 2 -6 4 -7L4 -12Z';
  const buttons = dot(0, -104, 1.6) + dot(0, -94, 1.6) + dot(0, -64, 1.6);
  const body = {
    lines: [...legs, boots, tunic],
    fine: [belt, 'M-5 -115q5 5 10 0', 'M-12 -60l2 -8M12 -60l-2 -8'],
    washes: [
      { c: PAL.ochre, o: 0.6, d: legs.map(Z).join('') },
      { c: PAL.terracotta, o: 0.85, d: boots },
      { c: PAL.ochre, o: 0.9, d: tunic },
      { c: PAL.terracotta, o: 0.85, d: belt },
    ],
    fills: [buttons],
  };
  const armParts = arms.map((a) => arm(a, [{ c: PAL.ochre, o: 0.9 }], 4));
  const head = place(princeHead({ mood }), `translate(${P_HEAD[0]} ${P_HEAD[1]}) rotate(${tilt})`);
  return merge(body, ...armParts, head);
}

// =============================================================================================
// THE GRUMPY DWARF (feet at 0,0), about 100 tall with his cap: a tall red pointed cap whose tip
// flops over, an old wrinkled face with bushy grey brows and a big round nose, a very long white
// beard down to his ankles, a terracotta coat with an ochre belt, slate breeches and black shoes with
// pointed toes. Head (face centre) at DW_HEAD, turned by tilt; shoulders at (±11, -39); the tip of
// his beard at DW_BEARD_TIP (head frame), so a picture can draw a lock of beard stuck somewhere.
// =============================================================================================
export const DW_HEAD = [0, -50];
export const DW_BEARD_TIP = [0, 47];
const dwCap = 'M-12 -5C-11 -18 -5 -31 3 -43C8 -48 15 -45 19 -38C17 -36 13 -37 10 -39C9 -27 11 -16 12 -5C4 -10 -4 -10 -12 -5Z';
const dwCapBand = 'M-12 -5C-4 -10 4 -10 12 -5L11.6 -9C4 -13 -4 -13 -11.6 -9Z';
const dwFaceSides = 'M-12 -5C-13 -1 -12 2 -10 4M12 -5C13 -1 12 2 10 4';
const dwFaceWash = 'M-12 -5C-4 -10 4 -10 12 -5C13 -1 12 2 10 4C7 8 3 8 0 6.5C-3 8 -7 8 -10 4C-12 2 -13 -1 -12 -5Z';
const dwBeard = 'M-10 4C-13 16 -11 28 -6 38C-4 42 -1 45 0 47C1 45 4 42 6 38C11 28 13 16 10 4C7 8 3 8 0 6.5C-3 8 -7 8 -10 4Z';
const dwBeardHair = 'M-5 12q-2 10 1 20M4 12q2 9 -1 19M0 14l0.5 18';
const dwEars = 'M-12 -3c-4 -1 -4.5 5 -1 5.5M12 -3c4 -1 4.5 5 1 5.5';
const dwNose = oval(0, 1.5, 3.8, 3.1);
const dwMoustache = 'M0 6c-3 -1.5 -7 0 -9 3M0 6c3 -1.5 7 0 9 3';
// wrinkles: crow's feet beside his eyes and bags under them
const dwWrinkles = 'M-10.2 -4.2l-2.4 -1.2M-10.2 -2.2l-2.6 0.6M10.2 -4.2l2.4 -1.2M10.2 -2.2l2.6 0.6M-7.5 0.6q2.2 1.2 4.2 0M3.3 0.6q2.2 1.2 4.2 0';
const dwBrows = 'M-9 -8.5l6.5 2.2l-6 0.4M9 -8.5l-6.5 2.2l6 0.4';

/** The dwarf's head (face centre at 0,0). */
export function dwarfHead({ mood = 'grumpy', red = false } = {}) {
  const m = faceMarks(mood, { ex: 5, ey: -3, my: 9.5, r: 1.5, w: 3.4 });
  // his brows are bushy grey tufts that sit over the face marks' brows
  return {
    lines: [dwFaceSides, dwBeard, dwNose, dwCap],
    fine: [dwEars, dwBeardHair, dwMoustache, dwWrinkles, dwCapBand, ...m.fine],
    washes: [
      { c: PAL.rose, o: red ? 0.75 : 0.32, d: dwFaceWash },
      { c: PAL.rose, o: 0.9, d: dwNose },
      { c: PAL.red, o: 0.82, d: dwCap },
      { c: PAL.ochre, o: 0.9, d: dwCapBand },
      ...m.washes,
    ],
    whites: [dwBeard],
    fills: m.fills,
    glints: [...m.glints, dot(-1.2, 0.3, 0.9)],
    // (the bushy brows: a grey wash drawn last, see dwarf())
    brows: dwBrows,
  };
}

export const DW_ARMS = {
  hips: [
    [[-11, -39, 5.5], [-20, -31, 5], [-14, -24, 4.5]],
    [[11, -39, 5.5], [20, -31, 5], [14, -24, 4.5]],
  ],
  // shaking a fist up high (our right), the other hand on his hip
  shake: [
    [[-11, -39, 5.5], [-20, -31, 5], [-14, -24, 4.5]],
    [[11, -39, 5.5], [21, -48, 5], [22, -61, 4.5]],
  ],
  // both arms flung up and out (hopping mad, or flying)
  flail: [
    [[-11, -39, 5.5], [-23, -46, 5], [-29, -58, 4.5]],
    [[11, -39, 5.5], [23, -46, 5], [29, -58, 4.5]],
  ],
  // both arms stretched forward to our right (being pulled to the right)
  reach: [
    [[-11, -39, 5.5], [2, -34, 5], [16, -34, 4.5]],
    [[11, -39, 5.5], [22, -36, 5], [33, -38, 4.5]],
  ],
};
export const DW_LEGS = {
  stand: [
    [[-8, -15, 6], [-9, -4, 5.5]],
    [[8, -15, 6], [9, -4, 5.5]],
  ],
  // hopping on one leg (our left), the other knee up
  hop: [
    [[-8, -15, 6], [-9, -4, 5.5]],
    [[8, -15, 6], [17, -12, 5.5], [18, -4, 5.5]],
  ],
  // kicking both legs (lifted up off the ground)
  kick: [
    [[-8, -15, 6], [-14, -6, 5.5], [-15, 3, 5.5]],
    [[8, -15, 6], [12, -6, 5.5], [18, 0, 5.5]],
  ],
  // leaning forward, braking with both heels (our right)
  brake: [
    [[-8, -15, 6], [-12, -6, 5.5], [-17, -2, 5.5]],
    [[8, -15, 6], [6, -6, 5.5], [4, -2, 5.5]],
  ],
};
const dwShoe = (x, y, dir) =>
  `M${f(x - 3 * dir)} ${f(y - 3)}L${f(x - 3 * dir)} ${f(y + 2)}L${f(x + 7 * dir)} ${f(y + 2)}C${f(x + 12 * dir)} ${f(y + 2)} ${f(x + 13 * dir)} ${f(y - 3)} ${f(x + 11 * dir)} ${f(y - 5)}C${f(x + 10 * dir)} ${f(y - 2)} ${f(x + 8 * dir)} ${f(y - 2)} ${f(x + 5 * dir)} ${f(y - 3)}Z`;
const dwCoat = 'M-11 -40C-14 -32 -16 -24 -17 -15C-14 -14 -10 -14 -7 -14M11 -40C14 -32 16 -24 17 -15C14 -14 10 -14 7 -14';
const dwCoatWash = 'M-11 -41C-14 -32 -16 -24 -17 -15C-6 -13 6 -13 17 -15C16 -24 14 -32 11 -41C4 -44 -4 -44 -11 -41Z';

/** The dwarf. arms / legs: DW_ARMS / DW_LEGS; tilt: head turn (deg); red: his face red with anger. */
export function dwarf({ mood = 'grumpy', tilt = 0, arms = DW_ARMS.hips, legs = DW_LEGS.stand, red = false } = {}) {
  const legParts = legs.map((l, i) => {
    const d = limb(l);
    const [x, y] = l[l.length - 1];
    const s = dwShoe(x, y + 2, i === 0 ? -1 : 1);
    return { lines: [d, s], washes: [{ c: PAL.slate, o: 0.6, d: Z(d) }, { c: PAL.ink, o: 0.7, d: s }] };
  });
  const body = {
    lines: [dwCoat],
    fine: ['M-15 -20l2 -4M15 -20l-2 -4', 'M-16 -22l4 0.6M16 -22l-4 0.6'],
    washes: [
      { c: PAL.terracotta, o: 0.72, d: dwCoatWash },
      { c: PAL.ochre, o: 0.9, d: 'M-16.4 -23C-6 -21 6 -21 16.4 -23L16.7 -19.5C6 -17.5 -6 -17.5 -16.7 -19.5Z' },
    ],
  };
  const armParts = arms.map((a) => arm(a, [{ c: PAL.terracotta, o: 0.72 }], 3.1));
  const { brows, ...h } = dwarfHead({ mood, red });
  const t = `translate(${DW_HEAD[0]} ${DW_HEAD[1]}) rotate(${tilt})`;
  const head = place({ ...h, fine: [...h.fine, brows] }, t);
  return merge(...legParts, body, head, ...armParts);
}

/** A lock of the dwarf's white beard along a centreline of [x, y, width] points (picture frame). */
export function beardLock(pts) {
  const d = limb(pts);
  return { lines: [d], whites: [Z(d)] };
}

// =============================================================================================
// THE BIG BLACK BEAR (paws at y = 0, facing left, on all fours), about 245 long and 135 tall: a big
// round furry body with a hump at the shoulders, thick legs, a big round head, small round ears, a
// grey snout with a black nose at about (-132, -50), a little tail and a kind eye with a paper
// glint. His fur is slate washed with ink, so the ink lines still show. pose: 'stand' or 'lie'
// (lying on the floor with his head up and his front paws stretched out in front). hole: a patch
// left out of the fur on his back (bear frame), to show the gold underneath.
// mood: 'kind', 'content' (eye closed, smiling) or 'roar' (mouth open).
// =============================================================================================
const bBody = 'M-58 -70C-58 -106 -30 -126 4 -124C40 -122 80 -110 94 -80C102 -60 96 -36 80 -28C40 -22 -28 -22 -50 -28C-62 -34 -60 -52 -58 -70Z';
const bNeck = 'M-56 -94C-62 -84 -66 -74 -68 -66M-50 -30C-54 -26 -58 -24 -62 -22';
const bNeckFill = 'M-57 -96C-63 -84 -68 -74 -70 -64L-62 -20C-56 -24 -52 -26 -48 -30Z';
export const B_HEAD = [-84, -42];
const bHead = oval(-84, -42, 28, 27);
const bSnout = 'M-106 -54C-118 -54 -129 -47 -133 -39C-136 -31 -130 -24 -120 -23C-112 -22 -106 -25 -102 -29';
const bSnoutFill = `${bSnout}C-98 -36 -100 -48 -106 -54Z`;
export const B_NOSE = [-132, -40];
const bNose = 'M-137 -40C-137 -46 -129 -47 -128 -41C-127 -35 -137 -34 -137 -40Z';
const bEars = [oval(-100, -70, 9.5, 9.5), oval(-72, -73, 9.5, 9.5)];
const bEarsIn = [oval(-100, -70, 5, 5), oval(-72, -73, 5, 5)];
const bTail = 'M94 -82C104 -86 108 -76 99 -72';
const bFur = 'M-30 -116l2 -6M0 -124l2 -6M32 -122l3 -5M62 -112l4 -4M84 -94l5 -2M-50 -100l-1 -6M20 -96l4 -4M50 -90l4 -4M-20 -80l4 -4';
const B_LEGS = [
  // far front, far hind, near front, near hind
  [[-28, -36, 22], [-30, -22, 20], [-30, -5, 19]],
  [[56, -36, 24], [58, -22, 20], [60, -5, 19]],
  [[-40, -35, 27], [-42, -22, 24], [-44, -5, 23]],
  [[74, -35, 28], [76, -22, 24], [78, -5, 23]],
];
const toes = (x, y = 0) => `M${x - 7} ${y - 1}l0 -5M${x - 1} ${y - 1}l0 -5M${x + 5} ${y - 1}l0 -5`;
/** The bear's fur washes for a shape. */
const fur = (d, k = 1) => [
  { c: PAL.slate, o: 0.85 * k, d },
  { c: PAL.ink, o: 0.42 * k, d },
];

/** The bear's head (in the bear's frame, head centre at B_HEAD + (0, -10)), with ears and snout. */
export function bearHead({ mood = 'kind' } = {}) {
  const eye = [-100, -50];
  const out = {
    lines: [bHead, bSnout, ...bEars],
    fine: [...bEarsIn],
    washes: [
      ...fur(bHead + bEars.join('')),
      { c: PAL.grey, o: 0.85, d: bSnoutFill },
      { c: PAL.rose, o: 0.6, d: bEarsIn.join('') },
    ],
    whites: [],
    fills: [bNose],
    glints: [dot(-133.5, -42, 1)],
  };
  if (mood === 'content') {
    out.fine.push('M-105 -51q5 4 10 0', 'M-128 -29C-124 -25 -118 -25 -114 -29');
  } else if (mood === 'roar') {
    const mouth = 'M-130 -30C-126 -18 -114 -16 -108 -26C-114 -27 -122 -29 -130 -30Z';
    out.lines.push(mouth);
    out.washes.push({ c: PAL.red, o: 0.85, d: mouth });
    out.whites.push(dot(...eye, 3.6));
    out.fills.push(dot(eye[0] - 0.6, eye[1], 2.3));
    out.glints.push(dot(eye[0] - 1.4, eye[1] - 0.9, 0.8));
    out.fine.push('M-108 -58l8 3');
  } else {
    out.whites.push(dot(...eye, 3.6));
    out.fills.push(dot(eye[0] - 0.6, eye[1], 2.4));
    out.glints.push(dot(eye[0] - 1.4, eye[1] - 0.9, 0.8));
    out.fine.push('M-107 -58c3 -3 8 -3 11 -1', 'M-128 -28C-124 -25 -119 -25 -116 -28');
  }
  return place(out, 'translate(0 -10)');
}

export function bear({ pose = 'stand', mood = 'kind', hole = '' } = {}) {
  const head = bearHead({ mood });
  if (pose === 'lie') {
    // the body lowered to the floor, head held up in front, paws stretched out under the chin
    const B = 'translate(0 24)';
    const upper = place(
      {
        lines: [bBody, bTail],
        fine: [bFur],
        washes: [...fur(bBody), ...fur(Z(bTail))],
      },
      B,
    );
    const paws = [
      [[-36, -14, 20], [-80, -8, 15], [-118, -7, 14]],
      [[60, -14, 22], [86, -7, 17], [104, -6, 15]],
    ].map((pts) => {
      const d = limb(pts);
      return { lines: [d], fine: [toes(pts[pts.length - 1][0] + (pts[0][0] < 0 ? -2 : 0), -1)], washes: fur(Z(d)) };
    });
    return merge(upper, ...paws, head);
  }
  const part = (pts, k) => {
    const d = limb(pts);
    return { lines: [d], washes: fur(Z(d), k) };
  };
  const far = B_LEGS.slice(0, 2).map((pts) => part(pts, 0.8));
  const near = B_LEGS.slice(2).map((pts) => part(pts, 1));
  const toeMarks = B_LEGS.slice(2).map((pts) => toes(pts[pts.length - 1][0])).join('');
  const upper = place(
    {
      lines: [bBody, bTail, bNeck],
      fine: [bFur],
      washes: [...fur(bBody + bNeckFill), ...fur(Z(bTail))],
    },
    'translate(0 -10)',
  );
  // hole: a patch (in the bear's frame) left out of his fur, to show something underneath
  if (hole) for (const w of upper.washes.slice(0, 2)) Object.assign(w, { d: w.d + hole, rule: 'evenodd' });
  return merge(...far, upper, ...near, { fine: [toeMarks] }, head);
}

// =============================================================================================
// THE ROSE BUSHES (base centre at 0,0), about 70 wide and 62 tall: a round leafy bush with roses.
// kind: 'white' (paper-white roses) or 'red'. bloom: how many roses (up to 9). The bush's green wash
// leaves holes where the roses are, so the red stays bright and the white stays white.
// =============================================================================================
const ROSE_AT = [
  [-16, -44, 6.5],
  [10, -50, 6.5],
  [-2, -30, 7],
  [22, -30, 6.5],
  [-24, -22, 6],
  [8, -14, 6],
  [-12, -8, 5.5],
  [28, -12, 5.5],
  [-30, -38, 5.5],
];
export function roseBush({ kind = 'red', bloom = 6, seed = 5 } = {}) {
  const r = rng(seed);
  const n = 15;
  // a scalloped round outline, flat at the bottom
  const pt = (a, k) => [Math.cos(a) * 36 * k, -32 + Math.sin(a) * 32 * k];
  let outline = '';
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * 0.86 + (i / n) * Math.PI * 1.28;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.06);
    if (i === 0) outline += `M${f(x)} ${f(Math.min(y, -1))}`;
    else {
      const am = Math.PI * 0.86 + ((i - 0.5) / n) * Math.PI * 1.28;
      const [qx, qy] = pt(am, 1.16 + r() * 0.08);
      outline += `Q${f(qx)} ${f(qy)} ${f(x)} ${f(y)}`;
    }
  }
  const bush = `${outline}Q38 0 22 0L-22 0Q-38 0 ${outline.slice(1, outline.indexOf('Q'))}Z`;
  const roses = ROSE_AT.slice(0, bloom);
  const heads = roses.map(([x, y, s]) => oval(x, y, s, s * 0.9)).join('');
  const swirls = roses
    .map(([x, y, s]) => `M${f(x - s * 0.5)} ${f(y + s * 0.1)}q${f(s * 0.5)} ${f(-s * 0.7)} ${f(s * 0.9)} ${f(-s * 0.1)}q${f(-s * 0.1)} ${f(s * 0.6)} ${f(-s * 0.6)} ${f(s * 0.5)}`)
    .join('');
  // leaves: little pointed marks between the roses
  let leaves = '';
  for (let i = 0; i < 12; i++) {
    const x = (r() - 0.5) * 56;
    const y = -6 - r() * 50;
    if (roses.some(([rx, ry, s]) => Math.hypot(rx - x, ry - y) < s + 5)) continue;
    const a = r() < 0.5 ? -1 : 1;
    leaves += `M${f(x)} ${f(y)}q${f(a * 3)} -4 ${f(a * 7)} -3q${f(-a * 2)} 4 ${f(-a * 7)} 3`;
  }
  const out = {
    lines: [bush, heads],
    fine: [swirls, leaves, 'M-6 0l2 -8M6 0l-1 -7'],
    washes: [{ c: PAL.green, o: 0.75, rule: 'evenodd', d: bush + heads }],
  };
  if (kind === 'red') out.washes.push({ c: PAL.red, o: 0.9, d: heads });
  else out.whites = [heads];
  return out;
}

// =============================================================================================
// THE COTTAGE (base centre at 0,0), about 128 wide and 112 tall: plastered walls, a thatched roof,
// a terracotta door in the middle (door at x ±10, top at y -40), two little windows and a chimney
// with a curl of smoke. lit: warm light in the windows.
// =============================================================================================
export function cottage({ lit = true } = {}) {
  const walls = 'M-48 0L-49 -52L49 -52L48 0';
  const roof = 'M-62 -48C-48 -70 -24 -96 0 -104C24 -96 48 -70 62 -48C30 -44 -30 -44 -62 -48Z';
  const door = 'M-10 0L-10 -30C-10 -42 10 -42 10 -30L10 0Z';
  const win = (x) => `M${x - 8} -40L${x + 8} -40L${x + 8} -26L${x - 8} -26Z`;
  const wins = win(-31) + win(31);
  const bars = 'M-31 -40L-31 -26M-39 -33L-23 -33M31 -40L31 -26M23 -33L39 -33';
  const chimney = 'M26 -84L26 -102L36 -102L36 -76';
  const smoke = 'M31 -108c-6 -6 4 -10 -2 -16c-5 -5 4 -9 1 -14';
  const thatch = 'M-40 -56l-6 -8M-20 -60l-4 -12M0 -62l0 -14M20 -60l4 -12M40 -56l6 -8M-10 -80l-2 -8M10 -80l2 -8';
  return {
    lines: [walls, roof, door, wins, chimney],
    fine: [bars, smoke, thatch, 'M5 -16l0 2', 'M-48 0L48 0'],
    washes: [
      { c: PAL.ochre, o: 0.32, d: Z(walls) },
      { c: PAL.ochre, o: 0.8, d: roof },
      { c: PAL.terracotta, o: 0.85, d: door },
      { c: lit ? PAL.ochre : PAL.sky, o: 0.9, d: wins },
      { c: PAL.terracotta, o: 0.75, d: 'M26 -84L26 -102L36 -102L36 -76Z' },
    ],
    fills: [dot(5, -15, 1.4)],
  };
}

/** A small four-point sparkle (centre x, y, size s), as path data. */
export const sparkle = (x, y, s) =>
  `M${f(x)} ${f(y - s)}Q${f(x + s * 0.18)} ${f(y - s * 0.18)} ${f(x + s)} ${f(y)}Q${f(x + s * 0.18)} ${f(y + s * 0.18)} ${f(x)} ${f(y + s)}Q${f(x - s * 0.18)} ${f(y + s * 0.18)} ${f(x - s)} ${f(y)}Q${f(x - s * 0.18)} ${f(y - s * 0.18)} ${f(x)} ${f(y - s)}Z`;

/** Golden sparkles at [x, y, size] points: ink outline and an ochre wash. */
export function sparkles(list, c = PAL.ochre) {
  const d = list.map(([x, y, s]) => sparkle(x, y, s)).join('');
  return { fine: [d], washes: [{ c, o: 0.95, d }] };
}

/** Falling snowflakes: little paper dots with an ink ring, at [x, y, r] points. */
export function snowflakes(list) {
  const d = list.map(([x, y, r]) => dot(x, y, r)).join('');
  return { once: [d], whites: [d] };
}

/** Snow-White's little scissors, the finger loops at (0,0) and the blades pointing left, open. */
export function scissors() {
  const loops = oval(2, -3, 3.4, 2.6) + oval(2, 3, 3.4, 2.6);
  const blades = 'M-1 -2L-18 -6L-17 -4L-1 0ZM-1 2L-18 6L-17 4L-1 0Z';
  return { lines: [loops, blades], washes: [{ c: PAL.slate, o: 0.6, d: blades }, { c: PAL.red, o: 0.85, d: loops }] };
}
