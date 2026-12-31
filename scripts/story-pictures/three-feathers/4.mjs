import { PAL } from '../lib.mjs';
import { CHEST_TOP, at, carpet, chest, compose, place, sparkles, toad, youth } from './characters.mjs';

// The Three Feathers, 4: the big Toad opens her wooden chest, and Dummling lifts out a carpet. Oh, it
// shines with every colour: red roses, blue birds, golden stars and green leaves round the edges!
const DUM = 'translate(140 268) scale(1.6)';
const CHEST = 'translate(140 296) scale(1.05)';
const TOAD = 'translate(318 270) scale(-0.9 0.9)';
const [, chestTop] = at(0, CHEST_TOP - 6, CHEST);
// his arms held out wide, so the carpet is wider than the chest
const WIDE = [
  [[-12, -90, 8], [-30, -84, 7], [-44, -78, 7]],
  [[12, -90, 8], [30, -84, 7], [44, -78, 7]],
];
const [lx, ly] = at(-44, -78, DUM);
const [rx] = at(44, -78, DUM);

const floor = 'M0 262C100 258 300 258 400 262';

export default compose({
  title: 'Dummling lifts a shining carpet out of the Toad’s chest',
  seed: 3104,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 70C60 30 140 16 210 18C290 20 360 40 400 70L400 262L0 262Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M0 0L400 0L400 70C360 40 290 20 210 18C140 16 60 30 0 70Z' },
    { c: PAL.ochre, o: 0.2, d: `${floor}L400 300L0 300Z` },
  ],
  lines: ['M0 70C60 30 140 16 210 18C290 20 360 40 400 70', 'M0 262C30 261 50 261 60 261', 'M226 260C300 258 360 259 400 262'],
  // the carpet shines: little rays all round it
  fine: ['M60 140l-14 -4M58 170l-16 0M62 200l-14 6M220 140l14 -4M222 170l16 0M70 118l-8 -10M210 118l8 -10'],
  parts: [
    place(youth({ mood: 'wow', arms: WIDE, crop: -78 }), DUM),
    place(carpet(rx - lx, chestTop - ly + 4), `translate(${(lx + rx) / 2} ${ly})`),
    place(chest({ open: false }), CHEST),
    place(toad({ mood: 'happy', look: [-2.4, 0], arm: 'out' }), TOAD),
    sparkles([
      [52, 100, 7],
      [232, 96, 6],
      [40, 222, 5],
      [236, 210, 5],
    ]),
  ],
});
