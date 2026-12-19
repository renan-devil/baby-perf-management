import { PAL, hatch } from '../lib.mjs';
import { child, compose, noticeboard, place, wall } from './characters.mjs';

// The Selfish Giant, 3: the children have nowhere to play. A little girl stands on the dusty road
// and looks sadly up at the high grey wall, and at the Giant's big noticeboard: KEEP OUT!
// Above the wall, the bare tips of the garden's trees.
const road = 'M0 270C120 266 280 266 400 270L400 300L0 300Z';
const twigs = 'M222 56C220 40 212 30 204 22M220 44C228 34 236 30 244 28M330 56C332 36 340 24 350 16M332 40C322 30 314 26 306 26M346 22l8 -8';
const pebbles = 'M40 290q4 -4 8 0M70 282q3 -3 6 0M300 288q4 -4 8 0M370 280q3 -3 6 0';

export default compose({
  title: 'The high wall',
  seed: 503,
  washes: [{ c: PAL.ochre, o: 0.3, d: road }, { c: PAL.grey, o: 0.3, d: road }],
  fine: [twigs, pebbles, hatch(20, 294, 380, 294, 8, 7, 170, 4)],
  parts: [
    place(wall(150, 404, 214, { seed: 3 }), 'translate(0 272)'),
    place(noticeboard(), 'translate(278 150) rotate(-3) scale(1.1)'),
    place(child({ kind: 'girl', mood: 'up', tilt: 10 }), 'translate(84 286) scale(1.45)'),
  ],
});
