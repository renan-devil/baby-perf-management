import { PAL, hatch, tufts } from '../lib.mjs';
import { coin, compose, dot, limb, oval, pinocchio, place } from './characters.mjs';

// Pinocchio, 4: in the Field of Miracles, Pinocchio kneels and drops his gold coins into a little
// hole, hoping they will grow into a money tree. The Fox and the Cat stand close by, smiling their
// slyest smiles: the Fox points ("Yes, yes, just there!") and the Cat rubs her paws.
const ground = 'M0 262C120 258 280 258 400 262';
const furrows = 'M20 280C100 276 160 276 220 280M240 284C300 281 350 281 396 284M60 294C140 290 220 290 300 294';

// the hole, and the little heap of earth dug out of it
const hole = 'M196 264C196 258 226 258 226 264C226 270 196 270 196 264Z';
const heap = 'M168 262C172 252 186 250 194 262Z';

// ---- the Fox (feet at 0,0), about 120 tall, standing on his hind legs, facing right ----
const fBody = 'M-14 -70C-18 -50 -18 -22 -12 -6L12 -6C18 -22 18 -50 14 -70C8 -78 -8 -78 -14 -70Z';
const fBelly = 'M-7 -66C-9 -46 -9 -26 -5 -12L5 -12C9 -26 9 -46 7 -66C4 -70 -4 -70 -7 -66Z';
const fHead = 'M-14 -86C-16 -98 -8 -106 2 -106C10 -106 16 -100 18 -94L38 -88C41 -86 39 -81 35 -81L14 -76C6 -72 -12 -76 -14 -86Z';
const fEars = 'M-10 -101L-13 -122L-1 -105ZM5 -106L9 -124L15 -101Z';
const fCheek = 'M14 -76C8 -78 4 -84 8 -88C14 -86 22 -84 35 -81Z';
const fTail = 'M-12 -24C-36 -22 -48 -42 -44 -66C-38 -54 -30 -44 -14 -40Z';
const fTip = 'M-44 -66C-46 -58 -44 -52 -40 -48C-38 -54 -40 -60 -44 -66Z';
const fLegs = limb([[-7, -10, 7], [-8, 0, 6.5]]) + 'Z' + limb([[7, -10, 7], [8, 0, 6.5]]) + 'Z';
const fArm = limb([[10, -62, 7], [24, -54, 6], [36, -46, 5.5]]);
const fArm2 = limb([[-10, -62, 7], [-18, -48, 6], [-12, -38, 5.5]]);
const fPaw = 'M36 -49C40 -48 48 -44 50 -41C47 -40 40 -42 37 -43Z';
const fFace = 'M5 -95q4 -3 9 -0.6M20 -82q8 3 15 -2M-6 -98l-2 -10M8 -103l2 -12';
const fox = {
  lines: [fTail, fBody, fHead, fEars, fLegs, fArm, fArm2],
  fine: [fBelly, fCheek, fTip, fPaw, fFace, dot(9, -92, 0.1)],
  washes: [{ c: PAL.terracotta, o: 0.85, d: `${fTail}${fBody}${fHead}${fEars}${fLegs}${fArm}Z${fArm2}Z${fPaw}` }, { c: PAL.ink, o: 0.55, d: dot(37, -84.5, 2.4) }],
  whites: [fBelly, fCheek, fTip],
  fills: [dot(10, -92, 1.5), dot(37, -84.5, 2.4)],
};

// ---- the Cat (feet at 0,0), about 100 tall, grey with darker stripes, rubbing her paws ----
const cBody = 'M-12 -58C-16 -40 -16 -18 -10 -6L10 -6C16 -18 16 -40 12 -58C6 -64 -6 -64 -12 -58Z';
const cHead = oval(0, -74, 15, 12.5);
const cEars = 'M-13 -79L-13 -96L-3 -85ZM13 -79L13 -96L3 -85Z';
const cTail = limb([[-10, -12, 5], [-30, -16, 4.5], [-34, -32, 4], [-28, -46, 4]]);
const cLegs = limb([[-6, -10, 6.5], [-7, 0, 6]]) + 'Z' + limb([[6, -10, 6.5], [7, 0, 6]]) + 'Z';
const cArm = limb([[9, -52, 6.5], [15, -42, 5.5], [4, -38, 5]]);
const cArm2 = limb([[-9, -52, 6.5], [-15, -42, 5.5], [-4, -38, 5]]);
const cFace =
  'M-9 -77q3.5 -2.6 7 -0.4M3 -77q3.5 -2.6 7 -0.4M-5 -67q2.5 2.4 5 0q2.5 2.4 5 0M-6 -70l-12 -2M-6 -68l-12 2M6 -70l12 -2M6 -68l12 2';
const cStripes = 'M-12 -46q5 2 8 0M-13 -36q5 2 8 0M12 -46q-5 2 -8 0M13 -36q-5 2 -8 0M-4 -86l0 5M0 -87l0 6M4 -86l0 5';
const cat = {
  lines: [cBody, cHead, cEars, cLegs, cArm, cArm2, cTail],
  fine: [cFace, cStripes, oval(0, -71, 1.8, 1.4)],
  washes: [
    { c: PAL.grey, o: 0.9, d: `${cBody}${cHead}${cEars}${cLegs}${cArm}Z${cArm2}Z` },
    { c: PAL.grey, o: 0.9, d: `${cTail}Z` },
    { c: PAL.rose, o: 0.8, d: oval(0, -71, 1.8, 1.4) + 'M-11 -81L-11 -92L-5 -85ZM11 -81L11 -92L5 -85Z' },
    { c: PAL.green, o: 0.8, d: dot(-5.4, -75.6, 1.7) + dot(6.6, -75.6, 1.7) },
  ],
  fills: [dot(-5, -75.4, 0.9), dot(7, -75.4, 0.9)],
};

// an evening moon over the field
const moon = 'M336 40C322 44 314 58 318 72C322 84 336 90 348 86C336 82 328 72 328 60C328 52 330 46 336 40Z';

const PT = 'translate(268 276) rotate(-20) scale(1.1)';

export default compose({
  title: 'Planting the gold coins',
  seed: 704,
  washes: [
    { c: PAL.green, o: 0.45, d: 'M0 260C120 256 280 256 400 260L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.7, d: heap },
    { c: PAL.ochre, o: 0.7, d: moon },
    { c: PAL.ink, o: 0.6, d: hole },
  ],
  lines: [ground, hole, heap, moon],
  fine: [furrows, tufts([[30, 262], [120, 262], [350, 262], [380, 262]], 9, 4), hatch(172, 260, 192, 258, 4, 4, 60, 2), 'M210 236l0 -8M220 240l6 -6M200 240l-6 -6'],
  parts: [
    place(fox, 'translate(138 262) scale(1.18)'),
    place(cat, 'translate(56 262) scale(1.12)'),
    place(coin(4.4), 'translate(211 252)'),
    place(coin(4), 'translate(204 264) scale(1 0.5)'),
    place(coin(4), 'translate(216 265) scale(1 0.5)'),
    place(
      pinocchio({
        mood: 'happy',
        look: -1,
        arms: [
          [[-11, -63, 5.2], [-22, -54, 4.2], [-32, -44, 4.2]],
          [[11, -63, 5.2], [14, -50, 4.2], [8, -40, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-14, -22, 4.4], [-12, -10, 4.4]],
          [[6, -33, 5], [14, -22, 4.4], [12, -10, 4.4]],
        ],
      }),
      PT,
    ),
  ],
});
