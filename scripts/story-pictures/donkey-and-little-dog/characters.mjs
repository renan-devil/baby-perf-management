import { PAL, transformPath } from '../lib.mjs';
import { farmer } from '../clever-farmers-daughter/characters.mjs';
import { dot, oval } from '../stone-soup/characters.mjs';

// The Donkey and the Little Dog: the big grey donkey, the farmer, the little white dog, the stool and
// the tea table, shared by the two pictures. The donkey is the one from The Donkey in the Lion's Skin
// (and The Donkey and the Salt), the farmer the one from The Clever Farmer's Daughter, so the book
// shares one family of faces. Each is drawn once and placed in each picture with a transform (place).
// The build only draws files named <n>.mjs, so this file is not a picture.

export { compose, place, merge, at, dot, oval } from '../stone-soup/characters.mjs';
export { donkey } from '../donkey-in-lions-skin/characters.mjs';
export { farmer, F_ARMS, F_HEAD } from '../clever-farmers-daughter/characters.mjs';

// ---------------------------------------------------------------------------------------------
// Just the donkey's head and neck, peeping out (same shapes and frame as donkey() in
// donkey-in-lions-skin/characters.mjs, so it is the very same donkey): the neck runs down out of
// sight at about y = -60.
const dNeck = 'M23 -66L28 -82C34 -94 40 -104 46 -112M41 -62L42 -64C50 -74 58 -86 64 -96';
const dNeckFill = 'M26 -82C33 -95 40 -106 46 -112L66 -96C58 -84 50 -72 42 -62L22 -62Z';
const dHead = 'M44 -116C46 -130 62 -134 72 -124C80 -116 90 -108 96 -100C100 -92 94 -84 84 -86C74 -88 62 -94 54 -100C46 -104 43 -110 44 -116Z';
const dMuzzle = 'M80 -110C88 -104 94 -102 96 -100C100 -92 94 -84 84 -86C80 -87 77 -90 76 -94C76 -100 77 -106 80 -110Z';
const dEars = 'M50 -126C44 -142 42 -156 46 -162C53 -158 57 -144 57 -128M60 -127C62 -143 68 -156 73 -159C78 -152 72 -138 65 -126';
const dEarsIn = 'M48.5 -136C47 -146 47 -154 48 -157C51 -152 53 -144 53 -136ZM62.5 -134C64 -143 68 -151 71 -154C72 -148 69 -140 65 -133Z';
const dEarTips = 'M46 -162C53 -158 55 -152 55 -149C51 -151 47 -154 45 -157ZM73 -159C78 -152 76 -148 74 -145C71 -148 70 -152 70 -155Z';
const dMane = 'M46 -118C40 -110 34 -100 28 -88L25 -82C32 -92 38 -102 47 -114Z';
const dManeHatch = 'M46 -118l-5 -2M42 -112l-5 -2M38 -106l-5 -2M34 -100l-5 -2M30 -94l-5 -2';

/** The donkey's head and neck alone, looking right, wondering (one brow up). */
export function donkeyHead() {
  const eye = [64, -115];
  return {
    lines: [dNeck, dHead, dEars],
    fine: [dEarsIn, dot(92, -96, 1.3), dManeHatch, 'M54 -128l-3 -6M58 -129l1 -6', 'M82 -88q5 1 9 -2', `M${eye[0] - 4} ${eye[1] - 7}q4 -4 8 -1`],
    washes: [
      { c: PAL.grey, o: 0.85, d: dNeckFill },
      { c: PAL.grey, o: 0.85, d: `${dHead}${dEars.replace(/M6/, 'ZM6')}Z` },
      { c: PAL.slate, o: 0.75, d: dMane + dEarTips },
      { c: PAL.rose, o: 0.55, d: dEarsIn },
    ],
    whites: [dMuzzle],
    fills: [dot(...eye, 2.5)],
    glints: [dot(eye[0] - 0.8, eye[1] - 0.8, 0.75)],
  };
}

