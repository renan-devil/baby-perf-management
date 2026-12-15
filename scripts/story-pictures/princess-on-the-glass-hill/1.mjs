import { PAL, tufts } from '../lib.mjs';
import { compose, glassHill, place, princess, sparkles } from './characters.mjs';

// The Princess on the Glass Hill, 1 (cover): the Princess sits on top of the tall, shining glass hill,
// with the three golden apples in her lap.
const HILL = { x0: 44, x1: 356, base: 282, tx0: 152, tx1: 248, ty: 116 };
const ground = 'M0 282C80 279 160 284 240 281C300 279 350 283 400 281';

export default compose({
  title: 'The Princess on the Glass Hill',
  seed: 9101,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [tufts([[14, 282], [384, 281], [120, 283], [300, 281]], 9, 4)],
  parts: [
    glassHill(HILL),
    place(princess({ sit: true, apples: 3, mood: 'happy' }), `translate(200 ${HILL.ty + 2}) scale(0.8)`),
    sparkles([[96, 120, 7], [304, 100, 8], [232, 196, 5], [120, 236, 5], [300, 236, 6], [330, 160, 4]]),
  ],
});
