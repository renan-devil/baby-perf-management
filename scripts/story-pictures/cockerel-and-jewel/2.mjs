import { tufts } from '../lib.mjs';
import { bending, cockerel, compose, corn, farmyard, jewel, place, straw, trough } from './characters.mjs';

// The Cockerel and the Jewel, 2: he leaves the jewel twinkling in the straw (left) and, by the water
// trough, pecks happily at a little heap of golden corn. Peck, peck, peck!
const C = `translate(196 244) scale(2.1) ${bending(55)}`;
const J = 'translate(66 236) scale(1.6)';
// little peck marks by the corn
const pecks = 'M344 222l8 -5M348 234l9 -1M338 212l3 -8';

export default compose({
  title: 'Peck, peck, peck: corn for breakfast',
  seed: 9402,
  parts: [
    place(trough(), 'translate(372 248) scale(0.8)'),
    farmyard(),
    straw(80, 251, 110, 5),
    place(jewel(), J),
    corn(326, 252, 22, 9),
    place(cockerel({ mood: 'crow' }), C),
    { fine: [pecks, tufts([[18, 250], [180, 250], [392, 248]], 9, 6)] },
  ],
});
