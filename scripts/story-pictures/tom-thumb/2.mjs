import { PAL, hatch, tufts } from '../lib.mjs';
import { HORSE_EAR, at, cart, compose, horse, place, shout, stranger, tomDot } from './characters.mjs';

// Tom Thumb, 2: the horse pulls the cart along the forest road with nobody on the seat; Tom is only a
// tiny dot in its ear, calling out the way. In front, at the side of the road, the two strangers stop
// and stare at it in surprise.
const HORSE = 'translate(262 224) scale(0.56)';
const CART = 'translate(206 224) scale(0.56)';
const [ex, ey] = at(...HORSE_EAR, HORSE);

const road = 'M0 196C100 192 300 192 400 194';
const roadWash = 'M0 196C100 192 300 192 400 194L400 236C300 232 100 232 0 238Z';
const verge = 'M0 238C100 232 300 232 400 236';
// a few trees at the forest's edge behind
const tree = (x, y, s) =>
  `M${x - 26 * s} ${y - 40 * s}C${x - 34 * s} ${y - 70 * s} ${x - 10 * s} ${y - 96 * s} ${x} ${y - 98 * s}C${x + 14 * s} ${y - 96 * s} ${x + 34 * s} ${y - 70 * s} ${x + 26 * s} ${y - 40 * s}C${x + 16 * s} ${y - 30 * s} ${x - 16 * s} ${y - 30 * s} ${x - 26 * s} ${y - 40 * s}Z`;
const trunks = [[30, 194, 1.1], [92, 192, 0.9], [150, 192, 0.7], [386, 194, 0.8]];
const crowns = trunks.map(([x, y, s]) => tree(x, y, s)).join('');
const stems = trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}M${x + 4 * s} ${y}L${x + 3 * s} ${y - 36 * s}`).join('');
const stemWash = trunks.map(([x, y, s]) => `M${x - 4 * s} ${y}L${x - 3 * s} ${y - 36 * s}L${x + 3 * s} ${y - 36 * s}L${x + 4 * s} ${y}Z`).join('');

const ST1 = 'translate(52 292) scale(0.7)';
const ST2 = 'translate(116 296) scale(0.68)';

export default compose({
  title: 'Tom Thumb: the cart with no driver',
  seed: 72,
  washes: [
    { c: PAL.green, o: 0.6, d: crowns },
    { c: PAL.terracotta, o: 0.7, d: stemWash },
    { c: PAL.ochre, o: 0.4, d: roadWash },
    { c: PAL.green, o: 0.4, d: 'M0 238C100 232 300 232 400 236L400 300L0 300Z' },
    // a soft glow round Tom, so the little dot in the ear shows
    { c: PAL.ochre, o: 0.5, d: `M${ex - 10} ${ey - 8}a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z` },
  ],
  lines: [crowns, road, verge],
  fine: [
    stems,
    // "Gee up! Turn left!"
    shout(ex + 4, ey - 6, -40, 6, 16, 3, 60),
    hatch(170, 222, 390, 222, 8, 6, 170, 4),
    tufts([[200, 238], [270, 236], [380, 238], [170, 286], [300, 280]], 8, 5),
    // the strangers' surprise
    'M44 140l-4 -10M58 136l2 -11M110 150l-2 -11M124 150l5 -9',
  ],
  parts: [
    place(cart(), CART),
    place(horse(), HORSE),
    place(tomDot(), `translate(${ex + 1} ${ey - 2}) scale(1.5)`),
    place(stranger('hat', { mood: 'wow', look: 1, arms: ['down', 'out'] }), ST1),
    place(stranger('bowler', { mood: 'wow', look: 1, arms: ['down', 'hip'] }), ST2),
  ],
});
