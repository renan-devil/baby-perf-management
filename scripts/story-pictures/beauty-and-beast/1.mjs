import { PAL } from '../lib.mjs';
import { B_ARMS, beauty, compose, dot, place, rose, roseBush, sparkles } from './characters.mjs';

// Beauty and the Beast, 1 (cover): Beauty, a young girl with long dark hair and a simple sky-blue
// dress, stands smiling and holds up a single red rose in one hand. Little rose bushes grow at her
// feet and a few sparkles twinkle round her.
const T = 'translate(200 278) scale(1.9)';
const HOLD = [
  [[-12, -80, 7], [-26, -70, 6.5], [-24, -62, 6.5], [-19, -63, 6.5]],
  B_ARMS.down[1],
];
const ground = 'M40 278C140 274 260 274 360 278';

export default compose({
  title: 'Beauty and the Beast',
  seed: 1301,
  washes: [{ c: PAL.green, o: 0.3, d: 'M50 276C140 268 260 268 350 276C346 286 260 290 200 290C140 290 54 286 50 276Z' }],
  lines: [ground],
  parts: [
    place(roseBush(96, 54, [[-26, -36], [8, -46], [30, -24, PAL.rose], [-6, -20]], 4), 'translate(82 278)'),
    place(roseBush(90, 48, [[-22, -30, PAL.rose], [10, -40], [28, -18]], 9), 'translate(320 278)'),
    place(beauty({ mood: 'happy', look: -1, arms: HOLD }), T),
    place(rose({ stem: 32 }), `${T} translate(-33 -88) rotate(-32) scale(1.15)`),
    sparkles([
      [96, 92, 6],
      [312, 80, 7],
      [130, 40, 5],
      [276, 34, 5],
      [340, 150, 5],
      [64, 160, 5],
    ]),
    { glints: [dot(150, 70, 1.3), dot(252, 104, 1.2)] },
  ],
});
