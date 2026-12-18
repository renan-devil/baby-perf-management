import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, fox, place, prince } from './characters.mjs';

// The Golden Bird, 9: the prince stands at the bottom of a dry old well (seen cut open, like a slice
// of cake), holding on to the fox's long tail, as the fox pulls him back up into the light.
const groundL = 'M20 112C60 110 100 113 132 112';
const groundR = 'M268 112C310 110 350 113 384 112';
// the well: a low stone rim above the ground, and the shaft going down into the earth
const rimL = 'M132 112L132 92L152 92L152 112';
const rimR = 'M248 112L248 92L268 92L268 112';
const shaft = 'M152 112L152 282M248 112L248 282M152 282C180 286 220 286 248 282';
const bricks =
  'M132 102l20 0M248 102l20 0M152 140l-14 0M152 180l-14 0M152 220l-14 0M152 260l-14 0M248 160l14 0M248 200l14 0M248 240l14 0M144 120l0 20M144 160l0 20M144 200l0 20M144 240l0 20M256 140l0 20M256 180l0 20M256 220l0 20M256 260l0 16';
// the earth around the well, cut open
const earth = 'M30 116C70 114 110 116 138 116L138 290C110 292 90 280 70 270C50 250 40 210 46 180C40 160 30 140 30 116ZM262 116C300 114 340 116 372 116C368 140 360 160 356 180C362 210 350 250 330 270C310 280 290 292 262 290Z';
// pebbles and roots in the earth
const bits = 'M60 150l6 2M90 200l5 -3M70 250l6 0M320 170l6 2M340 230l-5 3M300 262l6 -1M100 140q8 6 4 16M310 140q-8 8 -2 16';

// the fox's tail, from its root (on the fox) over the rim and down to the prince's hands
const tail = [[-28, -42, 12], [-47, -33, 16], [-76, -11, 17], [-96, 22, 16], [-104, 56, 14], [-106, 84, 7]];

export default compose({
  title: 'The fox pulls the prince up out of the dry well with its long tail',
  seed: 4109,
  washes: [
    { c: PAL.ochre, o: 0.3, d: earth },
    { c: PAL.terracotta, o: 0.14, d: earth },
    { c: PAL.slate, o: 0.45, d: 'M152 112L166 112L182 284C172 284 162 283 152 282ZM234 112L248 112L248 282C238 283 228 284 218 284Z' },
    { c: PAL.ochre, o: 0.18, d: 'M166 112L234 112L218 284L182 284Z' },
    { c: PAL.grey, o: 0.6, d: `${rimL}Z${rimR}Z` },
    { c: PAL.green, o: 0.45, d: 'M20 112C60 110 100 113 132 112L132 120L20 120ZM268 112C310 110 350 113 384 112L384 120L268 120Z' },
  ],
  lines: [groundL, groundR, rimL, rimR, shaft],
  fine: [bricks, bits, rays(200, 70, 34, 52, 9, 4, 200), tufts([[40, 112], [110, 112], [360, 112]], 8, 2), hatch(162, 274, 240, 274, 5, 6, 165, 3)],
  parts: [
    place(
      prince({
        mood: 'up',
        arms: [
          [[-15, -92, 8.5], [-16, -110, 8], [-12, -128, 7.5], [-6, -146, 7.5]],
          [[15, -92, 8.5], [16, -112, 8], [12, -132, 7.5], [8, -150, 7.5]],
        ],
      }),
      'translate(200 282) scale(0.68)',
    ),
    place(
      fox({
        mood: 'shut',
        tail,
        head: [46, -60, 4],
        legs: [
          [[-18, -34, 10], [-28, -18, 7.5], [-34, -2, 7]],
          [[-10, -32, 9], [-18, -16, 7], [-24, -2, 7]],
          [[14, -34, 9], [24, -18, 7.5], [30, -2, 7]],
          [[24, -36, 9], [34, -20, 7.5], [40, -2, 7]],
        ],
      }),
      'translate(304 112) scale(0.9)',
    ),
  ],
});
