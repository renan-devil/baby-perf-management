import { PAL, hatch, tufts } from '../lib.mjs';
import { J_ARMS, J_LEGS, compose, dot, jack, limb, merge, oval, place } from './characters.mjs';

// Lazy Jack, 5: Jack wobbles down the road with the miller's donkey on his shoulders, on its back,
// its four legs sticking up in the air and its head hanging down, hee-haw! At the window of the big
// house, the rich man's daughter, who had never laughed, laughs and laughs and holds her tummy. The
// same Jack as on the cover, both arms up; the donkey is drawn in his coordinates (hands at ±29, -140).
const J = 'translate(146 288) scale(1.14)';
const G = 'translate(338 100) scale(1.5)';

// the donkey, on its back across Jack's head and shoulders, belly up
function donkey() {
  const body = 'M-48 -156C-50 -168 -38 -178 -16 -178C8 -180 34 -176 44 -166C50 -160 48 -146 40 -142C24 -138 -24 -138 -40 -142C-46 -145 -48 -150 -48 -156Z';
  const legs = [
    limb([[-36, -172, 10], [-40, -190, 8], [-34, -206, 7]]),
    limb([[-20, -176, 10], [-18, -194, 8], [-24, -210, 7]]),
    limb([[18, -176, 10], [22, -194, 8], [16, -210, 7]]),
    limb([[32, -172, 10], [38, -188, 8], [44, -204, 7]]),
  ];
  const hooves = `${oval(-33, -210, 5.5, 4.5)}${oval(-25, -214, 5.5, 4.5)}${oval(15, -214, 5.5, 4.5)}${oval(45, -208, 5.5, 4.5)}`;
  // head hanging down on our right, upside down: muzzle at the bottom, long ears flopping out
  const head = 'M40 -160C50 -166 60 -160 64 -150C68 -140 72 -128 72 -118C72 -110 64 -106 58 -110C52 -116 48 -126 44 -136C40 -144 36 -154 40 -160Z';
  const muzzle = 'M58 -124C64 -128 72 -126 72 -118C72 -110 64 -106 58 -110C55 -114 55 -120 58 -124Z';
  const ears = 'M54 -160C62 -172 74 -182 84 -184C82 -176 72 -166 60 -156ZM60 -154C72 -158 86 -158 94 -152C88 -146 74 -146 62 -148Z';
  const tail = 'M-46 -152C-54 -146 -58 -138 -58 -128';
  const tuft = 'M-58 -128C-64 -124 -62 -114 -58 -112C-54 -114 -52 -122 -58 -128Z';
  const belly = 'M-30 -172C-10 -176 14 -176 30 -170';
  const coat = `${body}${head}${legs.map((d) => `${d}Z`).join('')}${ears}`;
  return {
    lines: [...legs, body, head, ears, tail, tuft, hooves],
    fine: [belly, muzzle, 'M62 -114l2 3', 'M66 -112l2 2', 'M64 -170l12 -8M68 -152l16 -2'],
    washes: [
      { c: PAL.grey, o: 0.8, d: coat },
      { c: PAL.slate, o: 0.25, d: coat },
      { c: PAL.ink, o: 0.55, d: `${tuft}${hooves}` },
      { c: PAL.rose, o: 0.6, d: 'M58 -158C64 -168 74 -178 82 -182C78 -174 70 -166 60 -158ZM62 -152C72 -155 84 -155 90 -152C84 -149 74 -149 62 -150Z' },
    ],
    whites: [muzzle, 'M-26 -170C-10 -173 12 -173 26 -168C24 -160 -22 -160 -26 -170Z', oval(52, -142, 4, 4.6)],
    fills: [dot(53, -141, 1.9)],
    glints: [dot(52.5, -141.6, 0.6)],
  };
}

