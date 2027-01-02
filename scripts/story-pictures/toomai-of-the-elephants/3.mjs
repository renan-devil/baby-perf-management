import { PAL, tufts } from '../lib.mjs';
import { P_ARMS, T_ARMS, at, compose, handOf, oval, petersenRiding, place, toomai } from './characters.mjs';

// Toomai of the Elephants, 3: Petersen Sahib, a big man on a big brown horse, laughs down at Little
// Toomai, who is still holding the end of a rope.
const G = 272; // the ground line
const BT = `translate(118 ${G}) scale(1.18)`;
const HT = `translate(286 ${G}) scale(-0.98 0.98)`;
const ground = `M8 ${G}C100 ${G - 3} 220 ${G + 2} 392 ${G - 2}`;
const [ax, ay] = at(...handOf(T_ARMS.rope[0]), BT);
const [bx, by] = at(...handOf(T_ARMS.rope[1]), BT);
// the rope: from his hands, down in a loose loop and along the ground into a coil
const rope = `M${bx} ${by}C${bx - 20} ${by + 6} ${ax - 6} ${ay} ${ax} ${ay}C${ax - 14} ${ay + 20} ${ax - 30} ${G - 30} ${ax - 44} ${G - 8}C${ax - 50} ${G} ${ax - 30} ${G + 4} ${ax - 14} ${G}`;
const coil = `${oval(44, G - 4, 20, 6)}${oval(46, G - 8, 16, 5)}`;

export default compose({
  title: 'Petersen Sahib laughs',
  seed: 4103,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `${ground}L392 300L8 300Z` },
    { c: PAL.green, o: 0.3, d: `${ground}L392 300L8 300Z` },
    { c: PAL.ochre, o: 0.55, d: coil },
  ],
  lines: [ground],
  fine: [tufts([[20, G], [200, G], [380, G - 1]], 9, 5), rope, coil],
  parts: [
    place(petersenRiding({ arms: P_ARMS.tummy, mood: 'laugh', tilt: 10 }), HT),
    place(toomai({ arms: T_ARMS.rope, mood: 'wow', look: 1.2, lookY: -1, tilt: -6 }), BT),
  ],
});
