import { PAL, transformPath } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Star Money: the little girl (red pointed hood, slate coat with an ochre patch, ochre scarf, two
// golden plaits), her loaf, and the shivering little boy, shared by the two pictures. Each is drawn
// once here and placed in each picture with a transform (place). The build only draws files named
// <n>.mjs, so this file is not a picture. Standing characters have their feet at y = 0.

export { compose, place, merge, at, dot, oval, limb } from '../stone-soup/characters.mjs';

/** An arm along pts with a round rosy hand at its end; sleeve is its colour. */
function arm(pts, sleeve, o = 0.6, hand = 4.2) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return { lines: [d], fine: [h], washes: [{ c: sleeve, o, d: `${d}Z` }, { c: PAL.rose, o: 0.6, d: h }] };
}

/** Eyes and mouth (face centre at 0,0). mood: 'happy', 'kind' (eyes closed in a soft smile), 'cold' (wobbly mouth). */
function face(mood, ex = 4.5, my = 6, dx = 0) {
  const fine = [];
  const fills = [];
  const glints = [];
  if (mood === 'kind') {
    fine.push(`M${-ex - 3} 0q3 -3 6 0M${ex - 3} 0q3 -3 6 0`, `M-4.5 ${my - 0.5}q4.5 4.5 9 0`);
  } else {
    fills.push(dot(-ex + dx, 0, 1.8), dot(ex + dx, 0, 1.8));
    glints.push(dot(-ex + dx - 0.5, -0.6, 0.55), dot(ex + dx - 0.5, -0.6, 0.55));
    if (mood === 'cold') fine.push(`M-3.5 ${my + 1}q1.2 -2 2.4 0q1.2 2 2.4 0q1.2 -2 2.4 0`, `M${-ex - 3} -5q3 -2.4 6 -0.6M${ex - 3} -5.6q3 -1.8 6 0.6`);
    else fine.push(`M-4.5 ${my - 0.5}q4.5 4.5 9 0`);
  }
  return { fine, fills, glints };
}

// ---------------------------------------------------------------------------------------------
// The red pointed hood (centre of the face it frames at 0,0; its tip flops back to the left).
export const HOOD = 'M-15 13C-23 3 -23 -12 -13 -19C-15 -24 -19 -27 -24 -27C-16 -31 -8 -27 -3 -23C8 -24 19 -14 19 0C19 6 18 10 15 13C8 16 -8 16 -15 13Z';
const hoodRim = 'M-13 9C-17 0 -16 -11 -6 -15M13 9C16 1 15 -10 6 -15';
export const hood = () => ({
  lines: [HOOD],
  fine: [hoodRim],
  washes: [{ c: PAL.red, o: 0.82, d: `${HOOD}${oval(0, 0.5, 11.5, 12)}`, rule: 'evenodd' }],
});

// The girl's head (centre of the face at 0,0): golden hair parted in the middle, two plaits, rosy cheeks.
const gFace = oval(0, 0, 11.5, 12);
const gHair = 'M-12 -1C-13 -11 -7 -15 0 -15C7 -15 13 -11 12 -1C10 -6 5 -8 1 -11C0 -8 -6 -5 -12 -1Z';
const gFringe = 'M-10.5 -4C-9.5 -11 -4 -13 0 -12.5C5 -13 10 -10 10.5 -4C8 -7 5 -6 3 -8.5C1 -6 -3 -6 -4 -8.5C-6 -6 -9 -6 -10.5 -4Z';
const gPlaits = 'M-11 6C-15 11 -16 18 -14 25M-8 9C-10 14 -10 20 -9 25M11 6C15 11 16 18 14 25M8 9C10 14 10 20 9 25';
const gPlaitFill = 'M-11 6C-15 11 -16 18 -14 25L-9 25C-10 20 -10 14 -8 9ZM11 6C15 11 16 18 14 25L9 25C10 20 10 14 8 9Z';
const gPlaitMarks = 'M-14 13l4 2M-14.5 18l4.5 2M10 13l4 -2M10 18l4.5 -2';
const gBows = 'M-11.5 25L-16 29L-15 23ZM-11.5 25L-7 29L-8 23ZM11.5 25L16 29L15 23ZM11.5 25L7 29L8 23Z';

