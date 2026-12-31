import { PAL, transformPath } from '../lib.mjs';
import { at, dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { wool } from '../wolf-in-sheeps-clothing/characters.mjs';

// The Kid and the Wolf: the little white Kid, the big grey Wolf and the flat-roofed stone farmhouse,
// shared by the two pictures. Each is drawn once here and placed in each picture with a transform
// (place). The build only draws files named <n>.mjs, so this file is not a picture. Both characters
// face right with their feet at y = 0; flip with scale(-1 1).

export { at, compose, dot, merge, place } from '../stone-soup/characters.mjs';

const Z = (list) => list.map((d) => `${d}Z`).join('');

// ---------------------------------------------------------------------------------------------
// The Kid: a little white baby goat on four thin bouncy legs, side-on and facing right (feet at
// y = 0), about 70 long and 70 tall: a round body, a big round head with a short muzzle, a floppy
// ear, two small bumpy horns, rosy cheeks, little dark hooves and a fluffy tail.
//   tilt: how far her head turns down (+) or up (-), in degrees, about her neck.
//   mood: 'cheeky' (pulling a face: eye screwed up, a wide cheeky grin) or 'bleh' (eye squeezed
//   shut, mouth wide open, her pink tongue stuck right out).
const kBody = 'M12 -54C0 -57 -14 -56 -22 -50C-28 -45 -28 -36 -22 -31C-14 -27 0 -27 12 -29C17 -30 20 -33 21 -37';
const kBodyFill = `${kBody}C20 -44 17 -50 12 -54Z`;
const kTail = wool(-26, -51, 5, 6, 6, 1.35, 0.3);
const kCurls = 'M-12 -48c2 -3 5 -3 6 0M0 -46c2 -3 5 -3 6 0M-18 -38c2 -3 5 -3 6 0M-4 -36c2 -3 5 -3 6 0';
const K_LEGS = {
  stand: [
    [[-20, -31, 7], [-21, -16, 5], [-20, -3, 5]],
    [[14, -30, 7], [16, -16, 5], [17, -3, 5]],
    [[-12, -29, 7], [-12, -15, 5], [-11, -3, 5]],
    [[6, -29, 7], [6, -15, 5], [6, -3, 5]],
  ],
};
// the head, in its own coordinates (the middle of the head at 0,0), placed at K_HEAD
const kHead = 'M-12 -4C-14 -14 -6 -20 4 -19C12 -18 16 -12 19 -6C22 -2 24 2 23 6C22 10 17 12 12 11C4 10 -4 8 -8 5C-11 3 -12 0 -12 -4Z';
const kEar = 'M-4 -11C-12 -14 -21 -12 -25 -5C-19 -3 -10 -5 -5 -7Z';
const kEarIn = 'M-6 -10C-12 -12 -18 -11 -21 -6C-16 -5 -10 -6 -6 -8Z';
const kHorns = 'M-3 -18C-5 -23 -2 -27 2 -26C2 -23 3 -21 3 -19ZM6 -19C6 -24 9 -27 12 -25C11 -22 11 -20 10 -17Z';
const kHornMarks = 'M-2 -22l3 -1M7 -22l3 0';
const kNose = 'M21 1.5l1.5 1';
const K_EYE = [6, -7];
const K_HEAD = [32, -68];
const K_NECK = [22, -48];

function kidHead(mood) {
  const [ex, ey] = K_EYE;
  const p = {
    lines: [kHead, kEar],
    fine: [kHorns, kHornMarks, kNose, 'M-9 -12c1 -3 3 -4 5 -4'],
    washes: [
      { c: PAL.grey, o: 0.2, d: kHead + kEar },
      { c: PAL.rose, o: 0.7, d: kEarIn },
      { c: PAL.ochre, o: 0.75, d: kHorns },
      { c: PAL.grey, o: 0.5, d: kHorns },
      { c: PAL.rose, o: 0.55, d: dot(10, 3, 3.4) },
    ],
    fills: [],
    glints: [],
  };
  if (mood === 'cheeky') {
    // eye screwed up into a cheeky squint, brow down, a wide grin with the tip of her tongue
    p.fine.push(`M${ex - 4} ${ey - 3}L${ex + 3} ${ey}L${ex - 4} ${ey + 3}`);
    const grin = 'M23 4C21 12 12 13 7 6C12 7 18 6 23 4Z';
    const tip = 'M17 9C17 14 21 15 23 11C21 9.5 19 9 17 9Z';
    p.fine.push(grin, 'M8 7l-2 -2');
    p.washes.push({ c: PAL.red, o: 0.8, d: grin }, { c: PAL.rose, o: 0.9, d: tip });
    p.fine.push(tip);
  } else {
    // 'bleh': eye squeezed tight shut, mouth wide open and a long pink tongue sticking out
    p.fine.push(`M${ex - 4} ${ey + 1}Q${ex} ${ey - 3} ${ex + 4} ${ey + 1}`, `M${ex - 5} ${ey - 2}l-3 -2M${ex - 3} ${ey - 4}l-1 -3M${ex + 5} ${ey - 2}l2 -3`);
    const mouth = 'M23 5C22 12 14 15 9 9C14 9 19 8 23 5Z';
    const tongue = 'M14 11C16 17 21 22 26 22C29 21 28 17 25 13C22 11 18 10 14 11Z';
    p.lines.push(tongue);
    p.fine.push(mouth, 'M19 13C21 16 23 18 25 19');
    p.washes.push({ c: PAL.red, o: 0.85, d: mouth }, { c: PAL.ink, o: 0.3, d: mouth }, { c: PAL.rose, o: 0.95, d: tongue }, { c: PAL.red, o: 0.25, d: tongue });
  }
  return p;
}

/** Where a point of the Kid's head (in head coordinates) lands on the Kid. */
const K_HEAD_SCALE = 1.35;
export const kidHeadT = (tilt = 0) => `rotate(${tilt} ${K_NECK[0]} ${K_NECK[1]}) translate(${K_HEAD[0]} ${K_HEAD[1]}) scale(${K_HEAD_SCALE})`;
/** The tip of her muzzle (her mouth), in head coordinates. */
export const K_MOUTH = [24, 8];

export function kid({ mood = 'cheeky', tilt = 0 } = {}) {
  const ht = kidHeadT(tilt);
  const legs = K_LEGS.stand.map((p) => limb(p));
  const hooves = K_LEGS.stand.map((p) => {
    const [x, y] = p[p.length - 1];
    return `M${x - 3} ${y - 1}L${x + 3} ${y - 1}L${x + 3.5} ${y + 3}L${x - 3.5} ${y + 3}Z`;
  });
  // the neck: from her chest and the back of her neck up to the head
  const [jx, jy] = at(8, 9, ht);
  const [bx, by] = at(-10, 2, ht);
  const neckFront = `M21 -37C24 -42 ${jx - 4} ${jy + 2} ${jx} ${jy}`;
  const neckBack = `M12 -54C14 -55 ${bx - 2} ${by + 3} ${bx} ${by}`;
  const neckFill = `M21 -37C24 -42 ${jx - 4} ${jy + 2} ${jx} ${jy}L${bx} ${by}C${bx - 2} ${by + 3} 14 -55 12 -54Z`;
  const body = {
    lines: [legs[0], legs[1], kBody, kTail, legs[2], legs[3], neckFront, neckBack],
    fine: [kCurls, 'M-16 -30c4 2 10 2 14 1'],
    washes: [
      { c: PAL.grey, o: 0.45, d: Z([legs[0], legs[1]]) },
      { c: PAL.grey, o: 0.18, d: kBodyFill + kTail + Z([legs[2], legs[3]]) + neckFill },
      { c: PAL.slate, o: 0.25, d: 'M-22 -31C-14 -27 0 -27 12 -29C17 -30 20 -33 21 -37C14 -34 0 -33 -12 -34C-18 -35 -22 -36 -24 -38Z' },
      { c: PAL.ink, o: 0.85, d: hooves.join('') },
    ],
  };
  return merge(body, place(kidHead(mood), ht));
}

// ---------------------------------------------------------------------------------------------
// The Wolf: the lean grey wolf of The Wolf and the Dog and The Wolf and the Crane (the same body,
// head, ears and eye), side-on and facing right with his feet at y = 0.
//   wolf(): standing, about 160 long, his big head (W_SCALE) turned right down to sniff the ground,
//   eye shut, with little sniff marks at his nose.
//   wolfSitting(): sitting on his haunches, about 170 tall, his head tipped up (tilt), ears relaxed
//   back, a slow sleepy smile under a half-shut eye.

// the head (in the coordinates of The Wolf and the Dog: neck at 50,-82, eye at 64,-94, nose 92,-83)
const wHead = 'M44 -96C48 -106 58 -108 66 -102C72 -98 76 -94 80 -91L92 -86C95 -84 94 -80 90 -79L72 -77C62 -74 50 -76 44 -82C41 -86 41 -92 44 -96Z';
const wEars = ['M47 -100L45 -120L57 -104Z', 'M56 -104L61 -122L67 -101Z'];
const wInner = 'M48.5 -103L47.5 -114L53 -105ZM58.5 -105L61 -115L64 -103Z';
// ears relaxed: both turned back and down a little about their roots
const EAR_REST = ['rotate(-34 52 -102)', 'rotate(-34 61 -103)'];
const wEarsRest = wEars.map((d, i) => transformPath(d, EAR_REST[i]));
const wInnerRest = transformPath('M48.5 -103L47.5 -114L53 -105Z', EAR_REST[0]) + transformPath('M58.5 -105L61 -115L64 -103Z', EAR_REST[1]);
const W_EYE = [64, -94];
const wNose = oval(92, -83, 3.2, 2.8);
const wCheek = 'M52 -80l-4 3M56 -78l-3 4';

function wolfHead(mood) {
  const [ex, ey] = W_EYE;
  const sleepy = mood === 'sleepy';
  const ears = sleepy ? wEarsRest : wEars;
  const p = {
    lines: [wHead, ...ears],
    fine: [sleepy ? wInnerRest : wInner, wCheek],
    washes: [
      { c: PAL.slate, o: 0.6, d: wHead + ears.join('') },
      { c: PAL.rose, o: 0.55, d: sleepy ? wInnerRest : wInner },
      { c: PAL.grey, o: 0.5, d: 'M90 -79L72 -77C64 -75 56 -76 50 -79C60 -80 76 -81 90 -79Z' },
    ],
    whites: [],
    fills: [wNose],
    glints: [dot(91, -84.2, 0.8)],
  };
  if (sleepy) {
    // a heavy, half-shut eyelid over a dreamy eye, and a slow smile curling up at his cheek
    const low = `M${ex - 4} ${ey - 0.5}A4 4 0 0 0 ${ex + 4} ${ey - 0.5}Z`;
    p.whites.push(low);
    p.fine.push(low, `M${ex - 5.5} ${ey - 1}Q${ex} ${ey - 3} ${ex + 5.5} ${ey - 1}`, 'M57 -101C61 -103 66 -103 70 -101');
    p.fills.push(dot(ex + 1, ey + 1.3, 1.6));
    p.fine.push('M90 -79C82 -77 72 -77 66 -79C62 -80 60 -83 60 -87', 'M57 -88q2 -1 4 1');
  } else {
    // sniffing: eye shut, nose to the ground, sniff marks in front of his nose
    p.fine.push(`M${ex - 4} ${ey}Q${ex} ${ey + 3} ${ex + 4} ${ey}`, 'M57 -100C61 -102 66 -102 70 -100', 'M90 -79C82 -78 74 -78 68 -80');
    p.fine.push('M98 -88q3 3 0 6M102 -91q6 6 0 12M106 -94q8 9 0 18');
  }
  return p;
}

// the standing body (The Wolf and the Dog)
const wBody =
  'M50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -54 -60 -50 -66C-40 -76 -14 -73 6 -73C20 -73 30 -80 42 -90';
const wLegs = [
  limb([[-46, -54, 9], [-52, -34, 6], [-50, -14, 4.5], [-48, -4, 4.5], [-42, -1, 4.5]]),
  limb([[40, -50, 7], [44, -28, 5], [46, -8, 4.5], [52, -1, 4.5]]),
];
const wNearLegs = [
  limb([[-38, -56, 11], [-32, -36, 7], [-40, -16, 5], [-38, -4, 5], [-32, -1, 5]]),
  limb([[30, -50, 8], [30, -26, 5.5], [30, -6, 5], [36, -1, 5]]),
];
const wBodyWash =
  'M-50 -66C-40 -76 -14 -73 6 -73C20 -73 30 -80 42 -90L50 -79C48 -68 44 -56 38 -46C28 -40 16 -46 4 -52C-12 -57 -30 -54 -42 -50C-52 -50 -54 -60 -50 -66Z';
const wTail = limb([[-50, -64, 7], [-62, -56, 11], [-68, -40, 10], [-66, -24, 4]]);
const wRibs = 'M8 -70C4 -64 4 -58 8 -53M16 -71C12 -65 12 -58 16 -52M24 -72C20 -66 20 -58 24 -51';
const wHip = 'M-42 -70C-36 -74 -28 -72 -26 -66';
const wFur = 'M36 -46l-2 5l-2 -4M24 -45l-1 4l-3 -3M-20 -55l-1 4l-2 -3M-62 -40l-5 1M-66 -30l-4 2';
const wPaws = 'M-34 -1l3 1M38 -1l3 1M54 -1l3 1M-40 -1l3 1';
const W_PIVOT = [50, -82];
const W_SCALE = 1.3;

export function wolf({ head = 40 } = {}) {
  const [px, py] = W_PIVOT;
  const body = {
    lines: [...wLegs, wTail, wBody, ...wNearLegs],
    fine: [wRibs, wHip, wFur, wPaws],
    washes: [
      { c: PAL.slate, o: 0.5, d: Z(wLegs) },
      { c: PAL.slate, o: 0.6, d: wBodyWash + wTail + 'Z' },
      { c: PAL.slate, o: 0.55, d: Z(wNearLegs) },
      { c: PAL.grey, o: 0.5, d: 'M34 -48C24 -44 14 -48 4 -54C14 -56 26 -54 34 -48Z' },
    ],
  };
  return merge(body, place(wolfHead('sniff'), `rotate(${head} ${px} ${py}) translate(${px} ${py}) scale(${W_SCALE}) translate(${-px} ${-py})`));
}

// the sitting body (The Wolf and the Crane), with the head set on his neck at S_NECK
const S_NECK = [14, -120];
const S_HEAD_SCALE = 1.6;
const sBack = 'M6 -128C-2 -110 -16 -94 -34 -82C-54 -70 -66 -48 -62 -24C-60 -10 -50 -2 -36 -2';
const sChest = 'M30 -116C34 -100 32 -84 26 -70';
const sBodyWash =
  'M6 -128C-2 -110 -16 -94 -34 -82C-54 -70 -66 -48 -62 -24C-60 -10 -50 -2 -36 -2L14 -2L18 -44C24 -56 28 -66 28 -76C32 -90 34 -104 30 -118Z';
const sHaunch = 'M-50 -46C-40 -66 -12 -64 -6 -40C-4 -26 -10 -14 -18 -8';
const sRibs = 'M-6 -96C-10 -88 -10 -80 -6 -72M2 -102C-2 -94 -2 -84 2 -76';
const sFur = 'M28 -98l4 2M26 -88l4 2M-58 -60l-4 -2M-62 -40l-4 0';
const sHind = limb([[-34, -8, 12], [-12, -6, 10], [4, -4, 8]]);
const sFarLeg = limb([[16, -72, 11], [18, -40, 8], [20, -8, 7], [27, -2, 7]]);
const sNearLeg = limb([[24, -72, 12], [26, -40, 8.5], [28, -8, 7.5], [35, -2, 7.5]]);
const sTail = limb([[-58, -18, 10], [-76, -12, 15], [-98, -9, 15], [-116, -13, 6]]);
const sTailTip = 'M-104 -16C-110 -18 -114 -16 -118 -13C-114 -8 -108 -5 -102 -6Z';
const sTailFur = 'M-80 -18l-3 -4M-94 -16l-3 -4M-88 -3l-2 3';
const sPaws = 'M24 -1l3 1M0 -3l3 1M33 -1l3 1';

export function wolfSitting({ tilt = -24 } = {}) {
  const ht = `translate(${S_NECK[0]} ${S_NECK[1]}) rotate(${tilt}) scale(${S_HEAD_SCALE}) translate(-46 86)`;
  const body = {
    lines: [sTail, sFarLeg, sBack, sChest, sHind, sHaunch, sNearLeg],
    fine: [sRibs, sFur, sTailFur, sPaws],
    washes: [
      { c: PAL.slate, o: 0.6, d: `${sTail}Z` },
      { c: PAL.grey, o: 0.6, d: sTailTip },
      { c: PAL.slate, o: 0.5, d: `${sFarLeg}Z` },
      { c: PAL.slate, o: 0.6, d: `${sBodyWash}${sHind}Z` },
      { c: PAL.grey, o: 0.5, d: 'M28 -112C32 -100 30 -86 24 -74C18 -84 18 -100 22 -114Z' },
      { c: PAL.slate, o: 0.55, d: `${sNearLeg}Z` },
    ],
  };
  return merge(body, place(wolfHead('sleepy'), ht));
}

// ---------------------------------------------------------------------------------------------
// The little stone farmhouse with a flat roof, seen from the front-side (its ground line at y = 0,
// from x = 0 to x = 170, the roof's top at y = -126): rough stone walls, a wooden door, a small
// window with a shutter, and a low ledge round the roof. The Kid stands on the roof (ROOF_Y).
export const HOUSE_W = 170;
export const ROOF_Y = -126;
const hWalls = 'M4 0L6 -118M166 -118L164 0';
const hRoof = 'M-4 -118L174 -118L174 -126L-4 -126Z';
const hDoor = 'M104 0L104 -52C104 -66 136 -66 136 -52L136 0';
const hWindow = 'M30 -80L62 -80L62 -52L30 -52Z';
const hWindowBars = 'M46 -80L46 -52M30 -66L62 -66';
const hStones =
  'M10 -104c6 -3 14 -3 18 1M80 -100c6 -4 16 -4 20 0M130 -106c6 -3 14 -3 20 1M14 -30c6 -4 16 -4 20 0M70 -40c6 -3 14 -3 18 1M146 -60c5 -3 12 -3 15 1M78 -76c6 -3 12 -3 16 1M144 -24c5 -3 12 -3 15 1M20 -40c3 -2 8 -2 10 1';
export function house() {
  return {
    lines: [hWalls, hRoof, hDoor, hWindow],
    fine: [hWindowBars, hStones, 'M130 -28l0 4'],
    washes: [
      { c: PAL.grey, o: 0.55, d: 'M4 0L6 -118L166 -118L164 0Z' },
      { c: PAL.ochre, o: 0.28, d: 'M4 0L6 -118L166 -118L164 0Z' },
      { c: PAL.terracotta, o: 0.7, d: hRoof },
      { c: PAL.terracotta, o: 0.75, d: `${hDoor}Z` },
      { c: PAL.sky, o: 0.55, d: hWindow },
      { c: PAL.slate, o: 0.25, d: 'M136 0L136 -52C136 -60 132 -64 128 -64L140 -64L164 -64L164 0Z' },
    ],
  };
}

export { oval };
