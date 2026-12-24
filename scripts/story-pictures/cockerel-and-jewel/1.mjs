import { PAL, tufts } from '../lib.mjs';
import { bending, cockerel, compose, farmyard, fence, jewel, place, straw } from './characters.mjs';

// The Cockerel and the Jewel, 1 (cover): early morning in the farmyard. The little red Cockerel,
// bent over the straw, has just found something that goes twinkle: a big red jewel in a gold ring.
const C = `translate(140 244) scale(2.2) ${bending(45)}`;
const J = 'translate(292 232) scale(2.3)';
const sun = 'M44 64a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z';

export default compose({
  title: 'The Cockerel finds a jewel in the straw',
  seed: 9401,
  parts: [
    { washes: [{ c: PAL.ochre, o: 0.55, d: sun }], fine: [sun.replace(/Z$/, '')] },
    fence(14, 100, 246),
    farmyard(),
    straw(282, 250, 150, 7),
    straw(370, 252, 70, 3),
    place(jewel(), J),
    place(cockerel({ mood: 'crow' }), C),
    { fine: [tufts([[24, 250], [380, 248], [120, 251]], 9, 4)] },
  ],
});
