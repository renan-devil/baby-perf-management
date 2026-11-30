import { PAL, hatch, tufts, zed } from '../lib.mjs';
import { K_ARMS, M_ARMS, M_HANDS, compose, kid, mother, place, sack, scissors, wolfAsleep } from './characters.mjs';

// The Wolf and the Seven Little Kids, 4: in the meadow, the wolf lies snoring on his back under a
// tree, his sack bulging and wriggling beside him. Mother Goat creeps up with her big scissors, the
// littlest kid at her side whispering "Shh!".
const ground = 'M0 252C100 250 200 254 300 252C340 251 370 252 400 252';
const trunk = 'M26 252C32 220 28 170 36 120M62 252C54 220 58 176 56 120M26 252C34 256 54 256 62 252';
const branches = 'M40 132C30 116 18 108 8 104M52 130C62 116 76 110 88 108';
const crown = 'M2 96C-14 82 -4 50 22 48C28 22 64 14 82 30C104 22 128 42 118 64C134 76 124 104 100 104C86 114 58 112 46 106C30 116 8 110 2 96Z';
const bark = 'M38 200c3 6 3 12 0 18M48 170c-3 6 -3 12 0 16M42 232c2 4 2 8 0 12';
const MT = 'translate(330 252) rotate(-6)';
const [sx, sy] = M_HANDS.scissors[0];

export default compose({
  title: 'Snip, snip, snip!',
  seed: 104,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.65, d: crown },
    { c: PAL.green, o: 0.3, d: 'M30 90C40 76 70 72 86 80C98 88 92 100 78 102C64 104 40 102 30 90Z' },
    { c: PAL.ochre, o: 0.55, d: 'M28 252C34 220 30 170 38 120L56 120C56 176 52 220 60 252Z' },
  ],
  lines: [ground, trunk, branches, crown],
  fine: [
    bark,
    'M20 44c3 -5 8 -5 10 0M66 32c3 -5 8 -5 10 0M98 52c3 -5 8 -5 10 0',
    hatch(80, 70, 110, 96, 5, 8, 125, 11),
    zed(96, 176, 9),
    zed(112, 150, 12),
    zed(132, 120, 15),
    hatch(10, 276, 390, 276, 14, 6, 160, 6),
    tufts([[14, 252], [210, 253], [270, 252], [388, 252], [120, 252]], 10, 9),
  ],
  parts: [
    place(wolfAsleep(), 'translate(168 250) scale(1.1)'),
    place(sack({ kind: 'kids' }), 'translate(250 252) rotate(4) scale(0.95)'),
    place(mother({ arms: M_ARMS.scissors, look: -1.6 }), MT),
    place(scissors(), `${MT} translate(${sx} ${sy}) rotate(190) scale(1.25)`),
    place(kid({ arms: K_ARMS.shh, look: -1.4 }), 'translate(380 252) scale(0.8)'),
  ],
});
