import { PAL, hatch } from '../lib.mjs';
import { G_LEGS, KID_ARMS, at, compose, dot, gerda, helper, place, snowflake } from './characters.mjs';

// The Snow Queen, 8: Gerda walks on alone through the snow. She breathes on her mittens, hoooo,
// and her warm breath turns into tiny glowing helpers who chase the whirling snowflakes away.
const G = 'translate(118 272) scale(1.75)';

// her breath, curling out from her mouth towards the helpers
const [mx, my] = at(6, -71, G);
const breath = `M${mx + 6} ${my}c10 -4 16 4 26 0c10 -4 14 -12 24 -14M${mx + 6} ${my + 6}c12 2 20 -2 30 4`;
const helpers = [
  ['translate(218 132) scale(1.15) rotate(-8)', 'happy'],
  ['translate(276 92) scale(1.0) rotate(10)', 'shut'],
  ['translate(282 178) scale(1.1) rotate(-4)', 'happy'],
];
// the snowflakes, whirling off to the right, with little dashes behind them as they scurry away
const flakes = [[340, 58, 14, 0], [364, 134, 16, 15], [352, 216, 13, 30], [316, 106, 8, 10], [386, 84, 8, 20]];
const dashes = 'M308 56l12 0M310 64l9 0M328 130l14 0M330 139l10 0M320 212l12 0M322 220l9 0';

// snow ground, a drift, the red-berry bush where the reindeer had to stop
const ground = 'M0 272C80 266 160 276 240 270C300 266 360 272 400 270';
const drift = 'M220 272C250 252 300 250 330 266';
const bush = 'M8 272C0 250 6 226 20 218C24 206 40 204 48 214C58 212 66 224 60 238C66 250 60 266 54 272';
const twigs = 'M24 272L28 240L20 228M40 272L36 240L44 226';
const berries = [[20, 228], [34, 220], [48, 230], [26, 248], [50, 248], [40, 238], [14, 242]];
const fallingSnow = [[160, 30], [210, 60], [60, 80], [100, 150], [190, 220], [250, 40], [30, 160], [380, 260], [300, 240]];

export default compose({
  title: 'Gerda’s warm breath turns into little helpers',
  seed: 9108,
  washes: [
    { c: PAL.sky, o: 0.25, d: 'M0 0L400 0L400 30C340 40 300 26 240 34C180 42 120 26 60 36C30 40 10 36 0 34Z' },
    { c: PAL.sky, o: 0.3, d: `${ground}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: `${drift}Z` },
    { c: PAL.green, o: 0.6, d: `${bush}Z` },
    { c: PAL.slate, o: 0.25, d: `${bush}Z` },
    { c: PAL.red, o: 0.9, d: berries.map(([x, y]) => dot(x, y, 3)).join('') },
  ],
  lines: [ground, bush],
  fine: [
    drift,
    twigs,
    breath,
    dashes,
    ...berries.map(([x, y]) => dot(x, y, 3)),
    ...flakes.map(([x, y, r, t]) => snowflake(x, y, r, t)),
    hatch(160, 290, 380, 292, 10, 7, 170, 4),
  ],
  fills: fallingSnow.map(([x, y]) => `<path d="${dot(x, y, 1.6)}"/>`).join(''),
  parts: [
    ...helpers.map(([t, mood]) => place(helper({ mood }), t)),
    place(gerda({ mood: 'shut', mittens: true, legs: G_LEGS.walk, arms: KID_ARMS.breathe }), G),
  ],
});
