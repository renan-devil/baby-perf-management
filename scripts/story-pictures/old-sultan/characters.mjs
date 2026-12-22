import { PAL } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// Old Sultan: the characters shared by the story's pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Every character faces right with its feet at y = 0; flip with scale(-1 1).
//  - sultan({ pose, mood }): the shaggy old farm dog, ochre with a grey muzzle and beard, a long
//    floppy brown ear and a sleepy eye. pose 'sit', 'stand' or 'walk'; mood 'sad', 'proud', 'firm' or
//    'plod'.
//  - wolf({ pose, mood }): the lean grey wolf. pose 'sit', 'whisper' (sitting, one paw by his mouth)
//    or 'stand'; mood 'sly', 'lick' or 'shy'.
//  - cat({ pose }): the brave three-legged ginger cat, her tail held straight up. pose 'walk' or
//    'pounce'.
//  - farmer() and wife(): running with their arms held out; basket(): the baby in her basket.
//  - boarEar() and boarSnout(): all that shows of the boar under his pile of leaves.

export { compose, dot, merge, place } from '../stone-soup/characters.mjs';

/** A shaggy edge from (x1, y1) to (x2, y2): n soft tufts bulging d to the left of the way, as Q commands. */
function zig(x1, y1, x2, y2, n, d) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [nx, ny] = [-(y2 - y1) / len, (x2 - x1) / len];
  let s = '';
  for (let i = 1; i <= n; i++) {
    const [ta, tb] = [(i - 0.5) / n, i / n];
    const cx = x1 + (x2 - x1) * ta + nx * d * 2;
    const cy = y1 + (y2 - y1) * ta + ny * d * 2;
    s += `Q${f(cx)} ${f(cy)} ${f(x1 + (x2 - x1) * tb)} ${f(y1 + (y2 - y1) * tb)}`;
  }
  return s;
}

const paw = (x, y, rx = 7) => oval(x, y, rx, 3.6);

// ---------------------------------------------------------------------------------------------
// OLD SULTAN. The head faces right with its neck point at (0, 0): a round shaggy skull, a square
// grey muzzle with a whiskery beard, a black nose, a long floppy ear and a sleepy, droopy eye.
const dSkull = 'M-12 -12C-15 -28 -3 -40 12 -40C22 -40 28 -36 30 -30C24 -24 20 -14 20 -2C10 4 -6 2 -12 -12Z';
const dHead =
  'M-12 -12C-15 -28 -3 -40 12 -40C22 -40 28 -36 30 -30C38 -29 46 -28 52 -26C57 -24 58 -16 55 -11C51 -6 44 -5 38 -4C30 1 18 4 6 2C-4 0 -10 -4 -12 -12Z';
const dMuzzle = 'M30 -30C38 -29 46 -28 52 -26C57 -24 58 -16 55 -11C51 -6 44 -5 38 -4C30 1 24 2 20 0C19 -12 23 -24 30 -30Z';
// a soft whiskery beard: little round tufts, not points
const dBeard = 'M21 0q2 6 6 3q3 5 6 1q4 4 6 -1q4 3 5 -3q3 1 3 -4';
const dEar = 'M4 -38C-8 -42 -18 -32 -19 -18C-20 -6 -17 4 -12 8L-9 4L-6 9L-3 3C0 -4 1 -12 2 -20C4 -28 8 -34 4 -38Z';
const dBrow = 'M8 -31q4 -5 8 -3q4 -4 9 1';
const dEarFur = 'M-12 -24l3 5M-8 -12l2 5';

