import { PAL, transformPath } from '../lib.mjs';
import { arm, face, flower } from '../rapunzel/characters.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Shepherdess and the Chimney-Sweep: the little china shepherdess, the little china
// chimney-sweep, the big old china grandfather who nods, carved Old Goat-Legs and his tall carved
// cupboard, shared by the five pictures. Each is drawn once here and placed in each picture with a
// transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Figures have the bottom of their round china base (or their feet) at y = 0 and look at us.

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';
export { moon, star } from '../rapunzel/characters.mjs';

/** A little round china base, rx wide, under a figurine (its bottom at y = 0). */
export function base(rx = 22) {
  const d = `M${-rx} -8C${-rx} -15 ${rx} -15 ${rx} -8L${rx} -3C${rx} 3 ${-rx} 3 ${-rx} -3Z`;
  const top = `M${-rx} -8C${-rx} -2 ${rx} -2 ${rx} -8`;
  return {
    lines: [d],
    fine: [top],
    washes: [
      { c: PAL.sky, o: 0.3, d },
      { c: PAL.grey, o: 0.35, d: `M${-rx} -8C${-rx} -2 ${rx} -2 ${rx} -8L${rx} -3C${rx} 3 ${-rx} 3 ${-rx} -3Z` },
    ],
  };
}

/** A shiny china highlight: a little paper-coloured streak. */
const shine = (x, y, h) => `M${f(x - 1)} ${f(y)}C${f(x - 2)} ${f(y + h * 0.4)} ${f(x - 1)} ${f(y + h)} ${f(x + 0.6)} ${f(y + h)}C${f(x + 0.4)} ${f(y + h * 0.5)} ${f(x + 0.6)} ${f(y + h * 0.2)} ${f(x + 1)} ${f(y)}Z`;

// ---------------------------------------------------------------------------------------------
// The shepherdess (the bottom of her base at 0,0), about 120 tall: golden hair under a little straw
// hat with a pink ribbon, a pink bodice and a wide pink skirt, a red rose at her waist, golden shoes
// peeping under the hem, and her little golden crook held in her hand on our left.
const hSkirt = 'M-9 -62C-16 -50 -27 -32 -30 -19C-20 -14 20 -14 30 -19C27 -32 16 -50 9 -62Z';
const hHem = 'M-30 -19C-26 -16 -22 -20 -18 -17C-14 -15 -10 -19 -6 -16C-2 -15 2 -19 6 -16C10 -15 14 -19 18 -17C22 -15 26 -19 30 -19';
const hFolds = 'M-5 -58C-9 -46 -12 -34 -15 -22M5 -58C9 -46 12 -34 15 -22';
const hBodice = 'M-8 -84C-9 -76 -9 -68 -9 -62L9 -62C9 -68 9 -76 8 -84C3 -86 -3 -86 -8 -84Z';
const hLace = 'M-8 -84C-4 -80 4 -80 8 -84';
const hShoes = oval(-7, -14, 5.5, 3) + oval(7, -14, 5.5, 3);
export const H_HEAD = [0, -96];
const hFace = oval(0, -96, 9, 9.5);
const hHair = 'M-10 -97C-14 -90 -13 -84 -9 -82C-10 -88 -8 -92 -7 -97ZM10 -97C14 -90 13 -84 9 -82C10 -88 8 -92 7 -97ZM-9 -100C-6 -105 6 -105 9 -100C5 -102 -5 -102 -9 -100Z';
const hBrim = oval(0, -104, 15, 3.4);
const hCrown = 'M-7 -105C-7 -113 7 -113 7 -105Z';
const hRibbon = 'M-7 -106.5L7 -106.5L7 -104.5L-7 -104.5ZM7 -105L12 -99L10 -98L6 -104Z';
// the crook: a thin golden staff with a hook at the top
const hCrook = 'M-21 -16L-21 -106C-21 -118 -9 -118 -9 -110';
export const H_ARMS = {
  // holding hands with someone on our right (her hand at 24,-58)
  hold: [[8, -80, 6], [17, -70, 5], [24, -58, 4.6]],
  // reaching up to the right, for the sweep's hand above her
  up: [[8, -80, 6], [16, -92, 5], [22, -108, 4.6]],
  // folded in her lap
  lap: [[8, -80, 6], [12, -70, 5], [4, -63, 4.6]],
};

/** The shepherdess. arm: her right arm (on our right), from H_ARMS. withBase: her china base and her
 * crook (off when she climbs or sits). tilt: her head turns about her neck (degrees). */
