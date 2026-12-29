import { PAL } from '../lib.mjs';
import { dot, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { fox as goldenFox } from '../golden-bird/characters.mjs';

// The Wren and the Bear: the tiny Wren, her five babies, their mossy nest and the big brown Bear,
// shared by the five pictures. The Bear is the one from The Bear and the Two Travellers, redrawn
// here line for line so that he can lift or turn his head, open his mouth and run. The Fox is the
// one from The Golden Bird (without his golden thread), the Gnat the one from The Lion and the Gnat
// and the Bee the little one from The Queen Bee. Each is drawn once and placed in each picture with
// a transform (place); flip with scale(-1 1). The build only draws files named <n>.mjs, so this
// file is not a picture.

export { at, compose, dot, merge, oval, place } from '../stone-soup/characters.mjs';
export { gnat } from '../lion-and-gnat/characters.mjs';
export { bee } from '../queen-bee/characters.mjs';

const Z = (d) => `${d}Z`;
const r1 = (n) => Math.round(n * 10) / 10;

// ---------------------------------------------------------------------------------------------
// The Wren (faces right, feet at y = 0, about 46 long and 46 tall with her tail): a tiny round
// russet-brown ball of a bird, her short barred tail cocked straight up, a pale stripe over her eye,
// a thin pointed beak and a paler tummy.
const wBody = 'M-15 -15C-15 -27 -5 -33 5 -33C13 -33 19 -28 19 -21C19 -9 11 -3 1 -3C-9 -3 -15 -7 -15 -15Z';
const wTail = 'M-10 -23C-13 -30 -16 -38 -17 -46C-14 -48.5 -10 -48.5 -7.5 -46.5C-7 -38 -5 -31 -2 -26Z';
const wTailBars = 'M-15.5 -41l6 -1M-14.5 -36l6 -1M-13 -31l6 -1';
const wBelly = 'M19 -21C19 -9 11 -3 1 -3C-5 -3 -9 -5 -11 -8C2 -8 14 -12 19 -21Z';
const wBrow = 'M4 -25.5C8 -30.5 15 -31 19 -27L18.4 -25.6C14.5 -28.6 9 -28 4.6 -24.2Z';
const wEye = [12, -22.6];
const WING = {
  fold: 'M-13 -17C-9 -25 1 -27 8 -21C4 -15 -4 -12 -13 -12Z',
  // held out in front of her, the feather tips pointing right
  point: 'M-6 -12C0 -20 18 -22 32 -18L43 -16L34 -12L40 -8L31 -7L35 -2L23 -4C12 -2 0 -2 -6 -6Z',
};
const WING_BARS = {
  fold: 'M-7 -22l2 5M-2 -23.5l2 5M3 -22.5l2 4',
  point: 'M6 -16q8 -2 16 -1M8 -9q8 -1 14 0',
};
const BEAK = {
  closed: 'M18.4 -23.6L28 -22L18.6 -20.2Z',
  // open: singing or talking
  open: 'M18.4 -24.4L28 -28L18.8 -21.8ZM18.6 -21L27 -16.5L18 -19.2Z',
};
const wLegs = 'M0 -3.5L-1 0M6 -4L7 0';
const wToes = 'M-5 0L3 0M3 0L11 0';

/**
 * The Wren. beak: 'closed' or 'open'; wing: 'fold' or 'point' (held out at whatever is on her
 * right); mood: 'happy' or 'fierce' (a frowning brow).
 */
export function wren({ beak = 'closed', wing = 'fold', mood = 'happy' } = {}) {
  const w = WING[wing];
  const fine = [wTailBars, WING_BARS[wing], wLegs, wToes, BEAK[beak]];
  if (mood === 'fierce') fine.push('M6.5 -29.5L16.5 -25.5');
  return {
    lines: [wTail, wBody, w],
    fine,
    washes: [
      { c: PAL.terracotta, o: 0.8, d: wBody + wTail },
      { c: PAL.slate, o: 0.3, d: wBody + wTail },
      { c: PAL.ochre, o: 0.55, d: wBelly },
      { c: PAL.terracotta, o: 0.6, d: w },
      { c: PAL.slate, o: wing === 'fold' ? 0.35 : 0.15, d: w },
      { c: PAL.ink, o: 0.45, d: BEAK[beak] },
    ],
    whites: [wBrow],
    fills: [dot(...wEye, 1.9)],
    glints: [dot(wEye[0] - 0.6, wEye[1] - 0.7, 0.6)],
  };
}

/** Little music notes (path data) for the Wren's song, starting at (x, y) and rising to the right. */
export function notes(x, y, s = 1) {
  const note = (nx, ny) =>
    `M${r1(nx - 3.6 * s)} ${r1(ny)}C${r1(nx - 3.6 * s)} ${r1(ny - 3 * s)} ${r1(nx + 3.6 * s)} ${r1(ny - 3 * s)} ${r1(nx + 3.6 * s)} ${r1(ny)}C${r1(nx + 3.6 * s)} ${r1(ny + 3 * s)} ${r1(nx - 3.6 * s)} ${r1(ny + 3 * s)} ${r1(nx - 3.6 * s)} ${r1(ny)}ZM${r1(nx + 3.4 * s)} ${r1(ny - 0.5 * s)}L${r1(nx + 3.4 * s)} ${r1(ny - 15 * s)}L${r1(nx + 8 * s)} ${r1(ny - 11 * s)}`;
  return [note(x, y), note(x + 18 * s, y - 16 * s), note(x + 34 * s, y - 4 * s)];
}

// ---------------------------------------------------------------------------------------------
// A baby Wren, just her round fluffy head (centre 0,0, about 16 wide) poking out of the nest,
// shouting with her yellow-rimmed beak wide open to the right.
export function babyWren() {
  const head = 'M-8 1C-9 -6 -4 -9 1 -9C6 -9 8 -6 8 -2L8 4C6 8 -6 9 -8 1Z';
  const beak = 'M7 -4L22 -14L12 -1L21 11L7 4Z';
  const gape = 'M19 -10.5L12 -1L18 7.5Z';
  return {
    lines: [head, beak],
    fine: ['M-3 -8.5q-2 -2 -1 -4M1 -9q1 -2 3 -3'],
    washes: [
      { c: PAL.terracotta, o: 0.65, d: head },
      { c: PAL.slate, o: 0.15, d: head },
      { c: PAL.ochre, o: 1, d: beak },
      { c: PAL.red, o: 0.85, d: gape },
    ],
    whites: ['M-2.5 -5.6C0 -8 4 -8 6.5 -6L6 -4.8C4 -6.4 0.5 -6.4 -2 -4.4Z'],
    fills: [dot(1.5, -3, 1.6)],
    glints: [dot(1, -3.6, 0.5)],
  };
}

// The nest: a small round cup of moss (top middle at 0,0, about 70 wide), green with ochre straws.
const nCup = 'M-36 -2C-38 14 -22 28 0 28C22 28 38 14 36 -2';
const nRim = 'M-36 -2C-30 -8 30 -8 36 -2C30 4 -30 4 -36 -2Z';
const nMoss = 'M-28 8q4 -3 8 0q4 -3 8 0M-6 16q4 -3 8 0q4 -3 8 0M14 6q4 -3 8 0q4 -3 8 0M-20 20q4 -3 8 0';
const nStraws = 'M-34 4L-42 -2M30 10L42 6M-10 26L-14 32M24 22L30 28';
export function nest() {
  return {
    lines: [nCup, nRim],
    fine: [nMoss, nStraws],
    washes: [
      { c: PAL.green, o: 0.75, d: Z(`${nCup}C30 -8 -30 -8 -36 -2`) },
      { c: PAL.ochre, o: 0.35, d: Z(`${nCup}C30 -8 -30 -8 -36 -2`) },
      { c: PAL.ink, o: 0.4, d: nRim },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The Bear (faces left, feet at y = 0; about 240 long), as in The Bear and the Two Travellers: a
// round furry body with a hump, thick legs, a big round head, small round ears, a pale ochre snout
// and a black nose. Here his head turns about the neck (-62, -62).
const bBody =
  'M-58 -70C-58 -106 -30 -126 4 -124C40 -122 80 -110 94 -80C102 -60 96 -36 80 -28C40 -22 -28 -22 -50 -28C-62 -34 -60 -52 -58 -70Z';
const bNeck = 'M-56 -94C-62 -84 -66 -74 -68 -66M-50 -30C-54 -26 -58 -24 -62 -22';
const bNeckFill = 'M-57 -96C-63 -84 -68 -74 -70 -64L-62 -20C-56 -24 -52 -26 -48 -30Z';
const bHead = oval(-84, -42, 28, 27);
const bSnout = 'M-106 -54C-118 -54 -129 -47 -133 -39C-136 -31 -130 -24 -120 -23C-112 -22 -106 -25 -102 -29';
const bSnoutFill = `${bSnout}C-98 -36 -100 -48 -106 -54Z`;
const bNose = 'M-137 -40C-137 -46 -129 -47 -128 -41C-127 -35 -137 -34 -137 -40Z';
const bEars = [oval(-100, -70, 9.5, 9.5), oval(-72, -73, 9.5, 9.5)];
const bEarsIn = [oval(-100, -70, 5, 5), oval(-72, -73, 5, 5)];
const bTail = 'M94 -82C104 -86 108 -76 99 -72';
const bFur = 'M-30 -116l2 -6M0 -124l2 -6M32 -122l3 -5M62 -112l4 -4M84 -94l5 -2M-50 -100l-1 -6';
const B_LEGS = {
  // far front, far hind, near front, near hind
  stand: [
    [[-28, -36, 22], [-30, -22, 20], [-30, -5, 19]],
    [[56, -36, 24], [58, -22, 20], [60, -5, 19]],
    [[-40, -35, 27], [-42, -22, 24], [-44, -5, 23]],
    [[74, -35, 28], [76, -22, 24], [78, -5, 23]],
  ],
  // galloping: front legs reaching forward, hind legs kicking out behind
  run: [
    [[-28, -36, 22], [-46, -24, 20], [-62, -18, 19]],
    [[56, -36, 24], [74, -28, 20], [92, -24, 19]],
    [[-40, -35, 27], [-58, -20, 24], [-74, -8, 23]],
    [[74, -35, 28], [92, -24, 24], [112, -14, 23]],
  ],
};
const UP = 'translate(0 -10)';
const toes = (x) => `M${x - 7} -1l0 -5M${x - 1} -1l0 -5M${x + 5} -1l0 -5`;

function part(pts, o) {
  const d = limb(pts);
  return { lines: [d], washes: [{ c: PAL.terracotta, o, d: Z(d) }] };
}

/**
 * The Bear's head and neck in his own frame (eye at -100, -50). mood: 'kind', 'surprised' (eye
 * wide, brow up, a little round mouth), 'talk' (mouth open) or 'scared' (eye wide, mouth open).
 * neck: false leaves out the two neck lines (for a head peeping out of somewhere).
 */
export function bearHead({ mood = 'kind', neck = true } = {}) {
  const eye = [-100, -50];
  const out = {
    lines: [...(neck ? [bNeck] : []), bHead, bSnout, ...bEars],
    fine: [...bEarsIn],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: bHead + bEars.join('') },
      { c: PAL.slate, o: 0.3, d: bHead + bEars.join('') },
      { c: PAL.ochre, o: 0.9, d: bSnoutFill },
      { c: PAL.rose, o: 0.7, d: bEarsIn.join('') },
    ],
    whites: [],
    fills: [bNose],
    glints: [dot(-133.5, -42, 1)],
  };
  if (mood === 'kind') {
    out.fine.push('M-128 -28C-124 -25 -119 -25 -116 -28', 'M-108 -60c4 -3 9 -3 12 0');
    out.fills.push(dot(...eye, 2.6));
    out.glints.push(dot(eye[0] - 0.8, eye[1] - 0.9, 0.9));
  } else {
    const white = oval(eye[0], eye[1], 5, 5.6);
    out.whites.push(white);
    out.fine.push(white, mood === 'talk' ? 'M-108 -62c4 -3 9 -3 12 0' : 'M-109 -64c4 -5 10 -5 14 -1');
    out.fills.push(dot(eye[0] - 1.4, eye[1] - 0.6, 2.4));
    out.glints.push(dot(eye[0] - 2.2, eye[1] - 1.4, 0.8));
    const mouth = mood === 'surprised' ? oval(-121, -27, 3.6, 4.2) : 'M-129 -30C-126 -22 -117 -20 -113 -28C-118 -27 -124 -28 -129 -30Z';
    out.fine.push(mouth);
    out.fills.push(mouth);
  }
  return out;
}

/** One big front paw (bear frame), for peeping round a rock: pad at about (x, y). */
export function bearPaw(x, y) {
  const d = `M${x + 14} ${y - 4}C${x + 4} ${y - 14} ${x - 14} ${y - 12} ${x - 16} ${y}C${x - 16} ${y + 8} ${x - 6} ${y + 10} ${x + 10} ${y + 8}`;
  return {
    lines: [d],
    fine: [`M${x - 13} ${y - 5}l-4 -2M${x - 15} ${y + 1}l-4 0M${x - 13} ${y + 6}l-4 2`],
    washes: [{ c: PAL.terracotta, o: 0.85, d: Z(d) }, { c: PAL.slate, o: 0.3, d: Z(d) }],
  };
}

/**
 * The whole Bear. head: an SVG rotation in degrees about his neck (positive lifts his snout);
 * mood as for bearHead; legs: 'stand' or 'run'.
 */
export function bear({ head = 0, mood = 'kind', legs = 'stand' } = {}) {
  const L = B_LEGS[legs];
  const far = L.slice(0, 2).map((pts) => part(pts, 0.55));
  const near = L.slice(2).map((pts) => part(pts, 0.8));
  const toeMarks = legs === 'stand' ? L.slice(2).map((pts) => toes(pts[pts.length - 1][0])).join('') : '';
  const fur = bBody + bNeckFill;
  const upper = {
    lines: [bBody, bTail],
    fine: [bFur],
    washes: [
      { c: PAL.terracotta, o: 0.75, d: fur },
      { c: PAL.slate, o: 0.3, d: fur },
      { c: PAL.terracotta, o: 0.7, d: Z(bTail) },
    ],
  };
  return merge(
    ...far,
    place(upper, UP),
    ...near,
    { fine: [toeMarks] },
    place(bearHead({ mood }), `${UP} rotate(${head} -62 -62)`),
  );
}

// ---------------------------------------------------------------------------------------------
/** The Fox from The Golden Bird (looks right, feet at y = 0), without the golden thread. */
export function fox(opts = {}) {
  return goldenFox({ ...opts, thread: false });
}
