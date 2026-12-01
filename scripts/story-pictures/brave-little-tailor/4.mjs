import { PAL, hatch } from '../lib.mjs';
import { at, bird, cloud, compose, giant, place, tailor } from './characters.mjs';

// The Brave Little Tailor, 4: the tailor throws his little bird high into the sky; it flies away
// over the clouds and never comes down, while the giant stares up, amazed.
const G = 'translate(316 424) scale(1.1)';
const T = 'translate(82 284) scale(1.1)';
const tHand = [30, -136];
const [hx, hy] = at(...tHand, T);
const rock = 'M0 266C60 256 120 254 180 262C240 268 300 274 400 280L400 300L0 300Z';
const clouds = cloud(196, 100, 50, 15) + cloud(330, 40, 34, 11);
const trail = `M${hx + 4} ${hy - 6}C${hx + 30} ${hy - 80} ${hx + 70} ${hy - 120} 212 46`;

export default compose({
  title: 'The little bird flies away',
  seed: 4104,
  washes: [
    { c: PAL.sky, o: 0.5, d: clouds },
    { c: PAL.grey, o: 0.55, d: rock },
    { c: PAL.ochre, o: 0.25, d: rock },
  ],
  lines: ['M0 266C60 256 120 254 180 262C240 268 300 274 400 280', clouds],
  fine: [hatch(20, 284, 160, 280, 6, 8, 160, 5), 'M200 288l14 -6'],
  once: `<path d="${trail}" stroke-dasharray="0.1 7" stroke-width="2.4"/>`,
  parts: [
    place(
      giant({
        mood: 'wowUp',
        tilt: -16,
        lower: false,
        arms: [
          [[-62, -222, 28], [-84, -180, 25], [-90, -136, 24]],
          [[62, -222, 28], [84, -180, 25], [90, -136, 24]],
        ],
      }),
      G,
    ),
    place(
      tailor({
        mood: 'laugh',
        tilt: -8,
        arms: [
          [[-16, -84, 8], [-20, -71, 7.5], [-22, -58, 7]],
          [[16, -84, 8], [24, -106, 7.5], tHand.concat(7)],
        ],
      }),
      T,
    ),
    place(bird(), 'translate(244 44) rotate(-24) scale(1.5)'),
  ],
});
