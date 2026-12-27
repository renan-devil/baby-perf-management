import { PAL, hatch } from '../lib.mjs';
import { bareTree, compose, flakeField, merge, mole, moleScarf, place } from './characters.mjs';

// The Wild Wood, 1 (cover): the little Mole, in his warm scarf, stands all alone at the edge of the
// Wild Wood on a grey winter afternoon. The bare, twisty trees crowd together, dark, and the first
// snowflakes are falling. The Mole and the Rat are the ones from The River Bank and Mr Toad and the
// Open Road; this story's new things (Badger, the lantern, the trees, the door…) are in characters.mjs.
const MT = 'translate(104 254) scale(1.95)';

// the snowy field, and the dark wood beyond it on the right
const ground = 'M0 236C70 230 140 238 200 234C260 230 330 236 400 232';
const wood = 'M176 236C178 150 192 110 212 84C230 62 250 44 272 40C300 34 326 46 350 34C378 22 398 28 410 30L410 236Z';
const trees = [
  [214, 238, { h: 170, w: 18, lean: -14, seed: 4, twist: 7 }],
  [262, 236, { h: 214, w: 24, lean: 10, seed: 7, twist: 8 }],
  [318, 240, { h: 196, w: 22, lean: -10, seed: 2, twist: 9 }],
  [372, 236, { h: 226, w: 26, lean: 8, seed: 9, twist: 7 }],
];
const dark = [
  { c: PAL.ink, o: 0.55 },
  { c: PAL.slate, o: 0.6 },
];

export default compose({
  title: 'The Wild Wood',
  seed: 9401,
  washes: [
    { c: PAL.grey, o: 0.5, d: `M-10 -10L410 -10L410 236L-10 236Z` },
    { c: PAL.slate, o: 0.25, d: `M-10 -10L410 -10L410 236L-10 236Z` },
    { c: PAL.slate, o: 0.45, d: wood },
    { c: PAL.sky, o: 0.3, d: 'M0 262C90 256 200 266 400 258L400 300L0 300Z' },
    { c: PAL.slate, o: 0.35, d: 'M60 260C80 254 140 254 150 260C130 266 80 266 60 260Z' },
  ],
  lines: [ground],
  fine: [hatch(20, 282, 380, 286, 7, 6, 168, 41)],
  parts: [
    ...trees.map(([x, y, o]) => place(bareTree({ ...o, fill: dark }), `translate(${x} ${y})`)),
    place(merge(mole({ mood: 'happy', look: 1 }), moleScarf()), MT),
    flakeField(0, 6, 400, 220, 34, 17),
  ],
});