export function shepherdess({ arm: armPts = H_ARMS.hold, withBase = true, crook = true, mood = 'happy', tilt = 0 } = {}) {
  const ht = `rotate(${tilt} 0 -86)`;
  const head = place(
    merge(
      {
        lines: [hFace, hBrim, hCrown],
        fine: [hHair, hRibbon],
        washes: [
          { c: PAL.rose, o: 0.25, d: hFace },
          { c: PAL.ochre, o: 0.85, d: hHair },
          { c: PAL.ochre, o: 0.7, d: hBrim + hCrown },
          { c: PAL.rose, o: 0.9, d: hRibbon },
          { c: PAL.rose, o: 0.7, d: dot(-5.8, -92, 2) + dot(5.8, -92, 2) },
        ],
      },
      place(face(mood, 3.8, 4.5), `translate(${H_HEAD[0]} ${H_HEAD[1]}) scale(0.9)`),
    ),
    ht,
  );
  const leftArm = crook ? [[-8, -80, 6], [-16, -72, 5], [-21, -62, 4.6]] : [[-8, -80, 6], [-14, -68, 5], [-15, -56, 4.6]];
  return merge(
    withBase ? base(24) : {},
    crook
      ? { lines: [hCrook], washes: [{ c: PAL.ochre, o: 0.9, d: `${limb([[-21, -16, 3], [-21, -106, 3]])}Z` }] }
      : {},
    {
      lines: [hSkirt, hBodice, hShoes],
      fine: [hHem, hFolds, hLace],
      washes: [
        { c: PAL.rose, o: 0.75, d: hSkirt },
        { c: PAL.rose, o: 0.95, d: hBodice },
        { c: PAL.red, o: 0.25, d: hBodice },
        { c: PAL.ochre, o: 1, d: hShoes },
      ],
      whites: [shine(-18, -44, 16)],
    },
    flower(-6, -63, 2.8, PAL.red),
    arm(leftArm, PAL.rose, 0.85, 3.8),
    arm(armPts, PAL.rose, 0.85, 3.8),
    head,
  );
}

// ---------------------------------------------------------------------------------------------
// The chimney-sweep (the bottom of his base at 0,0), about 125 tall: black as coal from his cap to
// his boots, with a pink, friendly face (one sooty smudge on his cheek), and his little ladder over
// his shoulder on our right.
const sJacket = 'M-12 -86C-14 -74 -15 -60 -14 -48L14 -48C15 -60 14 -74 12 -86C6 -89 -6 -89 -12 -86Z';
const sButtons = dot(0, -78, 1.3) + dot(0, -70, 1.3) + dot(0, -62, 1.3);
export const S_HEAD = [0, -98];
const sFace = oval(0, -98, 9, 9.5);
const sCap = 'M-10.5 -101C-11 -113 11 -113 10.5 -101C4 -103 -4 -103 -10.5 -101Z';
const sPeak = 'M-10.5 -101C-6 -99 4 -99 14 -101C8 -104 -4 -104 -10.5 -101Z';
const sSmudge = oval(-5.5, -94, 2.8, 1.8);
export const S_ARMS = {
  // his left arm (on our left), holding hands with someone on our left (his hand at -24,-58)
  hold: [[-12, -82, 6.5], [-18, -70, 5.5], [-24, -58, 4.6]],
  // reaching down to the left, to pull her up
  down: [[-12, -82, 6.5], [-20, -68, 5.5], [-24, -52, 4.6]],
  // round her shoulders, to our left
  hug: [[-12, -82, 6.5], [-28, -79, 5.5], [-45, -74, 4.6]],
  // his right arm (on our right), up on the ladder on his shoulder
  ladder: [[12, -82, 6.5], [21, -76, 5.5], [22, -90, 4.6]],
  // up, gripping the rung above him
  climb: [[12, -82, 6.5], [17, -98, 5.5], [15, -116, 4.6]],
  // down at his side
  side: [[12, -82, 6.5], [16, -68, 5.5], [17, -55, 4.6]],
};
export const S_LEGS = {
  stand: [
    [[-5.5, -50, 9], [-5.5, -30, 8.5], [-5.5, -15, 8]],
    [[5.5, -50, 9], [5.5, -30, 8.5], [5.5, -15, 8]],
  ],
  // climbing: his right knee lifted to the next rung
  climb: [
    [[-5.5, -50, 9], [-6, -30, 8.5], [-6, -12, 8]],
    [[5.5, -50, 9], [12, -40, 8.5], [10, -26, 8]],
  ],
};

