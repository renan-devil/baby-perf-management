import { PAL } from '../lib.mjs';
import { dot, limb, oval } from '../stone-soup/characters.mjs';

// The Two Pots: the big Iron Pot and the little Clay Pot, shared by the two pictures. Each is drawn
// once here and placed in each picture with a transform (place). The build only draws files named
// <n>.mjs, so this file is not a picture. Both float: (0,0) is the middle of the waterline, and the
// little waves round their bellies are part of the drawing.

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';
export { rings, ripples } from '../river-bank/characters.mjs';

/** A wavy waterline from x0 to x1 at y, with n little crests. */
export function waterline(x0, x1, y = 0, n = 6, h = 3.5) {
  const w = (x1 - x0) / n;
  let d = `M${x0} ${y}`;
  for (let i = 0; i < n; i++) d += `q${w / 4} ${i % 2 ? h : -h} ${w / 2} 0t${w / 2} 0`;
  return d;
}

// ---------------------------------------------------------------------------------------------
// The Iron Pot: big, round and black, with a thick rim, a domed lid with a knob, two loop handles
// and a bold, kind face (big white eyes, a wide smile). About 140 wide and 110 tall above the water.
//   mood: 'kind' (a wide happy smile) or 'call' (mouth open, calling out).
const iBody = 'M-60 -60C-70 -44 -70 -18 -62 0M60 -60C70 -44 70 -18 62 0';
const iRim = 'M-62 -60C-62 -54 -34 -50 0 -50C34 -50 62 -54 62 -60C62 -66 34 -70 0 -70C-34 -70 -62 -66 -62 -60Z';
const iLid = 'M-54 -66C-52 -88 -28 -98 0 -98C28 -98 52 -88 54 -66';
const iKnob = 'M-6 -98C-8 -102 -12 -104 -12 -108C-12 -114 12 -114 12 -108C12 -104 8 -102 6 -98';
const iHandles = [limb([[-62, -48, 7], [-78, -50, 6], [-82, -38, 6], [-70, -30, 6]]), limb([[62, -48, 7], [78, -50, 6], [82, -38, 6], [70, -30, 6]])];
const iFill = 'M-62 0C-70 -18 -70 -44 -60 -60C-62 -66 -56 -68 -54 -66C-52 -88 -28 -98 0 -98C28 -98 52 -88 54 -66C56 -68 62 -66 60 -60C70 -44 70 -18 62 0Z';
const I_EYES = [[-20, -30], [20, -30]];

export function ironPot({ mood = 'kind', look = 0 } = {}) {
  const eyes = I_EYES.map(([x, y]) => oval(x, y, 9, 10.5));
  const whites = [...eyes];
  const fine = [...eyes, 'M-46 -56C-30 -53 30 -53 46 -56'];
  const fills = I_EYES.map(([x, y]) => dot(x + 1.5 + look * 3, y + 1, 4.6));
  const glints = [
    ...I_EYES.map(([x, y]) => dot(x + look * 3, y - 0.8, 1.3)),
    // the shine of the iron on his left side and on the lid
    'M-58 -44C-63 -32 -63 -18 -58 -8C-60 -20 -60 -32 -54 -44Z',
    'M-40 -82C-32 -90 -20 -93 -10 -93C-22 -90 -32 -86 -38 -79Z',
  ];
  if (mood === 'call') {
    const mouth = 'M-13 -8C-13 -16 13 -16 13 -8C13 4 -13 4 -13 -8Z';
    whites.push(mouth);
    fine.push(mouth, 'M-8 -1C-4 -5 4 -5 8 -1');
  } else {
    const mouth = 'M-26 -12C-16 4 16 4 26 -12C14 -8 -14 -8 -26 -12Z';
    whites.push(mouth);
    fine.push(mouth);
  }
  const handles = iHandles.map((d) => `${d}Z`).join('');
  return {
    lines: [...iHandles, iBody, iRim, iLid, iKnob, waterline(-82, 82, 0, 6)],
    fine,
    washes: [
      { c: PAL.slate, o: 0.92, d: iFill + handles + `${iKnob}Z` },
      { c: PAL.ink, o: 0.6, d: iFill + handles + `${iKnob}Z` },
      { c: PAL.ink, o: 0.3, d: 'M62 0C70 -18 70 -44 60 -60C64 -40 60 -16 44 0Z' },
    ],
    whites,
    fills,
    glints,
  };
}

