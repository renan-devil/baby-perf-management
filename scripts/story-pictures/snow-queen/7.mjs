import { PAL, hatch } from '../lib.mjs';
import { compose, dot, gerda, limb, oval, place, reindeer } from './characters.mjs';

// The Snow Queen, 7: the robber girl has untied the reindeer, and it runs day and night across the
// snowy plains with Gerda (in the robber mother's mittens) on its back, while the northern lights
// flicker in the sky: whoosh, whoosh, red and green and blue.
const RD = 'translate(176 290) scale(1.15)';
const G = `${RD} translate(-12 -60) scale(1)`;

// Gerda's leg hanging down the reindeer's side, with her red shoe (reindeer coordinates)
const gLeg = limb([[-6, -98, 7], [-2, -84, 6.5], [2, -72, 6]]);
const gShoe = oval(6, -67, 7, 4.5);

// the snowy plain and the night sky with the northern lights
const snow = 'M0 280C80 276 160 282 240 278C300 275 360 280 400 278';
const hills = 'M0 214C40 200 80 206 120 212M270 212C310 198 360 200 400 210';
const sky = 'M0 0L400 0L400 86C340 96 300 80 240 88C180 96 120 80 60 90C30 94 10 92 0 88Z';
const band = (y, a, w) => `M-10 ${y}C60 ${y - a} 120 ${y + a} 200 ${y - a * 0.4}C280 ${y - a * 1.4} 340 ${y + a * 0.6} 410 ${y - a * 0.5}L410 ${y - a * 0.5 + w}C340 ${y + a * 0.6 + w * 0.6} 280 ${y - a * 1.4 + w} 200 ${y - a * 0.4 + w}C120 ${y + a + w * 0.7} 60 ${y - a + w} -10 ${y + w}Z`;
const green = band(34, 24, 20);
const blue = band(62, 18, 12);
const pink = band(14, -14, 9);
const stars = [[30, 80], [90, 78], [140, 82], [330, 80], [370, 76], [250, 78], [210, 8], [300, 6]];
// snow kicked up behind the running hooves
const puffs = 'M62 270q-6 -8 2 -12q4 -8 12 -2M40 276q-6 -6 0 -10q4 -6 10 0M300 272q6 -8 14 -4';

export default compose({
  title: 'Gerda rides the reindeer under the northern lights',
  seed: 9107,
  washes: [
    { c: PAL.slate, o: 0.45, d: sky },
    { c: PAL.sky, o: 0.3, d: sky },
    { c: PAL.green, o: 0.75, d: green },
    { c: PAL.sky, o: 0.7, d: blue },
    { c: PAL.rose, o: 0.65, d: pink },
    { c: PAL.sky, o: 0.22, d: `M0 214C40 200 80 206 120 212L270 212C310 198 360 200 400 210L400 300L0 300Z` },
    { c: PAL.sky, o: 0.25, d: 'M0 280C100 276 200 286 400 278L400 300L0 300Z' },
  ],
  lines: [snow],
  fine: [hills, puffs, hatch(20, 292, 380, 294, 12, 8, 170, 5)],
  fills: stars.map(([x, y]) => `<path d="${dot(x, y, 1.5)}"/>`).join(''),
  glints: stars.map(([x, y]) => `<path d="${dot(x, y, 0.8)}"/>`).join(''),
  parts: [
    place(reindeer({ gallop: true }), RD),
    place(
      gerda({
        mood: 'shut',
        upper: true,
        mittens: true,
        tilt: 4,
        arms: [
          [[-13, -60, 7], [-2, -52, 6.5], [10, -48, 6]],
          [[13, -60, 7], [24, -54, 6.5], [34, -50, 6]],
        ],
      }),
      G,
    ),
    place({ lines: [gLeg, gShoe], washes: [{ c: PAL.rose, o: 0.4, d: `${gLeg}Z` }, { c: PAL.red, o: 0.9, d: gShoe }] }, RD),
  ],
});