export function girlHead({ mood = 'happy', withHood = true, dx = 0 } = {}) {
  const m = face(mood, 4.5, 6, dx);
  return merge(
    {
      lines: [gFace],
      fine: withHood ? [gFringe] : [gHair, gPlaits, gPlaitMarks, gBows],
      washes: [
        { c: PAL.ochre, o: 0.75, d: withHood ? gFringe : gPlaitFill + gHair },
        { c: PAL.rose, o: 0.3, d: gFace },
        ...(withHood ? [] : [{ c: PAL.sky, o: 0.8, d: gBows }]),
        { c: PAL.rose, o: 0.7, d: dot(-6.5, 5, 2.3) + dot(6.5, 5, 2.3) },
      ],
    },
    m,
    withHood ? hood() : {},
  );
}

// ---------------------------------------------------------------------------------------------
// The girl (feet at 0,0), about 118 tall. Head at (0, -92). coat: her slate coat with its ochre
// patch (false: just her thin rose dress). arms: two limb centrelines from the shoulders.
export const G_HEAD = [0, -92];
export const G_ARMS = {
  // the right hand holds the loaf at (26, -50), the left swings back
  loaf: [
    [[-15, -70, 7], [-22, -58, 6.5], [-26, -48, 6.5]],
    [[15, -70, 7], [22, -60, 6.5], [26, -50, 6.5]],
  ],
};
const dress = 'M-10 -80C-17 -72 -22 -50 -26 -20C-10 -16 10 -16 26 -20C22 -50 17 -72 10 -80';
const dressFill = `${dress}C4 -82 -4 -82 -10 -80Z`;
const coat = 'M-11 -80C-19 -72 -25 -50 -28 -26C-12 -22 12 -22 28 -26C25 -50 19 -72 11 -80';
const coatFill = `${coat}C4 -82 -4 -82 -11 -80Z`;
const coatFront = 'M0 -77L1 -25';
const buttons = [dot(-3, -64, 1.4), dot(-3, -52, 1.4), dot(-3, -40, 1.4)];
export const PATCH = 'M8 -46L18 -47L19 -37L9 -36Z';
const patchStitch = 'M9 -44l2 0M17 -45l0 2M10 -38l2 0M17 -38l0 -2';
const scarf = 'M-11 -79C-6 -75 6 -75 11 -79C10 -84 -10 -84 -11 -79Z';
const scarfTail = 'M4 -77L8 -60L13 -61L10 -77';
const G_LEGS = {
  stand: { legs: 'M-7 -24L-7 -4M7 -24L7 -4', shoes: [oval(-9, -2.5, 5.5, 3.2), oval(9, -2.5, 5.5, 3.2)] },
  walk: { legs: 'M-6 -24L-13 -5M6 -24L11 -4', shoes: [oval(-15, -3, 5.5, 3.2), oval(13, -2.5, 5.5, 3.2)] },
};

export function girl({ mood = 'happy', tilt = 0, arms = G_ARMS.loaf, legs = 'stand', withCoat = true, withHood = true } = {}) {
  const L = G_LEGS[legs];
  const sleeve = withCoat ? PAL.slate : PAL.rose;
  return merge(
    {
      lines: [withCoat ? coat : dress, L.legs, ...L.shoes],
      fine: [scarf, scarfTail, ...(withCoat ? [coatFront, PATCH, patchStitch] : ['M-6 -60C-9 -46 -11 -34 -13 -22M6 -60C9 -46 11 -34 13 -22'])],
      washes: [
        withCoat ? { c: PAL.slate, o: 0.62, d: coatFill } : { c: PAL.rose, o: 0.55, d: dressFill },
        ...(withCoat ? [{ c: PAL.ochre, o: 0.8, d: PATCH }] : []),
        { c: PAL.ochre, o: 0.85, d: scarf + `${scarfTail}Z` },
        { c: PAL.terracotta, o: 0.75, d: L.shoes.join('') },
      ],
      fills: withCoat ? buttons : [],
    },
    ...arms.map((a) => arm(a, sleeve, withCoat ? 0.62 : 0.5)),
    place(girlHead({ mood, withHood }), `translate(${G_HEAD[0]} ${G_HEAD[1]}) rotate(${tilt})`),
  );
}

