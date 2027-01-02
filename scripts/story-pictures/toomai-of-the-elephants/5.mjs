import { PAL, tufts } from '../lib.mjs';
import { T_ARMS, at, compose, kalaNag, moon, night, peg, place, toomai } from './characters.mjs';

// Toomai of the Elephants, 5: in the middle of the night Kala Nag has pulled up his peg; now he gently
// lifts Little Toomai up with his trunk, under the big silver moon.
const G = 274; // the ground line
const KT = `translate(138 ${G}) scale(0.9)`;
// Little Toomai stands in the curl of the trunk
const [bx, by] = at(160, -61, KT);
// the rope from the peg to the loop round his front foot
const [fx, fy] = at(69, -12, KT);
const rope = `M300 ${G - 3}C280 ${G + 8} 250 ${G + 10} 232 ${G + 4}C220 ${G} ${fx + 20} ${fy + 6} ${fx + 14} ${fy}M${fx - 15} ${fy - 3}C${fx - 10} ${fy + 4} ${fx + 10} ${fy + 4} ${fx + 15} ${fy - 3}M${fx - 15} ${fy - 8}C${fx - 10} ${fy - 1} ${fx + 10} ${fy - 1} ${fx + 15} ${fy - 8}`;
const ground = `M8 ${G}C100 ${G - 3} 220 ${G + 2} 392 ${G - 2}`;
const sky = 'M250 -4L404 -4L404 130C370 136 330 124 300 110C272 96 252 60 250 -4Z';

export default compose({
  title: 'Kala Nag lifts Little Toomai',
  seed: 4105,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L392 300L8 300Z` }],
  lines: [ground],
  fine: [tufts([[20, G], [386, G - 1]], 9, 5), rope],
  parts: [
    night(sky, [[342, 56, 28]], [[270, 20, 3], [390, 100, 3], [290, 120, 2.5]]),
    moon(342, 56, 28),
    place(kalaNag({ trunk: 'lift', look: [1.2, -1.2] }), KT),
    place(toomai({ arms: T_ARMS.cheer, mood: 'laugh' }), `translate(${bx} ${by}) scale(0.9)`),
    place(peg({ pulled: true }), `translate(300 ${G})`),
  ],
});