function dogHead(mood) {
  const out = {
    lines: [dHead],
    fine: [dBeard],
    washes: [
      { c: PAL.ochre, o: 0.85, d: dSkull },
      { c: PAL.grey, o: 0.9, d: `${dMuzzle}${dBeard}Z` },
    ],
    whites: [],
    fills: [dot(55, -20, 3.4)],
    glints: [dot(56, -21.2, 0.9)],
  };
  if (mood === 'proud') {
    // eye shut with pride, nose in the air
    out.fine.push('M10 -24q6 -6 12 0', 'M8 -32q5 -4 10 -2q4 -3 8 0');
    out.washes.push({ c: PAL.rose, o: 0.55, d: dot(10, -12, 3.6) });
  } else if (mood === 'firm') {
    // a cross, determined frown: the brow comes down over the eye, mouth shut tight
    const eye = 'M11 -24q5 -4 10 0q-5 4 -10 0Z';
    out.fine.push(eye, 'M8 -33l16 5', 'M30 -6l12 -1');
    out.whites.push(eye);
    out.fills.push(dot(17, -24, 2.3));
  } else if (mood === 'sad') {
    // the sleepy eye, a sad brow and a big tear on his cheek
    out.fine.push('M10 -24q6 -4 12 0', 'M10 -32q6 -6 13 -2', 'M30 -6q6 -3 12 0');
    out.fills.push('M11 -24q5 4 10 0Z');
    out.washes.push({ c: PAL.sky, o: 0.9, d: 'M18 -18c-2 3 -4 6 -4 8a4 4 0 0 0 8 0c0 -2 -2 -5 -4 -8Z' });
    out.fine.push('M18 -18c-2 3 -4 6 -4 8a4 4 0 0 0 8 0c0 -2 -2 -5 -4 -8Z');
  } else {
    // plod: old, sleepy and kind
    out.fine.push('M10 -24q6 -4 12 0', dBrow, 'M30 -6q6 2 12 -1');
    out.fills.push('M11 -24q5 4 10 0Z');
    out.washes.push({ c: PAL.rose, o: 0.45, d: dot(9, -12, 3.2) });
  }
  // the long floppy ear hangs over the back of the head
  out.lines.push(dEar);
  out.fine.push(dEarFur);
  out.washes.push({ c: PAL.terracotta, o: 0.8, d: dEar });
  return out;
}

// Standing on all fours: about 150 long (tail to nose) and 110 tall (tail tip).
const sBackLine = 'M-50 -66C-50 -80 -34 -84 -12 -84C0 -84 10 -84 18 -84';
const sBelly = `M46 -70C54 -62 55 -54 52 -46${zig(52, -46, -46, -42, 9, -4)}C-52 -48 -52 -58 -50 -66`;
const sBodyWash = `M-50 -66C-50 -80 -34 -84 -12 -84C6 -84 24 -84 36 -80C50 -74 56 -58 52 -46${zig(52, -46, -46, -42, 9, -4)}C-52 -48 -52 -58 -50 -66Z`;
const sHaunch = 'M-44 -50C-40 -66 -20 -70 -14 -54';
const sFur = 'M-30 -74l6 3M-4 -76l6 2M20 -62l5 3M-20 -58l5 2';
const LEGS = {
  stand: [
    [[-38, -40, 13], [-38, -20, 12], [-37, -4, 11]],
    [[-22, -40, 13], [-22, -20, 12], [-21, -4, 11]],
    [[30, -40, 13], [31, -20, 12], [32, -4, 11]],
    [[44, -40, 13], [45, -20, 12], [46, -4, 11]],
  ],
  // a stiff old trot: one front paw lifted, one back leg stretched behind
  walk: [
    [[-38, -40, 13], [-46, -20, 12], [-52, -4, 11]],
    [[-22, -40, 13], [-20, -20, 12], [-18, -4, 11]],
    [[30, -40, 13], [32, -20, 12], [34, -4, 11]],
    [[44, -40, 13], [54, -26, 12], [62, -16, 11]],
  ],
};
const legInk = (pts) => limb(pts);
const legWash = (pts) => limb([[pts[0][0], pts[0][1] - 10, pts[0][2]], ...pts]);
const footOf = (pts) => {
  const [x, y] = pts[pts.length - 1];
  return paw(x + 3, y + 1);
};
const sTail = limb([[-48, -68, 13], [-60, -80, 13], [-64, -96, 10], [-58, -108, 6]]);
const sTailFur = 'M-66 -84l-6 -2M-68 -96l-6 0M-56 -74l-5 3';
const HEAD_STAND = 'translate(30 -72) scale(1.15)';

