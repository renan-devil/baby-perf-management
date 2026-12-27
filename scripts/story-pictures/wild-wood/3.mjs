import { PAL, hatch } from '../lib.mjs';
import { compose, flakeField, limb, merge, mole, moleScarf, moleWorry, peeper, place } from './characters.mjs';

// The Wild Wood, 3: deep in the dim wood, the trees crowd close together. The Mole stops and looks
// around, a little worried, and out of holes in the old trunks pairs of small shy eyes peep at him
// (blink, blink): only the little creatures of the wood, curious about him. A few snowflakes fall.
const MT = 'translate(204 268) scale(1.9)';

// big old trunks, close together, going up out of the picture
const trunk = (x, w, lean, seed, foot = 264) =>
  limb([
    [x, foot, w * 1.08],
    [x + lean * 0.3 + Math.sin(seed) * 4, 200, w * 0.92],
    [x + lean * 0.7, 90, w * 0.84],
    [x + lean, -20, w * 0.78],
  ]);
const trunks = [trunk(40, 62, -10, 1, 284), trunk(122, 40, 14, 2, 262), trunk(300, 46, -12, 3, 264), trunk(370, 58, 8, 4, 288)];
const far = [trunk(166, 18, 4, 5, 236), trunk(258, 20, -4, 6, 238)];
// the trunks' feet, flaring into roots in the snow
const roots = 'M6 284C-4 290 -10 292 -16 296M74 284C84 290 92 292 100 296M100 262C94 266 88 268 82 270M144 262C150 266 156 268 162 270M276 264C270 268 264 270 258 272M324 264C330 268 336 270 342 272M338 288C330 292 324 294 316 298M402 288C410 292 414 294 420 296';
const branches = [];
const twigs = 'M141 120l18 -16l14 -2M159 104l2 -12M283 150l-20 -14l-12 0M263 136l-4 -12M69 60l20 -14l10 -2';
const bark = 'M30 200q4 -14 0 -28M52 120q-3 -10 0 -20M118 230q3 -10 0 -18M372 150q4 -14 0 -26M390 250q-3 -10 0 -18M300 80q3 -10 0 -18';
const ground = 'M0 262C100 256 300 264 400 258';
const all = (list) => list.map((d) => `${d}Z`).join('');

export default compose({
  title: 'Eyes in the Wild Wood',
  seed: 9403,
  washes: [
    { c: PAL.slate, o: 0.35, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.grey, o: 0.4, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.slate, o: 0.4, d: all(far) },
    { c: PAL.slate, o: 0.75, d: all(trunks) + all(branches) },
    { c: PAL.ink, o: 0.4, d: all(trunks) },
    { c: PAL.sky, o: 0.3, d: `${ground}L410 310L-10 310Z` },
  ],
  lines: [...trunks, ...branches, ground],
  fine: [...far, bark, roots, twigs, 'M150 280q20 -6 40 0M250 286q16 -5 32 0', hatch(20, 290, 380, 292, 6, 5, 168, 33)],
  parts: [
    peeper(44, 150, { look: 1, r: 12 }),
    peeper(124, 196, { look: 1, r: 10 }),
    peeper(300, 108, { look: -1, r: 11 }),
    peeper(372, 206, { look: -1, r: 12 }),
    place(merge(mole({ mood: 'happy', look: -1 }), moleScarf(), moleWorry()), MT),
    flakeField(150, 10, 260, 160, 8, 23, 1.4, 2.4),
  ],
});
