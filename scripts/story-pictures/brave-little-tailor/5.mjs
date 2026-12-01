import { PAL, tufts } from '../lib.mjs';
import { at, compose, drops, giant, merge, note, oak, oval, place, tailor } from './characters.mjs';

// The Brave Little Tailor, 5: the giant staggers along with the whole oak on his shoulder, puffing
// and wobbling, while the little tailor sits up in its branches at the back, whistling a tune.
const G = 'translate(124 290) scale(0.66)';
const [bx, by] = at(46, -246, G);
const O = `translate(${bx} ${by}) rotate(93) scale(1.12)`;
const [cx, cy] = at(0, -145, O);
const T = `translate(${cx + 14} ${cy + 4}) scale(0.7)`;
const notes = [
  [cx - 50, cy - 86, 1],
  [cx - 74, cy - 66, 0.9],
  [cx - 40, cy - 112, 0.8],
];

export default compose({
  title: 'The giant carries the oak',
  seed: 4105,
  washes: [{ c: PAL.green, o: 0.45, d: 'M0 278C120 272 280 274 400 280L400 300L0 300Z' }],
  lines: ['M0 278C120 272 280 274 400 280'],
  fine: [tufts([[30, 288], [70, 294], [380, 292]], 10, 31), 'M36 226l-14 -4M34 244l-16 0M38 262l-14 4'],
  parts: [
    place(oak({ h: 120, roots: false }), O),
    place(
      giant({
        mood: 'strain',
        tilt: 8,
        arms: [
          [[-62, -222, 28], [-104, -206, 25], [-136, -222, 24]],
          [[62, -222, 28], [92, -230, 25], [86, -262, 24]],
        ],
        legs: [
          [[-30, -100, 34], [-58, -56, 30], [-52, -14, 28]],
          [[30, -100, 34], [44, -54, 30], [26, -14, 28]],
        ],
      }),
      G,
    ),
    drops(
      [
        [at(-56, -312, G)[0], at(-56, -312, G)[1], 1.3],
        [at(-64, -290, G)[0], at(-64, -290, G)[1], 1.1],
      ],
    ),
    place(
      tailor({
        mood: 'whistle',
        tilt: -6,
        legs: [
          { pts: [[8, -46, 11], [26, -40, 10.5], [16, -31, 9.5], [-6, -29, 9]], dir: -1 },
          { pts: [[-8, -46, 11], [-26, -40, 10.5], [-16, -31, 9.5], [6, -29, 9]], dir: 1 },
        ],
        arms: [
          [[-16, -84, 8], [-26, -70, 7.5], [-22, -54, 7]],
          [[16, -84, 8], [28, -98, 7.5], [24, -112, 7]],
        ],
      }),
      T,
    ),
    merge(...notes.map(([x, y, s]) => ({ fine: [note(x, y, s)], fills: [oval(x, y, 3.6 * s, 2.8 * s)] }))),
  ],
});