function standing(mood, pose) {
  const legs = LEGS[pose];
  return merge(
    {
      lines: [sTail, sBackLine, sBelly, sHaunch, ...legs.map(legInk)],
      fine: [sFur, sTailFur, ...legs.map(footOf)],
      washes: [
        { c: PAL.ochre, o: 0.85, d: `${sBodyWash}${sTail}Z` },
        { c: PAL.ochre, o: 0.85, d: `${legs.map(legWash).join('Z')}Z` },
        { c: PAL.terracotta, o: 0.3, d: `${sHaunch}Z${legWash(legs[0])}Z${legWash(legs[2])}Z` },
        { c: PAL.ochre, o: 0.9, d: legs.map(footOf).join('') },
      ],
    },
    place(dogHead(mood), HEAD_STAND),
  );
}

// Sitting up: about 110 tall, the tail lying on the ground behind him.
const tBack = `M-34 -4C-44 -16 -42 -44 -28 -62C-20 -72 -8 -78 4 -80`;
const tChest = `M30 -64${zig(30, -64, 34, -30, 4, -3)}C34 -18 32 -8 30 0`;
const tBodyWash = `M-34 -4C-44 -16 -42 -44 -28 -62C-18 -76 2 -84 20 -80C28 -78 30 -70 30 -64${zig(30, -64, 34, -30, 4, -3)}C34 -18 32 -8 30 0L-20 0C-28 0 -32 -2 -34 -4Z`;
const tHaunch = 'M-36 -12C-34 -36 -8 -42 0 -24C4 -14 2 -6 -2 0';
const tBackFoot = paw(-2, -2, 9);
const tLegs = [limb([[14, -40, 12], [16, -20, 11], [17, -4, 10]]), limb([[26, -40, 12], [28, -20, 11], [29, -4, 10]])];
const tFeet = [paw(20, -3), paw(32, -3)];
const tTail = limb([[-30, -6, 12], [-46, -5, 12], [-60, -8, 10], [-70, -16, 6]]);
const tFur = 'M-24 -50l6 3M-12 -64l6 2M-30 -30l5 3';
const HEAD_SIT = 'translate(14 -76) scale(1.15)';

function sitting(mood) {
  return merge(
    {
      lines: [tTail, tBack, tChest, tHaunch, ...tLegs],
      fine: [tFur, tBackFoot, ...tFeet],
      washes: [
        { c: PAL.ochre, o: 0.85, d: `${tBodyWash}${tTail}Z` },
        { c: PAL.terracotta, o: 0.3, d: `${tHaunch}Z` },
        { c: PAL.ochre, o: 0.9, d: `${tBackFoot}${tFeet.join('')}` },
      ],
    },
    place(dogHead(mood), HEAD_SIT),
  );
}

export function sultan({ pose = 'stand', mood = 'plod' } = {}) {
  return pose === 'sit' ? sitting(mood) : standing(mood, pose);
}
/** Where Sultan's mouth is (for the basket handle), in his own coordinates, when standing. */
export const SULTAN_MOUTH = [30 + 36 * 1.15, -72 - 4 * 1.15];

// ---------------------------------------------------------------------------------------------
// THE WOLF. The head faces right with its neck point at (0, 0): a long snout, tall pointed ears, a
// pale cheek and a black nose. No teeth.
const wHead = 'M-14 -8C-18 -22 -8 -34 6 -34C14 -34 20 -31 26 -28L50 -21C56 -19 56 -12 51 -10C40 -6 26 -2 14 2C2 4 -10 2 -14 -8Z';
const wEars = 'M-10 -26L-12 -54L4 -34M8 -34L20 -56L22 -30';
const wInner = 'M-8 -32L-9 -46L0 -35ZM11 -35L18 -48L19 -32Z';
const wCheek = 'M-6 -1C6 4 24 -1 44 -9C32 -8 18 -10 10 -12C2 -12 -4 -8 -6 -1Z';

