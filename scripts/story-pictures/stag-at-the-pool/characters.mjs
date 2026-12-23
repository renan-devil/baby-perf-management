import { PAL, transformPath } from '../lib.mjs';
import { dot, limb } from '../fox-and-crow/characters.mjs';

// The Stag at the Pool: the characters shared by both pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Every character faces right with its feet at y = 0; flip with scale(-1 1).
//  - stag(pose): the red-brown Stag with his great branching antlers (four points on each, eight in
//    all) and his long, thin, knobbly legs. pose 'admire' (standing, neck stretched forward and head
//    bowed to look down at the water in front of him, pleased smile) or 'stuck' (head pulled back
//    and up, antlers held high where the branches catch them, legs braced, eyes wide).
//    STAG_HEAD[pose] is where the head sits, for drawing a reflection or the branches.
//  - antlers(): the head and antlers alone, as in 'admire', for the reflection in the pool.
//  - dog(): the big, noisy, friendly hunting dog, bounding along with his ears flying and his mouth
//    open in a bark.

export { compose, dot, place } from '../fox-and-crow/characters.mjs';

const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Puts several characters (or parts of one) together into one. */
export function merge(...list) {
  const k = (key) => list.flatMap((c) => c[key] ?? []);
  return { lines: k('lines'), fine: k('fine'), washes: k('washes'), whites: k('whites'), fills: k('fills'), glints: k('glints') };
}

/** Moves a part (all its shapes) by a transform, keeping it a part. */
export function move(ch, t) {
  return {
    lines: (ch.lines ?? []).map((d) => tr(d, t)),
    fine: (ch.fine ?? []).map((d) => tr(d, t)),
    washes: (ch.washes ?? []).map((w) => ({ ...w, d: tr(w.d, t) })),
    whites: (ch.whites ?? []).map((d) => tr(d, t)),
    fills: (ch.fills ?? []).map((d) => tr(d, t)),
    glints: (ch.glints ?? []).map((d) => tr(d, t)),
  };
}

const COAT = PAL.terracotta;

// ---------------------------------------------------------------------------------------------
// The antlers, in head coordinates (the head's centre at (0, 0), facing right). Each antler is a
// main beam rising up and back from the top of the head, with a brow tine, a middle tine and a fork
// at the top: four points.
const beam = limb([[-2, -12, 7], [-10, -38, 6], [-16, -64, 5], [-10, -92, 3.6]]);
const brow = limb([[-4, -22, 5], [8, -32, 3.6], [18, -34, 2.4]]);
const middle = limb([[-12, -46, 4.6], [0, -58, 3.4], [8, -68, 2.2]]);
const fork = limb([[-15, -70, 4], [-26, -84, 3], [-30, -96, 2]]);
const antler = [beam, brow, middle, fork];
// the far antler, a little behind and to the left
const FAR = 'translate(-12 2) rotate(-12) scale(0.92) translate(-2 -12) scale(1.18) translate(2 12)';
// both drawn a little larger than first sketched, so they are really magnificent
const BIG = 'translate(-2 -12) scale(1.18) translate(2 12)';

