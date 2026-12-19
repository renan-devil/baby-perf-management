import { PAL, tufts } from '../lib.mjs';
import { CH_LEGS, TREE_SEATS, at, bird, child, compose, peachTree, place, starFlower } from './characters.mjs';

// The Selfish Giant, 6: the children have crept in through a little hole in the wall and are
// sitting in the branches of the trees, and the trees are so glad to have them back that they
// have covered themselves with pink blossom. The birds fly about and sing.
const TREE = 'translate(196 290) scale(1.2)';
const clumps = [
  [0, -204, 46, 28],
  [-60, -208, 32, 22],
  [60, -206, 32, 22],
  [-110, -150, 26, 22],
  [110, -156, 26, 22],
  [-2, -150, 20, 16],
];
const grass = 'M0 270C100 262 300 262 400 270L400 300L0 300Z';
const seat = (k) => at(TREE_SEATS[k][0], TREE_SEATS[k][1], TREE);
const [lx, ly] = seat('left');
const [rx, ry] = seat('right');
const waveUp = [[-10, -52, 6.5], [-20, -60, 6], [-24, -72, 6]];

export default compose({
  title: 'The children come back',
  seed: 506,
  washes: [{ c: PAL.green, o: 0.5, d: grass }],
  fine: [tufts([[30, 272], [360, 270], [300, 290]], 8, 13), 'M30 44q4 -4 8 0M44 38q4 -4 8 0M348 40q4 -4 8 0'],
  parts: [
    place(peachTree({ bloom: 'pink', clumps }), TREE),
    place(child({ kind: 'girl', mood: 'laugh', legs: CH_LEGS.sit, arms: [waveUp, [[10, -52, 6.5], [18, -42, 6], [24, -34, 6]]] }), `translate(${lx} ${ly + 17}) scale(0.85)`),
    place(child({ kind: 'boy', mood: 'happy', tilt: 6, legs: CH_LEGS.sit, arms: [[[-10, -52, 6.5], [-18, -42, 6], [-24, -34, 6]], [[10, -52, 6.5], [20, -60, 6], [24, -72, 6]]] }), `translate(${rx} ${ry + 17}) scale(0.85)`),
    place(bird({ c: PAL.sky, flying: true }), 'translate(40 70) scale(1.2)'),
    place(bird({ c: PAL.ochre, flying: true }), 'translate(356 64) scale(-1.2 1.2)'),
    place(bird({ c: PAL.red, sing: true }), 'translate(330 148) scale(-1 1)'),
    ...[[40, 284, 6], [86, 292, 7], [300, 286, 6], [360, 292, 7], [250, 294, 5]].map(([x, y, r]) => place(starFlower(r), `translate(${x} ${y})`)),
  ],
});