function wolfHead(mood) {
  const out = {
    lines: [wHead, wEars],
    fine: [],
    washes: [
      { c: PAL.grey, o: 0.95, d: `${wHead}${wEars}Z` },
      { c: PAL.slate, o: 0.35, d: `${wEars}Z` },
      { c: PAL.ink, o: 0.45, d: wInner },
    ],
    whites: [wCheek],
    fills: [dot(52, -16, 3)],
    glints: [],
  };
  if (mood === 'lick') {
    // looking hungrily at the sheep, his pink tongue licking round his nose
    const eye = dot(16, -21, 4);
    const tongue = 'M44 -9C46 -4 54 -4 55 -9C55 -12 52 -13 50 -11';
    out.fine.push(eye, 'M8 -28q8 -4 14 0', tongue, 'M44 -9Q34 -6 26 -9');
    out.whites.push(eye);
    out.fills.push(dot(18, -21, 2.2));
    out.glints.push(dot(18.8, -22, 0.7));
    out.washes.push({ c: PAL.rose, o: 0.95, d: `${tongue}Z` });
  } else if (mood === 'shy') {
    // caught up a tree: eyes squeezed, cheeks pink, a wobbly embarrassed grin and a drop of sweat
    out.fine.push('M8 -25l11 3l-11 4', 'M6 -31q7 -5 14 -1', 'M46 -9q-3 3 -6 0q-3 -3 -6 0q-3 3 -6 0q-3 -3 -6 0');
    out.washes.push({ c: PAL.rose, o: 0.95, d: dot(8, -11, 5.5) });
    const drop = 'M28 -44c-3 4 -6 8 -6 11a6 6 0 0 0 12 0c0 -3 -3 -7 -6 -11Z';
    out.washes.push({ c: PAL.sky, o: 0.9, d: drop });
    out.fine.push(drop);
  } else {
    // sly: a knowing, half-shut eye and a crafty smile
    out.fine.push('M10 -21q6 -3 12 0', 'M9 -27q6 -2 12 1', 'M48 -10Q40 -4 28 -8M28 -8q-3 0 -3 -3');
    out.fills.push('M11 -21q5 -3 10 0q-1 4 -5 4q-4 0 -5 -4Z');
  }
  return out;
}

// Standing on his long thin legs: about 160 long, 125 tall (ear tips).
const wBodyWash = 'M-50 -62C-48 -74 -30 -78 -8 -76C10 -75 26 -78 38 -74C50 -68 52 -54 46 -46C36 -40 20 -44 0 -44C-20 -44 -40 -42 -48 -50C-51 -54 -51 -58 -50 -62Z';
const wBodyLine = 'M-50 -62C-48 -74 -30 -78 -8 -76C2 -75 10 -76 16 -77M42 -70C50 -64 52 -54 46 -46C36 -40 20 -44 0 -44C-20 -44 -40 -42 -48 -50C-51 -54 -51 -58 -50 -62';
const wLegPts = [
  [[-40, -48, 10], [-42, -24, 8], [-40, -4, 7]],
  [[-28, -46, 10], [-26, -24, 8], [-25, -4, 7]],
  [[30, -46, 10], [31, -24, 8], [32, -4, 7]],
  [[42, -46, 10], [44, -24, 8], [46, -4, 7]],
];
const wTail = limb([[-48, -62, 10], [-62, -56, 16], [-70, -42, 16], [-72, -26, 8]]);
const wTailTip = 'M-78 -32C-76 -28 -72 -24 -68 -24C-66 -28 -66 -32 -68 -36Z';
const wFur = 'M-30 -66l6 2M-4 -68l6 2M-64 -50l-5 1M-68 -38l-5 2';
const wFoot = (pts) => {
  const [x, y] = pts[pts.length - 1];
  return oval(x + 3, y + 1.5, 6, 3);
};

function wolfStanding(mood) {
  return merge(
    {
      lines: [wTail, wBodyLine, ...wLegPts.map(limb)],
      fine: [wFur, ...wLegPts.map(wFoot)],
      washes: [
        { c: PAL.grey, o: 0.95, d: `${wBodyWash}${wTail}Z` },
        { c: PAL.grey, o: 0.95, d: `${wLegPts.map(legWash).join('Z')}Z` },
        { c: PAL.slate, o: 0.35, d: `${wTail}Z${legWash(wLegPts[0])}Z${legWash(wLegPts[2])}Z` },
        { c: PAL.slate, o: 0.6, d: wLegPts.map(wFoot).join('') },
      ],
      whites: [wTailTip],
    },
    place(wolfHead(mood), 'translate(34 -72) rotate(-6)'),
  );
}

