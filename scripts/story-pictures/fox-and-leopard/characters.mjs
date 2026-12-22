import { PAL, transformPath } from '../lib.mjs';
import { dot, limb } from '../fox-and-crow/characters.mjs';

// The Fox and the Leopard: the characters shared by both pictures, drawn once here and placed in
// each picture with a transform (place). The build only draws files named <n>.mjs, so this file is
// not a picture. Every character faces right with its feet at y = 0; flip with scale(-1 1).
//  - leopard(pose, mood): the proud golden Leopard with black spots. pose 'stand' (on all fours, chest
//    out, tail up in a curl) or 'sit' (sitting up, one front paw scratching his head); mood 'proud'
//    (eyes shut, nose up, smug smile) or 'puzzled' (eye open, one brow up, wobbly mouth).
//  - fox(pose): the little red Fox (white tummy, white tail tip), sitting up. pose 'watch' (front
//    paws on the ground) or 'pull' (front paws held out, gripping a branch at about (52, -40)).
//  - rabbit({ arms }): a grey rabbit standing on her hind legs, long ears up. arms 'clasp' (paws
//    together at her chest) or 'up' (both paws reaching up, holding on). The baby is the same rabbit,
//    smaller.

export { compose, dot, place } from '../fox-and-crow/characters.mjs';

const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Puts several characters (or parts of one) together into one. */
export function merge(...list) {
  const k = (key) => list.flatMap((c) => c[key] ?? []);
  return { lines: k('lines'), fine: k('fine'), washes: k('washes'), whites: k('whites'), fills: k('fills'), glints: k('glints') };
}

/** Moves a part (all its shapes) by a transform, keeping it a part. */
function move(ch, t) {
  return {
    lines: (ch.lines ?? []).map((d) => tr(d, t)),
    fine: (ch.fine ?? []).map((d) => tr(d, t)),
    washes: (ch.washes ?? []).map((w) => ({ ...w, d: tr(w.d, t) })),
    whites: (ch.whites ?? []).map((d) => tr(d, t)),
    fills: (ch.fills ?? []).map((d) => tr(d, t)),
    glints: (ch.glints ?? []).map((d) => tr(d, t)),
  };
}

/** A leopard's spot: a slightly squashed black blob. */
const spot = ([x, y, r]) => dot(x, y, r, r * 0.8);

const GOLD = PAL.ochre;

// ---------------------------------------------------------------------------------------------
// The Leopard's head, facing right, its centre at (0, 0): a round skull, a short muzzle with a white
// chin, a pink nose, two round ears and a few spots on his forehead.
const lHead = 'M-20 -2C-22 -16 -10 -24 2 -24C14 -24 22 -19 26 -11C34 -9 37 -1 35 5C33 12 24 14 16 14C6 16 -10 14 -16 8C-19 5 -21 2 -20 -2Z';
const lEars = 'M-14 -16C-22 -24 -16 -34 -7 -30C-5 -29 -3 -26 -3 -23M3 -24C3 -32 12 -36 16 -28C17 -25 16 -22 14 -19';
const lEarsFill = 'M-14 -16C-22 -24 -16 -34 -7 -30C-5 -29 -3 -26 -3 -23ZM3 -24C3 -32 12 -36 16 -28C17 -25 16 -22 14 -19Z';
const lInnerEars = `${dot(-10, -24, 2.6)}${dot(9, -27, 2.4)}`;
const lChin = 'M18 4C24 2 31 3 35 5C33 12 24 14 16 14C14 10 14 6 18 4Z';
const lNose = 'M31 -7L37 -6L35 -1Z';
const lWhiskers = 'M28 4l12 -2M28 7l12 3M27 9l9 6';
const lHeadSpots = [[-12, -10, 2.2], [-4, -16, 2], [-14, 2, 2], [-6, 6, 1.8], [4, -19, 1.6]];