// ---------------------------------------------------------------------------------------------
// The Clay Pot: small, round and terracotta-brown, with a short neck, a rolled lip, two little
// handles, a painted band and a small, worried-but-polite face. About 70 wide and 60 tall.
//   mood: 'polite' (a small wobbly smile) or 'oh' (a little round "oh!" mouth).
//   look: -1 to 1, where her eyes look (left to right).
//   paddle: little clay arms paddling in the water at her sides.
const cBody = 'M-31 0C-40 -14 -38 -34 -18 -44C-16 -46 -15 -48 -15 -52M31 0C40 -14 38 -34 18 -44C16 -46 15 -48 15 -52';
const cLip = 'M-18 -52C-18 -58 18 -58 18 -52C18 -48 -18 -48 -18 -52Z';
const cHandles = ['M-17 -45C-28 -50 -34 -40 -28 -33', 'M17 -45C28 -50 34 -40 28 -33'];
const cFill = 'M-31 0C-40 -14 -38 -34 -18 -44C-16 -46 -15 -48 -15 -52L15 -52C15 -48 16 -46 18 -44C38 -34 40 -14 31 0Z';
const cBand = 'M-31 -34C-14 -30 14 -30 31 -34M-33 -30C-14 -26 14 -26 33 -30';
const C_EYES = [[-9, -22], [9, -22]];

export function clayPot({ mood = 'polite', look = 0, paddle = false } = {}) {
  const fills = C_EYES.map(([x, y]) => dot(x + look * 1.6, y, 2.6));
  const glints = [...C_EYES.map(([x, y]) => dot(x + look * 1.6 - 0.7, y - 0.9, 0.8)), 'M-30 -22C-32 -14 -30 -8 -26 -4C-28 -12 -28 -18 -26 -26Z'];
  // worried brows: the inner ends lifted
  const fine = [cBand, 'M-15 -28L-6 -31M15 -28L6 -31', 'M-15 -50C-6 -48 6 -48 15 -50'];
  if (mood === 'oh') fills.push(oval(0, -11, 3, 3.6));
  else fine.push('M-6 -11q3 -2 6 0q3 2 6 0');
  const washes = [
    { c: PAL.terracotta, o: 0.88, d: cFill + cLip },
    { c: PAL.ochre, o: 0.35, d: 'M-18 -44C-30 -36 -34 -24 -30 -12L-22 -30Z' },
    { c: PAL.terracotta, o: 0.5, d: 'M31 0C40 -14 38 -34 18 -44C30 -30 30 -12 22 0Z' },
    { c: PAL.rose, o: 0.75, d: oval(-17, -13, 4.5, 3) + oval(17, -13, 4.5, 3) },
  ];
  const lines = [...cHandles, cBody, cLip, waterline(-42, 42, 0, 4, 2.6)];
  if (paddle) {
    const arms = [limb([[-34, -20, 5.5], [-46, -16, 4.5], [-52, -4, 4]]), limb([[34, -20, 5.5], [46, -16, 4.5], [52, -4, 4]])];
    const hands = [dot(-52, -3, 4.2), dot(52, -3, 4.2)];
    lines.push(...arms);
    fine.push(...hands);
    washes.push({ c: PAL.terracotta, o: 0.8, d: arms.map((d) => `${d}Z`).join('') + hands.join('') });
  }
  return { lines, fine, washes, fills, glints };
}
