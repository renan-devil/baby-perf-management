import { PAL, hatch } from '../lib.mjs';
import { at, compose, dorothy, dot, f, faceMarks, limb, merge, oval, place, tear } from './characters.mjs';

// The Wonderful Wizard of Oz, 8: in the Witch's castle, Dorothy, cross at last, throws a bucket of
// water over the Wicked Witch of the West. Splash! The little Witch shrinks into a puddle with a
// funny "oh no!" face, her one eye wide, her hands in the air, and her big pointed black hat
// sliding down over her head. Her broom lies dropped on the floor.
const floor = 'M0 274C120 270 280 270 400 274';
const flags = 'M40 286l60 -2M150 292l70 -1M260 290l60 2M30 296l20 0M350 296l30 0';

// ---- the Witch, melting (the middle of the puddle at 0,0) ----
const puddle = 'M-58 0C-60 -8 -40 -12 -20 -11C0 -14 30 -14 46 -10C62 -8 66 2 56 6C40 12 -10 13 -40 9C-54 8 -58 5 -58 0Z';
const body = 'M-24 -6C-22 -18 -16 -32 -12 -42C-6 -46 6 -46 12 -42C16 -32 22 -18 26 -6C18 -2 12 -8 8 -4C2 0 -4 -6 -10 -3C-16 0 -20 -4 -24 -6Z';
const drips = 'M-20 -12q-2 6 0 10M18 -14q2 6 0 10M2 -20q-1 6 1 12';
const head = oval(0, -54, 10.5, 10);
const nose = 'M3 -54C8 -52 9 -47 5 -47';
const eye = faceMarks({ mood: 'wow', ex: 4.2, ey: -56, my: -49, w: 2.6, rw: 3.4, r: 2 });
// only her left eye is open (she has just one eye); the other is screwed up tight
const oneEye = {
  fine: [eye.fine[1], 'M-7 -56l4 -1.4M-7 -55l4 1.6', 'M1 -61.6q3 -2.4 6 0', eye.fine[3]],
  whites: [eye.whites[1]],
  fills: [eye.fills[1]],
  glints: [eye.glints[1]],
  washes: eye.washes,
};
const brim = 'M-30 -62C-20 -70 20 -70 30 -60C22 -56 -22 -58 -30 -62Z';
const crown = 'M-12 -66C-10 -84 -6 -102 6 -116C10 -118 14 -114 12 -110C8 -98 10 -82 14 -64C4 -67 -4 -67 -12 -66Z';
const witchArms = [limb([[-12, -36, 4], [-24, -44, 3.6], [-30, -58, 3.4]]), limb([[12, -36, 4], [24, -46, 3.6], [28, -60, 3.4]])];
const hands = dot(-31, -61, 3.4) + dot(29, -63, 3.4);
const fingers = 'M-34 -64l-3 -3M-31 -65l0 -4M-28 -64l3 -3M26 -66l-3 -3M29 -67l0 -4M32 -66l3 -3';
const hair = 'M-10 -58C-14 -54 -14 -48 -11 -44M10 -58C14 -54 14 -48 11 -44';
const witch = merge(
  {
    lines: [puddle, body, head, brim, crown, ...witchArms],
    fine: [drips, nose, hands, fingers, hair, 'M-40 -2q10 3 20 0M20 2q10 2 22 -2', 'M-10 -78q8 3 18 0'],
    washes: [
      { c: PAL.sky, o: 0.7, d: puddle },
      { c: PAL.slate, o: 0.35, d: puddle },
      { c: PAL.slate, o: 0.75, d: body + witchArms.map((d) => `${d}Z`).join('') },
      { c: PAL.ink, o: 0.35, d: body },
      { c: PAL.rose, o: 0.35, d: head + hands },
      { c: PAL.grey, o: 0.6, d: head },
      { c: PAL.ink, o: 0.8, d: brim + crown },
      { c: PAL.grey, o: 0.8, d: `${hair}Z` },
      { c: PAL.red, o: 0.4, d: dot(-6, -50, 2) + dot(6, -50, 2) },
    ],
    glints: ['M-20 2C-10 0 0 0 8 2C0 3 -10 3 -20 2Z', 'M28 -2C34 -3 40 -2 44 0C40 0 34 0 28 -2Z'],
  },
  oneEye,
);

