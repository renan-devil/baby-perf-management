import { PAL, hatch, tufts } from '../lib.mjs';
import { HORSE_EAR, at, cart, compose, horse, merge, place, shout, stranger, tomDot } from './characters.mjs';

// Tom Thumb, 2: the horse pulls the cart along the forest road with nobody on the seat; Tom is only a
// tiny dot in its ear, calling out the way. At the side of the road the two strangers stop and stare
// in surprise.
const HORSE = 'translate(262 236) scale(0.72)';
const CART = 'translate(170 236) scale(0.72)';
const [ex, ey] = at(...HORSE_EAR, HORSE);

const road = 'M0 226C100 222 300 222 400 224';
const roadWash = 'M0 226C100 222 300 222 400 224L400 262C300 258 100 258 0 264Z';
const verge = 'M0 264C100 258 300 258 400 262';
// a few trees at the forest's edge behind
const tree = (x, y, s) =>
  `M${x - 26 * s} ${y - 40 * s}C${x - 34 * s} ${y - 70 * s} ${x - 10 * s} ${y - 96 * s} ${x} ${y - 98 * s}C${x + 14 * s} ${y - 96 * s} ${x + 34 * s} ${y - 70 * s} ${x + 26 * s} ${y - 40 * s}C${x + 16 * s} ${y - 30 * s} ${x - 16 * s} ${y - 30 * s} ${x - 26 * s} ${y - 40 * s}Z`;
const trunks = [[40, 224, 1.1], [100, 222, 0.9], [330, 222, 1.0], [384, 224, 0.8]];
const crowns = trunks.map(([x, y, s]) => tree(x, y, s)).join('');
const stems = trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}M${x + 4 * s} ${y}L${x + 3 * s} ${y - 36 * s}`).join('');

const ST1 = 'translate(56 290) scale(0.62)';
const ST2 = 'translate(112 294) scale(0.6)';

export default compose({
  title: 'Tom Thumb: the cart with no driver',
  seed: 72,
  washes: [
    { c: PAL.green, o: 0.6, d: crowns },
    { c: PAL.ochre, o: 0.4, d: roadWash },
    { c: PAL.green, o: 0.4, d: 'M0 264C100 258 300 258 400 262L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.7, d: stems.replace(/M/g, 'M') ? trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}L${x + 3 * s} ${y - 36 * s}L${x + 4 * s} ${y}Z`).join('') : '' },
  ],
  lines: [crowns, road, verge],
  fine: [
    stems,
    // "Gee up! Turn left!"
    shout(ex + 6, ey - 4, -30, 5, 14, 3, 60),
    hatch(160, 250, 390, 250, 8, 6, 170, 4),
    tufts([[190, 264], [260, 262], [380, 264], [150, 286]], 8, 5),
    // the strangers' surprise
    'M60 140l-4 -10M70 138l2 -11M116 146l-2 -11M126 148l5 -9',
  ],
  parts: [
    place(cart(), CART),
    place(horse(), HORSE),
    place(merge(tomDot()), `translate(${ex} ${ey + 4}) scale(1.1)`),
    place(stranger('hat', { mood: 'wow', look: 1, arms: ['down', 'out'] }), ST1),
    place(stranger('bowler', { mood: 'wow', look: 1, arms: ['down', 'down'] }), ST2),
  ],
});
