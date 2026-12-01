import { PAL } from '../lib.mjs';
import { compose, limb, merge, needle, place, princess, tailor } from './characters.mjs';

// The Brave Little Tailor, 10: the wedding! The little tailor and the princess dance hand in hand,
// and she laughs: there is still a needle and thread poking out of his pocket.
const T = 'translate(142 282) scale(1.55)';
const P = 'translate(262 284) scale(1.6)';
const pocket = 'M9 -66L20 -67L20 -56L9 -55Z';
const thread = limb([[31, -78, 1.6], [37, -80, 1.6], [40, -74, 1.6], [35, -68, 1.6], [40, -60, 1.6], [48, -64, 1.6]]);
// bunting across the top and a few bits of confetti
const string = 'M0 26C100 52 300 52 400 26';
const flags = [40, 90, 140, 190, 240, 290, 340].map((x) => {
  const y = 26 + 26 * (1 - ((x - 200) / 200) ** 2);
  return `M${x - 12} ${y - 1}L${x + 12} ${y + 1}L${x} ${y + 22}Z`;
});
const confetti = 'M60 110l6 -4M330 96l4 6M210 70l6 2M110 170l-4 6M370 160l6 -2M36 220l5 4M232 104l-2 6';

export default compose({
  title: 'The wedding dance',
  seed: 4110,
  washes: [
    { c: PAL.red, o: 0.7, d: flags.filter((_, i) => i % 3 === 0).join('') },
    { c: PAL.ochre, o: 0.8, d: flags.filter((_, i) => i % 3 === 1).join('') },
    { c: PAL.sky, o: 0.8, d: flags.filter((_, i) => i % 3 === 2).join('') },
    { c: PAL.rose, o: 0.4, d: 'M0 280C120 274 280 276 400 282L400 300L0 300Z' },
  ],
  lines: [string, ...flags, 'M0 280C120 274 280 276 400 282'],
  fine: [confetti],
  parts: [
    place(
      merge(
        tailor({
          mood: 'shut',
          tilt: 8,
          legs: [
            { pts: [[-8, -46, 10], [-10, -27, 9.5], [-12, -8, 9]], dir: -1 },
            { pts: [[8, -46, 10], [22, -32, 9.5], [16, -16, 9]], dir: 1 },
          ],
          arms: [
            [[-16, -84, 8], [-30, -96, 7.5], [-34, -112, 7]],
            [[16, -84, 8], [30, -90, 7.5], [44, -92, 7]],
          ],
        }),
        place(needle(28, 1.9), 'translate(14 -58) rotate(40)'),
        { lines: [pocket], fine: [thread], washes: [{ c: PAL.ochre, o: 0.8, d: pocket }, { c: PAL.red, o: 0.95, d: `${thread}Z` }] },
      ),
      T,
    ),
    place(
      princess({
        mood: 'laugh',
        tilt: -8,
        arms: [
          [[-15, -88, 7], [-24, -86, 6.5], [-31, -86, 6]],
          [[15, -88, 7], [24, -98, 6.5], [10, -106, 6]],
        ],
      }),
      P,
    ),
  ],
});