/** A ladder from (x1,y1) to (x2,y2), w wide, with a rung every `gap`; no rungs between the heights
 * skip[0] and skip[1] (where someone climbing hides them). */
export function ladder(x1, y1, x2, y2, w = 9, gap = 11, skip = [0, 0]) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const nx = (-uy * w) / 2;
  const ny = (ux * w) / 2;
  const railA = `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}`;
  const railB = `M${f(x1 - nx)} ${f(y1 - ny)}L${f(x2 - nx)} ${f(y2 - ny)}`;
  let rungs = '';
  for (let s = gap * 0.6; s < len - 2; s += gap) {
    const cx = x1 + ux * s;
    const cy = y1 + uy * s;
    if (cy > skip[0] && cy < skip[1]) continue;
    rungs += `M${f(cx + nx)} ${f(cy + ny)}L${f(cx - nx)} ${f(cy - ny)}`;
  }
  const rail = (s) => {
    const k = s * 1.25;
    const j = s * 0.75;
    return `M${f(x1 + nx * k)} ${f(y1 + ny * k)}L${f(x2 + nx * k)} ${f(y2 + ny * k)}L${f(x2 + nx * j)} ${f(y2 + ny * j)}L${f(x1 + nx * j)} ${f(y1 + ny * j)}Z`;
  };
  return { lines: [railA, railB], fine: [rungs], washes: [{ c: PAL.terracotta, o: 0.75, d: rail(1) + rail(-1) }, { c: PAL.ochre, o: 0.4, d: rail(1) + rail(-1) }] };
}

/** The chimney-sweep. arms: [his left arm (our left), his right arm (our right)], from S_ARMS.
 * carry: the ladder on his shoulder. withBase: his china base (off when he climbs or sits). */
export function sweep({ arms = [S_ARMS.hold, S_ARMS.ladder], legs = S_LEGS.stand, carry = true, withBase = true, mood = 'happy', tilt = 0 } = {}) {
  const ht = `rotate(${tilt} 0 -88)`;
  const legsD = legs.map((p) => limb(p));
  const boots = legs.map((p) => {
    const [x, y] = p[p.length - 1];
    return oval(x + (x < 0 ? -1.5 : 1.5), y + 2.5, 6, 3.4);
  });
  const head = place(
    merge(
      {
        lines: [sFace, sCap, sPeak],
        washes: [
          { c: PAL.rose, o: 0.55, d: sFace },
          { c: PAL.rose, o: 0.7, d: dot(5.8, -94, 2.1) },
          { c: PAL.ink, o: 0.3, d: sSmudge },
          { c: PAL.ink, o: 0.9, d: sCap + sPeak },
        ],
        glints: [shine(-4, -109.5, 4)],
      },
      place(face(mood, 3.8, 4.5), `translate(${S_HEAD[0]} ${S_HEAD[1]}) scale(0.9)`),
    ),
    ht,
  );
  return merge(
    withBase ? base(22) : {},
    carry ? ladder(8, -28, 36, -150, 10, 12) : {},
    {
      lines: [...legsD, ...boots, sJacket],
      fine: ['M-14 -52L14 -52'],
      washes: [
        { c: PAL.ink, o: 0.85, d: legsD.map((d) => `${d}Z`).join('') },
        { c: PAL.ink, o: 0.9, d: boots.join('') },
        { c: PAL.ink, o: 0.85, d: sJacket },
      ],
      glints: [sButtons, shine(-8, -80, 14)],
    },
    arm(arms[0], PAL.ink, 0.85, 4),
    arm(arms[1], PAL.ink, 0.85, 4),
    head,
  );
}

