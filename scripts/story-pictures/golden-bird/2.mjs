import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { TREE_CROWN, appleTree, compose, feather, goldenBird, oval, place, prince, sparkle } from './characters.mjs';

// The Golden Bird, 2: the youngest prince sits awake under the apple tree at midnight and looks up at
// the golden bird flying off, while one golden feather drifts down towards his hands.
const ground = 'M20 262C100 258 200 262 280 259C330 258 360 261 384 260';
const TREE = 'translate(112 260)';
const BIRD = 'translate(340 50) rotate(-14) scale(0.85)';
const FEATHER = 'translate(322 172) rotate(34)';
const night =
  'M20 160C10 116 26 64 58 40C98 14 170 10 230 10C300 10 352 22 374 54C390 82 388 116 378 144C344 156 310 146 274 150C210 158 110 166 20 160Z';
const glow = oval(326, 56, 60, 46);
const crown = transformPath(TREE_CROWN, TREE);
// the feather's zig-zag way down from the bird
const drift = 'M300 98C292 108 306 116 298 126C292 134 306 140 304 148';
const stars = [[200, 30], [250, 100], [372, 120], [34, 130]];

export default compose({
  title: 'The youngest prince stays awake under the tree as a golden feather drifts down',
  seed: 4102,
  washes: [
    { c: PAL.slate, o: 0.42, d: night + glow + crown, rule: 'evenodd' },
    { c: PAL.sky, o: 0.35, d: night + glow + crown, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.2, d: oval(330, 54, 44, 34) },
    { c: PAL.green, o: 0.4, d: `${ground}L384 284C300 288 100 288 20 284Z` },
  ],
  lines: [ground],
  fine: [...stars.map(([x, y], i) => sparkle(x, y, 4 + (i % 2))), tufts([[40, 262], [200, 261], [370, 260]], 9, 5), hatch(40, 274, 360, 274, 12, 7, 168, 6)],
  once: `<path d="${drift}" stroke-dasharray="3 5"/>`,
  parts: [
    place(appleTree(), TREE),
    place(goldenBird({ wings: 'down' }), BIRD),
    place(feather(), FEATHER),
    place(
      prince({
        mood: 'up',
        tilt: 8,
        legs: [
          [[-9, -54, 11], [-20, -66, 10.5], [-27, -64, 10], [-31, -50, 8.5]],
          [[9, -54, 11], [20, -66, 10.5], [27, -64, 10], [31, -50, 8.5]],
        ],
        arms: [
          [[-15, -92, 8.5], [-22, -78, 8], [-24, -66, 7.5], [-26, -66, 7.5]],
          [[15, -92, 8.5], [26, -102, 8], [34, -116, 7.5], [38, -128, 7.5]],
        ],
      }),
      'translate(250 316) scale(1.22)',
    ),
  ],
});
