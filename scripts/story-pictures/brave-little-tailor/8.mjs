import { PAL, rays, tufts, zed } from '../lib.mjs';
import { at, compose, giant, oak, place, stone, tailor } from './characters.mjs';

// The Brave Little Tailor, 8: high up in a tree the little tailor drops a pebble, plip, onto the
// head of one of the two giants snoring underneath.
const O = 'translate(78 300) scale(1.1)';
const G1 = 'translate(246 412) scale(0.68)';
const G2 = 'translate(350 416) scale(0.68)';
const T = 'translate(130 132) scale(0.72)';
const tHand = [46, -86];
const [hx, hy] = at(...tHand, T);
const [px, py] = at(-10, -330, G1);
const trail = `M${hx + 2} ${hy + 10}C${hx + 6} ${hy + 30} ${px - 6} ${py - 34} ${px - 2} ${py - 22}`;

export default compose({
  title: 'A pebble for the sleeping giant',
  seed: 4108,
  washes: [
    { c: PAL.green, o: 0.45, d: 'M0 280C120 274 280 276 400 282L400 300L0 300Z' },
  ],
  lines: ['M0 280C60 276 120 276 170 278'],
  fine: [tufts([[20, 292], [150, 294]], 10, 41)],
  once: `<path d="${trail}" stroke-dasharray="0.1 6" stroke-width="2.2"/>`,
  parts: [
    place(oak({ h: 160 }), O),
    place(giant({ mood: 'sleep', tilt: 14, lower: false, c: PAL.green }), G2),
    place(giant({ mood: 'sleep', tilt: -10, lower: false }), G1),
    place(stone(8), `translate(${px} ${py - 8})`),
    { fine: [rays(px, py - 8, 13, 22, 7, 7, -90).replace(/M[\d.]+ ([\d.]+)L[\d.]+ ([\d.]+)/g, (m, y1) => (+y1 > py - 6 ? '' : m))] },
    {
      once: [zed(at(40, -330, G1)[0], at(40, -330, G1)[1] - 10, 9) + zed(at(40, -330, G2)[0] - 4, at(40, -330, G2)[1] - 14, 12) + zed(at(40, -330, G2)[0] + 10, at(40, -330, G2)[1] - 38, 9)],
    },
    place(
      tailor({
        mood: 'peep',
        tilt: 10,
        legs: [
          { pts: [[-8, -46, 10], [-12, -26, 9.5], [-14, -6, 9]], dir: -1 },
          { pts: [[8, -46, 10], [14, -28, 9.5], [12, -8, 9]], dir: 1 },
        ],
        arms: [
          [[-16, -84, 8], [-26, -70, 7.5], [-30, -56, 7]],
          [[16, -84, 8], [32, -84, 7.5], tHand.concat(7)],
        ],
      }),
      T,
    ),
  ],
});
