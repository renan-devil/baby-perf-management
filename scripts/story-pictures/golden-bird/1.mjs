import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { TREE_CROWN, appleTree, compose, dot, goldenBird, oval, place, sparkle } from './characters.mjs';

// The Golden Bird, 1 (cover): a shining golden bird flies over the King's apple tree, hung with golden
// apples, under a dark blue night sky.
const ground = 'M20 262C100 258 200 262 280 259C330 258 360 261 384 260';
const TREE = 'translate(134 260)';
const BIRD = 'translate(318 78) rotate(-8) scale(1.2)';
// the night: a loose blot of dark blue behind the tree and the bird, with cream paper all round; the
// tree's crown and the bird's glow are left out of it, so their colours stay bright
const night =
  'M30 226C14 180 20 110 44 70C68 30 130 18 200 16C280 14 346 30 370 72C390 110 388 170 372 220C330 234 280 220 230 228C170 236 100 226 30 226Z';
const glow = oval(306, 86, 74, 60);
const crown = transformPath(TREE_CROWN, TREE);
const moon = 'M58 26C48 36 48 54 60 62C44 64 32 52 34 38C36 26 48 20 58 26Z';
const stars = [[110, 34], [48, 130], [350, 170], [262, 170], [216, 26]];

export default compose({
  title: 'A shining golden bird flies over the golden-apple tree at night',
  seed: 4101,
  washes: [
    { c: PAL.slate, o: 0.5, d: night + glow + crown, rule: 'evenodd' },
    { c: PAL.sky, o: 0.4, d: night + glow + crown, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.22, d: oval(308, 84, 58, 46) },
    { c: PAL.green, o: 0.4, d: `${ground}L384 284C300 288 100 288 20 284Z` },
    { c: PAL.ochre, o: 0.55, d: moon },
  ],
  whites: stars.map(([x, y]) => dot(x, y, 2.2)).join(''),
  lines: [ground, moon],
  fine: [...stars.map(([x, y], i) => sparkle(x, y, 5 + (i % 2))), tufts([[40, 262], [300, 260], [370, 260]], 9, 4), hatch(40, 274, 360, 274, 12, 7, 168, 3)],
  parts: [place(appleTree(), TREE), place(goldenBird({ wings: 'up' }), BIRD)],
});
