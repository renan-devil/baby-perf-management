import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, fox, place, prince } from './characters.mjs';

// The Golden Bird, 3: at the edge of the forest, a red fox with a bushy tail sits by the road and
// speaks kindly to the young prince.
const ground = 'M16 250C100 247 200 251 290 248C340 247 370 249 390 248';
// the road along the front, a sandy strip with a few pebbles
const road = 'M16 266C120 268 260 264 390 267';
// the edge of the forest: three simple fir trees behind the fox
const fir = (x, y, s) => {
  const d = `M${x} ${y - 120 * s}L${x - 26 * s} ${y - 70 * s}L${x - 12 * s} ${y - 72 * s}L${x - 34 * s} ${y - 30 * s}L${x - 4 * s} ${y - 30 * s}L${x - 4 * s} ${y}L${x + 4 * s} ${y}L${x + 4 * s} ${y - 30 * s}L${x + 34 * s} ${y - 30 * s}L${x + 12 * s} ${y - 72 * s}L${x + 26 * s} ${y - 70 * s}Z`;
  return d;
};
const firs = [fir(368, 250, 0.9), fir(330, 214, 0.55), fir(28, 250, 0.7)];
// kind words: little curved marks from the fox's mouth
const talk = 'M178 140q-6 -6 -2 -14M170 146q-10 -9 -4 -24M162 152q-14 -12 -6 -34';

export default compose({
  title: 'A red fox sits by the road and speaks kindly to the young prince',
  seed: 4103,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M16 266C120 268 260 264 390 267L390 284C300 288 100 288 16 284Z' },
    { c: PAL.ochre, o: 0.45, d: `${ground}L390 267C260 264 120 268 16 266Z` },
    { c: PAL.green, o: 0.55, d: firs.join('') },
    { c: PAL.slate, o: 0.2, d: firs.join('') },
  ],
  lines: [ground, ...firs],
  fine: [road, talk, 'M150 258l6 -1M190 260l5 0M230 257l-5 -1M330 260l6 0', tufts([[30, 266], [150, 267], [380, 267]], 9, 6), hatch(30, 276, 370, 276, 12, 7, 168, 8)],
  parts: [
    place(fox({ body: 'sit', mood: 'talk', head: [28, -86, 6] }), 'translate(268 252) scale(-1.25 1.25)'),
    place(
      prince({
        mood: 'peep',
        tilt: 6,
        arms: [
          [[-15, -92, 8.5], [-20, -78, 8], [-22, -64, 7.5], [-22, -58, 7.5]],
          [[15, -92, 8.5], [24, -82, 8], [30, -74, 7.5], [34, -70, 7.5]],
        ],
      }),
      'translate(92 252) scale(1.2)',
    ),
  ],
});
