import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, mowgli, place, wolf } from './characters.mjs';

// Mowgli's Brothers, 10: at dawn Mowgli goes back to the cave to say goodbye, and hugs Mother Wolf,
// crying into her warm fur; she bends her head over him. Behind them, the sun comes up.
const G = 266;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const hills = 'M252 264C262 224 296 198 336 188C366 181 388 180 404 180';
const sky = 'M-4 34C60 12 200 8 300 20C360 28 404 40 404 60L404 180C384 179 360 182 336 188C320 192 306 196 296 200C270 170 230 126 180 112C120 98 50 100 -4 104Z';
const sun = 'M296 190C296 164 312 150 332 150C352 150 368 164 368 186';
const sunFill = `${sun}C350 184 320 186 296 190Z`;

// Mowgli hugs her: one arm round her neck, the other across her chest
const arms = [
  [[-12, -58, 8], [-26, -66, 7], [-38, -76, 6.5]],
  [[12, -58, 8], [8, -46, 7], [-8, -44, 6.5]],
];

export default compose({
  title: 'Mowgli says goodbye to Mother Wolf',
  seed: 50,
  washes: [
    { c: PAL.rose, o: 0.24, d: sky },
    { c: PAL.ochre, o: 0.3, d: 'M300 150C320 126 380 118 404 126L404 180C384 179 360 182 336 188C320 192 308 196 300 198C292 186 292 164 300 150Z' },
    { c: PAL.ochre, o: 0.75, d: sunFill },
    { c: PAL.rose, o: 0.3, d: sunFill },
    { c: PAL.green, o: 0.3, d: `M252 264C262 224 296 198 336 188C366 181 388 180 404 180L404 ${G}L252 ${G}Z` },
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
  ],
  lines: [ground, hills, sun],
  fine: [
    rays(332, 186, 46, 62, 9, 3, 180).replace(/M[^M]*/g, (seg) => (/M\S+ (1[89]\d|2\d\d)/.test(seg) ? '' : seg)),
    tufts([[30, G], [300, G + 1], [384, G - 1]], 9, 3),
    hatch(20, 284, 380, 284, 12, 6, 160, 9),
    'M90 50q6 -6 12 0q6 -6 12 0M140 36q5 -5 10 0q5 -5 10 0',
  ],
  parts: [
    place(wolf({ who: 'mother', pose: 'sit', mood: 'tender', head: 'rotate(10)' }), `translate(130 ${G}) scale(1.1)`),
    place(mowgli({ arms, mood: 'tears', tilt: -10 }), `translate(220 ${G}) scale(1.25)`),
  ],
});
