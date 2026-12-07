import { PAL, hatch, tufts } from '../lib.mjs';
import { G_ARMS, P_ARMS, bearHead, compose, mirror, oval, place, prince, sister, sparkles } from './characters.mjs';

// Snow-White and Rose-Red, 9: the bear's skin suddenly falls to the ground, and there stands a
// handsome young prince, dressed all in gold, smiling at the two sisters, who know his voice.
const PRINCE = 'translate(258 286) scale(1.3)';
const SNOW = 'translate(72 286) scale(1.3)';
const ROSE = 'translate(150 286) scale(1.3)';
const holdR = [[9, -72, 6], [19, -61, 5.5], [29, -52, 5]];

// the empty bearskin, crumpled on the grass beside him: a flat heap of black fur with a paw sticking
// out, and the bear's own head flopped at its end, its eye shut
const pelt = 'M288 290C282 280 288 266 304 262C318 256 336 256 348 262L352 290Z';
const folds = 'M300 278c8 -4 18 -4 26 0M318 268c6 -3 12 -3 18 0';
const paw = 'M296 290C288 292 282 288 284 282C286 278 292 278 296 282';
const claws = 'M284 284l-4 -1M285 288l-5 1';
const HEAD = 'translate(358 266) rotate(14) scale(-0.72 0.72) translate(84 52)';
// the skin fell: little swoosh lines down beside him, and a ring of golden sparkles
const swoosh = 'M296 236c6 4 10 10 12 18M286 242c4 4 6 8 8 14';

const fur = (d, k = 1) => [
  { c: PAL.slate, o: 0.85 * k, d },
  { c: PAL.ink, o: 0.42 * k, d },
];

export default compose({
  title: 'The prince in gold',
  seed: 529,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 286C100 282 200 288 300 284C340 282 370 285 400 284L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.2, d: oval(258, 178, 100, 112) },
    ...fur(pelt + paw),
  ],
  lines: [pelt, paw],
  fine: [
    folds,
    claws,
    swoosh,
    tufts([[20, 288], [110, 290], [200, 290], [250, 292]], 10, 5),
    hatch(10, 296, 280, 296, 8, 6, 160, 3),
  ],
  parts: [
    place(bearHead({ mood: 'content' }), HEAD),
    sparkles([[186, 104, 7], [334, 100, 8], [206, 56, 5], [312, 52, 6], [352, 150, 5], [176, 140, 4.5], [258, 34, 6]]),
    place(prince({ mood: 'happy', arms: P_ARMS.open, tilt: -6 }), PRINCE),
    place(sister({ who: 'snow', mood: 'wow', tilt: 6, arms: [G_ARMS.down[0], holdR] }), SNOW),
    place(
      sister({
        who: 'rose',
        mood: 'happy',
        tilt: 8,
        arms: [mirror(holdR), [[9, -72, 6], [18, -76, 5.5], [24, -88, 5]]],
      }),
      ROSE,
    ),
  ],
});
