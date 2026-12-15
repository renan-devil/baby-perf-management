import { PAL } from '../lib.mjs';
import { K_TAKE, P_ARMS, apple, at, cloud, compose, glassHill, handOf, horse, place, princess, sparkles } from './characters.mjs';

// The Princess on the Glass Hill, 9: at the very top of the glass hill! The golden knight on his
// golden horse, which bows its head, reaches out and takes the third golden apple from the smiling
// Princess.
const TOP = 226;
const HILL = { x0: -120, x1: 520, base: 360, tx0: 40, tx1: 360, ty: TOP, foot: 0.6 };
const HS = 0.82;
const HX = 112;
const HT = `translate(${HX} ${TOP + 2}) scale(${HS})`;
const PS = 1.12;
const [kx] = at(K_TAKE[0], K_TAKE[1], HT);
// the Princess sits so that her outstretched hand meets the knight's
const [gx, gy] = handOf(P_ARMS.give, 0);
const PX = kx + 22 - gx * PS;
const PT = `translate(${PX} ${TOP + 2}) scale(${PS})`;
const [ax, ay] = at(gx, gy, PT);
// the golden shine around the knight
const [cx, cy] = at(0, -130, HT);

export default compose({
  title: 'The golden knight',
  seed: 9109,
  washes: [{ c: PAL.ochre, o: 0.22, d: `M${cx - 110} ${cy}C${cx - 110} ${cy - 120} ${cx + 110} ${cy - 120} ${cx + 110} ${cy}C${cx + 110} ${cy + 90} ${cx - 110} ${cy + 90} ${cx - 110} ${cy}Z` }],
  parts: [
    glassHill(HILL),
    place(horse({ metal: 'gold', pose: 'stand', head: 'bow', gear: 'rider', arm: 'take' }), HT),
    place(princess({ sit: true, apples: 0, arms: P_ARMS.give, mood: 'happy', look: [-1, -0.5] }), PT),
    place(apple(8), `translate(${ax - 9} ${ay - 7})`),
    place(cloud(), 'translate(40 262) scale(1.1)'),
    place(cloud(), 'translate(352 252) scale(-0.9 0.9)'),
    sparkles([[ax - 22, ay - 28, 5], [360, 60, 6], [300, 40, 4]]),
  ],
});