/** The little round loaf (centre at 0,0), with three cuts on top. */
export function loaf() {
  const d = 'M-13 3C-14 -6 -6 -11 0 -11C7 -11 14 -6 13 3C8 6 -8 6 -13 3Z';
  return {
    lines: [d],
    fine: ['M-6 -7l3 5M0 -8l3 5M6 -7l3 5'],
    washes: [
      { c: PAL.ochre, o: 0.85, d },
      { c: PAL.terracotta, o: 0.45, d: 'M-13 3C-14 -6 -6 -11 0 -11C-4 -6 -6 -2 -4 4C-8 5 -11 4 -13 3Z' },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The little boy (feet at 0,0), about 86 tall, head at (0, -70): tousled dark hair, a thin grey
// tunic, bare legs and feet. coat: the girl's coat wrapped round him (too big, down to his ankles).
export const B_HEAD = [0, -70];
const bFace = oval(0, 0, 10, 10.5);
const bHair = 'M-10.5 -2C-12 -10 -6 -14 0 -13.5C6 -14 12 -10 10.5 -2C8 -6 7 -4 5 -7C3 -4 -1 -5 -2 -8C-4 -5 -7 -5 -10.5 -2Z';
const tunic = 'M-8 -59C-14 -50 -16 -36 -17 -22C-6 -19 6 -19 17 -22C16 -36 14 -50 8 -59';
const tunicFill = `${tunic}C3 -61 -3 -61 -8 -59Z`;
const bLegs = 'M-5 -21L-5 -5M5 -21L5 -5';
const bFeet = [oval(-7, -3, 4.5, 2.6), oval(7, -3, 4.5, 2.6)];
// his coat: the girl's, wrapped round him, collar up, the patch on its side
const bCoat = 'M-10 -60C-20 -52 -24 -30 -24 -10C-10 -7 10 -7 24 -10C24 -30 20 -52 10 -60';
const bCoatFill = `${bCoat}C4 -63 -4 -63 -10 -60Z`;
const bCoatEdge = 'M-2 -58C2 -44 4 -26 2 -9';

export function boyHead({ mood = 'cold', withHood = false } = {}) {
  return merge(
    {
      lines: [bFace],
      fine: [withHood ? 'M-6 -9C-3 -7 2 -7 5 -9' : bHair],
      washes: [
        { c: PAL.rose, o: 0.32, d: bFace },
        ...(withHood ? [] : [{ c: PAL.ink, o: 0.5, d: bHair }]),
        { c: PAL.rose, o: 0.8, d: dot(-6, 4.5, 2.2) + dot(6, 4.5, 2.2) + dot(0, 2.5, 1.6) },
      ],
    },
    face(mood, 4, 6),
    withHood ? place(hood(), 'scale(0.88)') : {},
  );
}

export function boy({ mood = 'cold', withHood = false, withCoat = false, tilt = 0 } = {}) {
  return merge(
    {
      lines: [withCoat ? bCoat : tunic, bLegs, ...bFeet],
      fine: withCoat ? [bCoatEdge, transformPath(PATCH, 'translate(-2 6) scale(0.9)')] : [],
      washes: [
        withCoat ? { c: PAL.slate, o: 0.62, d: bCoatFill } : { c: PAL.grey, o: 0.5, d: tunicFill },
        ...(withCoat ? [{ c: PAL.ochre, o: 0.8, d: transformPath(PATCH, 'translate(-2 6) scale(0.9)') }] : []),
        { c: PAL.rose, o: 0.55, d: bFeet.join('') },
      ],
    },
    place(boyHead({ mood, withHood }), `translate(${B_HEAD[0]} ${B_HEAD[1]}) rotate(${tilt})`),
  );
}

/** Little shiver marks either side of a standing figure (centre x = 0, at height y). */
export const shivers = (w = 30, y = -50) =>
  [-1, 1]
    .map((s) => `M${s * w} ${y}q${s * 3} 3 0 6q${s * -3} 3 0 6M${s * (w + 6)} ${y + 4}q${s * 3} 3 0 6q${s * -3} 3 0 6`)
    .join('');
