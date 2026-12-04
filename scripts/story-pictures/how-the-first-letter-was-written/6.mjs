import { PAL, hatch, tufts } from '../lib.mjs';
import { at, bark, compose, oval, place, stranger, tree } from './characters.mjs';

// How the First Letter Was Written, 6: the Stranger walks up the hill through the woods, crunch,
// crunch, carrying Taffy's piece of bark carefully under his arm; the cave is far away at the top.
const hill = 'M0 276C100 270 190 246 260 206C310 178 350 156 400 146';
const hillWash = `${hill}L400 300L0 300Z`;

// a tiny cave far away at the top of the hill
const cave = 'M352 154C350 132 360 120 372 120C384 120 392 132 392 150';
const door = 'M364 152C364 140 368 134 373 134C378 134 381 140 381 150';

const M = 'translate(196 248) rotate(-8) scale(1.3)';
const man = stranger({ legs: 'walk', lean: 6, mouth: 'smile', arms: [[[-4, -52], [-14, -34], [-20, -18]], [[4, -52], [12, -34], [20, -28]]] });
const [hx, hy] = at(M, ...man.hands[1]);

// leaves crunching under his feet
const leaves = [oval(150, 262, 4, 2), oval(232, 238, 4, 2), oval(262, 222, 4, 2), oval(120, 268, 3, 2)].join('');

export default compose({
  title: 'The Stranger walks up the hill with the bark under his arm',
  seed: 716,
  washes: [
    { c: PAL.green, o: 0.4, d: hillWash },
    { c: PAL.ochre, o: 0.2, d: 'M0 290C120 284 220 262 300 222L400 200L400 300L0 300Z' },
    { c: PAL.grey, o: 0.6, d: `${cave}Z` },
    { c: PAL.slate, o: 0.55, d: `${door}Z` },
    { c: PAL.terracotta, o: 0.6, d: leaves },
  ],
  lines: [hill, cave],
  fine: [door, leaves, 'M140 254l-4 -6M146 252l0 -7M226 230l-3 -6M232 228l1 -7', hatch(30, 286, 200, 270, 8, 6, 160, 3), tufts([[24, 276], [300, 186], [330, 168]], 8, 4)],
  parts: [
    place(tree(150, 20, 11), 'translate(70 280)'),
    place(tree(100, 14, 12), 'translate(300 186)'),
    place(man, M),
    place(bark(34, 24), `translate(${hx - 6} ${hy - 6}) rotate(-12)`),
  ],
});