// the girl at the window (centre of her face at 0,0), from the waist up: long brown hair with a red
// bow, a rose dress, laughing, her hands on her tummy
function girl() {
  const face = oval(0, 0, 11, 12);
  const hair = 'M-11 -2C-14 -12 -8 -17 0 -17C8 -17 14 -12 11 -2C14 6 15 14 12 22C9 18 10 8 9 2C6 -6 2 -9 0 -8C-2 -9 -6 -6 -9 2C-10 8 -9 18 -12 22C-15 14 -14 6 -11 -2Z';
  const bow = 'M6 -16C10 -22 16 -20 14 -14C18 -12 16 -6 11 -10Z';
  const body = 'M-17 44C-18 28 -12 17 0 16C12 17 18 28 17 44Z';
  const arms = [limb([[-13, 22, 7], [-15, 34, 6], [-5, 36, 6]]), limb([[13, 22, 7], [15, 34, 6], [5, 36, 6]])];
  const mouth = 'M-5 4C-4 12 4 12 5 4C2 5 -2 5 -5 4Z';
  return merge(
    {
      lines: [body, ...arms, face, hair, bow],
      fine: ['M-7 -1q3 -3.4 6 0M1 -1q3 -3.4 6 0', mouth, 'M-6 17C-3 21 3 21 6 17'],
      washes: [
        { c: PAL.rose, o: 0.3, d: face },
        { c: PAL.terracotta, o: 0.9, d: hair },
        { c: PAL.ink, o: 0.25, d: hair },
        { c: PAL.red, o: 0.9, d: bow },
        { c: PAL.sky, o: 0.85, d: `${body}${arms.map((d) => `${d}Z`).join('')}` },
        { c: PAL.red, o: 0.8, d: mouth },
        { c: PAL.rose, o: 0.75, d: dot(-7, 5, 2.4) + dot(7, 5, 2.4) },
      ],
    },
    { fine: [dot(-5, 36, 4), dot(5, 36, 4)], washes: [{ c: PAL.rose, o: 0.7, d: dot(-5, 36, 4) + dot(5, 36, 4) }] },
  );
}

// the big house on the right: a stone wall with a window, red curtains, and a window box
const wall = 'M272 0L272 270';
const frame = 'M296 66L380 66L380 166L296 166Z';
const sill = 'M288 166L388 166L386 176L290 176Z';
const curtains = 'M298 68C306 90 304 130 310 164L298 164ZM378 68C370 90 372 130 366 164L378 164Z';

export default compose({
  title: 'Lazy Jack: the donkey',
  seed: 73,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 272C80 268 160 274 240 271L272 270L272 300L0 300Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 276C80 274 200 280 272 282L272 296C200 296 80 292 0 292Z' },
    { c: PAL.grey, o: 0.35, d: 'M272 0L400 0L400 300L272 300Z' },
    { c: PAL.ochre, o: 0.2, d: 'M272 0L400 0L400 300L272 300Z' },
    { c: PAL.slate, o: 0.22, d: frame },
    { c: PAL.red, o: 0.85, d: curtains },
    { c: PAL.terracotta, o: 0.8, d: sill },
  ],
  lines: [wall, frame, sill, curtains, 'M0 274C80 270 160 276 240 273L272 272'],
  fine: [
    'M282 20l18 0M320 28l20 0M360 16l18 0M284 214l20 0M330 226l22 0M368 200l20 0M290 258l18 0M352 270l20 0',
    hatch(20, 290, 250, 292, 7, 7, 165, 4),
    tufts([[20, 272], [100, 274], [244, 272]], 9, 5),
    // the girl's laughter bursting out of the window
    'M262 92l-12 -6M258 110l-14 0M262 128l-12 6',
    // Jack's wobble
    'M84 250c-6 -4 -6 -12 0 -16M76 256c-8 -6 -8 -18 0 -24M208 250c6 -4 6 -12 0 -16M216 256c8 -6 8 -18 0 -24',
    // hee-haw!
    'M232 168l14 -4M234 178l16 2M230 188l12 8',
  ],
  parts: [
    place(jack({ mood: 'strain', arms: J_ARMS.high, legs: J_LEGS.wobble }), J),
    place(donkey(), J),
    place(girl(), G),
  ],
});
