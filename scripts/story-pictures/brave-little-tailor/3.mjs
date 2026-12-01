import { PAL, hatch } from '../lib.mjs';
import { at, cheese, cloud, compose, drops, giant, place, stone, tailor } from './characters.mjs';

// The Brave Little Tailor, 3: on the mountain top the huge giant squeezes a stone with all his
// might (one tiny drop), while the little tailor squeezes his soft cheese: squelch, drip, drip!
const G = 'translate(296 424) scale(1.15)';
const T = 'translate(84 270) scale(1.12)';
const gHand = [-104, -236];
const tHand = [40, -112];
const [gx, gy] = at(...gHand, G);
const [tx, ty] = at(...tHand, T);
const rock = 'M0 262C60 250 120 248 180 256C240 262 300 270 400 276L400 300L0 300Z';

export default compose({
  title: 'Squeezing the stone and the cheese',
  seed: 4103,
  washes: [
    { c: PAL.sky, o: 0.5, d: cloud(60, 60, 36, 12) + cloud(350, 60, 36, 12) },
    { c: PAL.grey, o: 0.55, d: rock },
    { c: PAL.ochre, o: 0.25, d: rock },
  ],
  lines: ['M0 262C60 250 120 248 180 256C240 262 300 270 400 276', cloud(60, 60, 36, 12), cloud(350, 60, 36, 12)],
  fine: [hatch(20, 280, 160, 276, 6, 8, 160, 5), 'M200 284l14 -6M330 290l12 -5'],
  parts: [
    place(
      giant({
        mood: 'strain',
        tilt: -6,
        lower: false,
        arms: [
          [[-62, -222, 28], [-98, -196, 25], gHand.concat(24)],
          [[62, -222, 28], [90, -190, 25], [74, -148, 24]],
        ],
      }),
      G,
    ),
    place(stone(15), `translate(${gx} ${gy - 10})`),
    drops([[gx - 2, gy + 30, 1.6]]),
    place(
      tailor({
        mood: 'laugh',
        tilt: 6,
        arms: [
          [[-16, -84, 8], [-20, -71, 7.5], [-22, -58, 7]],
          [[16, -84, 8], [30, -94, 7.5], tHand.concat(7)],
        ],
      }),
      T,
    ),
    place(cheese(1), `translate(${tx + 2} ${ty - 8}) scale(1.2)`),
    drops([
      [tx - 4, ty + 16, 1.8],
      [tx + 10, ty + 24, 1.8],
      [tx + 1, ty + 38, 1.7],
      [tx + 14, ty + 50, 1.8],
      [tx - 4, ty + 60, 1.7],
      [tx + 8, ty + 72, 1.6],
    ]),
    { fine: [`M${tx - 18} ${ty - 22}l-6 -4M${tx - 20} ${ty - 12}l-7 0M${tx + 22} ${ty - 22}l6 -4M${tx + 24} ${ty - 12}l7 0`] },
  ],
});
