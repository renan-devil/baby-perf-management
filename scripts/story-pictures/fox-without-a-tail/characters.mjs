import { PAL, transformPath } from '../lib.mjs';
import { dot, limb } from '../fox-and-crow/characters.mjs';

// The Fox Without a Tail: the foxes shared by both pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Every fox faces right with its feet at y = 0; flip with scale(-1 1).
//  - noTail(pose, mood): the red fox who lost his tail, with only a little stub left.
//    pose 'stand' (on all fours, head turned back over his shoulder) or 'speech' (up on his hind legs,
//    one paw raised like an orator); mood 'dismay' or 'proud'.
//  - sitter({ grey, mood }): a fox sitting up with a fine bushy tail curled behind: a red listener, or
//    the old grey fox with her knowing smile.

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

// ---------------------------------------------------------------------------------------------
// The head, facing right, with its neck point at (0, 0): a round skull, a long pointed snout with a
// black nose, two tall ears and a white cheek. mood:
//  'dismay' (eye wide open, worried brow, little round "oh!" mouth), 'proud' (eye shut, nose up, a big
//  pleased smile), 'listen' (eye open, a small mouth) or 'smug' (eye half shut, a knowing smile).
const head = 'M-14 -6C-20 -18 -12 -32 2 -32C10 -32 16 -30 22 -28L36 -23C40 -21 40 -16 36 -14C28 -8 20 -2 10 2C0 5 -10 2 -14 -6Z';
const ears = 'M-12 -22L-17 -50L2 -32M5 -32L12 -56L19 -29';
const innerEars = 'M-12 -27L-14 -42L-4 -32ZM8 -33L12 -47L15 -31Z';
const cheek = 'M-6 0C4 4 20 -2 34 -14C24 -10 14 -10 8 -10C0 -10 -6 -6 -6 0Z';
const nose = dot(37.5, -19.5, 2.8);

function foxHead(mood, colour) {
  const out = {
    lines: [head, ears],
    fine: [],
    washes: [
      { c: colour.main, o: colour.o, d: `${head}${ears}Z` },
      { c: PAL.ink, o: 0.5, d: innerEars },
    ],
    whites: [cheek],
    fills: [nose],
    glints: [],
  };
  if (mood === 'dismay') {
    const eye = dot(7, -20, 4.4);
    out.fine.push(eye, 'M1 -27q6 -1 11 -6', 'M30 -11q-2.5 -2.5 -5 0q-2.5 2.5 -5 0q-2.5 -2.5 -5 0');
    out.whites.push(eye);
    out.fills.push(dot(8.2, -20.5, 2.3));
    out.glints.push(dot(9, -21.5, 0.8));
  } else if (mood === 'proud') {
    out.fine.push('M2 -21q5 -5 10 -1', 'M2 -28q5 -3 10 -1', 'M36 -14Q30 -6 18 -7M18 -7q-3 -1 -3 -4');
    out.washes.push({ c: PAL.rose, o: 0.6, d: dot(2, -10, 3.4) });
  } else if (mood === 'smug') {
    out.fine.push('M2 -20q5 -3 10 0', 'M2 -27q5 -2 10 1', 'M36 -14Q30 -7 20 -8M20 -8q-3 0 -3 -3');
    out.fills.push('M3 -20q4.5 -3 9 0q-1 4 -4.5 4q-3.5 0 -4.5 -4Z');
    out.washes.push({ c: PAL.rose, o: 0.45, d: dot(2, -10, 3.2) });
  } else {
    // listen
    out.fine.push('M2 -27q5 -3 10 -1', 'M34 -14Q29 -10 24 -10');
    out.fills.push(dot(8, -20, 2.4));
    out.glints.push(dot(8.8, -21, 0.8));
  }
  return out;
}

const RED = { main: PAL.terracotta, o: 0.85, shade: PAL.red };
const GREY = { main: PAL.grey, o: 0.95, shade: PAL.slate };

/** The little stub where the tail used to be, its root at (0, 0), pointing left. */
const stub = 'M2 -6C-4 -9 -10 -7 -11 -2C-12 3 -7 6 -1 5';
const stubFur = 'M-11 -3l-4 -2M-11 1l-4 2';

