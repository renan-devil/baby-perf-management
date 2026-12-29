import { PAL, tufts } from '../lib.mjs';
import { babyWren, bear, compose, merge, nest, place } from './characters.mjs';

// The Wren and the Bear, 2: the big Bear pushes his nose into the bush and finds a small round nest
// of moss, with five baby Wrens inside. Cheep, cheep, cheep! They shout at him, beaks wide open.
const ground = 'M0 252C90 248 180 254 270 250C330 248 370 251 400 249';
// the bush: a low leafy mound on the left, with the nest sitting in its top
const bush =
  'M0 196C8 180 26 176 38 186M156 186C170 178 186 186 186 200C196 206 196 222 186 230C194 240 190 250 184 252';
const bushFill = 'M0 196C8 180 26 176 38 186L156 186C170 178 186 186 186 200C196 206 196 222 186 230C194 240 190 250 184 252L0 252Z';
const leafMarks = 'M12 214q6 -4 12 0M170 214q6 -4 12 0M40 240q6 -4 12 0M150 242q6 -4 12 0M96 244q6 -4 12 0';
const NEST = 'translate(96 200) scale(2.2)';
const BEAR = 'translate(300 258) scale(0.9)';
// five shouting babies along the rim, beaks wide open, fanning out round the bear's nose
const BABIES = [
  [34, 178, -112],
  [64, 170, -92],
  [96, 167, -72],
  [128, 170, -52],
  [156, 178, -32],
].map(([x, y, a]) => `translate(${x} ${y}) rotate(${a}) scale(2.3)`);
// shouts: short lines bursting from the beaks
const shouts = 'M214 152l10 -7M218 166l12 -2M196 130l6 -10M144 104l3 -11M100 98l0 -11M56 104l-3 -11M14 126l-8 -7';

export default compose({
  title: 'The bear pokes his big nose into a little mossy nest, and five baby wrens shout at him with their beaks wide open',
  seed: 7102,
  washes: [
    { c: PAL.green, o: 0.36, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.55, d: bushFill },
    { c: PAL.slate, o: 0.12, d: bushFill },
  ],
  lines: [bush, ground],
  fine: [leafMarks, shouts, tufts([[230, 258], [300, 266], [384, 258], [40, 284], [180, 290]], 10, 7)],
  parts: [
    place(bear({ head: 20, mood: 'surprised' }), BEAR),
    place(nest(), NEST),
    merge(...BABIES.map((t) => place(babyWren(), t))),
  ],
});
