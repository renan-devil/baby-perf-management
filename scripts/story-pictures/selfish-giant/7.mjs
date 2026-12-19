import { PAL, rays, tufts } from '../lib.mjs';
import { CH_LEGS, TREE_SEATS, at, child, compose, dot, giant, peachTree, place } from './characters.mjs';

// The Selfish Giant, 7: the Giant steals softly into the garden, takes the tiny little boy gently
// in his hands and lifts him up into the tree, and at once the tree breaks into blossom. The
// last of the snow melts away.
const TREE = 'translate(140 290) scale(1.05)';
const clumps = [
  [0, -206, 44, 28],
  [-58, -196, 32, 24],
  [-100, -156, 24, 20],
  [-6, -150, 20, 15],
  [62, -214, 30, 20],
];
const [sx, sy] = at(TREE_SEATS.right[0], TREE_SEATS.right[1], TREE);
const grass = 'M0 270C100 262 300 262 400 270L400 300L0 300Z';
const snow = 'M20 276C30 270 50 270 60 276ZM236 290C248 284 270 284 282 290ZM350 278C358 274 372 274 380 278Z';
// falling petals
const petals = [dot(40, 230, 2.4), dot(70, 250, 2), dot(196, 220, 2.2), dot(28, 196, 2), dot(206, 252, 2.4)].join('');

export default compose({
  title: 'The tree blossoms',
  seed: 507,
  washes: [
    { c: PAL.green, o: 0.5, d: grass },
    { c: PAL.rose, o: 0.8, d: petals },
  ],
  whites: snow,
  fine: [snow, rays(sx, sy - 34, 46, 60, 9, 4, -100), tufts([[120, 272], [330, 270], [180, 292]], 8, 17)],
  parts: [
    place(peachTree({ bloom: 'pink', clumps }), TREE),
    place(child({ kind: 'tiny', mood: 'happy', legs: CH_LEGS.sit, arms: [[[-10, -52, 6.5], [-20, -58, 6], [-30, -66, 6]], [[10, -52, 6.5], [20, -60, 6], [28, -70, 6]]] }), `translate(${sx} ${sy + 17}) scale(0.85)`),
    place(
      giant({
        mood: 'kind',
        tilt: -10,
        arms: [
          [[-52, -170, 24], [-80, -180, 22], [-104, -174, 21]],
          [[52, -170, 24], [36, -124, 22], [-40, -114, 21], [-110, -128, 20]],
        ],
      }),
      'translate(300 288) scale(0.86)',
    ),
  ],
});