// ---------------------------------------------------------------------------------------------
// noTail 'stand': on all fours, facing right, head turned right round over his shoulder to look back
// at the stub (the head faces left). About 135 wide (stub to chest) and 140 tall (ear tips).
const sBodyWash = 'M-54 -50C-55 -40 -50 -32 -40 -30C-14 -28 24 -28 44 -34C54 -40 58 -54 54 -66C50 -78 38 -82 28 -78C18 -72 6 -68 -12 -70C-36 -72 -54 -64 -54 -50Z';
// the back line stops where the turned head covers the shoulders
const sBodyLine = 'M-54 -50C-54 -64 -36 -72 -12 -70C-2 -69 6 -69 12 -71M54 -66C58 -54 54 -40 44 -34C24 -28 -14 -28 -40 -30C-50 -32 -55 -40 -54 -50';
const sHaunch = 'M-48 -38C-42 -56 -20 -56 -16 -38';
const sBib = 'M54 -66C58 -54 54 -40 44 -34C40 -42 40 -56 44 -66C47 -70 52 -70 54 -66Z';
const legPts = [
  [[-40, 12], [-42, 10], [-40, 9]],
  [[-24, 12], [-24, 10], [-22, 9]],
  [[30, 11], [31, 10], [32, 9]],
  [[44, 11], [45, 10], [47, 9]],
];
// the legs' ink starts at the belly; their wash reaches up into the body so no paper shows between
const leg = ([[x1, w1], [x2, w2], [x3, w3]], top) => limb([[x1, top, w1], [x2, -18, w2], [x3, -4, w3]]);
const sLegs = legPts.map((p) => leg(p, -34));
const sLegsWash = legPts.map((p) => leg(p, -44));
const sPaws = [[-40, -3], [-22, -3], [32, -3], [47, -3]].map(([x, y]) => `M${x - 6} ${y + 3}C${x - 6} ${y - 5} ${x + 7} ${y - 5} ${x + 8} ${y + 3}`);
const sPawsFill = sPaws.map((d) => `${d}Z`).join('');
const sNeck = 'M54 -66C58 -74 59 -84 57 -94';
const sNeckWash = 'M20 -74C26 -84 34 -92 44 -96L57 -94C59 -84 58 -74 54 -66Z';
const sFur = 'M-32 -56l6 3M-6 -60l6 2M-46 -34l4 -4M14 -58l6 2';
const STUB = 'translate(-53 -52) scale(1.35)';

function standing(mood) {
  const legs = sLegsWash.join('Z');
  return merge(
    {
      lines: [sBodyLine, sHaunch, ...sLegs, sNeck, tr(stub, STUB)],
      fine: [sFur, ...sPaws, tr(stubFur, STUB)],
      washes: [
        // the body is traced the same way round as the legs, so where they overlap the wash adds up
        { c: RED.main, o: RED.o, d: `${sBodyWash}${legs}Z${tr(`${stub}Z`, STUB)}${sNeckWash}` },
        { c: RED.shade, o: 0.28, d: `${sHaunch}Z${sLegsWash[0]}Z${sLegsWash[1]}Z` },
        { c: PAL.ink, o: 0.55, d: sPawsFill },
      ],
      whites: [sBib],
    },
    // head turned back (mirrored to face left), on top of the neck
    move(foxHead(mood, RED), 'translate(42 -84) rotate(-18) scale(-1 1)'),
  );
}

