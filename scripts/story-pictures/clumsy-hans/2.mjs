import { PAL, tufts } from '../lib.mjs';
import { BRO_ARMS, BRO_HEAD, at, brotherOnHorse, compose } from './characters.mjs';

// Clumsy Hans, 2: the two clever brothers ride off to the palace, muttering clever words: the first
// on his black horse with his nose in a fat red dictionary, the second on his white horse, fixing
// his long, fancy, spotty tie.
const B1 = brotherOnHorse('translate(292 284) scale(-1.06 1.06)', { who: 'book', mood: 'read', arms: BRO_ARMS.book });
const B2 = brotherOnHorse('translate(90 270) scale(-1.02 1.02)', { who: 'tie', mood: 'smug', arms: BRO_ARMS.tie });
// far away on a hill, the King's palace, where they are going
const hill = 'M150 118C180 96 250 92 290 112';
const palace = 'M196 104L196 78L204 78L204 70L210 78L210 104M210 92L240 92L240 104M240 104L240 74L248 66L256 74L256 103';
const flags = 'M204 70l0 -8l6 2l-6 2M248 66l0 -8l6 2l-6 2';
const ground = 'M0 270C80 266 160 272 240 276C300 279 360 276 400 274';
// mutter, mutter: little wavy marks beside each brother's mouth
const mutter = (t) => {
  const [x, y] = at(BRO_HEAD[0] + 16, BRO_HEAD[1] + 6, t);
  return `M${x} ${y}q3 -3 6 0q3 3 6 0M${x + 2} ${y + 9}q3 -3 6 0q3 3 6 0`;
};

export default compose({
  title: 'The two clever brothers ride off on a black horse and a white horse',
  seed: 4402,
  washes: [
    { c: PAL.green, o: 0.3, d: `${hill}Z` },
    { c: PAL.grey, o: 0.5, d: 'M196 104L196 78L204 78L204 70L210 78L210 92L240 92L240 74L248 66L256 74L256 104Z' },
    { c: PAL.red, o: 0.8, d: 'M204 62l6 2l-6 2ZM248 58l6 2l-6 2Z' },
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.3, d: 'M0 286C120 282 260 290 400 288L400 298C260 300 120 296 0 298Z' },
  ],
  lines: [],
  fine: [
    hill,
    palace,
    flags,
    tufts([[20, 272], [390, 276], [200, 292]], 9, 9),
    mutter(B1.t),
    mutter(B2.t),
  ],
  parts: [B2.horse, B2.rider, B1.horse, B1.rider],
});
