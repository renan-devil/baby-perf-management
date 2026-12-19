import { PAL, tufts } from '../lib.mjs';
import { child, compose, giant, peachTree, place, starFlower } from './characters.mjs';

// The Selfish Giant, 10: one winter morning, in the farthest corner of the garden, stands a tree
// covered in lovely white blossom. Its branches are golden and silver fruit hangs from them. Under
// it waits the little boy the Giant loved. The old Giant takes his hand, and they smile at each other.
const grass = 'M0 266C100 260 300 260 400 266L400 300L0 300Z';
const sparkles = 'M196 150l0 10M191 155l10 0M146 236l0 8M142 240l8 0M232 120l0 8M228 124l8 0';

export default compose({
  title: 'Under the white tree',
  seed: 510,
  washes: [{ c: PAL.green, o: 0.45, d: grass }],
  fine: [sparkles, tufts([[30, 270], [370, 268], [240, 294]], 8, 29)],
  parts: [
    place(peachTree({ bloom: 'white' }), 'translate(128 290) scale(1.05)'),
    place(
      child({
        kind: 'tiny',
        mood: 'peep',
        tilt: 8,
        arms: [
          [[-10, -52, 6.5], [-15, -42, 6], [-17, -32, 6]],
          [[10, -52, 6.5], [22, -62, 6], [34, -74, 6]],
        ],
      }),
      'translate(180 292) scale(1)',
    ),
    place(
      giant({
        mood: 'kind',
        old: true,
        tilt: -10,
        arms: [
          [[-52, -170, 24], [-76, -134, 22], [-96, -92, 21]],
          [[52, -170, 24], [64, -138, 22], [68, -106, 21]],
        ],
      }),
      'translate(296 290) scale(0.8)',
    ),
    ...[[30, 292, 6], [80, 284, 5], [372, 292, 6.5], [228, 296, 5]].map(([x, y, r]) => place(starFlower(r), `translate(${x} ${y})`)),
  ],
});
