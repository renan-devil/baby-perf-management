import { PAL, rng, tufts } from '../lib.mjs';
import { compose, enchantress, husband, lettuce, moon, place, star } from './characters.mjs';

// Rapunzel, 2: at dusk the husband climbs down the high garden wall, hanging on with one hand and a
// handful of lettuce in the other, and finds the Enchantress, hands on hips, waiting for him.
const wallTop = 'M40 104C100 101 170 101 236 104';
const wall = 'M42 108L42 262M232 108L232 262';
const coping = 'M36 98L240 98L240 108L36 108Z';
const r = rng(21);
let bricks = '';
for (let row = 0, y = 126; y < 256; y += 18, row++) {
  for (let x = 48 + (row % 2) * 18; x < 210; x += 36) {
    if (r() < 0.45) continue;
    if (x > 70 && x < 200 && y < 250) continue;
    const w = 26 + r() * 6;
    bricks += `M${x} ${y}q${(w / 2).toFixed(1)} ${(-1 - r()).toFixed(1)} ${w.toFixed(1)} 0l0 -14`;
  }
}

const ground = 'M14 262C120 258 280 258 388 262';

export default compose({
  title: 'The husband and the Enchantress',
  seed: 8102,
  washes: [
    { c: PAL.rose, o: 0.38, rule: 'evenodd', d: 'M30 150C30 70 110 14 200 14C292 14 372 70 372 150C372 200 368 236 362 262L38 262C34 236 30 200 30 150ZM40 98L240 98L240 262L40 262Z' },
    { c: PAL.slate, o: 0.25, d: 'M40 94C40 56 110 22 200 22C290 22 360 56 362 120C330 100 290 94 240 94Z' },
    { c: PAL.ochre, o: 0.9, d: moon(318, 52, 13) },
    { c: PAL.grey, o: 0.6, d: 'M42 108L232 108L232 262L42 262Z' },
    { c: PAL.slate, o: 0.45, d: coping },
    { c: PAL.green, o: 0.5, d: 'M14 262C120 254 280 254 388 262C392 278 384 292 366 296C260 302 130 302 34 296C16 290 10 276 14 262Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M26 270C80 266 200 266 250 272C240 290 60 292 26 286Z' },
  ],
  lines: [coping, wall, ground],
  fine: [bricks, wallTop, star(270, 40, 4), star(76, 62, 3), tufts([[266, 280], [356, 286], [300, 276]], 9, 7)],
  parts: [
    place(lettuce(1.1), 'translate(56 284)'),
    place(lettuce(1.2), 'translate(86 280)'),
    place(lettuce(1.1), 'translate(124 286)'),
    place(lettuce(1.2), 'translate(162 280)'),
    place(lettuce(1.1), 'translate(200 286)'),
    place(lettuce(1), 'translate(238 280)'),
    place(
      husband({
        mood: 'surprised',
        tilt: 10,
        arms: [
          [[-13, -83, 7.5], [-18, -104, 7], [-20, -122, 6.5]],
          [[13, -83, 7.5], [26, -78, 7], [38, -74, 6.5]],
        ],
        legs: [
          [[-7, -42, 9], [-10, -22, 8.5], [-9, -5, 8]],
          [[7, -42, 9], [14, -24, 8.5], [10, -6, 8]],
        ],
      }),
      'translate(132 246) scale(1.15)',
    ),
    place(lettuce(1.2), 'translate(176 164)'),
    place(enchantress({ mood: 'stern' }), 'translate(316 268) scale(1.1)'),
  ],
});