// ---------------------------------------------------------------------------------------------
// The old china grandfather (the bottom of his base at 0,0), about 165 tall: a plump old porcelain
// man sitting cross-legged in a long blue robe with golden borders, his hands tucked into his wide
// sleeves, a round kind face with a little white beard, and a little round cap with a red knob. His
// head nods about his neck (G_NECK). mended: glued back together, with crack lines and a little
// metal staple holding his neck, so his head cannot nod any more.
export const G_NECK = [0, -112];
const gBody = 'M-44 -14C-54 -40 -48 -84 -28 -106C-16 -114 16 -114 28 -106C48 -84 54 -40 44 -14C24 -8 -24 -8 -44 -14Z';
const gHem = 'M-44 -14C-24 -8 24 -8 44 -14L46 -24C24 -18 -24 -18 -46 -24Z';
const gCollar = 'M-14 -110C-8 -96 8 -96 14 -110';
const gCollarBand = 'M-16 -109C-10 -92 10 -92 16 -109L11 -111C6 -100 -6 -100 -11 -111Z';
const gSleeves = 'M-34 -58C-30 -70 -14 -72 0 -66C14 -72 30 -70 34 -58C30 -48 14 -46 0 -51C-14 -46 -30 -48 -34 -58Z';
const gCuffs = 'M-4 -65C-7 -60 -7 -56 -4 -52M4 -65C7 -60 7 -56 4 -52';
const gFolds = 'M-30 -40C-28 -32 -26 -26 -22 -20M30 -40C28 -32 26 -26 22 -20M0 -48L0 -22';
const gFace = oval(0, -128, 18, 17);
const gCap = 'M-15 -138C-15 -153 15 -153 15 -138C8 -141 -8 -141 -15 -138Z';
const gCapBand = 'M-15.5 -138C-8 -141 8 -141 15.5 -138L16 -135C8 -138 -8 -138 -16 -135Z';
const gBeard = 'M-7 -116C-6 -108 -2 -103 0 -100C2 -103 6 -108 7 -116C3 -114 -3 -114 -7 -116Z';
const gBrows = 'M-11 -133C-9 -135 -5 -135 -3 -133.5M3 -133.5C5 -135 9 -135 11 -133';
const gEyes = 'M-11 -128q4 3.4 8 0M3 -128q4 3.4 8 0';
const gSmile = 'M-6 -119.5q6 4 12 0';
const gEars = 'M-18 -131C-23 -132 -23 -122 -17.5 -122M18 -131C23 -132 23 -122 17.5 -122';
// the cracks where he broke into three pieces, and the little staple across his neck
// (the body's cracks in body coordinates; the neck's crack runs round under his chin)
const gCracks = 'M-47 -36L-38 -40L-31 -33L-22 -38L-13 -32L-4 -37L5 -31L14 -37L23 -32L32 -38L40 -33L47 -37M-30 -104L-34 -94L-28 -88L-33 -80L-28 -72';
const gNeckCrack = 'M-22 -110L-15 -106L-9 -110L-2 -106L5 -110L12 -106L19 -110';
// the little metal staple across the crack, on his left of the beard
const gStaple = 'M13 -119L18 -119L18 -99L13 -99Z';
const gStapleMarks = 'M11 -119L20 -119M11 -99L20 -99';

export function grandfather({ nod = 0, mended = false } = {}) {
  const ht = `rotate(${nod} ${G_NECK[0]} ${G_NECK[1]}) translate(${G_NECK[0]} ${G_NECK[1]}) scale(1.35) translate(${-G_NECK[0]} ${-G_NECK[1]})`;
  const head = place(
    {
      lines: [gFace, gCap, gEars],
      fine: [gBrows, gEyes, gSmile, gBeard, gCapBand],
      washes: [
        { c: PAL.rose, o: 0.3, d: gFace + gEars },
        { c: PAL.rose, o: 0.65, d: dot(-11, -121, 3) + dot(11, -121, 3) },
        { c: PAL.slate, o: 0.85, d: gCap },
        { c: PAL.ochre, o: 0.95, d: gCapBand },
        { c: PAL.red, o: 0.9, d: dot(0, -153, 3.4) },
      ],
      whites: [gBeard, 'M-12 -134.5C-9 -137 -4 -137 -2 -134.5L-3 -133C-5 -134.5 -9 -134.5 -11 -132.5ZM2 -134.5C4 -137 9 -137 12 -134.5L11 -132.5C9 -134.5 5 -134.5 3 -133Z'],
      glints: [shine(-9, -149, 6)],
    },
    ht,
  );
  head.lines.push(transformPath(dot(0, -153, 3.4), ht));
  return merge(
    base(52),
    {
      lines: [gBody, gSleeves],
      fine: [gCollar, gCuffs, gFolds, gHem, gCollarBand],
      washes: [
        { c: PAL.sky, o: 0.85, d: gBody },
        { c: PAL.slate, o: 0.25, d: gBody },
        { c: PAL.ochre, o: 0.95, d: gHem + gCollarBand },
        { c: PAL.sky, o: 0.6, d: gSleeves },
        { c: PAL.slate, o: 0.3, d: gSleeves },
      ],
      whites: [shine(-34, -86, 22)],
    },
    head,
    mended
      ? {
          lines: [gCracks, gNeckCrack],
          fine: [gStaple, gStapleMarks],
          washes: [
            { c: PAL.grey, o: 1, d: gStaple },
            { c: PAL.slate, o: 0.25, d: gStaple },
          ],
          glints: [dot(15.5, -114, 0.8)],
        }
      : {},
  );
}

