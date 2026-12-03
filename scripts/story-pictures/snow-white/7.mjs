import { PAL, hatch, rays } from '../lib.mjs';
import { DW_ARMS, at, compose, dwarf, oval, place, scissors, snowWhite } from './characters.mjs';

// Snow White, 7: home again, the dwarfs find Snow White on the floor; one has snipped the tight lace
// with his little scissors (snip!), and she takes a deep breath, sits up and opens her eyes.
const S = 1.75;
const WAIST = [200, 214];
// her skirt spread out on the floor around her (her own coordinates: waist at 0,0), shoes peeping out
const skirt = 'M-15.5 0C-28 8 -42 26 -50 38C-20 45 20 45 50 38C42 26 28 8 15.5 0';
const shoes = `${oval(-14, 42, 7, 4.5)}${oval(14, 42, 7, 4.5)}`;
const SK = `translate(${WAIST[0]} ${WAIST[1]}) scale(${S})`;
const UP = `translate(${WAIST[0]} ${WAIST[1] + 40 * S}) rotate(-8 0 -40) scale(${S})`;
const DR = 'translate(330 284) scale(1.5)';
const hand = at(26, -54, DR);
const rug = 'M40 262C120 252 300 252 380 262L376 290C300 298 120 298 36 290Z';

export default compose({
  title: 'The dwarfs snip the tight lace, and Snow White opens her eyes',
  seed: 7307,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 300L0 196C100 192 300 196 400 194L400 300Z' },
    { c: PAL.terracotta, o: 0.12, d: 'M0 300L0 196C100 192 300 196 400 194L400 300Z' },
    { c: PAL.red, o: 0.3, d: rug },
  ],
  after: [],
  fine: [
    rays(hand[0], hand[1] - 40, 24, 32, 7, 4, 0),
    hatch(10, 296, 390, 299, 10, 5, 165, 3),
    'M146 96q-6 -6 -12 -4M254 96q6 -6 12 -4M144 114l-10 0M256 114l10 0',
  ],
  parts: [
    place(
      {
        lines: [skirt, shoes],
        fine: ['M-20 20q-4 8 -6 16M20 20q4 8 6 16M0 12l0 30'],
        washes: [
          { c: PAL.red, o: 0.55, d: `${skirt}Z` },
          { c: PAL.rose, o: 0.55, d: `${skirt}Z` },
          { c: PAL.slate, o: 0.85, d: shoes },
        ],
      },
      SK,
    ),
    place(
      snowWhite({
        mood: 'happy',
        upper: true,
        lace: 'cut',
        arms: [
          [[-13, -60, 7], [-24, -50, 6.5], [-32, -40, 6]],
          [[13, -60, 7], [22, -52, 6.5], [27, -42, 6]],
        ],
      }),
      UP,
    ),
    place(dwarf({ n: 0, mood: 'laugh', arms: DW_ARMS.up }), 'translate(66 284) scale(1.5)'),
    place(
      dwarf({
        n: 2,
        mood: 'shut',
        arms: [DW_ARMS.down[0], DW_ARMS.up[1]],
      }),
      DR,
    ),
    place(scissors(), `translate(${hand[0]} ${hand[1] - 14}) rotate(180) scale(1.7)`),
  ],
});
