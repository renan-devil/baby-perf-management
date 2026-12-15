import { PAL } from '../lib.mjs';
import { CLIMB_HILL, compose, crowdHead, glassHill, hillAtHeight, hillPoint, horse, place, princess, sparkles, speed } from './characters.mjs';

// The Princess on the Glass Hill, 8: the next day, a knight in silver armour on the silver horse
// gallops two thirds of the way up the glass hill, and down at the bottom the crowd looks up in
// surprise. (The same hill as in pictures 6 and 7.)
const HILL = CLIMB_HILL;
const ground = 'M0 284C80 281 160 286 240 283C300 281 350 285 400 283';
const top = (HILL.tx0 + HILL.tx1) / 2;
const k = hillPoint(HILL, hillAtHeight(HILL, 0.66));
const HT = `translate(${k.x} ${k.y + 3}) rotate(${k.angle * 0.8}) scale(0.66)`;

export default compose({
  title: 'The silver knight',
  seed: 9108,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [speed(k.x - 74, k.y - 30, k.angle * 0.8, 3, 24, 11), 'M20 236l-4 -8M30 232l0 -9M40 236l4 -8'],
  parts: [
    glassHill(HILL),
    place(princess({ sit: true, apples: 1, mood: 'wow', look: [-1, 0.5] }), `translate(${top} ${HILL.ty + 2}) scale(0.62)`),
    place(horse({ metal: 'silver', pose: 'climb', head: 'reach', gear: 'rider' }), HT),
    place(crowdHead({ hair: PAL.terracotta }), 'translate(30 266) scale(1.05)'),
    place(crowdHead({ hair: PAL.ochre, hat: PAL.red }), 'translate(78 276) scale(1.1)'),
    place(crowdHead({ hair: PAL.slate }), 'translate(124 270)'),
    sparkles([[k.x + 30, k.y - 120, 6], [k.x - 30, k.y - 96, 4], [250, 30, 5]]),
  ],
});
