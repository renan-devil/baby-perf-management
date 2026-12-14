import { PAL, transformPath } from '../lib.mjs';
import { at, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { cCap, cEye, cHead } from '../peacock-and-crane/1.mjs';

// The Wolf and the Crane: the grey wolf (the same wolf as in The Wolf and the Dog and The Wolf in
// Sheep's Clothing, here sitting down with a bone stuck in his throat) and the tall white crane (the
// crane of The Peacock and the Crane, in white), shared by the two pictures. Each is drawn once here
// and placed in each picture with a transform (place). The build only draws files named <n>.mjs, so
// this file is not a picture. Both face right with their feet at y = 0; flip with scale(-1 1).

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// The wolf's head, in the coordinates of The Wolf and the Dog (neck at 46,-86, eye at 64,-94, snout
// tip at about 94,-83), with the same ears, nose and eye, but his jaw dropped wide open.
const wUpper =
  'M44 -96C48 -106 58 -108 66 -102C72 -98 76 -94 80 -91L92 -86C95 -84 94 -81 91 -80.5L70 -83.5C64 -84.5 60 -85 57 -85C52 -84 47 -82 44 -82C41 -86 41 -92 44 -96Z';
const wEars = ['M47 -100L45 -120L57 -104Z', 'M56 -104L61 -122L67 -101Z'];
const wInner = 'M48.5 -103L47.5 -114L53 -105ZM58.5 -105L61 -115L64 -103Z';
const W_EYE = [64, -94];
const wNose = oval(92, -83, 3.2, 2.8);
// the lower jaw, drawn closed and turned open about the hinge of his mouth
const HINGE = [56, -84];
const JAW_OPEN = 42;
const jawT = `rotate(${JAW_OPEN} ${HINGE[0]} ${HINGE[1]})`;
const wJaw = transformPath('M55 -84L86 -80.5C89 -80 89 -77 86 -76.5L70 -75C62 -74 54 -76 48 -80Z', jawT);
const wTongue = transformPath('M60 -82C68 -83 76 -83 82 -81C78 -78 70 -78 62 -79Z', jawT);
// little blunt teeth: two on the upper jaw, two on the lower one
const wTopTeeth = 'M80 -82.2L81.5 -77.5L84 -81.6ZM86.5 -81.3L87.6 -77.6L89.4 -80.9Z';
const wLowTeeth = transformPath('M79 -80.6L80.5 -85L82.5 -80.4ZM84.5 -80.2L85.6 -83.8L87.2 -80.1Z', jawT);
// the dark inside of his open mouth, between the two jaws
const tipLow = at(87, -78, jawT);
const wMouth = `M58 -84L88 -81.5L${tipLow[0] + 1} ${tipLow[1] - 3}Z`;
const wCheek = 'M50 -82l-4 3M53 -79l-3 4';
// his throat, under the jaw's hinge, where the bone is stuck
export const W_THROAT = [50, -74];
/** The middle of his open mouth, between the tips of his jaws. */
export const W_MOUTH_GAP = [(90 + tipLow[0]) / 2, (-81 + tipLow[1]) / 2];
/** Deep inside his open mouth, near the back of his throat. */
export const W_MOUTH_IN = [64, -81];

function wolfHead({ mood = 'ack' } = {}) {
  const [ex, ey] = W_EYE;
  const er = 4.4;
  // mood: 'ack' (eye wide with worry under a high brow) or 'aah' (eye squeezed shut, saying aaah)
  const shut = mood === 'aah';
  const fine = [wInner, wCheek];
  if (shut) fine.push(`M${ex - 5} ${ey + 1}Q${ex} ${ey - 4} ${ex + 5} ${ey + 1}M${ex - 6} ${ey - 3}l-3 -2M${ex + 6} ${ey - 3}l3 -2`, 'M57 -102C61 -105 66 -105 70 -102');
  else fine.push(dot(ex, ey, er), 'M56 -101C60 -106 66 -108 71 -106');
  return {
    lines: [wJaw, wUpper, ...wEars],
    fine,
    washes: [
      { c: PAL.red, o: 0.7, d: wMouth },
      { c: PAL.ink, o: 0.35, d: wMouth },
      { c: PAL.slate, o: 0.62, d: `${wJaw}${wUpper}${wEars.join('')}` },
      { c: PAL.rose, o: 0.9, d: wTongue },
      { c: PAL.rose, o: 0.55, d: wInner },
    ],
    whites: [...(shut ? [] : [dot(ex, ey, er)]), wTopTeeth, wLowTeeth],
    fills: [wNose, ...(shut ? [] : [dot(ex + 1.2, ey - 0.4, 1.9)])],
    glints: [...(shut ? [] : [dot(ex + 0.6, ey - 1.2, 0.6)]), dot(91, -84.4, 0.8)],
  };
}

// ---------------------------------------------------------------------------------------------
// The wolf sitting on his haunches, side-on and facing right (between his feet at 0,0), about 170
// tall: the lean grey body of the other wolf stories, a big round haunch, his bushy tail lying on the
// ground behind him, and his big head tipped up with the jaw wide open. paw: 'throat' (one front paw
// held up to his throat) or 'down'. The head sits on the neck at W_NECK, scaled up as in The Wolf in
// Sheep's Clothing so his face reads when small.
export const W_NECK = [14, -120];
const HEAD_SCALE = 1.6;
export const wolfHeadT = (tilt = -16) =>
  `translate(${W_NECK[0]} ${W_NECK[1]}) rotate(${tilt}) scale(${HEAD_SCALE}) translate(-46 86)`;

const sBack = 'M6 -128C-2 -110 -16 -94 -34 -82C-54 -70 -66 -48 -62 -24C-60 -10 -50 -2 -36 -2';
const sChest = 'M30 -116C34 -100 32 -84 26 -70';
const sBodyWash =
  'M6 -128C-2 -110 -16 -94 -34 -82C-54 -70 -66 -48 -62 -24C-60 -10 -50 -2 -36 -2L14 -2L18 -44C24 -56 28 -66 28 -76C32 -90 34 -104 30 -118Z';
const sHaunch = 'M-50 -46C-40 -66 -12 -64 -6 -40C-4 -26 -10 -14 -18 -8';
const sRibs = 'M-6 -96C-10 -88 -10 -80 -6 -72M2 -102C-2 -94 -2 -84 2 -76';
const sFur = 'M28 -98l4 2M26 -88l4 2M-58 -60l-4 -2M-62 -40l-4 0';
const sHind = limb([[-34, -8, 12], [-12, -6, 10], [4, -4, 8]]);
const sFarLeg = limb([[16, -72, 11], [18, -40, 8], [20, -8, 7], [27, -2, 7]]);
const sTail = limb([[-58, -18, 10], [-76, -12, 15], [-98, -9, 15], [-116, -13, 6]]);
const sTailTip = 'M-104 -16C-110 -18 -114 -16 -118 -13C-114 -8 -108 -5 -102 -6Z';
const sTailFur = 'M-80 -18l-3 -4M-94 -16l-3 -4M-88 -3l-2 3';
const sPaws = 'M24 -1l3 1M0 -3l3 1';

export function wolf({ mood = 'ack', tilt = -16, paw = 'throat' } = {}) {
  const ht = wolfHeadT(tilt);
  const throat = at(W_THROAT[0], W_THROAT[1], ht);
  const near =
    paw === 'throat'
      ? limb([[22, -74, 12], [44, -66, 9], [throat[0] + 12, throat[1] + 16, 8], [throat[0] + 3, throat[1] + 2, 9]])
      : limb([[24, -72, 12], [26, -40, 8.5], [28, -8, 7.5], [35, -2, 7.5]]);
  // the paw's little toes, pressed to his throat
  const toes =
    paw === 'throat'
      ? `M${throat[0] - 1} ${throat[1] + 2}l-4 -1M${throat[0] - 1} ${throat[1] + 6}l-4 0`
      : 'M33 -1l3 1';
  const body = {
    lines: [sTail, sFarLeg, sBack, sChest, sHind, sHaunch, near],
    fine: [sRibs, sFur, sTailFur, sPaws, toes],
    washes: [
      { c: PAL.slate, o: 0.6, d: `${sTail}Z` },
      { c: PAL.grey, o: 0.6, d: sTailTip },
      { c: PAL.slate, o: 0.5, d: `${sFarLeg}Z` },
      { c: PAL.slate, o: 0.6, d: `${sBodyWash}${sHind}Z` },
      { c: PAL.grey, o: 0.5, d: 'M28 -112C32 -100 30 -86 24 -74C18 -84 18 -100 22 -114Z' },
      { c: PAL.slate, o: 0.55, d: `${near}Z` },
    ],
  };
  return merge(body, place(wolfHead({ mood }), ht));
}

// ---------------------------------------------------------------------------------------------
// The crane: tall and thin on long legs, as in The Peacock and the Crane (the same head, red cap and
// body), but snowy white with a black bustle of tail feathers, and an extra-long beak. The head is
// drawn around its own centre (0, 0), the beak pointing right with its tip at (BEAK_LEN, 3).
export const BEAK_LEN = 46;
const cBeak = `M9 -3L${BEAK_LEN} 3L9 5`;

export function craneHead(t) {
  return place(
    {
      lines: [cHead, cBeak],
      fine: ['M-8 4q6 3 14 2'],
      washes: [
        { c: PAL.sky, o: 0.22, d: cHead },
        { c: PAL.ochre, o: 0.75, d: `${cBeak}Z` },
        { c: PAL.red, o: 0.9, d: cCap },
      ],
      whites: [cEye],
      fills: [dot(2.4, -1, 1.3)],
      glints: [dot(2.8, -1.6, 0.5)],
    },
    t,
  );
}

const cBody = 'M32 -116C34 -104 26 -92 8 -88C-10 -85 -30 -90 -38 -102C-42 -110 -34 -124 -14 -128C2 -131 18 -128 28 -122';
const cWing = 'M-30 -108C-14 -118 10 -118 26 -108';
const cBustle =
  'M-34 -98C-48 -94 -58 -84 -58 -70C-52 -78 -48 -82 -42 -84C-46 -76 -46 -68 -42 -60C-36 -70 -32 -80 -26 -86C-28 -78 -28 -72 -24 -66C-18 -76 -16 -84 -14 -88';
const cLegs = 'M-6 -88L-8 -50L-6 0M8 -88L10 -50L13 0';
const cKnees = 'M-11 -50l6 0M7 -50l6 0';
const cToes = 'M-17 1L-6 0L4 2M3 1L13 0L24 1';
const cFeathers = 'M-20 -104l6 4M-8 -106l6 4M4 -106l6 4';
/** Where her neck leaves her body. */
export const C_NECK_ROOT = [26, -118];
const C_HEAD = [34, -190];
const UPRIGHT_NECK = [[26, -118, 12], [34, -138, 8], [28, -158, 7], [30, -178, 7], [33, -186, 7]];

/**
 * The crane. lean: how far her body tips forward (degrees, about her hips at 0,-88). neck: the
 * neck's centreline [x, y, width] in her own coordinates (upright by default). head: the head's
 * transform (by default upright on top of the neck). legs bend a little at the knee when she leans.
 */
export function crane({ lean = 0, neck = UPRIGHT_NECK, head = `translate(${C_HEAD[0]} ${C_HEAD[1]})` } = {}) {
  const bt = `rotate(${lean} 0 -88)`;
  const B = (d) => transformPath(d, bt);
  const neckD = limb(neck);
  return merge(
    {
      lines: [B(cBody), neckD, cLegs, B(cBustle)],
      fine: [B(cWing), cKnees, cToes, B(cFeathers), ...(neck === UPRIGHT_NECK ? ['M24 -140l5 2M24 -160l5 2'] : [])],
      washes: [
        { c: PAL.sky, o: 0.2, d: `${B(cBody)}Z${neckD}Z` },
        { c: PAL.grey, o: 0.45, d: B('M-36 -100C-26 -90 -8 -86 8 -88C22 -90 30 -98 32 -108C20 -98 4 -96 -12 -97C-24 -98 -32 -100 -36 -100Z') },
        { c: PAL.ink, o: 0.8, d: `${B(cBustle)}Z` },
        { c: PAL.terracotta, o: 0.55, d: `${limb([[-6, -88, 3.5], [-8, -50, 3.5], [-6, 0, 3.5]])}Z${limb([[8, -88, 3.5], [10, -50, 3.5], [13, 0, 3.5]])}Z` },
      ],
    },
    craneHead(head),
  );
}

/** Where her body's neck root lands when she leans. */
export const craneNeckRoot = (lean = 0) => at(C_NECK_ROOT[0], C_NECK_ROOT[1], `rotate(${lean} 0 -88)`);

// ---------------------------------------------------------------------------------------------
/** A little white bone (centre at 0,0, about 22 long, lying along x). */
export function bone() {
  const d =
    'M-8 -2L8 -2C9 -6 14 -6 14 -3C17 -3 17 2 14 2C14 5 9 5 8 2L-8 2C-9 5 -14 5 -14 2C-17 2 -17 -3 -14 -3C-14 -6 -9 -6 -8 -2Z';
  return { lines: [d], fine: [], washes: [{ c: PAL.ochre, o: 0.18, d }], whites: [d], fills: [], glints: [] };
}
