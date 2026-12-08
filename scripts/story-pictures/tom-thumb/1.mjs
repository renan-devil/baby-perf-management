import { PAL, hatch, tufts } from '../lib.mjs';
import { TOM_ARMS, at, headEar, compose, horseHead, place, shout, tom } from './characters.mjs';

// Tom Thumb, 1 (cover): a close-up of the big brown horse's head, looking ahead to our right. Tiny
// Tom sits inside its near ear, holding the edge with one hand and calling out with the other cupped
// to his mouth ("Gee up!"), steering the horse.
const HEAD = 'translate(200 196) scale(2.1)';
const EAR = 1.4;
const [ex, ey] = at(...headEar(EAR), HEAD);
const TOM = `translate(${ex - 1} ${ey + 30}) scale(1.25)`;
const P = (x, y) => at(x, y, HEAD).join(' ');

// the neck running down out of the picture, and the mane along its top
const neck = `M${P(-14, 26)}C150 260 146 280 142 300M${P(-24, -14)}C124 170 98 230 76 300`;
const neckWash = `M${P(-24, -14)}C124 170 98 230 76 300L142 300C146 280 150 260 ${P(-14, 26)}L${P(-20, 18)}Z`;
const mane =
  'M146 122C128 136 112 156 100 180C92 196 84 216 78 236C74 248 70 262 66 276C74 264 80 254 84 242C86 254 90 246 94 234C96 242 100 234 102 224C106 230 108 218 110 208C114 214 116 202 116 192C122 196 122 182 124 172C130 174 130 162 132 152C138 152 142 138 150 130Z';
// the near ear's front lip, across Tom's waist, so he sits down inside it
const lip = `M${ex - 24} ${ey + 26}C${ex - 10} ${ey + 19} ${ex + 8} ${ey + 19} ${ex + 20} ${ey + 24}`;

export default compose({
  title: 'Tom Thumb',
  seed: 71,
  washes: [
    { c: PAL.green, o: 0.35, d: 'M0 264C80 256 200 258 400 252L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.78, d: neckWash },
    { c: PAL.ink, o: 0.16, d: neckWash },
    { c: PAL.ink, o: 0.55, d: mane },
    { c: PAL.slate, o: 0.6, d: mane },
    { c: PAL.ochre, o: 0.4, d: 'M328 70C328 54 340 44 352 44C364 44 376 54 376 70C376 84 364 94 352 94C340 94 328 84 328 70Z' },
  ],
  lines: [neck, mane, 'M0 264C30 262 50 262 72 261M330 254C350 253 380 252 400 252'],
  fine: [
    lip,
    // "Gee up!": Tom's call going out ahead of the horse
    shout(ex + 30, ey - 8, -10, 10, 30, 3, 56),
    shout(ex + 30, ey - 8, -10, 36, 46, 3, 44),
    hatch(240, 276, 390, 272, 8, 6, 165, 4),
    tufts([[24, 262], [300, 256], [372, 254]], 9, 5),
  ],
  // the shadowy inside of the ear below the lip, where Tom's legs are
  after: [{ c: PAL.rose, o: 0.7, d: `M${ex - 22} ${ey + 25}C${ex - 10} ${ey + 19} ${ex + 8} ${ey + 19} ${ex + 18} ${ey + 23}L${ex + 14} ${ey + 46}C${ex + 4} ${ey + 52} ${ex - 12} ${ey + 52} ${ex - 18} ${ey + 44}Z` }],
  parts: [
    place(horseHead({ earOpen: true, ear: EAR }), HEAD),
    place(tom({ mood: 'shout', arms: TOM_ARMS.call, upper: true, look: 0.6 }), TOM),
  ],
});
