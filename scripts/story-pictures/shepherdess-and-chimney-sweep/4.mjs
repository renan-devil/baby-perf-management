import { PAL } from '../lib.mjs';
import { H_ARMS, S_ARMS, compose, place, shepherdess, star, sweep } from './characters.mjs';

// The Shepherdess and the Chimney-Sweep, 4: at night, the two sit side by side on the rim of the
// chimney at the very top of a roof, in front of the big round moon, under a sky full of stars, high above all the roofs of the town.
// The chimney-sweep has his arm round her, and she leans her head on his shoulder.
const sky = 'M14 160C4 100 20 34 80 14C150 -6 260 -6 330 14C386 30 400 90 392 160C388 210 380 240 360 262L40 262C22 236 18 200 14 160Z';
// the roofs of the town far below, with a few lit windows
const town =
  'M18 262L18 236L40 214L62 236L62 222L96 200L130 222L130 246L150 230L170 246L170 262ZM230 262L230 238L256 214L282 238L282 226L310 206L338 226L338 244L360 228L382 244L382 262Z';
const windows = 'M30 244h8v8h-8ZM104 228h7v7h-7ZM118 238h7v7h-7ZM244 242h7v7h-7ZM300 232h8v8h-8ZM352 248h7v7h-7Z';
// the nearer roof they sit on, and its chimney with a rim at the top
const roof = 'M40 300L200 238L360 300Z';
const stack = 'M160 262L160 196L240 196L240 262Z';
const rim = 'M152 184L248 184L248 198L152 198Z';
const tiles = 'M110 284l10 -4M90 294l10 -4M300 290l-10 -4M280 280l-10 -4M320 298l-10 -4M126 292l10 -4';
const brickLines = 'M160 222L240 222M160 246L240 246M186 222L186 246M214 198L214 222M214 246L214 256';
const stars = [
  [60, 64, 7], [112, 34, 6], [178, 40, 5], [250, 30, 6.5], [292, 58, 5], [356, 56, 7], [74, 128, 5.5], [348, 150, 5.5], [40, 186, 4.5], [368, 200, 4.5],
]
  .map(([x, y, s]) => star(x, y, s))
  .join('');
const RIM = 188;
// the big round moon rising behind the two of them
const glow = 'M149.4 186A64 62 0 1 1 250.6 186Z';
const glowLine = 'M149.4 186A64 62 0 1 1 250.6 186';
const SH = `translate(176 ${RIM + 50 * 1.12}) scale(1.12)`;
const SW = `translate(222 ${RIM + 50 * 1.12}) scale(1.12)`;

export default compose({
  title: 'On top of the chimney',
  seed: 9404,
  washes: [
    { c: PAL.slate, o: 0.75, d: sky + glow, rule: 'evenodd' },
    { c: PAL.sky, o: 0.45, d: sky + glow, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.22, d: glow },
    { c: PAL.ochre, o: 1, d: stars },
    { c: PAL.slate, o: 0.6, d: town },
    { c: PAL.ochre, o: 0.95, d: windows },
    { c: PAL.terracotta, o: 0.75, d: roof },
    { c: PAL.terracotta, o: 0.85, d: stack + rim },
    { c: PAL.ink, o: 0.3, d: rim },
  ],
  lines: [roof, stack, rim, town],
  fine: [tiles, brickLines, stars, glowLine],
  parts: [
    place(sweep({ arms: [S_ARMS.hug, S_ARMS.side], carry: false, withBase: false, mood: 'kind' }), SW),
    place(shepherdess({ arm: H_ARMS.lap, withBase: false, crook: false, mood: 'closed', tilt: 14 }), SH),
  ],
});
