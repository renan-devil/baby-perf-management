import { PAL, hatch } from '../lib.mjs';
import { at, beech, compose, flakeField, glow, lantern, merge, mole, moleScarf, place, rat } from './characters.mjs';

// The Wild Wood, 6: "Oh, Ratty!" The Rat holds up his lantern at the old beech tree, and the Mole
// jumps out of the hollow and flings his paws round his friend in a big hug. Little marks of joy
// fly up around them. The snow is still falling.
const BT = 'translate(92 270) scale(1.4)';
const MT = 'translate(196 240) rotate(22) scale(1.55)';
const RT = 'translate(312 272) scale(1.6)';

// the Mole leaps, his paws thrown out to hug the Rat
const moleArms = [
  [
    [-14, -40, 6],
    [-24, -48, 5.5],
    [-30, -58, 5],
  ],
  [
    [14, -40, 6],
    [27, -48, 5.5],
    [40, -52, 5],
  ],
];
// the Rat: the lantern up high in his right paw, the left one open to catch his friend
const ratArms = [
  [
    [-14, -55, 6.5],
    [-27, -50, 6],
    [-39, -50, 5.5],
  ],
  [
    [14, -55, 6.5],
    [27, -66, 6],
    [30, -86, 5.5],
  ],
];
const ratty = merge(rat({ mood: 'smile', arms: ratArms }), place(lantern(), 'translate(30 -86)'));
const [lx, ly] = at(30, -66, RT);
const ground = 'M0 262C100 256 300 266 400 258';
const joy = 'M236 112l-2 -13M256 112l4 -12M216 120l-8 -9M150 200l-10 2M152 222l-10 6';

export default compose({
  title: 'Ratty finds the Mole',
  seed: 9406,
  washes: [
    { c: PAL.slate, o: 0.65, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.grey, o: 0.3, d: 'M-10 -10L410 -10L410 262L-10 262Z' },
    { c: PAL.sky, o: 0.35, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.2, d: `${ground}L410 310L-10 310Z` },
    ...glow(lx, ly + 10, 130, 0.32),
  ],
  lines: [ground],
  fine: [joy, hatch(20, 292, 380, 294, 6, 5, 168, 66)],
  parts: [place(beech(), BT), place(ratty, RT), place(merge(mole({ mood: 'smile', arms: moleArms }), moleScarf()), MT), flakeField(230, 6, 400, 120, 14, 61)],
});
