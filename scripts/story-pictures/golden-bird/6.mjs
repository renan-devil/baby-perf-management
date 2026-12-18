import { PAL, hatch, transformPath } from '../lib.mjs';
import { compose, horse, place, sparkle } from './characters.mjs';

// The Golden Bird, 6: the shining Golden Horse in his stable, with a plain leather saddle and a
// sparkling golden saddle hanging on the wall beside him.
const floor = 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260';
// a few planks of the stable wall and the beam the saddles hang on
const planks = 'M24 60L24 250M64 50L64 250M104 56L104 120M372 60L372 124M372 142L372 250';
const beam = 'M262 128L390 124L390 136L262 140Z';
const pegs = '';
// straw on the floor
const straw = hatch(20, 270, 380, 268, 16, 12, 160, 6) + hatch(40, 284, 360, 284, 12, 9, 20, 9);

// a saddle hanging over the beam (top of the seat at 0,0)
const seat = 'M-28 -10C-24 -1 -14 3 0 3C14 3 24 -1 28 -12C30 -19 23 -19 21 -13C14 -6 -10 -6 -20 -11C-24 -18 -31 -17 -28 -10Z';
const flap = 'M-17 3C-21 18 -20 30 -12 40C-4 44 4 44 12 40C20 30 21 18 17 3C8 7 -8 7 -17 3Z';
const strap = 'M0 43L0 52';
const stirrup = 'M-8 64C-9 54 9 54 8 64L8 66L-8 66Z';
const saddle = (t) => [seat, flap, strap, stirrup].map((d) => transformPath(d, t));
const LEATHER = 'translate(292 132) scale(1.3)';
const GOLD = 'translate(352 130) scale(1.3)';

export default compose({
  title: 'The Golden Horse in his stable, with a leather saddle and a golden saddle',
  seed: 4106,
  washes: [
    { c: PAL.terracotta, o: 0.16, d: 'M14 50C60 40 120 44 130 60L130 254L14 254Z' },
    { c: PAL.terracotta, o: 0.16, d: 'M250 70C300 56 360 54 390 62L390 254L250 254Z' },
    { c: PAL.ochre, o: 0.2, d: 'M70 120C90 70 220 60 250 110C270 160 250 230 200 250C140 262 60 250 70 120Z' },
    { c: PAL.ochre, o: 0.45, d: 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260L392 290L10 290Z' },
    { c: PAL.terracotta, o: 0.55, d: beam },
    { c: PAL.terracotta, o: 0.8, d: transformPath(seat + flap, LEATHER) },
    { c: PAL.grey, o: 0.6, d: transformPath(seat + flap + stirrup, LEATHER) },
    { c: PAL.ochre, o: 1, d: transformPath(seat + flap + stirrup, GOLD) },
  ],
  lines: [floor, beam, ...saddle(LEATHER), ...saddle(GOLD)],
  fine: [
    planks,
    pegs,
    straw,
    transformPath('M-12 12q12 4 24 0M-10 26q10 3 20 0', LEATHER),
    transformPath('M-10 14q10 6 20 0', GOLD),
    sparkle(334, 108, 6),
    sparkle(386, 180, 5),
    sparkle(330, 196, 4),
    sparkle(236, 66, 6),
    sparkle(140, 82, 5),
    sparkle(254, 182, 4),
    'M226 96l8 -6M232 108l10 -2M128 104l-8 -6',
  ],
  parts: [place(horse(), 'translate(140 262) scale(1.08)')],
});