// ---- Dorothy, throwing the bucket from the left ----
const DT = 'translate(104 274) scale(1.55)';
const bucketAt = [36, -76];
const bucketT = `${DT} translate(${bucketAt[0]} ${bucketAt[1]}) rotate(-66)`;
const bucket = {
  lines: ['M-12 -12L12 -12L9 12L-9 12Z', 'M-12 -12C-14 -24 14 -24 12 -12'],
  fine: [oval(0, -12, 12, 3), 'M-10.6 2L10.6 2'],
  washes: [
    { c: PAL.grey, o: 0.85, d: 'M-12 -12L12 -12L9 12L-9 12Z' },
    { c: PAL.slate, o: 0.2, d: 'M-12 -12L12 -12L9 12L-9 12Z' },
  ],
};
// the bucket's mouth, where the water pours out, and her two hands on its rim and handle
const mouth = at(0, -12, bucketT);
const hA = at(-9, 10, `translate(${bucketAt[0]} ${bucketAt[1]}) rotate(-66)`);
const hB = at(0, -21, `translate(${bucketAt[0]} ${bucketAt[1]}) rotate(-66)`);

// ---- the water: a great splash from the bucket over the Witch ----
const [mx, my] = mouth;
const water = `M${f(mx)} ${f(my - 8)}C${f(mx + 40)} ${f(my - 50)} 250 110 290 150C304 164 312 186 306 206C296 190 280 170 262 160C226 140 ${f(mx + 30)} ${f(my - 10)} ${f(mx)} ${f(my + 8)}Z`;
const waterLines = `M${f(mx + 10)} ${f(my - 8)}C${f(mx + 50)} ${f(my - 40)} 240 116 280 150M${f(mx + 14)} ${f(my + 2)}C${f(mx + 50)} ${f(my - 20)} 230 136 260 160`;
const splash = [
  [250, 150, 1.4],
  [316, 178, 1.2],
  [330, 212, 1.3],
  [236, 196, 1.1],
  [350, 240, 1],
  [226, 232, 1],
  [300, 120, 1.1],
];
const drops = splash.map(([x, y, s]) => tear(x, y, s * 1.4)).join('');

// ---- the dropped broom ----
const broom = {
  lines: [limb([[0, 0, 3.6], [-90, 0, 3.6]]), 'M0 -6L26 -12L30 8L0 6Z'],
  fine: ['M6 -4L28 -6M6 0L30 0M6 4L28 6'],
  washes: [
    { c: PAL.terracotta, o: 0.7, d: `${limb([[0, 0, 3.6], [-90, 0, 3.6]])}Z` },
    { c: PAL.ochre, o: 0.9, d: 'M0 -6L26 -12L30 8L0 6Z' },
  ],
};

export default compose({
  title: 'The Wicked Witch melts away',
  seed: 808,
  washes: [
    { c: PAL.sky, o: 0.55, d: water + drops },
    { c: PAL.grey, o: 0.3, d: 'M0 272C120 268 280 268 400 272L400 300L0 300Z' },
  ],
  lines: [floor],
  fine: [waterLines, drops, flags, hatch(10, 296, 390, 296, 9, 5, 170, 4)],
  glints: [`<path d="${'M250 130C262 136 272 144 280 152C270 146 260 140 250 130Z'}"/>`].join(''),
  parts: [
    place(broom, 'translate(360 286) rotate(-4) scale(0.9)'),
    place(witch, 'translate(292 270) scale(1.3)'),
    place(bucket, bucketT),
    place(
      dorothy({
        mood: 'cross',
        look: 1,
        legs: [
          [[-5, -26, 5.2], [-10, -14, 4.8], [-14, -5, 4.6]],
          [[5, -26, 5.2], [8, -14, 4.8], [12, -4, 4.6]],
        ],
        arms: [
          [[-11, -75, 5], [f((hB[0] - 11) / 2), f((hB[1] - 75) / 2 + 6), 4.6], [f(hB[0]), f(hB[1]), 4.4]],
          [[11, -75, 5], [f((hA[0] + 11) / 2 + 2), f((hA[1] - 75) / 2 + 8), 4.6], [f(hA[0]), f(hA[1]), 4.4]],
        ],
      }),
      DT,
    ),
  ],
});
