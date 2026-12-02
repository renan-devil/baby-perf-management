import { PAL, hatch, transformPath, tufts, zed } from '../lib.mjs';
import { compose, dot, gretel, hansel, owl, place } from './characters.mjs';

// Hansel and Gretel, 4: lost in the forest, the children sleep curled up together on the soft moss
// under a big tree, tucked under a blanket of leaves, while a wise old owl keeps watch on a branch.
const ground = 'M0 272C40 270 80 272 112 272M380 268C390 268 396 268 400 268';
const groundFill = 'M0 272C100 268 200 274 300 270C340 268 370 270 400 268L400 300L0 300Z';
// a pool of moonlight on the sleeping children: the night washes leave it out
const pool = 'M118 236C118 190 190 172 262 172C334 172 396 196 396 236C396 278 334 296 262 296C190 296 118 280 118 236Z';
const skyFill = 'M0 0L400 0L400 268C370 270 340 268 300 270C200 274 100 268 0 272Z';
// the big tree on the left: trunk, roots, one long branch out to the right for the owl
const trunk = 'M44 272C56 236 58 180 60 120M112 272C102 236 100 190 104 140';
const roots = 'M44 272C34 276 22 280 12 280M112 272C124 276 136 278 150 280M78 272q2 6 -2 10';
const branch = 'M104 132C140 114 190 104 250 102C270 102 290 106 300 112M104 146C150 126 200 118 252 116';
const crown =
  'M-10 120C-20 90 0 60 30 62C30 30 70 10 104 22C130 0 180 6 196 30C230 24 260 50 246 76C230 96 200 92 180 100C160 120 120 116 100 108C80 124 40 128 20 116C10 124 -4 126 -10 120Z';
const bark = 'M72 220c3 6 3 12 0 18M90 180c-3 6 -3 12 0 16M80 250c2 4 2 8 0 12';
const hole = 'M74 160C70 150 86 146 88 160C88 170 74 170 74 160Z';
// the moss bed and the blanket of leaves
const moss = 'M150 292C160 282 190 278 240 278C300 278 360 280 384 290';
// the blanket of leaves: a scalloped edge of leaves, from the children's shoulders to their feet
const bumps = [[214, 196], [240, 186], [268, 186], [296, 190], [322, 198], [346, 208], [366, 222], [380, 240], [376, 260], [362, 274]];
const blanket = `M206 262C200 240 200 214 214 196${bumps
  .slice(1)
  .map(([x, y], i) => {
    const [px, py] = bumps[i];
    return `Q${(px + x) / 2 + (y - py) * 0.45} ${(py + y) / 2 - (x - px) * 0.45} ${x} ${y}`;
  })
  .join('')}C330 282 260 282 230 278C216 276 208 270 206 262Z`;
// leaves lying on it, turned this way and that, with a vein down the middle
const LEAVES = [[234, 220, -20], [282, 206, 15], [330, 222, -35], [248, 254, 25], [300, 246, -10], [348, 256, 30]];
const leafAt = ([x, y, a]) => transformPath('M-14 0C-8 -9 8 -9 14 0C8 9 -8 9 -14 0Z', `translate(${x} ${y}) rotate(${a})`);
const veinAt = ([x, y, a]) => transformPath('M-12 0L12 0M-2 0l5 -4M4 0l5 4', `translate(${x} ${y}) rotate(${a})`);
const leaves = LEAVES.filter((l, i) => i % 2 === 0).map(leafAt).join('');
const leaves2 = LEAVES.filter((l, i) => i % 2 === 1).map(leafAt).join('');
const leafVeins = LEAVES.map(veinAt).join('');
const S = 1.35;
const G = `translate(268 214) rotate(-90) scale(${S})`;
const H = `translate(262 252) rotate(-90) scale(${S})`;
const moon = 'M352 40C340 52 344 74 362 80C344 86 324 74 324 54C324 38 338 28 352 28C346 30 344 36 352 40Z';

export default compose({
  title: 'The children sleep under a big tree while an owl keeps watch',
  seed: 5104,
  washes: [
    { c: PAL.slate, o: 0.5, d: skyFill + pool, rule: 'evenodd' },
    { c: PAL.sky, o: 0.35, d: skyFill + pool, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.12, d: pool },
    { c: PAL.green, o: 0.75, d: crown },
    { c: PAL.slate, o: 0.25, d: crown },
    { c: PAL.terracotta, o: 0.5, d: 'M44 272C56 236 58 180 60 120L104 140C100 190 102 236 112 272Z' },
    { c: PAL.grey, o: 0.45, d: 'M44 272C56 236 58 180 60 120L104 140C100 190 102 236 112 272Z' },
    { c: PAL.terracotta, o: 0.5, d: 'M104 132C140 114 190 104 250 102C270 102 290 106 300 112L252 116C200 118 150 126 104 146Z' },
    { c: PAL.green, o: 0.5, d: groundFill },
    { c: PAL.slate, o: 0.3, d: groundFill },
    { c: PAL.green, o: 0.7, d: `${moss}Z` },
    { c: PAL.ochre, o: 0.7, d: blanket },
    { c: PAL.green, o: 0.35, d: blanket },
    { c: PAL.terracotta, o: 0.7, d: leaves },
    { c: PAL.green, o: 0.7, d: leaves2 },
    { c: PAL.ochre, o: 0.6, d: moon },
  ],
  whites: moon,
  lines: [ground, trunk, roots, branch, crown, moss, blanket, moon],
  fine: [
    bark,
    hole,
    leafVeins,
    leaves,
    leaves2,
        zed(178, 168, 8),
    zed(194, 148, 10),
    zed(214, 124, 12),
    'M40 70c3-5 8-5 10 0M90 40c3-5 8-5 10 0M150 30c3-5 8-5 10 0M200 60c3-5 8-5 10 0M120 90c3-5 8-5 10 0',
    hatch(20, 288, 120, 290, 6, 7, 160, 3),
    tufts([[16, 274], [390, 272], [140, 278]], 9, 5),
    'M300 30l0 6M297 33l6 0M260 60l0 5M257.5 62.5l5 0',
  ],
  fills: `<path d="${dot(81, 160, 4)}"/>`,
  parts: [
    place(owl(), 'translate(278 84) scale(1.25)'),
    place(gretel({ mood: 'sleep', upper: true }), G),
    place(hansel({ mood: 'sleep', upper: true }), H),
  ],
});
