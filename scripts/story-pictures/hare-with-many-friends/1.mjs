import { PAL, tufts } from '../lib.mjs';
import { compose, hare, place } from '../hare-and-frogs/characters.mjs';
import { horse } from '../cat-that-walked-by-himself/characters.mjs';

// The Hare with Many Friends, 1 (cover): the little hare (the same one as in The Hare and the Frogs)
// runs up to her big friend the horse and begs for help, but he keeps his back to her and goes on
// munching the grass: he is "very busy today".
const ground = 'M10 272C90 268 190 270 290 268C330 267 370 269 392 272';
const groundWash = 'M6 268C90 262 200 264 300 262C340 261 380 264 396 270L396 292C300 298 120 298 6 292Z';
// her plea: two little worry marks by her ears
const plea = 'M50 112q-6 -6 -4 -14M66 106q-2 -8 4 -14';

export default compose({
  title: 'The Hare with Many Friends',
  seed: 61,
  washes: [{ c: PAL.green, o: 0.4, d: groundWash }],
  lines: [ground],
  fine: [plea, tufts([[24, 272], [150, 272], [196, 272], [252, 271], [384, 272]], 10, 7)],
  parts: [
    place(horse(), 'translate(232 272) scale(1.45)'),
    place(hare({ mood: 'worried', look: [1.6, -0.6] }), 'translate(80 272) scale(1.45)'),
  ],
});