function leopardHead(mood) {
  const out = {
    lines: [lHead, lEars],
    fine: [lWhiskers, lNose],
    washes: [
      { c: GOLD, o: 0.85, d: `${lHead}${lEarsFill}` },
      { c: PAL.rose, o: 0.7, d: lInnerEars },
      { c: PAL.rose, o: 0.9, d: lNose },
    ],
    whites: [lChin],
    fills: lHeadSpots.map(spot),
    glints: [],
  };
  if (mood === 'proud') {
    // eyes shut, a smug little smile, a pleased pink cheek
    out.fine.push('M7 -12q5 -4 11 0', 'M6 -17q6 -3 12 -1', 'M34 5Q28 10 21 9');
    out.washes.push({ c: PAL.rose, o: 0.5, d: dot(10, 0, 3.4) });
  } else {
    // puzzled: eye open, one brow raised high, a wobbly mouth
    const eye = dot(12, -10, 4.4);
    out.fine.push(eye, 'M6 -20q6 -5 12 -2', 'M33 9q-3 -2 -5 0q-2 2 -5 0');
    out.whites.push(eye);
    out.fills.push(dot(13.4, -10, 2.3));
    out.glints.push(dot(14.2, -11, 0.8));
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// leopard 'stand': on all fours, about 190 long (tail tip to nose) and 150 tall (tail curl).
const sBody = 'M-70 -72C-74 -94 -50 -104 -20 -102C10 -100 40 -108 60 -102C78 -96 82 -76 72 -62C62 -50 32 -50 2 -52C-28 -52 -56 -48 -64 -58C-68 -62 -70 -66 -70 -72Z';
// the back line stops where the neck rises
const sBodyLine = 'M44 -104C30 -102 10 -100 -20 -102C-50 -104 -74 -94 -70 -72C-70 -66 -68 -62 -64 -58C-56 -48 -28 -52 2 -52C32 -50 62 -50 72 -62';
const sHaunch = 'M-66 -62C-70 -84 -44 -92 -34 -74';
const sLegPts = [
  [[-56, 22], [-60, 15], [-56, 12]],
  [[-38, 20], [-42, 14], [-38, 12]],
  [[46, 18], [48, 13], [50, 12]],
  [[62, 18], [64, 13], [68, 12]],
];
const sLeg = ([[x1, w1], [x2, w2], [x3, w3]], top) => limb([[x1, top, w1], [x2, -30, w2], [x3, -5, w3]]);
const sLegs = sLegPts.map((p) => sLeg(p, -58));
const sLegsWash = sLegPts.map((p) => sLeg(p, -62));
const sPaws = [[-56, 0], [-38, 0], [50, 0], [68, 0]].map(([x, y]) => `M${x - 8} ${y}C${x - 8} ${y - 8} ${x + 9} ${y - 8} ${x + 10} ${y}`);
const sToes = [-56, -38, 50, 68].map((x) => `M${x - 1} 0l0 -4M${x + 4} 0l0 -4`).join('');
const sNeck = 'M60 -102C66 -114 74 -124 84 -130M78 -66C88 -80 96 -94 100 -108';
const sNeckWash = 'M44 -104C58 -114 70 -126 84 -132L104 -112C98 -94 88 -78 78 -64Z';
const sChest = 'M78 -66C88 -80 96 -94 100 -108C94 -96 86 -84 76 -72Z';
const sTail = limb([[-68, -80, 12], [-94, -88, 11], [-112, -108, 10], [-110, -132, 9], [-96, -144, 8]]);
const sTailTip = dot(-95, -145, 4.4);
const sTailRings = 'M-88 -92l4 -10M-104 -104l9 -4M-116 -124l10 1';
const sSpots = [
  [-58, -84, 3.6], [-44, -94, 3.4], [-48, -72, 3.4], [-30, -84, 3.8], [-26, -64, 3.2], [-12, -94, 3.6], [-8, -76, 3.8],
  [4, -60, 3], [10, -90, 3.6], [22, -74, 3.8], [28, -94, 3.2], [38, -60, 3], [44, -84, 3.6], [58, -92, 3.2], [60, -72, 3.2],
  [-16, -58, 2.6], [70, -110, 2.8], [80, -122, 2.6], [64, -42, 2.4], [-54, -40, 2.4], [-40, -24, 2.2], [48, -24, 2.2],
];

function standing(mood) {
  const legs = sLegsWash.join('Z');
  return merge(
    {
      lines: [sTail, sBodyLine, sHaunch, ...sLegs, sNeck],
      fine: [...sPaws, sToes, sTailRings],
      washes: [
        { c: GOLD, o: 0.85, d: `${sBody}${sTail}Z${sNeckWash}` },
        // the legs apart, so their wash is not cut out where it overlaps the body's
        { c: GOLD, o: 0.85, d: `${legs}Z` },
        { c: PAL.terracotta, o: 0.22, d: `${sHaunch}Z${sLegsWash[0]}Z${sLegsWash[2]}Z` },
      ],
      whites: [sChest],
      fills: [...sSpots.map(spot), sTailTip],
    },
    move(leopardHead(mood), mood === 'proud' ? 'translate(96 -134) rotate(-16) scale(1.15)' : 'translate(96 -134) scale(1.15)'),
  );
}

// ---------------------------------------------------------------------------------------------
// leopard 'sit': sitting up, about 165 tall; the front paw nearest us is raised over his head to
// scratch it, and his tail curls round on the ground in front of him.
const tBack = 'M20 -116C-2 -104 -28 -72 -34 -36C-37 -12 -28 0 -12 0L40 0';
const tChest = 'M46 -112C54 -80 50 -40 42 0';
const tChestWhite = 'M46 -112C54 -86 52 -58 46 -36C38 -52 36 -80 40 -104C42 -110 44 -112 46 -112Z';
const tHaunch = 'M-32 -26C-28 -54 0 -58 8 -34C10 -18 6 -6 0 0';
const tLeg = limb([[30, -54, 13], [30, -26, 12], [32, -4, 11]]);
const tPaws = 'M-2 0C-2 -7 12 -7 14 0M22 0C22 -8 38 -8 40 0';
const tTail = limb([[-30, -6, 11], [-44, 2, 10], [-30, 10, 9], [0, 10, 8], [24, 6, 7]]);
const tTailTip = dot(26, 6, 3.6);
const tArm = limb([[44, -100, 14], [80, -112, 12], [88, -142, 11], [64, -166, 10]]);
const tPawUp = dot(58, -166, 7);
const tScratch = 'M44 -178l-4 -6M56 -182l0 -7M68 -180l4 -6';
const tSpots = [
  [-22, -50, 3.6], [-10, -80, 3.6], [-24, -24, 3.2], [-6, -38, 3.4], [4, -100, 3.2], [10, -62, 3.6], [24, -84, 3.4],
  [-12, -12, 2.8], [18, -40, 3], [34, -72, 2.8], [30, -30, 2.4], [56, -114, 2.6], [62, -126, 2.4],
];

function sitting(mood) {
  return merge(
    {
      lines: [tBack, tChest, tHaunch, tLeg, tTail],
      fine: [tPaws, 'M34 -6l0 -4M28 -6l0 -4'],
      washes: [
        { c: GOLD, o: 0.85, d: `${tBack}L46 -112Z${tLeg}Z${tTail}Z` },
        { c: PAL.terracotta, o: 0.22, d: `${tHaunch}Z` },
      ],
      whites: [tChestWhite],
      fills: [...tSpots.filter(([x, y]) => y > -64 || x < 30).map(spot), tTailTip, dot(-36, 4, 2.4), dot(-12, 10, 2.4), dot(8, 9, 2)],
    },
    move(leopardHead(mood), 'translate(40 -130) rotate(8) scale(1.15)'),
    // the raised paw, on top of the head
    {
      lines: [tArm],
      fine: [tPawUp, tScratch],
      washes: [{ c: GOLD, o: 0.85, d: `${tArm}Z${tPawUp}` }],
      fills: [spot([70, -110, 2.6]), spot([86, -130, 2.4])],
    },
  );
}

export function leopard(pose, mood) {
  return pose === 'sit' ? sitting(mood) : standing(mood);
}

// ---------------------------------------------------------------------------------------------
// The Fox's head, facing right, with its neck point at (0, 0) (as in The Fox Without a Tail): a
// round skull, a long pointed snout with a black nose, two tall ears and a white cheek.
const fHead = 'M-14 -6C-20 -18 -12 -32 2 -32C10 -32 16 -30 22 -28L36 -23C40 -21 40 -16 36 -14C28 -8 20 -2 10 2C0 5 -10 2 -14 -6Z';
const fEars = 'M-12 -22L-17 -50L2 -32M5 -32L12 -56L19 -29';
const fInnerEars = 'M-12 -27L-14 -42L-4 -32ZM8 -33L12 -47L15 -31Z';
const fCheek = 'M-6 0C4 4 20 -2 34 -14C24 -10 14 -10 8 -10C0 -10 -6 -6 -6 0Z';

function foxHead() {
  return {
    lines: [fHead, fEars],
    fine: ['M2 -27q5 -3 10 -1', 'M34 -14Q29 -9 23 -10'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: `${fHead}${fEars}Z` },
      { c: PAL.ink, o: 0.5, d: fInnerEars },
    ],
    whites: [fCheek],
    fills: [dot(37.5, -19.5, 2.8), dot(8, -20, 2.4)],
    glints: [dot(8.8, -21, 0.8)],
  };
}

// The Fox sitting up, about 120 tall: a fine bushy tail curled up behind her back (white tip).
const xBack = 'M4 -66C-10 -58 -22 -40 -24 -20C-25 -8 -18 0 -8 0L24 0';
const xChest = 'M26 -64C30 -46 28 -24 24 0';
const xHaunch = 'M-22 -16C-18 -32 -2 -36 4 -22C6 -12 2 -4 -4 0';
const xLegs = 'M12 -28L11 -1M20 -30L21 -1';
const xPaws = 'M5 0C5 -5 13 -5 14 -1M16 0C16 -5 24 -5 26 -1';
const xTummy = 'M26 -64C30 -50 28 -30 24 -10C18 -22 14 -42 14 -58C16 -62 20 -66 26 -64Z';
const xTail = limb([[-18, -6, 14], [-34, -12, 20], [-44, -30, 22], [-42, -50, 17], [-34, -62, 9]]);
const xTailTip = 'M-38 -56C-40 -62 -36 -68 -30 -70C-28 -66 -28 -62 -31 -58C-33 -56 -36 -55 -38 -56Z';
const xTailFur = 'M-30 -16l6 -3M-38 -32l7 -1M-36 -46l6 2';
// 'pull': both front legs held out in front, gripping a branch at about (52, -40)
const xArms = [limb([[27, -54, 10], [40, -50, 9], [50, -45, 8]]), limb([[27, -42, 10], [40, -37, 9], [50, -34, 8]])];
const xGrip = `${dot(52, -45, 4.6)}${dot(52, -34, 4.6)}`;
const xFoot = 'M-6 0C-6 -6 8 -6 10 0';

export function fox(pose = 'watch') {
  const pull = pose === 'pull';
  return merge(
    {
      lines: [xTail, xBack, xChest, xHaunch, ...(pull ? [] : [xLegs])],
      fine: [pull ? xFoot : xPaws, xTailFur],
      washes: [
        { c: PAL.terracotta, o: 0.85, d: `${xTail}Z${xBack}L26 -64Z` },
        { c: PAL.red, o: 0.25, d: `${xHaunch}Z${xTail}Z` },
        { c: PAL.ink, o: 0.55, d: pull ? `${xFoot}Z` : `${xPaws.replace(/M16/, 'ZM16')}Z` },
      ],
      whites: [xTummy, xTailTip],
    },
    move(foxHead(), pull ? 'translate(14 -64) rotate(10)' : 'translate(14 -64)'),
    pull
      ? {
          lines: xArms,
          fine: [xGrip],
          washes: [
            { c: PAL.terracotta, o: 0.85, d: `${xArms[0]}Z${xArms[1]}Z` },
            { c: PAL.ink, o: 0.55, d: xGrip },
          ],
        }
      : {},
  );
}

// ---------------------------------------------------------------------------------------------
// A grey rabbit on her hind legs, about 100 tall (ear tips): a pear-shaped body with a white tummy,
// a round head, two long ears with pink insides, a white puff of a tail.
const rBody = 'M-14 0C-26 -10 -24 -40 -8 -50C4 -56 16 -48 18 -34C20 -18 16 -6 10 0Z';
const rTummy = 'M6 -44C14 -36 16 -18 10 -4C4 -12 2 -30 6 -44Z';
const rHead = 'M-12 -62C-12 -72 -4 -78 4 -78C12 -78 20 -72 22 -64C24 -56 18 -50 8 -50C-2 -50 -12 -54 -12 -62Z';
const rEars = [limb([[-4, -74, 8], [-10, -90, 9], [-14, -104, 6]]), limb([[4, -76, 8], [6, -94, 9], [4, -108, 6]])];
const rInner = 'M-8 -84l-3 -12M5 -88l0 -12';
const rFeet = 'M-16 0C-16 -6 -2 -6 0 0M2 0C2 -6 16 -6 18 0';
const rPuff = 'M-22 -18c-6 -1 -8 -8 -3 -10c0 -5 7 -6 8 -1c4 1 3 9 -5 11Z';
const rArms = {
  clasp: [limb([[6, -44, 7], [16, -38, 6], [18, -46, 5]]), limb([[2, -40, 7], [10, -32, 6], [16, -36, 5]])],
  up: [limb([[6, -44, 7], [24, -54, 6], [36, -70, 5]]), limb([[2, -40, 7], [22, -46, 6], [36, -62, 5]])],
};

export function rabbit({ arms = 'clasp', mood = 'worry' } = {}) {
  const a = rArms[arms];
  const face =
    mood === 'happy'
      ? { fine: ['M4 -66q3 -3 6 0', 'M20 -58q-3 4 -7 2'], fills: [dot(22, -62, 1.8)], glints: [] }
      : { fine: ['M2 -72q4 -3 9 -2', 'M18 -56q-2 -2 -4 0'], fills: [dot(8, -64, 2.2), dot(22, -62, 1.8)], glints: [dot(8.7, -64.8, 0.7)] };
  return merge(
    {
      lines: [...rEars, rBody, rHead],
      fine: [rInner, rFeet, ...face.fine, 'M22 -60l9 -2M22 -58l9 2'],
      washes: [
        { c: PAL.grey, o: 0.95, d: `${rBody}${rHead}${rEars[0]}Z${rEars[1]}Z` },
        { c: PAL.rose, o: 0.75, d: `${dot(-10, -90, 2.6, 9)}${dot(5, -94, 2.6, 9)}` },
        { c: PAL.slate, o: 0.3, d: `${rFeet.replace(/M2 /, 'ZM2 ')}Z` },
      ],
      whites: [rTummy, rPuff],
      fills: face.fills,
      glints: face.glints,
    },
    {
      lines: a,
      washes: [{ c: PAL.grey, o: 0.95, d: `${a[0]}Z${a[1]}Z` }],
    },
  );
}
