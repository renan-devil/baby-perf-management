import { PAL, tufts } from '../lib.mjs';
import { caravan, compose, dot, horse, moleHead, place, ratHead, toadHead, twinkle } from './characters.mjs';

// Mr Toad and the Open Road, 6: night in a field far from any town. The caravan stands under the
// stars, the old grey horse grazes beside it, and through the big lamp-lit window we see the three
// friends tucked up in bed under one red blanket: the Mole, Toad and the Rat.
const CT = 'translate(150 258) scale(1.18)';
const HT = 'translate(344 258) scale(-0.72 0.72)';

// the big window, drawn here on the caravan's side (in the caravan's own units)
const win = 'M-30 -62L-30 -100C-30 -114 66 -114 66 -100L66 -62Z';
const curtains = 'M-32 -62L-32 -102C-24 -94 -22 -80 -26 -62ZM68 -62L68 -102C60 -94 58 -80 62 -62Z';
const blanketTop = 'M-28 -74C-18 -79 -10 -72 -2 -76C8 -81 22 -74 34 -78C44 -82 54 -76 64 -77';
const blanket = `${blanketTop}L64 -62L-28 -62Z`;
const sill = 'M-36 -62L72 -62L70 -56L-34 -56Z';
const lamp = 'M33 -112L33 -109M30 -109L36 -109L35 -103L31 -103Z';
const heads = [
  place(moleHead({ mood: 'smile' }), `translate(-12 ${-76 + 37 * 0.82}) scale(0.82)`),
  place(toadHead({ mood: 'sleep' }), `translate(18 ${-74 + 62 * 0.56}) scale(0.56)`),
  place(ratHead({ mood: 'smile' }), `translate(48 ${-76 + 60 * 0.62}) scale(0.62)`),
].map((h) => place(h, CT));
const windowPart = place(
  {
    lines: [win, sill],
    fine: [curtains, blanketTop, lamp, 'M-20 -68l8 0M8 -68l10 0M38 -68l10 0'],
    washes: [
      { c: PAL.ochre, o: 0.3, d: win },
      { c: PAL.red, o: 0.7, d: blanket },
      { c: PAL.rose, o: 0.75, d: curtains },
      { c: PAL.green, o: 0.7, d: sill },
      { c: PAL.ochre, o: 0.9, d: 'M30 -109L36 -109L35 -103L31 -103Z' },
    ],
  },
  CT,
);

// the night sky over the top, a crescent moon and twinkling stars
const sky =
  'M0 0L400 0L400 150C380 154 360 140 350 124C336 104 300 100 270 104C250 108 236 98 230 84C220 60 180 56 150 62C110 68 80 60 60 74C40 88 20 92 0 100Z';
const moon = 'M352 30C340 38 338 58 352 66C336 70 320 58 320 44C320 28 338 20 352 30Z';
const stars = [
  [30, 30, 5],
  [96, 22, 4],
  [150, 40, 5],
  [210, 18, 4],
  [262, 52, 5],
  [300, 22, 3.5],
  [384, 96, 4],
  [60, 60, 3.5],
  [196, 52, 3],
];
const ground = 'M0 258C80 254 180 260 260 256C320 254 360 258 400 256';

export default compose({
  title: 'Good night under the stars',
  seed: 9106,
  washes: [
    { c: PAL.slate, o: 0.45, d: sky },
    { c: PAL.sky, o: 0.35, d: sky },
    { c: PAL.ochre, o: 0.75, d: moon },
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.3, d: `${ground}L400 300L0 300Z` },
  ],
  lines: [ground, moon],
  fine: [...stars.map(([x, y, s]) => twinkle(x, y, s)), tufts([[24, 258], [240, 258], [392, 256]], 9, 3)],
  glints: stars.map(([x, y]) => `<path d="${dot(x, y, 1.2)}"/>`).join(''),
  parts: [place(caravan({ shafts: false, window: false, cut: win }), CT), windowPart, ...heads, place(horse({ pose: 'graze' }), HT)],
});