function antlerPair() {
  const near = antler.map((d) => tr(d, BIG));
  const far = antler.map((d) => tr(d, FAR));
  const z = (l) => l.map((d) => `${d}Z`).join('');
  return {
    lines: [...far, ...near],
    washes: [
      { c: PAL.ochre, o: 0.75, d: z(far) },
      { c: PAL.grey, o: 0.55, d: z(far) },
      { c: PAL.ochre, o: 0.6, d: z(near) },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The head, facing right, its centre at (0, 0): a long tapering muzzle with a black nose, a leaf-
// shaped ear pointing back, a pale chin.
const head = 'M-16 -2C-18 -14 -8 -20 2 -18C12 -16 22 -8 32 0C38 5 38 12 32 14C22 16 8 14 -2 12C-10 10 -15 6 -16 -2Z';
const ear = 'M-10 -10C-20 -20 -32 -22 -40 -18C-34 -8 -22 -4 -12 -4';
const earFill = `${ear}Z`;
const chin = 'M8 12C16 9 26 10 32 14C24 17 14 16 8 12Z';
const nose = dot(34, 6, 3.4, 3);

function stagHead(mood) {
  const out = merge(antlerPair(), {
    lines: [ear, head],
    fine: [],
    washes: [
      { c: COAT, o: 0.85, d: `${head}${earFill}` },
      { c: PAL.ochre, o: 0.4, d: head },
      { c: PAL.rose, o: 0.7, d: 'M-14 -9C-22 -15 -30 -17 -35 -16C-30 -11 -22 -8 -14 -7Z' },
    ],
    whites: [chin],
    fills: [nose],
    glints: [],
  });
  if (mood === 'proud') {
    // a half-closed, pleased eye looking down, and a little smile
    out.fine.push('M2 -6q5 4 10 1', 'M3 -10q5 -3 10 0', 'M30 15Q24 18 19 15');
    out.fills.push(dot(8, -4, 1.8));
    out.washes.push({ c: PAL.rose, o: 0.5, d: dot(4, 4, 3.2) });
  } else {
    // eyes wide, brows up: oh no!
    const eye = dot(7, -6, 4.2);
    out.fine.push(eye, 'M1 -15q6 -5 12 -2', 'M30 14q-3 -2 -6 0');
    out.whites.push(eye);
    out.fills.push(dot(8.6, -6, 2.2));
    out.glints.push(dot(9.4, -7, 0.8));
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The body: about 130 long; the back at y = -118, the belly at y = -72, on long, thin legs.
const body = 'M-60 -98C-64 -114 -46 -122 -18 -120C10 -118 36 -124 52 -116C66 -108 70 -90 62 -80C52 -70 28 -72 0 -72C-28 -72 -54 -70 -60 -82C-62 -88 -61 -93 -60 -98Z';
const rump = 'M-60 -98C-64 -110 -56 -116 -48 -116C-44 -108 -46 -96 -52 -88C-56 -88 -59 -92 -60 -98Z';
const tail = 'M-58 -110C-66 -110 -68 -102 -64 -98C-62 -102 -60 -106 -58 -110Z';
const haunch = 'M-56 -84C-58 -100 -40 -106 -30 -92';
const belly = 'M-30 -74C-10 -78 20 -78 40 -74';

// legs: [x, y, width] centrelines; knobbly knees and little black hooves.
const LEGS = {
  admire: [
    [[-48, -86, 16], [-52, -54, 8], [-46, -40, 7], [-46, -6, 5]],
    [[-34, -84, 14], [-38, -54, 7], [-32, -40, 6], [-30, -6, 5]],
    [[40, -84, 13], [42, -46, 6.5], [42, -36, 7], [44, -6, 5]],
    [[54, -84, 13], [56, -46, 6.5], [56, -36, 7], [60, -6, 5]],
  ],
  stuck: [
    // braced: back legs pushed out behind, front legs dug in ahead
    [[-48, -86, 16], [-62, -56, 8], [-62, -42, 7], [-74, -6, 5]],
    [[-34, -84, 14], [-46, -54, 7], [-44, -40, 6], [-52, -6, 5]],
    [[40, -84, 13], [52, -48, 6.5], [56, -38, 7], [66, -6, 5]],
    [[54, -84, 13], [66, -48, 6.5], [72, -38, 7], [84, -6, 5]],
  ],
};
const hoof = (x) => `M${x - 4} -7L${x + 5} -7L${x + 6} 0L${x - 5} 0Z`;
const knee = ([, [x, y]]) => `M${x - 3} ${y + 2}q3 2 6 0`;

// the neck, from the shoulders to the head, and where the head sits (translate, rotate)
export const STAG_HEAD = {
  admire: { x: 104, y: -44, r: 50 },
  stuck: { x: 84, y: -150, r: -14 },
};
const NECK = {
  admire: {
    line: 'M44 -118C66 -112 84 -88 94 -64M64 -82C76 -74 86 -54 94 -34',
    wash: 'M36 -120C66 -114 84 -88 96 -62L96 -32C86 -54 74 -76 62 -78Z',
    chest: 'M64 -82C76 -74 86 -54 94 -34C84 -50 74 -68 64 -78Z',
  },
  stuck: {
    line: 'M42 -116C52 -126 62 -142 70 -152M64 -84C74 -100 84 -122 92 -138',
    wash: 'M34 -118C48 -128 60 -144 68 -156L96 -140C86 -122 76 -100 62 -80Z',
    chest: 'M64 -84C74 -100 84 -122 92 -138C84 -124 76 -108 66 -90Z',
  },
};

export function stag(pose = 'admire') {
  const legs = LEGS[pose].map((p) => limb(p));
  const hooves = LEGS[pose].map((p) => hoof(p[3][0]));
  const knees = LEGS[pose].map(knee).join('');
  const neck = NECK[pose];
  const h = STAG_HEAD[pose];
  return merge(
    {
      lines: [...legs, neck.line, body, tail, haunch],
      fine: [knees, belly, 'M-20 -108l6 3M4 -110l6 3M24 -112l6 3'],
      washes: [
        { c: COAT, o: 0.85, d: `${body}${neck.wash}` },
        { c: COAT, o: 0.85, d: legs.map((d) => `${d}Z`).join('') },
        { c: PAL.ochre, o: 0.35, d: `${body}${neck.wash}` },
        { c: PAL.red, o: 0.18, d: `${haunch}Z${legs[0]}Z${legs[2]}Z` },
      ],
      whites: [rump, neck.chest, tail],
      fills: hooves,
    },
    move(stagHead(pose === 'admire' ? 'proud' : 'scared'), `translate(${h.x} ${h.y}) rotate(${h.r})`),
  );
}

/** The head and antlers alone, placed as in stag('admire') (for the reflection). */
export function stagHeadAlone(pose = 'admire') {
  const h = STAG_HEAD[pose];
  return move(stagHead(pose === 'admire' ? 'proud' : 'scared'), `translate(${h.x} ${h.y}) rotate(${h.r})`);
}

// ---------------------------------------------------------------------------------------------
// The hunting dog: a big, bouncy hound, white with brown patches, long floppy ears flying, mouth
// open (woof!), bounding with his front legs reaching forward and back legs kicking out. About 130
// long and 90 tall, feet at y = 0.
const dBody = 'M-46 -50C-50 -64 -34 -72 -10 -70C14 -68 34 -74 44 -64C52 -56 50 -42 40 -36C26 -30 0 -34 -20 -34C-36 -34 -44 -40 -46 -50Z';
const dPatch = 'M-34 -66C-20 -70 -6 -66 -4 -56C-6 -46 -24 -44 -34 -50C-40 -54 -40 -62 -34 -66Z';
const dTail = limb([[-44, -56, 7], [-60, -70, 5], [-66, -86, 3]]);
const dLegs = [
  limb([[-36, -42, 13], [-56, -26, 9], [-72, -12, 7]]),
  limb([[-26, -40, 12], [-40, -22, 8], [-50, -6, 7]]),
  limb([[28, -40, 12], [46, -26, 8], [64, -16, 7]]),
  limb([[34, -42, 12], [56, -34, 8], [76, -30, 7]]),
];
const dHead = 'M36 -66C36 -82 50 -90 62 -88C72 -86 80 -80 90 -78C96 -76 96 -70 92 -68L70 -62C60 -56 46 -54 40 -58C37 -60 36 -63 36 -66Z';
const dJaw = 'M72 -64C80 -62 88 -58 92 -54C86 -52 76 -54 68 -58Z';
const dMouth = 'M92 -68C86 -64 78 -64 72 -64';
const dEar = limb([[52, -84, 12], [40, -86, 11], [26, -80, 8], [16, -72, 6]]);
const dTongue = 'M80 -58c2 4 6 6 9 4c-1 -2 -2 -3 -3 -5Z';
// the open mouth, between the muzzle and the jaw, and a red collar
const dMouthIn = 'M92 -68C86 -64 78 -64 72 -64C80 -62 88 -58 92 -54Z';
const dCollar = 'M36 -82C41 -72 42 -62 40 -54L47 -55C49 -64 48 -74 43 -84Z';

export function dog() {
  return {
    lines: [dTail, ...dLegs, dBody, dHead, dJaw, dEar, dCollar],
    fine: [dMouth, 'M46 -80q4 -3 8 0'],
    washes: [
      { c: PAL.paper, o: 1, d: `${dBody}${dHead}${dJaw}` },
      { c: PAL.ochre, o: 0.45, d: `${dBody}${dLegs.map((d) => `${d}Z`).join('')}${dTail}Z` },
      { c: PAL.ochre, o: 0.3, d: `${dHead}${dJaw}` },
      { c: COAT, o: 0.85, d: `${dPatch}${dEar}Z` },
      { c: PAL.red, o: 0.9, d: dCollar },
      { c: PAL.rose, o: 0.9, d: `${dMouthIn}${dTongue}` },
    ],
    fills: [dot(95, -73, 3), dot(56, -78, 2.4)],
    glints: [dot(56.8, -79, 0.8)],
  };
}
