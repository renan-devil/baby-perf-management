import { PAL, hatch, rays } from '../lib.mjs';
import { compose, crown, marie, mouseKing, place } from './characters.mjs';

// The Nutcracker, 7: Marie throws her slipper as hard as she can. Whizz... THWACK! It hits the Mouse
// King right on his seven crowns, and they go flying.
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
// the slipper, a little rose shoe seen from the side, flying head first
const slipper = 'M-14 2C-16 -4 -8 -8 0 -6C6 -5 10 -9 14 -6C18 -3 16 3 10 4C2 5 -8 5 -14 2Z';
const opening = 'M-10 -2C-6 -5 0 -4 2 -2';
const S = 'translate(254 62) rotate(-20) scale(1.25)';
// its path through the air
const whizz = 'M152 88C176 44 214 32 236 50';
// the seven crowns, knocked off and tumbling
const flying = [
  [236, 108, -50],
  [262, 30, -20],
  [300, 18, 15],
  [336, 34, 40],
  [362, 70, 70],
  [350, 112, 110],
  [222, 74, -80],
];

export default compose({
  title: 'Marie’s slipper hits the Mouse King on his seven crowns',
  seed: 8107,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.rose, o: 0.95, d: transformed(slipper) },
    { c: PAL.red, o: 0.35, d: transformed(slipper) },
  ],
  lines: [floor, transformed(slipper)],
  fine: [transformed(opening), rays(276, 66, 18, 34, 11, 9, 5), hatch(10, 284, 380, 286, 12, 7, 165, 4), 'M252 140q-4 -6 0 -12M348 150q4 -6 0 -12'],
  once: `<path d="${whizz}" stroke-dasharray="0.1 7" stroke-width="2.4"/>`,
  parts: [
    place(
      marie({
        mood: 'cross',
        slippers: 'one',
        tilt: 6,
        feet: [-4, 4, 0],
        arms: [
          [[-13, -60, 7], [-24, -54, 6.5], [-31, -46, 6]],
          [[13, -60, 7], [25, -72, 6.5], [31, -88, 6]],
        ],
      }),
      'translate(92 262) scale(1.85)',
    ),
    place(
      mouseKing({
        mood: 'ow',
        crowns: 'off',
        tilt: 12,
        arms: [
          [[-20, -82, 9], [-36, -92, 8], [-46, -84, 7]],
          [[20, -82, 9], [36, -92, 8], [46, -84, 7]],
        ],
      }),
      'translate(304 262) scale(1.12)',
    ),
    ...flying.map(([x, y, r]) => place(crown(1.3), `translate(${x} ${y}) rotate(${r})`)),
  ],
});

function transformed(d) {
  return place({ lines: [d] }, S).lines[0];
}
