import { PAL } from '../lib.mjs';
import { beast, compose, dot, father, flake, place, rose, roseBush } from './characters.mjs';

// Beauty and the Beast, 4: ROOOAR! In the snowy rose garden the Beast towers over the merchant: huge
// and hairy in his fine red coat, his arms flung wide, his eyes round and his mouth open in a roar.
// The little merchant leans back in fright, holding up the red rose he picked for Beauty, his other
// hand raised. Snow lies on the rose bushes and snowflakes fall.
const ground = 'M0 278C120 274 280 274 400 278';
const FT = 'translate(116 278) rotate(-7) scale(1.05)';
// snow lying on top of the rose bush
const SNOW = 'M6 254C6 240 20 232 36 232C52 232 66 240 66 254C58 248 50 252 42 247C34 252 26 248 20 252C14 249 10 252 6 254Z';
const flakes = [[40, 60], [96, 30], [150, 90], [24, 150], [180, 40], [372, 70], [356, 160], [130, 150], [60, 110], [386, 230], [210, 120]];

export default compose({
  title: 'The Beast',
  seed: 1304,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M0 276C120 270 280 270 400 276L400 296C280 300 120 300 0 296Z' },
    { c: PAL.sky, o: 0.5, d: flakes.map(([x, y]) => dot(x, y, 4)).join('') },
  ],
  whites: SNOW,
  lines: [ground],
  fine: [flakes.map(([x, y]) => flake(x, y, 3.4)).join(''), SNOW],
  parts: [
    place(roseBush(70, 46, [[-18, -12], [4, -10, PAL.rose], [22, -15]], 3), 'translate(36 278)'),
    place(
      beast({
        mood: 'roar',
        look: -1,
        arms: [
          [[-32, -122, 15], [-54, -116, 14], [-62, -134, 13], [-62, -146, 13]],
          [[32, -122, 15], [54, -116, 14], [62, -134, 13], [62, -146, 13]],
        ],
      }),
      'translate(276 278) rotate(-7) scale(1.3)',
    ),
    place(
      father({
        mood: 'worried',
        look: 1,
        up: 1,
        tilt: -6,
        arms: [
          [[-17, -94, 9], [-28, -96, 8.5], [-30, -108, 8.5], [-26, -116, 8.5]],
          [[17, -94, 9], [30, -98, 8.5], [38, -110, 8.5], [40, -118, 8.5]],
        ],
      }),
      FT,
    ),
    place(rose({ stem: 26 }), `${FT} translate(42 -136) rotate(6) scale(1.05)`),
    { fine: ['M196 116l-14 -4M194 132l-16 2M200 100l-10 -8'] },
  ],
});