// Sitting up: about 120 tall (ear tips), the bushy tail lying on the ground behind.
const wsBack = 'M-30 -4C-40 -18 -36 -46 -22 -66C-14 -76 -4 -82 6 -84';
const wsChest = 'M26 -74C32 -56 30 -24 26 0';
const wsBodyWash = 'M-30 -4C-40 -18 -36 -46 -22 -66C-12 -80 10 -88 22 -82C28 -78 28 -76 26 -74C32 -56 30 -24 26 0L-20 0C-26 0 -28 -2 -30 -4Z';
const wsBib = 'M26 -74C31 -58 30 -40 27 -24C20 -34 16 -50 16 -64C18 -70 22 -74 26 -74Z';
const wsHaunch = 'M-32 -12C-30 -36 -6 -40 0 -22C3 -12 0 -4 -4 0';
const wsBackFoot = oval(-2, -2, 9, 3.4);
const wsLegs = [limb([[12, -44, 9], [13, -20, 8], [14, -4, 7]]), limb([[22, -44, 9], [23, -20, 8], [24, -4, 7]])];
const wsFeet = [oval(17, -2.5, 6, 3), oval(27, -2.5, 6, 3)];
const wsTail = limb([[-26, -6, 12], [-44, -6, 16], [-62, -8, 14], [-76, -14, 8]]);
const wsTailTip = 'M-84 -14C-80 -10 -76 -8 -72 -10C-72 -14 -74 -18 -78 -20Z';
// the whispering paw, held up by his mouth
const wsArm = limb([[22, -60, 9], [36, -62, 8], [44, -72, 7]]);
const wsArmPaw = oval(45, -75, 5, 4);

function wolfSitting(mood, whisper) {
  const head = whisper ? 'translate(14 -80) rotate(14)' : 'translate(14 -80)';
  return merge(
    {
      lines: [wsTail, wsBack, wsChest, wsHaunch, ...wsLegs],
      fine: [wsBackFoot, ...wsFeet, 'M-20 -50l6 3M-10 -66l6 2M-48 -12l-4 4M-60 -14l-4 4'],
      washes: [
        { c: PAL.grey, o: 0.95, d: `${wsBodyWash}${wsTail}Z` },
        { c: PAL.slate, o: 0.35, d: `${wsHaunch}Z${wsTail}Z` },
        { c: PAL.slate, o: 0.6, d: `${wsBackFoot}${wsFeet.join('')}` },
      ],
      whites: [wsBib, wsTailTip],
    },
    place(wolfHead(mood), head),
    whisper
      ? {
          lines: [wsArm],
          fine: [wsArmPaw],
          washes: [
            { c: PAL.grey, o: 0.95, d: `${wsArm}Z` },
            { c: PAL.slate, o: 0.6, d: wsArmPaw },
          ],
        }
      : {},
  );
}

export function wolf({ pose = 'stand', mood = 'sly' } = {}) {
  if (pose === 'stand') return wolfStanding(mood);
  return wolfSitting(mood, pose === 'whisper');
}

// ---------------------------------------------------------------------------------------------
// THE CAT: a small ginger tabby with three legs (two behind, one in front), a little red bow at her
// neck and her tail held straight up like a sword. The head faces right, neck point at (0, 0).
const cHead = 'M-14 -12C-16 -26 -6 -34 4 -34C16 -34 24 -26 23 -14C22 -4 14 1 4 1C-6 1 -12 -4 -14 -12Z';
const cEars = 'M-11 -24L-12 -44L1 -34M8 -34L20 -42L20 -22';
const cInner = 'M-9 -29L-9 -39L-2 -34ZM11 -33L17 -38L17 -28Z';
const cWhisk = 'M20 -11l12 -3M20 -8l12 2M19 -6l9 5';
const cBow = 'M-4 2L-12 -4L-12 8ZM-4 2L4 -4L4 8Z';

function catHead(mood) {
  const out = {
    lines: [cHead, cEars],
    fine: [cWhisk, cBow, 'M-6 -32l2 5M2 -34l0 5'],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: `${cHead}${cEars}Z` },
      { c: PAL.rose, o: 0.8, d: cInner },
      { c: PAL.red, o: 0.9, d: cBow },
      { c: PAL.rose, o: 0.9, d: dot(21, -14, 2.4) },
    ],
    whites: ['M6 -2C12 0 18 -4 20 -9C16 -8 12 -8 8 -9C5 -8 4 -5 6 -2Z'],
    fills: [],
    glints: [],
  };
  if (mood === 'pounce') {
    // big round hunting eyes and an "o" of surprise
    const eye = dot(12, -19, 4.6);
    out.fine.push(eye, 'M13 -5q2 -3 4 0q-2 3 -4 0');
    out.whites.push(eye);
    out.fills.push(dot(13.5, -19, 2.8));
    out.glints.push(dot(14.4, -20.2, 0.9));
  } else {
    // brave: chin up, eye shut, three long lashes and a confident smile
    out.fine.push('M7 -20q5 4 10 0', 'M8 -19l-2 3M11 -18l-1 3.4M14 -18l0 3.4', 'M20 -10q-3 4 -7 2');
  }
  return out;
}