// ---------------------------------------------------------------------------------------------
// Old Goat-Legs (between his hooves at 0,0), about 120 tall: a little man carved in brown wood, with
// a long curly beard, two little horns, pointed ears, a big wide grin and goat's legs with hooves.
// He stands with his hands on his hips. Funny, not scary.
const oTorso = 'M-14 -72C-17 -60 -15 -48 -11 -40L11 -40C15 -48 17 -60 14 -72C8 -76 -8 -76 -14 -72Z';
const oLegL = limb([[-7, -44, 14], [-12, -31, 13], [-6, -17, 5], [-8, -4, 4]]);
const oLegR = limb([[7, -44, 14], [12, -31, 13], [6, -17, 5], [8, -4, 4]]);
const oHooves = 'M-12 -5L-2 -5L-1 0L-13 0ZM2 -5L12 -5L13 0L1 0Z';
const oFur = 'M-19 -36l-4 0M-19 -30l-4 1M-17 -24l-4 2M19 -36l4 0M19 -30l4 1M17 -24l4 2M-12 -38l-2 4M-9 -32l-2 4M12 -38l2 4M9 -32l2 4M-8 -1l0 -4M8 -1l0 -4';
export const O_HEAD = [0, -90];
const oHead = 'M-12 -100C-14 -90 -12 -82 -6 -78C-2 -76 2 -76 6 -78C12 -82 14 -90 12 -100C8 -106 -8 -106 -12 -100Z';
const oHorns = 'M-7 -103C-9 -110 -12 -114 -16 -114C-13 -110 -12 -106 -11 -101ZM7 -103C9 -110 12 -114 16 -114C13 -110 12 -106 11 -101Z';
const oEars = 'M-12 -94L-20 -98L-13 -89ZM12 -94L20 -98L13 -89Z';
const oBeard =
  'M-10 -84C-12 -72 -8 -60 -4 -52C-2 -48 0 -44 0 -42C0 -44 2 -48 4 -52C8 -60 12 -72 10 -84C6 -80 -6 -80 -10 -84Z';
const oBeardCurls = 'M-5 -76c2 3 0 6 2 9M4 -76c-2 3 0 6 -2 9M0 -70c1 4 -1 8 0 12';
const oGrin = 'M-9 -88C-6 -81 6 -81 9 -88C5 -86 -5 -86 -9 -88Z';
const oTeeth = 'M-6 -86.5L6 -86.5L5 -84.3L-5 -84.3Z';
const oBrows = 'M-9 -96q3 -3.5 6 -1.5M3 -97.5q3 -2 6 1.5';
const oArms = [
  [[-13, -70, 6], [-24, -60, 5], [-15, -48, 4.6]],
  [[13, -70, 6], [24, -60, 5], [15, -48, 4.6]],
];
const WOOD = PAL.terracotta;

export function goatLegs({ look = 0 } = {}) {
  const lx = look * 1.1;
  const armD = oArms.map((p) => limb(p));
  const hands = oArms.map((p) => dot(p[2][0], p[2][1], 4));
  const legs = `${oLegL}Z${oLegR}Z`;
  return {
    lines: [oLegL, oLegR, oHooves, oTorso, ...armD, ...hands, oEars, oHorns, oHead, oBeard],
    fine: [oFur, oBeardCurls, oBrows, oGrin, 'M-8 -66C-4 -62 4 -62 8 -66', 'M-1 -92l1 3l1.5 -0.5'],
    washes: [
      { c: WOOD, o: 0.85, d: legs },
      { c: PAL.ink, o: 0.25, d: legs },
      { c: PAL.ink, o: 0.85, d: oHooves },
      { c: WOOD, o: 0.65, d: oTorso + oBeard, rule: 'evenodd' },
      { c: WOOD, o: 0.65, d: armD.map((d) => `${d}Z`).join('') + hands.join('') },
      { c: PAL.ink, o: 0.2, d: oTorso + oBeard, rule: 'evenodd' },
      { c: WOOD, o: 0.5, d: oHead + oEars },
      { c: PAL.ochre, o: 0.35, d: oHead },
      { c: PAL.ochre, o: 0.85, d: oHorns },
      { c: PAL.ochre, o: 0.75, d: oBeard },
      { c: PAL.red, o: 0.85, d: oGrin },
      { c: PAL.rose, o: 0.7, d: dot(-8, -88, 2.4) + dot(8, -88, 2.4) },
    ],
    whites: [oTeeth, dot(-5, -92, 2.6), dot(5, -92, 2.6)],
    fills: [dot(-4.4 + lx, -92.4, 1.5), dot(4.4 + lx, -92.4, 1.5)],
    glints: [dot(-4.8 + lx, -93, 0.5), dot(4 + lx, -93, 0.5)],
  };
}

