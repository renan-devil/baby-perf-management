import { PAL, zed } from '../lib.mjs';
import { at, bed, bucket, compose, drops, giant, place, tailor } from './characters.mjs';

// The Brave Little Tailor, 6: in the giants' cave the giant tips a bucket of cold water over the
// big bed, which is empty: the little tailor is fast asleep, curled up in a corner.
const B = 'translate(222 270) scale(0.92)';
const G = 'translate(334 356) scale(0.74)';
const gHand = [-146, -304];
const [hx, hy] = at(...gHand, G);
const K = `translate(${hx + 4} ${hy + 22}) rotate(-124) scale(1.15)`;
const [mx, my] = at(0, -42, K);
const T = 'translate(150 250) rotate(-90) scale(0.9)';
const cave = 'M0 0L400 0L400 300L0 300ZM14 286C6 200 20 90 90 44C150 8 260 8 320 44C380 84 394 200 388 286Z';
const L = 212 - my; // down to the quilt
const water = `M${mx - 10} ${my}C${mx - 16} ${my + L * 0.3} ${mx - 6} ${my + L * 0.6} ${mx - 14} ${my + L}L${mx + 18} ${my + L}C${mx + 12} ${my + L * 0.6} ${mx + 18} ${my + L * 0.3} ${mx + 10} ${my - 4}Z`;
const splash = `M${mx - 36} ${my + L - 2}q8 -12 14 -4M${mx + 26} ${my + L - 4}q6 -12 14 -2M${mx - 22} ${my + L - 12}l-8 -8M${mx + 24} ${my + L - 14}l8 -8`;

export default compose({
  title: 'A bucket of water on the empty bed',
  seed: 4106,
  washes: [
    { c: PAL.grey, o: 0.6, d: cave, rule: 'evenodd' },
    { c: PAL.slate, o: 0.25, d: cave, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.2, d: 'M14 286C6 200 20 90 90 44C150 8 260 8 320 44C380 84 394 200 388 286Z' },
    { c: PAL.grey, o: 0.35, d: 'M14 272C120 266 280 266 388 272L388 290L14 290Z' },
  ],
  lines: ['M14 286C6 200 20 90 90 44C150 8 260 8 320 44C380 84 394 200 388 286', 'M14 272C120 266 280 266 388 272'],
  fine: ['M30 140l14 6M360 120l-12 8M40 220l10 -6M372 200l-10 4', splash],
  parts: [
    place(bed(), B),
    place(
      giant({
        mood: 'grin',
        tilt: -6,
        lower: false,
        arms: [
          [[-62, -222, 28], [-108, -250, 25], gHand.concat(24)],
          [[62, -222, 28], [74, -180, 25], [78, -136, 24]],
        ],
      }),
      G,
    ),
    place(bucket(), K),
    { lines: [water], washes: [{ c: PAL.sky, o: 0.85, d: water }] },
    drops([
      [mx - 30, my + L - 24, 1.3],
      [mx + 36, my + L - 30, 1.3],
    ]),
    place(
      tailor({
        mood: 'sleep',
        tilt: 0,
        legs: [
          { pts: [[-8, -46, 10], [-30, -34, 9.5], [-12, -14, 9]], dir: 1 },
          { pts: [[8, -46, 10], [-18, -30, 9.5], [0, -8, 9]], dir: 1 },
        ],
        arms: [
          [[-16, -84, 8], [-28, -72, 7.5], [-26, -96, 7]],
          [[16, -84, 8], [10, -70, 7.5], [-2, -60, 7]],
        ],
      }),
      T,
    ),
    { once: [zed(58, 190, 10) + zed(74, 166, 13)] },
  ],
});
