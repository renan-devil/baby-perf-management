import { PAL, hatch } from '../lib.mjs';
import { at, compose, dot, kai, limb, oval, place, sledge, sleigh, snowQueen, snowflake } from './characters.mjs';

// The Snow Queen, 3: in the snowy square, Kai has tied his little sledge behind a great white
// sleigh, driven by a tall lady in white fur; and up it flies, out of the town, through the snow.
const SL = 'translate(256 150) rotate(-14) scale(1.12)';
const SD = 'translate(96 226) rotate(-10) scale(1.15)';
const Q = `${SL} translate(-26 -40) scale(1)`;
const KT = `${SD} translate(-8 9) scale(0.86)`;

// the rope from the back of the sleigh to the front of the sledge, and the reins
const [rx0, ry0] = at(-80, -30, SL);
const [rx1, ry1] = at(38, -12, SD);
const rope = `M${rx0} ${ry0}C${rx0 - 30} ${ry0 + 40} ${rx1 + 30} ${ry1 - 10} ${rx1} ${ry1}`;
const [hx, hy] = at(41, -22, Q);
const [fx, fy] = at(96, -63, SL);
const reins = `M${hx} ${hy}Q${(hx + fx) / 2} ${(hy + fy) / 2 + 6} ${fx} ${fy}`;

// Kai's legs stretched out along the sledge (sledge coordinates), his feet against the front
const legs = [limb([[-6, -18, 9], [12, -20, 8.5], [26, -20, 8]]), limb([[-2, -16, 9], [14, -17, 8.5], [28, -16, 8]])];
const shoes = oval(31, -22, 4, 5.5) + oval(33, -17, 4, 5.5);

// the town square below: snowy roofs, a lamp post, the snow on the ground
const roofs = 'M0 262L22 240L50 262M40 262L70 232L104 262M300 262L330 238L360 262M346 262L372 244L400 262';
const walls = 'M6 262L6 300M44 262L44 300M100 262L100 300M306 262L306 300M356 262L356 300M396 262L396 300';
const lamp = 'M200 300L200 248M192 248L208 248L204 238L196 238Z';
const snowLine = 'M0 286C60 282 140 288 200 284C260 280 340 288 400 284';
const flakes = [[40, 40, 6, 0], [120, 30, 5, 20], [190, 60, 7, 10], [360, 40, 6, 30], [330, 210, 5, 15], [60, 140, 6, 25], [230, 230, 5, 5], [380, 140, 5, 10], [150, 120, 4, 0]];
const dots = [[90, 80], [160, 170], [20, 200], [250, 30], [300, 80], [390, 90], [260, 200], [180, 260], [70, 190], [340, 170]];

export default compose({
  title: 'Kai’s sledge is tied behind the great white sleigh',
  seed: 9103,
  washes: [
    { c: PAL.slate, o: 0.2, d: 'M0 0L400 0L400 40C360 52 320 36 280 46C240 56 200 40 160 50C120 58 70 40 0 50Z' },
    { c: PAL.sky, o: 0.25, d: 'M0 0L400 0L400 22C340 30 300 20 250 28C190 36 120 20 0 30Z' },
    { c: PAL.slate, o: 0.35, d: 'M0 262L22 240L50 262L40 262L70 232L104 262L100 300L0 300ZM300 262L330 238L360 262L346 262L372 244L400 262L400 300L300 300Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M6 268L100 268L100 300L6 300ZM306 268L396 268L396 300L306 300Z' },
    { c: PAL.sky, o: 0.3, d: `${snowLine}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.6, d: lamp },
    { c: PAL.ochre, o: 0.7, d: 'M196 240L204 240L206 246L194 246Z' },
  ],
  whites: 'M0 264L22 242L50 264L44 258L22 236ZM40 264L70 234L104 264L98 258L70 228ZM300 264L330 240L360 264L354 258L330 234ZM346 264L372 246L400 264L394 258L372 240Z',
  lines: [roofs, rope, snowLine],
  fine: [
    walls,
    lamp,
    reins,
    ...flakes.map(([x, y, r, t]) => snowflake(x, y, r, t)),
    // speed lines behind the sleigh
    'M118 88l-40 10M128 112l-46 12M150 64l-36 9',
    hatch(130, 294, 270, 296, 8, 6, 170, 3),
  ],
  fills: dots.map(([x, y]) => `<path d="${dot(x, y, 1.6)}"/>`).join(''),
  parts: [
    place(snowQueen(), Q),
    place(sleigh(), SL),
    place(kai({ mood: 'wow', upper: true, arms: [[[-13, -60, 7], [-2, -52, 6.5], [10, -48, 6]], [[13, -60, 7], [22, -54, 6.5], [32, -50, 6]]] }), KT),
    place({ lines: legs, fine: [shoes], washes: [{ c: PAL.slate, o: 0.65, d: legs.map((d) => `${d}Z`).join('') }, { c: PAL.terracotta, o: 0.7, d: shoes }, { c: PAL.grey, o: 0.55, d: shoes }] }, SD),
    place(sledge(), SD),
  ],
});