// ---------------------------------------------------------------------------------------------
// noTail 'speech': up on his hind legs, facing right, chest out, one front paw raised high, the
// other on his hip; the stub sticks out behind. About 150 tall (ear tips).
// traced the same way round as the legs, so where they overlap the wash adds up
const pBody = 'M-16 -12C-6 -6 8 -6 18 -12C30 -36 30 -66 22 -86C16 -94 2 -94 -6 -86C-20 -66 -24 -36 -16 -12Z';
const pBodyLine = 'M-16 -12C-24 -36 -20 -66 -8 -84M22 -86C30 -66 30 -36 18 -12C8 -6 -6 -6 -16 -12';
const pBib = 'M22 -86C30 -66 28 -40 18 -22C10 -36 8 -60 12 -82C15 -88 19 -89 22 -86Z';
const pHaunch = 'M-18 -16C-22 -32 -10 -40 0 -32';
const pLegs = [limb([[-10, -14, 11], [-12, -6, 10], [-12, 0, 9]]), limb([[10, -14, 11], [10, -6, 10], [10, 0, 9]])];
const pFeet = 'M-17 0C-18 -6 -4 -6 -2 0ZM5 0C4 -6 20 -6 22 0Z';
const pArmUp = limb([[18, -76, 10], [36, -80, 9], [54, -88, 8], [64, -102, 7]]);
const pArmChest = limb([[-6, -78, 10], [-24, -64, 9], [-14, -48, 8]]);
const pPawUp = dot(65, -105, 5);
const pPawChest = dot(-13, -46, 4.6);
const pFur = 'M-12 -50l5 3M-14 -34l5 3M6 -28l4 3';

function speaking(mood) {
  return merge(
    {
      lines: [pBodyLine, pHaunch, ...pLegs, tr(stub, 'translate(-20 -18)')],
      fine: [pFur, pFeet, tr(stubFur, 'translate(-20 -18)')],
      washes: [
        { c: RED.main, o: RED.o, d: `${pBody}${pLegs.join('Z')}Z${tr(`${stub}Z`, 'translate(-20 -18)')}` },
        { c: RED.shade, o: 0.28, d: `${pHaunch}Z${pLegs[0]}Z` },
        { c: PAL.ink, o: 0.55, d: pFeet },
      ],
      whites: [pBib],
    },
    move(foxHead(mood, RED), 'translate(6 -88) rotate(-14)'),
    // arms on top of the body and bib
    {
      lines: [pArmUp, pArmChest],
      fine: [pPawUp, pPawChest],
      washes: [
        { c: RED.main, o: RED.o, d: `${pArmUp}Z${pArmChest}Z` },
        { c: PAL.ink, o: 0.55, d: `${pPawUp}${pPawChest}` },
      ],
    },
  );
}

export function noTail(pose, mood) {
  return pose === 'speech' ? speaking(mood) : standing(mood);
}

// ---------------------------------------------------------------------------------------------
// A fox sitting up, facing right, with a fine bushy tail curled up behind its back (white tip).
const tBack = 'M4 -66C-10 -58 -22 -40 -24 -20C-25 -8 -18 0 -8 0L24 0';
const tChest = 'M26 -64C30 -46 28 -24 24 0';
const tHaunch = 'M-22 -16C-18 -32 -2 -36 4 -22C6 -12 2 -4 -4 0';
const tLegs = 'M12 -28L11 -1M20 -30L21 -1';
const tPaws = 'M5 0C5 -5 13 -5 14 -1M16 0C16 -5 24 -5 26 -1';
const tBib = 'M26 -64C30 -50 28 -36 24 -24C18 -32 14 -46 14 -58C16 -62 20 -66 26 -64Z';
const tTail = limb([
  [-18, -6, 14],
  [-34, -12, 20],
  [-44, -30, 22],
  [-42, -50, 17],
  [-34, -62, 9],
]);
const tTailTip = 'M-38 -56C-40 -62 -36 -68 -30 -70C-28 -66 -28 -62 -31 -58C-33 -56 -36 -55 -38 -56Z';
const tTailFur = 'M-30 -16l6 -3M-38 -32l7 -1M-36 -46l6 2';

export function sitter({ grey = false, mood = 'listen' } = {}) {
  const c = grey ? GREY : RED;
  return merge(
    {
      lines: [tTail, tBack, tChest, tHaunch, tLegs],
      fine: [tPaws, tTailFur, 'M18 -54l4 3M20 -42l4 3'],
      washes: [
        { c: c.main, o: c.o, d: `${tTail}Z${tBack}L26 -64Z` },
        { c: c.shade, o: grey ? 0.3 : 0.25, d: `${tHaunch}Z${tTail}Z` },
        { c: PAL.ink, o: 0.55, d: `${tPaws.replace(/M16/, 'ZM16')}Z` },
      ],
      whites: [tBib, tTailTip],
    },
    move(foxHead(mood, c), 'translate(14 -64)'),
  );
}

