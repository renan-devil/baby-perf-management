import { PAL, hatch, rays } from '../lib.mjs';
import { compose, fritz, marie, nutcracker, place, walnut } from './characters.mjs';

// The Nutcracker, 3: Fritz pushes an enormous walnut into the Nutcracker's mouth. CRACK! Three little
// wooden teeth fly out, and Marie cries "Fritz, no!"
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
const W = 'translate(214 176) rotate(-4)';
// three little wooden teeth flying out
const teeth = [
  [252, 140],
  [266, 168],
  [254, 206],
].map(([x, y]) => `M${x - 4} ${y - 4.5}L${x + 4} ${y - 4.5}L${x + 4} ${y + 4.5}L${x - 4} ${y + 4.5}Z`);
// a crack in the shell
const crack = 'M214 163L219 170L214 176L221 183';

export default compose({
  title: 'Fritz pushes an enormous walnut into the Nutcracker’s mouth',
  seed: 8103,
  washes: [{ c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` }],
  lines: [floor],
  fine: [
    rays(214, 172, 30, 46, 14, 5, 8),
    crack,
    'M247 132l-5 -5M271 160l5 -6M260 215l6 4',
    hatch(10, 284, 380, 286, 12, 7, 165, 4),
  ],
  parts: [
    place(nutcracker({ mood: 'wow', jaw: 22, nut: true }), 'translate(214 262) scale(0.92)'),
    place(walnut(1.15, 0.78), W),
    { lines: teeth, whites: teeth },
    place(
      fritz({
        mood: 'cross',
        tilt: 8,
        legs: 'push',
        arms: [
          [[-15, -74, 8], [4, -62, 7.5], [36, -54, 7]],
          [[15, -74, 8], [30, -68, 7.5], [40, -60, 7]],
        ],
      }),
      'translate(130 262) scale(1.55)',
    ),
    place(
      marie({
        mood: 'oh',
        arms: [
          [[-13, -60, 7], [-22, -66, 6.5], [-15, -74, 6]],
          [[13, -60, 7], [22, -66, 6.5], [15, -74, 6]],
        ],
      }),
      'translate(338 262) scale(1.6)',
    ),
  ],
});