// Walking on three legs, her tail straight up: about 90 long, 120 tall (tail tip).
const kBody = 'M-34 -30C-36 -44 -22 -48 -6 -48C8 -48 20 -48 28 -44C36 -38 36 -28 30 -24C20 -20 0 -21 -16 -21C-28 -21 -34 -24 -34 -30Z';
const kBodyLine = 'M-34 -30C-36 -44 -22 -48 -6 -48C2 -48 8 -48 12 -48M30 -40C36 -34 35 -27 30 -24C20 -20 0 -21 -16 -21C-28 -21 -34 -24 -34 -30';
const kLegPts = [
  [[-28, -26, 9], [-34, -12, 7.5], [-38, -3, 7]],
  [[-16, -26, 9], [-12, -12, 7.5], [-10, -3, 7]],
  [[24, -26, 9], [26, -12, 7.5], [28, -3, 7]],
];
const kTail = limb([[-30, -40, 8], [-34, -62, 7], [-34, -90, 6], [-33, -106, 4]]);
const kStripes = 'M-20 -47l2 8M-8 -48l1 9M4 -48l0 8M-33 -60l7 -1M-34 -76l7 0M-34 -92l6 0';
const kFoot = (pts) => {
  const [x, y] = pts[pts.length - 1];
  return oval(x + 2, y + 1, 5, 2.8);
};

function catWalk() {
  return merge(
    {
      lines: [kTail, kBodyLine, ...kLegPts.map(limb)],
      fine: [...kLegPts.map(kFoot)],
      washes: [
        { c: PAL.terracotta, o: 0.85, d: `${kBody}${kTail}Z` },
        { c: PAL.terracotta, o: 0.85, d: `${kLegPts.map(legWash).join('Z')}Z` },
        { c: PAL.red, o: 0.5, d: kStripes },
      ],
      whites: [kLegPts.map(kFoot).join('')],
    },
    { fine: [kStripes] },
    place(catHead('brave'), 'translate(28 -44) rotate(-12)'),
  );
}

// Pouncing: flying forward and down, the one front paw reaching out, the two back legs kicking
// behind, the tail still straight up.
const pBody = 'M-34 -30C-36 -44 -22 -50 -6 -50C8 -50 20 -48 28 -44C36 -38 36 -28 30 -24C20 -20 0 -21 -16 -21C-28 -21 -34 -24 -34 -30Z';
const pLegPts = [
  [[-28, -26, 9], [-44, -20, 7.5], [-56, -18, 7]],
  [[-18, -24, 9], [-30, -10, 7.5], [-40, -4, 7]],
  [[22, -28, 9], [38, -18, 7.5], [50, -14, 7]],
];
const pTail = limb([[-30, -44, 8], [-32, -66, 7], [-32, -92, 6], [-31, -106, 4]]);

function catPounce() {
  const R = 'rotate(14)';
  return merge(
    place(
      {
        lines: [kBodyLine, ...pLegPts.map(limb)],
        fine: [kStripes.split('M-33')[0], ...pLegPts.map(kFoot)],
        washes: [
          { c: PAL.terracotta, o: 0.85, d: pBody },
          { c: PAL.terracotta, o: 0.85, d: `${pLegPts.map(legWash).join('Z')}Z` },
          { c: PAL.red, o: 0.5, d: kStripes.split('M-33')[0] },
        ],
        whites: [pLegPts.map(kFoot).join('')],
      },
      R,
    ),
    {
      lines: [pTail],
      fine: ['M-32 -62l7 -1M-32 -78l7 0M-32 -94l6 0'],
      washes: [
        { c: PAL.terracotta, o: 0.85, d: `${pTail}Z` },
        { c: PAL.red, o: 0.5, d: 'M-32 -62l7 -1M-32 -78l7 0M-32 -94l6 0' },
      ],
    },
    place(catHead('pounce'), 'translate(30 -38) rotate(10)'),
  );
}

