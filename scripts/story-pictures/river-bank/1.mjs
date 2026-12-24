import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, flowers, molePop, oval, place } from './characters.mjs';

// The River Bank, 1 (cover): pop! The Mole, who has been spring-cleaning all morning (white
// splashes of paint on his black fur), digs up out of the ground and throws his paws up in the
// air in a sunny spring meadow full of flowers. Little clods of earth fly about. The Mole and the
// Rat are the ones from Mr Toad and the Open Road; this story's extra things are in characters.mjs.
const MT = 'translate(200 262) scale(2.1)';

// the hole he has dug, and the little hill of fresh earth around it
const hole = oval(200, 200, 40, 7);
const mound = 'M112 236C130 214 148 202 162 200M238 200C254 202 272 214 290 236';
const moundFill = 'M104 238C126 214 150 199 200 198C250 199 274 214 296 238C236 246 164 246 104 238Z';
// the far edge of the meadow, behind him
const ground = 'M0 152C50 146 110 150 156 148M244 148C300 146 350 150 400 146';
const groundFill = 'M0 152C50 146 110 150 156 148L244 148C300 146 350 150 400 146L400 300L0 300Z';
const sun = dot(340, 52, 20);
// clods of earth flying, with little motion marks
const clods = [
  [118, 170, 4.6],
  [140, 128, 3.4],
  [266, 120, 4],
  [292, 172, 3.6],
  [96, 206, 3],
];
const clodMarks = 'M112 180l-6 6M134 136l-5 5M274 128l6 5M298 180l6 4M90 214l-5 4';

const meadow = flowers([
  [34, 214, PAL.red, 1.5],
  [74, 252, PAL.rose, 1.6],
  [40, 290, PAL.ochre, 1.7],
  [86, 188, PAL.ochre, 1.1],
  [312, 206, PAL.red, 1.4],
  [350, 250, PAL.rose, 1.7],
  [372, 186, PAL.ochre, 1.2],
  [318, 292, PAL.red, 1.6],
  [150, 288, PAL.rose, 1.4],
  [254, 284, PAL.ochre, 1.4],
  [24, 172, PAL.rose, 1],
  [130, 166, PAL.red, 0.9],
  [276, 166, PAL.rose, 0.9],
  [390, 290, PAL.rose, 1.2],
]);

export default compose({
  title: 'The River Bank',
  seed: 9301,
  washes: [
    { c: PAL.green, o: 0.5, d: groundFill },
    { c: PAL.green, o: 0.25, d: 'M0 236C120 230 280 238 400 232L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.6, d: moundFill },
    { c: PAL.ochre, o: 0.3, d: moundFill },
    { c: PAL.ink, o: 0.7, d: hole },
    { c: PAL.ochre, o: 0.72, d: sun },
    { c: PAL.terracotta, o: 0.75, d: clods.map(([x, y, r]) => dot(x, y, r)).join('') },
    { c: PAL.sky, o: 0.3, d: 'M30 60C40 44 70 44 78 56C92 50 108 60 102 72C80 78 46 78 30 60Z' },
  ],
  lines: [ground, mound, sun],
  fine: [
    hole,
    rays(340, 52, 26, 38, 12, 6),
    clods.map(([x, y, r]) => dot(x, y, r)).join(''),
    clodMarks,
    'M30 60C40 44 70 44 78 56C92 50 108 60 102 72',
    // two birds singing in the sky (tweet, tweet!)
    'M150 54q6 -6 12 0q6 -6 12 0M196 36q5 -5 10 0q5 -5 10 0',
    tufts(
      [
        [14, 156],
        [110, 252],
        [200, 266],
        [290, 254],
        [360, 160],
        [96, 296],
        [214, 296],
      ],
      10,
      7,
    ),
    hatch(20, 274, 380, 276, 8, 6, 168, 11),
    ...meadow.fine,
  ],
  parts: [{ washes: meadow.washes }, place(molePop({ mood: 'happy', look: 0 }), MT)],
});