// ---------------------------------------------------------------------------------------------
// The tall carved cupboard (its bottom left corner at 0,0, w wide and h tall), dark brown with age,
// carved with roses and curly leaves: a cornice at the top, two doors with carved roses, little feet.
export function cupboard(w = 130, h = 230) {
  const body = `M6 ${-h + 14}L${w - 6} ${-h + 14}L${w - 6} -8L6 -8Z`;
  const cornice = `M-4 ${-h + 14}L${w + 4} ${-h + 14}L${w + 2} ${-h + 4}L-2 ${-h + 4}Z`;
  const crown = `M8 ${-h + 4}C${w * 0.3} ${-h - 4} ${w * 0.7} ${-h - 4} ${w - 8} ${-h + 4}`;
  const feet = `M8 -8L8 0L20 0L20 -8M${w - 20} -8L${w - 20} 0L${w - 8} 0L${w - 8} -8`;
  const mid = w / 2;
  const doors = `M16 ${-h + 26}L${mid - 4} ${-h + 26}L${mid - 4} -20L16 -20ZM${mid + 4} ${-h + 26}L${w - 16} ${-h + 26}L${w - 16} -20L${mid + 4} -20Z`;
  const knobs = dot(mid - 9, -h / 2, 2.2) + dot(mid + 9, -h / 2, 2.2);
  // a carved rose with curly leaves in the middle of each door
  const rose = (x, y) =>
    `M${x + 1} ${y}c-3 -3 -6 1 -4 4c3 4 9 1 8 -4c-1 -6 -10 -8 -13 -1c-3 7 3 13 10 12c7 -1 11 -8 9 -14M${x - 8} ${y + 10}c-8 -2 -12 4 -8 8c4 0 8 -3 8 -8M${x + 8} ${y + 10}c8 -2 12 4 8 8c-4 0 -8 -3 -8 -8`;
  const curls = (x, y) => `M${x} ${y}c-10 -2 -12 -14 -2 -16c8 -1 8 8 2 8M${x} ${y}c10 -2 12 -14 2 -16c-8 -1 -8 8 -2 8`;
  const carving =
    rose(mid / 2 + 6, -h * 0.62) + rose(mid / 2 + 6, -h * 0.3) + rose(mid + (w - mid) / 2 - 6, -h * 0.62) + rose(mid + (w - mid) / 2 - 6, -h * 0.3) + curls(mid, -h + 10);
  const grain = `M24 ${-h * 0.8}c2 20 -2 40 0 60M${w - 24} ${-h * 0.5}c-2 20 2 40 0 60`;
  return {
    lines: [body, cornice, feet, doors],
    fine: [crown, carving],
    once: [grain],
    washes: [
      { c: WOOD, o: 0.85, d: body + cornice },
      { c: PAL.ink, o: 0.35, d: body + cornice },
      { c: WOOD, o: 0.5, d: `M8 -8L8 0L20 0L20 -8ZM${w - 20} -8L${w - 20} 0L${w - 8} 0L${w - 8} -8Z` },
      { c: PAL.ink, o: 0.2, d: doors },
      { c: PAL.ochre, o: 0.9, d: knobs },
    ],
  };
}

/** Motion marks for a nodding head: little arcs either side of (x, y). */
export const nodMarks = (x, y, r = 30) =>
  `M${f(x - r)} ${f(y - 10)}c-5 6 -5 14 0 20M${f(x - r - 7)} ${f(y - 14)}c-7 9 -7 19 0 28M${f(x + r)} ${f(y - 10)}c5 6 5 14 0 20M${f(x + r + 7)} ${f(y - 14)}c7 9 7 19 0 28`;
