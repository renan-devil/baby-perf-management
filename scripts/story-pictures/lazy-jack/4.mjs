import { PAL, hatch, tufts } from '../lib.mjs';
import { J_ARMS, J_LEGS, at, compose, dot, f, jack, limb, oval, place } from './characters.mjs';

// Lazy Jack, 4: Jack walks home pleased with himself, pulling the butcher's big ham behind him on a
// string, bump, bump, squelch, through the dust and the puddles. The ham is all muddy, and the
// neighbour's little dog trots after it, tongue out, very happy. The same Jack as on the cover.
const J = 'translate(306 272) scale(1.55)';
const H = 'translate(168 262) rotate(-6) scale(1.35)';
const D = 'translate(50 274) scale(1.32)';

// the ham (lying on the ground, centre 0,0): a big round joint narrowing to a knuckle of bone on the
// right, where the string is tied
function ham() {
  const meat = 'M-34 -4C-36 -20 -18 -30 2 -28C18 -26 26 -18 30 -10L40 -12C46 -16 52 -12 48 -6C54 -2 50 6 44 3L32 2C26 10 10 14 -6 12C-22 10 -32 6 -34 -4Z';
  const bone = 'M30 -10L40 -12C46 -16 52 -12 48 -6C54 -2 50 6 44 3L32 2Z';
  const skin = 'M-28 -12C-20 -22 -6 -24 8 -22';
  const mud = 'M-30 2C-26 -2 -18 0 -14 6C-10 4 -4 6 -2 11C-12 12 -26 10 -30 2ZM-6 -20C-2 -24 6 -24 8 -18C4 -16 -2 -16 -6 -20ZM12 4C16 0 22 0 24 6C20 8 14 8 12 4Z';
  return {
    lines: [meat, 'M30 -10L32 2'],
    fine: [skin, mud],
    washes: [
      { c: PAL.rose, o: 0.9, d: meat },
      { c: PAL.terracotta, o: 0.5, d: meat },
      { c: PAL.terracotta, o: 0.9, d: mud },
      { c: PAL.ink, o: 0.35, d: mud },
    ],
    whites: [bone],
  };
}

// the little dog (feet at 0,0), trotting to the right: white with a brown patch, a floppy ear, a
// red tongue and a wagging tail
function dog() {
  const body = 'M-20 -22C-22 -32 -12 -36 0 -35C10 -34 18 -32 20 -24C22 -16 14 -12 0 -12C-12 -12 -19 -14 -20 -22Z';
  const head = 'M12 -38C10 -48 18 -54 26 -52C32 -50 34 -44 38 -42C42 -40 40 -34 34 -34C30 -30 22 -28 17 -31C13 -33 12 -35 12 -38Z';
  const ear = 'M18 -50C12 -50 10 -42 13 -38C17 -40 20 -44 20 -50Z';
  const legs = [
    limb([[14, -16, 6], [16, -6, 5.5], [18, 0, 5]]),
    limb([[6, -14, 6], [4, -6, 5.5], [2, 0, 5]]),
    limb([[-12, -16, 6.5], [-14, -6, 5.5], [-12, 0, 5]]),
    limb([[-18, -18, 6.5], [-24, -8, 5.5], [-24, 0, 5]]),
  ];
  const tail = 'M-19 -26C-26 -32 -28 -40 -26 -46';
  const tongue = 'M34 -34C35 -28 39 -27 40 -32Z';
  const patch = 'M-8 -34C-4 -38 6 -36 6 -30C4 -26 -4 -26 -8 -30Z';
  const coat = `${body}${head}${legs.map((d) => `${d}Z`).join('')}`;
  return {
    lines: [...legs, body, head, ear, tail, tongue],
    fine: ['M-30 -48q-4 4 -2 10M-34 -42q-3 4 -1 8', patch],
    washes: [
      { c: PAL.grey, o: 0.25, d: coat },
      { c: PAL.terracotta, o: 0.85, d: `${ear}${patch}` },
      { c: PAL.red, o: 0.85, d: tongue },
    ],
    fills: [dot(26, -45, 1.9), oval(38.5, -42, 2, 1.7)],
    glints: [dot(25.4, -45.6, 0.6)],
  };
}

const [hx, hy] = at(-36, -70, J);
const [kx, ky] = at(50, -4, H);
const string = `M${f(hx)} ${f(hy)}C${f(hx - 20)} ${f(hy + 40)} ${f(kx + 30)} ${f(ky - 10)} ${f(kx)} ${f(ky)}`;
// puddles on the road, and mud splashing up round the ham
const puddles = `${oval(166, 276, 56, 8)}${oval(320, 284, 24, 4)}${oval(36, 284, 18, 3.5)}`;
const splats = `${dot(102, 230, 3.2)}${dot(114, 214, 2.6)}${dot(222, 232, 2.8)}${dot(210, 216, 2.2)}${dot(132, 220, 2.2)}`;

export default compose({
  title: 'Lazy Jack: the ham',
  seed: 71,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 256C80 252 160 258 240 255C300 253 350 256 400 254L400 300L0 300Z' },
    { c: PAL.green, o: 0.2, d: 'M0 196C70 182 140 180 210 192C270 202 330 178 400 186L400 256L0 256Z' },
    { c: PAL.ochre, o: 0.32, d: 'M0 262C80 260 200 266 400 266L400 292C260 294 100 290 0 290Z' },
    { c: PAL.slate, o: 0.45, d: puddles },
    { c: PAL.sky, o: 0.5, d: puddles },
    { c: PAL.terracotta, o: 0.85, d: splats },
    { c: PAL.ink, o: 0.3, d: splats },
  ],
  lines: ['M0 260C80 258 200 264 400 264'],
  fine: [
    string,
    'M0 196C70 182 140 180 210 192C270 202 330 178 400 186',
    puddles,
    splats,
    hatch(20, 292, 380, 294, 10, 7, 165, 4),
    tufts([[20, 258], [220, 262], [380, 260]], 9, 5),
    // bump, bump: little motion marks behind the ham
    'M110 250l-12 0M112 260l-14 2',
  ],
  parts: [
    place(dog(), D),
    place(ham(), H),
    place(jack({ mood: 'happy', tilt: 4, arms: J_ARMS.pull, legs: J_LEGS.walk }), J),
  ],
});
