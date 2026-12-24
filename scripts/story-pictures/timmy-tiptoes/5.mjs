import { PAL, tufts } from '../lib.mjs';
import { compose, dot, goody, gust, leaf, merge, place, timmy, tree, treeTop } from './characters.mjs';

// The Tale of Timmy Tiptoes, 5: one windy night a great gust blows the top off the old tree, and
// Timmy, thin again, jumps out and away to Goody, who waits for him with open arms.
const TREE = 'translate(282 322) scale(1.05)';
const TOP = 'translate(340 96) rotate(28) scale(0.8)';
const TIMMY = 'translate(206 140) rotate(-22) scale(-1.3 1.3)';
const GOODY = 'translate(86 272) scale(1.25)';

const ground = 'M0 270C80 268 160 272 240 270C300 269 360 272 400 270';
const moon = dot(60, 50, 20);
const winds = [gust(120, 40, 140, 1), gust(10, 120, 110, 2), gust(250, 22, 100, 3), gust(130, 232, 80, 4)].join('');
// little marks of the snap at the top of the trunk, and of Timmy's jump
const snap = 'M258 86l-6 -8M282 74l0 -10M306 82l6 -6';
const jump = 'M244 118c8 -4 14 -10 18 -18M236 106c6 -4 10 -8 12 -14';
const leaves = merge(leaf(160, 70, 6, 30, PAL.ochre), leaf(220, 50, 6, -50, PAL.terracotta), leaf(372, 150, 6, 60, PAL.ochre), leaf(140, 190, 5, -20, PAL.red));

export default compose({
  title: 'The wind blows the top off the old tree',
  seed: 9205,
  washes: [
    { c: PAL.slate, o: 0.36, d: `M0 0L400 0L400 270C300 272 100 268 0 270Z${moon}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.55, d: moon },
    { c: PAL.green, o: 0.3, d: 'M0 266C80 264 160 268 240 266C300 265 360 268 400 266L400 298L0 298Z' },
    { c: PAL.slate, o: 0.25, d: 'M0 266C80 264 160 268 240 266C300 265 360 268 400 266L400 298L0 298Z' },
  ],
  lines: [ground, moon],
  fine: [winds, snap, jump, tufts([[30, 270], [170, 271], [390, 270]], 8, 6)],
  parts: [
    leaves,
    place(tree({ top: 'broken', branches: true }), TREE),
    place(treeTop(), TOP),
    place(goody({ mood: 'happy', arms: 'reach', tail: 'full' }), GOODY),
    place(timmy({ mood: 'happy', body: 'leap', tail: 'stream', plump: 0 }), TIMMY),
  ],
});
