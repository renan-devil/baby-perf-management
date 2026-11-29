import { PAL, hatch } from '../lib.mjs';
import { compose, dingo, oldKangaroo, place } from './characters.mjs';

// The Sing-Song of Old Man Kangaroo, 3: up jumps Yellow-Dog Dingo, grinning, and runs after him.
// Off goes the proud Kangaroo on his four short legs, lolloping like a bunny across the red sand,
// with Dingo panting behind him. Puffs of dust and speed lines.

const KT = 'translate(282 238) rotate(-6) scale(1.3)';
const roo = place(oldKangaroo({ legs: [-55, -68, 50, 64], headT: 'translate(30 -46) rotate(2)', tail: 'flying' }), KT);
const DT = 'translate(100 248) rotate(-3) scale(1.12)';
const dog = place(dingo({ pose: 'run' }), DT);

// red sand, a few pebbles, speed lines behind each runner and puffs of dust kicked up
const ground = 'M8 258C90 254 170 260 250 256C320 253 360 258 392 256';
const groundWash = 'M8 256C90 252 170 258 250 254C320 251 360 256 392 254L392 284C320 290 230 280 150 286C90 290 40 282 8 284Z';
const speed = 'M178 200L200 199M172 214L198 213M180 228L198 227';
const puff = (x, y, s) =>
  `M${x} ${y}C${x - 5 * s} ${y + 1 * s} ${x - 7 * s} ${y - 6 * s} ${x - 2 * s} ${y - 8 * s}C${x - 2 * s} ${y - 14 * s} ${x + 6 * s} ${y - 15 * s} ${x + 8 * s} ${y - 9 * s}C${x + 13 * s} ${y - 11 * s} ${x + 16 * s} ${y - 4 * s} ${x + 12 * s} ${y}Z`;
const dust = puff(188, 256, 1.4) + puff(172, 250, 0.8) + puff(36, 258, 1) + puff(22, 252, 0.6);
const pebbles = 'M120 270l5 -2M260 274l-4 -2M346 268l5 -1M60 276l-4 -2';

export default compose({
  title: 'Yellow-Dog Dingo runs after Kangaroo',
  seed: 93,
  washes: [
    { c: PAL.terracotta, o: 0.38, d: groundWash },
  ],
  after: [{ c: PAL.grey, o: 0.3, d: dust }],
  lines: [ground],
  fine: [speed, dust, pebbles, hatch(220, 272, 380, 270, 8, 8, 172, 5, 0.5)],
  parts: [dog, roo],
});