export function cat({ pose = 'walk' } = {}) {
  return pose === 'pounce' ? catPounce() : catWalk();
}

// ---------------------------------------------------------------------------------------------
// THE FARMER AND HIS WIFE, running with their arms held out, facing right, feet at y = 0.
const face = (x, y) => {
  const head = dot(x, y, 13);
  return {
    lines: [head],
    fine: [`M${x + 12} ${y - 1}q4 3 0 5`, `M${x + 2} ${y + 6}q5 3 9 -1`],
    washes: [
      { c: PAL.rose, o: 0.45, d: head },
      { c: PAL.rose, o: 0.7, d: dot(x + 1, y + 3, 3.4) },
    ],
    fills: [dot(x + 6, y - 3, 1.8)],
  };
};
const hand = (x, y) => dot(x, y, 4.2);
function armTo(pts) {
  const [x, y] = pts[pts.length - 1];
  return { d: limb(pts), h: hand(x, y) };
}

export function farmer() {
  const shirt = 'M-14 -104C-10 -110 10 -110 14 -104C16 -90 16 -76 14 -64L-14 -64C-16 -76 -16 -90 -14 -104Z';
  const legs = [limb([[-6, -66, 11], [-16, -34, 10], [-30, -8, 9]]), limb([[6, -66, 11], [14, -36, 10], [10, -4, 9]])];
  const boots = 'M-36 -2C-38 -10 -26 -14 -24 -6L-24 0ZM6 0C4 -8 18 -8 20 0Z';
  const arms = [armTo([[10, -100, 9], [30, -98, 8], [44, -108, 7]]), armTo([[6, -98, 9], [26, -88, 8], [42, -88, 7]])];
  const hatBrim = 'M-22 -128C-10 -134 14 -134 26 -128C14 -124 -10 -124 -22 -128Z';
  const hatTop = 'M-12 -130C-12 -146 12 -146 14 -130';
  const f = face(2, -118);
  return merge(
    {
      lines: [...legs, shirt],
      fine: [boots, 'M0 -104L0 -66'],
      washes: [
        { c: PAL.slate, o: 0.8, d: legs.join('Z') + 'Z' },
        { c: PAL.ink, o: 0.6, d: boots },
        { c: PAL.sky, o: 0.85, d: shirt },
      ],
    },
    f,
    {
      lines: [hatBrim, hatTop, ...arms.map((a) => a.d)],
      fine: [...arms.map((a) => a.h), 'M-10 -134l22 0'],
      washes: [
        { c: PAL.ochre, o: 0.9, d: `${hatBrim}${hatTop}Z` },
        { c: PAL.red, o: 0.6, d: 'M-11 -136L13 -136L13 -132L-11 -132Z' },
        { c: PAL.sky, o: 0.85, d: arms.map((a) => a.d).join('Z') + 'Z' },
        { c: PAL.rose, o: 0.6, d: arms.map((a) => a.h).join('') },
      ],
    },
  );
}

