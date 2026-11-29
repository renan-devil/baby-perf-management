import { PAL, tufts } from '../lib.mjs';
import { beast, beauty, castle, compose, dot, father, place, roseBush, sparkles } from './characters.mjs';

// Beauty and the Beast, 5: one month later, Beauty and her father arrive at the castle, which glows
// with light in every window. Beauty, trembling a little, curtsies, holding out her skirt; her father
// stands close behind her. The Beast is waiting by the path and makes them a deep, polite bow, one
// paw on his heart and the other swept out in welcome.
const ground = 'M0 278C120 274 280 274 400 278';
const path = 'M322 170C316 210 290 240 262 268M342 170C346 214 330 246 312 274';
// the father's hand rests on Beauty's shoulder
const F_DOWN_L = [[-17, -94, 9], [-23, -80, 8.5], [-25, -66, 8.5], [-25, -60, 8.5]];
const F_HAND = [[17, -94, 9], [32, -96, 8.5], [44, -92, 8.5], [50, -90, 8.5]];
const CURTSY = [
  [[-12, -80, 7], [-21, -68, 6.5], [-29, -56, 6.5], [-33, -46, 6.5]],
  [[12, -80, 7], [21, -68, 6.5], [29, -56, 6.5], [33, -46, 6.5]],
];

export default compose({
  title: 'At the Castle Gate',
  seed: 1305,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M246 172C236 110 270 40 330 36C390 40 404 110 398 172Z' },
    { c: PAL.green, o: 0.3, d: 'M0 276C120 270 280 270 400 276L400 294C280 298 120 298 0 294Z' },
    { c: PAL.grey, o: 0.3, d: `${path}Z` },
  ],
  lines: [ground],
  fine: [path, tufts([[20, 278], [178, 276], [388, 276]], 9, 4)],
  parts: [
    place(castle({ lit: true }), 'translate(332 170) scale(0.5)'),
    place(roseBush(60, 34, [[-12, -20], [12, -14, PAL.rose]], 6), 'translate(370 278)'),
    place(father({ mood: 'happy', look: 1, arms: [F_DOWN_L, F_HAND] }), 'translate(62 278) scale(0.95)'),
    place(beauty({ mood: 'worried', look: 1, arms: CURTSY }), 'translate(128 278) scale(1.05)'),
    place(
      beast({
        mood: 'gentle',
        look: -1,
        tilt: -8,
        bow: 14,
        arms: [
          [[-32, -122, 15], [-50, -104, 14], [-62, -86, 13], [-68, -80, 13]],
          [[32, -122, 15], [36, -100, 14], [18, -94, 13], [8, -98, 13]],
        ],
      }),
      'translate(228 278) scale(0.86)',
    ),
    sparkles([
      [262, 50, 5],
      [388, 86, 5],
      [388, 150, 4],
    ]),
  ],
});
