import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, limb, moleSit, place, ripples, twinkle } from './characters.mjs';

// The River Bank, 3: the Mole has never seen a river before. He sits on the grassy bank, his paws
// in his lap, and gazes and gazes at it: big and shiny, sparkling in the sun, twisting away into
// the distance and gurgling as it goes (glug, glug, gurgle). Bulrushes grow at the water's edge.
const MT = 'translate(118 236) scale(1.9)';

// the river winds towards us from far away, wider and wider
const river = 'M272 106C300 106 330 108 352 110C330 130 336 150 372 170C400 186 400 200 400 200L400 300L150 300C186 270 214 240 210 210C206 180 240 150 260 130C270 118 276 110 272 106Z';
const bankNear = 'M150 300C186 270 214 240 210 210C206 180 240 150 260 130C270 118 276 110 272 106';
const bankFar = 'M352 110C330 130 336 150 372 170C386 178 394 186 400 192';
const horizon = 'M0 106C100 102 200 108 272 106M352 110C370 110 386 108 400 108';
// sparkles and gurgles on the water
const sparkles = [
  [300, 152, 8],
  [262, 214, 10],
  [350, 232, 10],
  [302, 272, 8],
  [376, 276, 7],
  [322, 124, 5],
];
const gurgles = 'M236 254c4 -6 10 -6 12 0c2 6 -6 8 -8 2M330 186c4 -6 10 -6 12 0c2 6 -6 8 -8 2M282 236c3 -4 8 -4 9 0';
// bulrushes at the water's edge
const rush = (x, y, h, b) => ({
  stem: `M${x} ${y}C${x + b * 0.4} ${y - h * 0.5} ${x + b} ${y - h * 0.8} ${x + b} ${y - h}`,
  head: limb([
    [x + b, y - h + 4, 6],
    [x + b + 0.4, y - h - 6, 6.4],
    [x + b + 0.6, y - h - 16, 5.6],
  ]),
});
const rushes = [rush(206, 250, 70, 4), rush(216, 246, 86, -6), rush(226, 236, 60, 8)];
const reedLeaves = 'M200 252C196 230 190 214 178 202M222 244C228 224 238 212 250 206';

// the Mole's paws resting in his lap
const lap = [
  [
    [-14, -40, 6],
    [-18, -30, 5.5],
    [-8, -24, 5],
  ],
  [
    [14, -40, 6],
    [18, -30, 5.5],
    [8, -24, 5],
  ],
];

export default compose({
  title: 'The Mole sees the river',
  seed: 9303,
  washes: [
    { c: PAL.green, o: 0.5, d: 'M0 106C100 102 200 108 272 106C276 110 270 118 260 130C240 150 206 180 210 210C214 240 186 270 150 300L0 300Z' },
    { c: PAL.green, o: 0.45, d: `M352 110C370 110 386 108 400 108L400 192C394 186 386 178 372 170C336 150 330 130 352 110Z` },
    { c: PAL.sky, o: 0.7, d: river },
    { c: PAL.slate, o: 0.15, d: 'M210 210C214 240 186 270 150 300L230 300C250 270 240 240 230 210Z' },
    { c: PAL.terracotta, o: 0.7, d: rushes.map((r) => `${r.head}Z`).join('') },
    { c: PAL.green, o: 0.6, d: 'M200 252C196 230 190 214 178 202L186 204C196 220 200 236 204 252ZM222 244C228 224 238 212 250 206L246 212C236 220 230 232 226 246Z' },
    { c: PAL.ochre, o: 0.65, d: 'M52 58a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z' },
  ],
  lines: [bankNear, bankFar, horizon, ...rushes.map((r) => r.head)],
  fine: [
    ...rushes.map((r) => r.stem),
    reedLeaves,
    ...sparkles.map(([x, y, s]) => twinkle(x, y, s)),
    gurgles,
    ripples([
      [240, 180, 20],
      [290, 196, 26],
      [356, 202, 22],
      [254, 286, 24],
      [330, 258, 26],
      [320, 140, 18],
      [370, 140, 14],
    ]),
    'M52 58a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z',
    'M130 68q6 -6 12 0q6 -6 12 0',
    tufts(
      [
        [26, 120],
        [190, 118],
        [36, 270],
        [170, 196],
        [380, 128],
      ],
      10,
      13,
    ),
    hatch(14, 286, 130, 288, 4, 6, 168, 31),
  ],
  whites: 'M246 194c8 -2 16 -2 22 0c-6 2 -16 2 -22 0ZM312 210c8 -2 18 -2 26 0c-8 2 -18 2 -26 0ZM270 252c8 -2 16 -2 22 0c-6 2 -16 2 -22 0ZM334 162c6 -2 12 -2 18 0c-6 2 -12 2 -18 0Z',
  parts: [place(moleSit({ mood: 'happy', look: 1, arms: lap }), MT)],
});