export function wife() {
  const bodice = 'M-12 -100C-8 -106 8 -106 12 -100C14 -90 14 -82 12 -74L-12 -74C-14 -82 -14 -90 -12 -100Z';
  const skirt = 'M-12 -76C-22 -56 -34 -30 -40 -14C-20 -8 10 -6 30 -12C26 -30 20 -56 12 -76Z';
  const apron = 'M-2 -74C4 -56 12 -34 16 -14C8 -12 0 -12 -6 -12C-6 -34 -6 -56 -2 -74Z';
  const legs = [limb([[-16, -16, 7], [-24, -6, 6], [-30, -2, 6]]), limb([[10, -14, 7], [14, -6, 6], [18, -2, 6]])];
  const shoes = 'M-36 0C-36 -6 -26 -6 -24 0ZM14 0C14 -6 24 -6 26 0Z';
  const arms = [armTo([[8, -98, 8], [28, -98, 7], [42, -108, 6]]), armTo([[4, -96, 8], [24, -86, 7], [40, -86, 6]])];
  const scarf = 'M-14 -114C-16 -132 -2 -140 8 -136C16 -134 18 -128 16 -122C8 -128 -4 -128 -8 -118C-10 -112 -12 -108 -16 -104C-20 -106 -18 -110 -14 -114Z';
  const knot = 'M-14 -110l-10 6l6 -12Z';
  const f = face(2, -114);
  return merge(
    {
      lines: [...legs, skirt, bodice],
      fine: [shoes, apron],
      washes: [
        { c: PAL.rose, o: 0.6, d: legs.join('Z') + 'Z' },
        { c: PAL.ink, o: 0.6, d: shoes },
        { c: PAL.terracotta, o: 0.75, d: `${skirt}${bodice}` },
      ],
      whites: [apron],
    },
    f,
    {
      lines: [scarf, ...arms.map((a) => a.d)],
      fine: [...arms.map((a) => a.h), knot],
      washes: [
        { c: PAL.red, o: 0.8, d: `${scarf}${knot}` },
        { c: PAL.terracotta, o: 0.75, d: arms.map((a) => a.d).join('Z') + 'Z' },
        { c: PAL.rose, o: 0.6, d: arms.map((a) => a.h).join('') },
      ],
    },
  );
}

// The baby in her wicker basket, with a sky-blue blanket; the handle's top is at (0, 0).
export function basket() {
  const body = 'M-26 -30C-28 -16 -22 -2 -8 0L8 0C22 -2 28 -16 26 -30Z';
  const handle = 'M-22 -30C-22 -52 22 -52 22 -30';
  const head = dot(-6, -36, 9);
  const blanket = 'M-26 -30C-20 -38 -8 -32 0 -34C10 -36 18 -40 26 -30C16 -26 -16 -26 -26 -30Z';
  const weave = 'M-22 -20l44 0M-18 -10l36 0M-10 -28l0 26M0 -28l0 28M10 -28l0 26';
  const t = 'translate(0 46)';
  return place(
    {
      lines: [handle, body],
      fine: [head, weave, 'M-10 -36q4 3 8 0', 'M-8 -45q3 -3 6 0'],
      washes: [
        { c: PAL.ochre, o: 0.9, d: body },
        { c: PAL.terracotta, o: 0.4, d: body },
        { c: PAL.rose, o: 0.45, d: head },
        { c: PAL.rose, o: 0.7, d: dot(-12, -34, 2.4) },
        { c: PAL.sky, o: 0.9, d: blanket },
      ],
      whites: [],
      fills: [dot(-9, -38, 1.3), dot(-2, -38, 1.3)],
    },
    t,
  );
}

// ---------------------------------------------------------------------------------------------
// THE BOAR, hiding: his hairy ear sticking up out of the leaves (base at 0, 0) and his snout.
export function boarEar() {
  const ear = 'M-10 0C-12 -14 -8 -30 4 -40C12 -28 14 -12 10 0Z';
  const inner = 'M-5 -3C-6 -14 -3 -24 3 -31C8 -22 8 -12 5 -3Z';
  return {
    lines: [ear],
    fine: ['M4 -40l1 -7M1 -38l-4 -5M7 -38l5 -4'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: ear },
      { c: PAL.slate, o: 0.3, d: ear },
      { c: PAL.rose, o: 0.95, d: inner },
    ],
  };
}

/** The boar's face peeking out from under the leaves, facing us, its chin at (0, 0): a brown dome
 *  with both eyes squeezed shut ("OUCH!") and a big round pink snout with two nostrils. */
export const BOAR_FACE = 'M-26 2C-28 -16 -16 -30 0 -30C16 -30 28 -16 26 2Z';
export function boarSnout() {
  const face = BOAR_FACE;
  const disc = oval(0, -6, 13, 9.5);
  const eyes = 'M-16 -22l7 3l-7 3M16 -22l-7 3l7 3';
  return {
    lines: [face, disc],
    fine: [eyes, 'M-6 -30l-2 -6M0 -30l0 -7M6 -30l2 -6'],
    washes: [
      { c: PAL.terracotta, o: 0.5, d: face },
      { c: PAL.slate, o: 0.15, d: face },
      { c: PAL.rose, o: 0.95, d: disc },
    ],
    fills: [oval(-4.5, -6, 2, 3.2), oval(4.5, -6, 2, 3.2)],
  };
}