// ---------------------------------------------------------------------------------------------
// The little white dog, sitting (bottom at y = 0), facing right, about 50 tall: a white coat (paper,
// so she shows up on the farmer's lap), one slate ear and a curly tail.
//   mood: 'happy' (eye shut with joy, tongue out, tail wagging) or 'startled' (eye wide open, ear and
//   tail sticking up, little shock marks)
const gBody = 'M8 -30C15 -24 17 -12 15 -2L-10 -2C-16 -6 -18 -16 -12 -24C-8 -30 -2 -32 2 -31';
const gBodyFill = `${gBody}Z`;
const gHead = 'M2 -48C-6 -50 -10 -42 -8 -36C-6 -30 0 -28 6 -29C12 -28 20 -30 24 -33C28 -35 27 -40 23 -41C18 -42 14 -44 12 -47C9 -50 5 -50 2 -48Z';
const gEar = 'M0 -48C-6 -50 -10 -46 -9 -40C-8 -34 -6 -30 -3 -32C-1 -36 0 -42 0 -48Z';
const gEarUp = 'M0 -47C-4 -54 -6 -60 -3 -64C2 -60 4 -54 4 -48Z';
const gLegs = 'M8 -14L9 -2M14 -14L15 -2';
const gPaws = 'M5 -1C5 -4 12 -4 12 -1ZM12 -1C12 -4 19 -4 19 -1Z';
// her white head without the ear, so the slate ear is not painted over
const gHeadWhite = 'M0 -48.2C3 -49.5 9 -50 12 -47C14 -44 18 -42 23 -41C27 -40 28 -35 24 -33C20 -30 12 -28 6 -29C2 -28.6 -1 -30 -3 -32C-1 -36 0 -42 0 -48.2Z';
const gTail = 'M-12 -8C-22 -10 -26 -20 -22 -28';
const gTailUp = 'M-12 -10C-20 -16 -22 -28 -18 -36';
export function dog({ mood = 'happy' } = {}) {
  const startled = mood === 'startled';
  const ear = startled ? gEarUp : gEar;
  const tail = startled ? gTailUp : gTail;
  const p = {
    lines: [gBody, gHead, ear, tail],
    fine: [gLegs, gPaws],
    washes: [{ c: PAL.slate, o: 0.8, d: ear }],
    whites: [gBodyFill, startled ? gHead : gHeadWhite],
    fills: [dot(25, -38, 2.2)],
    glints: [],
  };
  if (startled) {
    p.fills.push(dot(9, -41, 2.1));
    p.glints.push(dot(8.3, -41.7, 0.65));
    p.fine.push('M5 -47l7 -2', 'M18 -31q2 -2 4 0', 'M8 -58l-3 -7M16 -60l0 -8M24 -57l4 -6');
  } else {
    const tongue = 'M16 -31C16 -26 19 -24 21 -27L21 -31Z';
    p.fine.push('M6 -41q3 -3.4 6 0', tongue, 'M14 -32q4 3 9 -1');
    p.washes.push({ c: PAL.rose, o: 0.85, d: tongue });
    p.fine.push('M-28 -24q-3 -4 -2 -8M-30 -14q-5 -2 -6 -6');
  }
  return p;
}

// ---------------------------------------------------------------------------------------------
// A little wooden stool (feet at y = 0), seat 26 high (the height of the farmer's 'sit' pose).
const sSeat = 'M-34 -28L34 -28L34 -22L-34 -22Z';
const sLegs = 'M-28 -22L-32 0M28 -22L32 0M-30 -10L30 -10';
export function stool() {
  return {
    lines: [sSeat, sLegs],
    washes: [{ c: PAL.terracotta, o: 0.65, d: `${sSeat}M-29 -22L-26 -22L-30 0L-34 0ZM26 -22L29 -22L34 0L30 0Z` }],
  };
}

