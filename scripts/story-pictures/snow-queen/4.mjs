import { PAL, tufts } from '../lib.mjs';
import { boat, compose, dot, gerda, oval, place } from './characters.mjs';

// The Snow Queen, 4: in spring, Gerda (in her new red shoes, set beside her in the bow) sits in a
// little boat that drifts down the river, past the reeds and the flowers. Lap, lap, lap.
const B = 'translate(196 250) scale(1.5)';
const G = `${B} translate(-14 18) scale(1.05)`;

// the far bank with its flowers, the river, the reeds in front
const farBank = 'M0 104C60 96 120 106 200 100C270 94 330 104 400 98';
const farFill = `${farBank}L400 64C330 74 270 60 200 68C120 76 60 62 0 72Z`;
const nearBank = 'M0 262C40 256 70 262 96 276C110 284 118 292 120 300';
const nearFill = `${nearBank}L0 300Z`;
const reeds = 'M18 262C16 230 18 200 24 178M34 264C34 236 38 214 46 196M50 268C52 244 58 228 66 216M8 262C4 240 0 226 -2 214';
const cattails = oval(24, 186, 3, 9) + oval(46, 204, 3, 8.5);
const reedLeaves = 'M30 250C40 236 52 230 62 228M14 240C8 228 2 222 -4 220';
const ripples = 'M70 264q10 -4 20 0M300 262q10 -4 20 0M150 284q12 -4 24 0M250 286q12 -4 24 0M330 150q10 -3 20 0M40 150q10 -3 20 0M350 230q12 -4 24 0M60 200q10 -3 20 0M330 190q8 -3 16 0';
const flowers = [[30, 90], [70, 94], [104, 88], [150, 96], [250, 88], [296, 94], [340, 86], [380, 92], [210, 94]];

// the red shoes in the bow
const shoes = 'M36 -31C34 -38 48 -40 52 -33C54 -28 40 -26 36 -31ZM46 -26C44 -33 58 -35 62 -28C64 -23 50 -21 46 -26Z';

export default compose({
  title: 'Gerda drifts down the river in a little boat',
  seed: 9104,
  washes: [
    { c: PAL.green, o: 0.5, d: farFill },
    { c: PAL.green, o: 0.25, d: 'M0 72C60 62 120 76 200 68C270 60 330 74 400 64L400 40C330 54 260 34 200 46C130 58 60 40 0 52Z' },
    { c: PAL.sky, o: 0.38, rule: 'evenodd', d: `${farBank}L400 300L120 300C118 292 110 284 96 276C70 262 40 256 0 262Z${oval(176, 160, 34, 46)}` },
    { c: PAL.green, o: 0.6, d: nearFill },
    { c: PAL.green, o: 0.7, d: 'M18 262C16 230 18 200 24 178L28 180C22 200 22 230 22 262ZM34 264C34 236 38 214 46 196L50 198C42 214 38 236 38 264ZM50 268C52 244 58 228 66 216L69 218C60 230 56 244 54 268Z' },
    { c: PAL.terracotta, o: 0.7, d: cattails },
    ...flowers.map(([x, y], i) => ({ c: i % 2 ? PAL.rose : PAL.ochre, o: 0.85, d: dot(x, y, 3.4) })),
  ],
  lines: [farBank, nearBank, reeds],
  fine: [
    cattails,
    reedLeaves,
    ripples,
    ...flowers.map(([x, y]) => `${dot(x, y, 3.4)}M${x} ${y + 3}l0 7`),
    tufts([[120, 102], [190, 100], [330, 100], [380, 96], [50, 100]], 8, 4),
  ],
  parts: [
    place(
      gerda({
        mood: 'peep',
        upper: true,
        arms: [
          [[-13, -60, 7], [-18, -50, 6.5], [-22, -42, 6]],
          [[13, -60, 7], [20, -52, 6.5], [26, -44, 6]],
        ],
      }),
      G,
    ),
    place({ lines: [], fine: [shoes, 'M39 -33l7 0M49 -28l7 0'], washes: [{ c: PAL.red, o: 0.9, d: shoes }] }, B),
    place(boat(), B),
  ],
});