// A little round tea table (feet at y = 0), the top at y = -60, about 70 wide.
const tTop = 'M-36 -62L36 -62L36 -56L-36 -56Z';
const tLeg = 'M-3 -56L-3 -6M3 -56L3 -6M-16 0C-10 -4 -6 -6 -3 -6M16 0C10 -4 6 -6 3 -6';
export function table() {
  return {
    lines: [tTop, tLeg],
    washes: [{ c: PAL.ochre, o: 0.7, d: `${tTop}M-3 -56L3 -56L3 -6L-3 -6Z` }],
  };
}

// A round teapot (bottom at y = 0, spout to the right), about 34 wide, and a cup.
const pBody = 'M-13 0C-20 -4 -20 -18 -12 -22C-6 -25 6 -25 12 -22C20 -18 20 -4 13 0Z';
const pLid = 'M-8 -23C-6 -28 6 -28 8 -23M-1 -28C-2 -31 2 -31 1 -28';
const pSpout = 'M15 -12C20 -14 22 -20 26 -24L28 -21C25 -17 22 -10 17 -6';
const pHandle = 'M-16 -18C-24 -18 -25 -6 -17 -6';
export const SPOUT = [27, -23];
export function teapot() {
  return {
    lines: [pBody, pSpout, pHandle],
    fine: [pLid, 'M-12 -12C-4 -10 4 -10 12 -12'],
    washes: [
      { c: PAL.sky, o: 0.8, d: `${pBody}${pSpout}Z` },
      { c: PAL.red, o: 0.5, d: dot(0, -8, 3) },
    ],
  };
}
const cBody = 'M-8 -10L8 -10C8 -3 5 0 0 0C-5 0 -8 -3 -8 -10Z';
export function cup() {
  return {
    lines: [cBody],
    fine: ['M8 -8C12 -8 12 -3 7 -3', 'M-12 0L12 0'],
    washes: [{ c: PAL.sky, o: 0.8, d: cBody }],
  };
}

/** A splash of tea leaping out (from 0,0 toward +x), drops and all. */
export function splash() {
  const blob = 'M0 0C8 -10 22 -14 34 -10C30 -4 38 2 30 6C22 10 10 6 0 0Z';
  const drops = [oval(44, -16, 3.5, 3), oval(48, -2, 3, 2.6), oval(40, 12, 2.6, 2.4), oval(26, -22, 2.6, 2.2), oval(56, -10, 2.2, 2)];
  return {
    fine: [blob, ...drops],
    washes: [{ c: PAL.ochre, o: 0.8, d: blob + drops.join('') }, { c: PAL.terracotta, o: 0.35, d: blob }],
  };
}

// ---------------------------------------------------------------------------------------------
// The farmer's smock details that the little dog hides when she sits in the middle of his lap (the
// rope belt, the buttons, the middle seam and the patch, as drawn in clever-farmers-daughter, moved
// by the 22 his 'sit' pose drops him). lapFarmer() leaves them out, so they do not show through her
// white coat, and draws the two ends of the belt that peep out on each side of her.
const LAP_HIDDEN = ['M9 -72L21 -73L22 -60L10 -59Z', 'M-29 -62C-10 -58 10 -58 29 -62', 'M0 -104L0 -66', dot(-3, -94, 1.4), dot(-3, -82, 1.4)].map((d) =>
  transformPath(d, 'translate(0 22)'),
);
export function lapFarmer(opts) {
  const p = farmer({ ...opts, legs: 'sit' });
  const fine = p.fine.filter((d) => !LAP_HIDDEN.includes(d));
  if (p.fine.length - fine.length !== LAP_HIDDEN.length) throw new Error('lapFarmer: the farmer’s smock has changed');
  const washes = p.washes.filter((w) => !LAP_HIDDEN.includes(w.d));
  return { ...p, fine: [...fine, 'M-29 -40C-25 -39.2 -21 -38.6 -17 -38.2', 'M13 -37.8C18 -38.3 24 -39 29 -40'], washes };
}
