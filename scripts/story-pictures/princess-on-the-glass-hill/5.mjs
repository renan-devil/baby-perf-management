import { PAL, tufts } from '../lib.mjs';
import { L_ARMS, at, compose, horse, horseMouth, lad, place, sparkles } from './characters.mjs';

// The Princess on the Glass Hill, 5: the secret hollow in the woods. Espen stands between the shining
// silver horse and the golden horse, a hand on each one's nose, and the copper horse stands behind
// them on the bank. Three wonderful horses, and he tells nobody.
const GROUND = 272;
const ET = `translate(200 ${GROUND}) scale(1.02)`;
const [lx] = at(-44, -98, ET);
const [rx] = at(44, -98, ET);
const HS = 0.8;
const [mx] = horseMouth('sniff');
const SX = lx + 5 - mx * HS;
const GX = rx - 5 + mx * HS;
// the back of the hollow: a grassy bank, with bushes and two tree trunks
const RIM = 120;
const bank = `M0 ${RIM + 30}C60 ${RIM + 6} 120 ${RIM - 2} 200 ${RIM}C280 ${RIM + 2} 340 ${RIM + 4} 400 ${RIM + 24}`;
const floor = `M0 ${GROUND}C100 ${GROUND - 4} 300 ${GROUND + 4} 400 ${GROUND - 2}`;
const trunks = 'M84 132C88 100 86 60 90 30M108 126C104 100 108 60 106 30M296 126C300 100 296 60 300 30M318 132C314 100 318 60 316 30';
const trunkFill = 'M84 132C88 100 86 60 90 30L106 30C108 60 104 100 108 126ZM296 126C300 100 296 60 300 30L316 30C318 60 314 100 318 132Z';
const leaves = 'M40 40C30 10 70 -10 100 6C130 -10 170 10 150 40C160 64 120 76 100 60C80 76 30 66 40 40ZM250 40C240 8 290 -10 310 6C340 -6 372 14 356 42C366 66 320 76 304 60C284 74 236 62 250 40Z';

export default compose({
  title: 'Three wonderful horses',
  seed: 9105,
  washes: [
    { c: PAL.green, o: 0.32, d: `${bank}L400 300L0 300Z` },
    { c: PAL.green, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.5, d: trunkFill },
    { c: PAL.ink, o: 0.12, d: trunkFill },
    { c: PAL.green, o: 0.7, d: leaves },
  ],
  lines: [bank, trunks],
  fine: [leaves, tufts([[20, GROUND - 2], [380, GROUND], [150, RIM + 2], [260, RIM + 2], [360, RIM + 14]], 9, 7)],
  parts: [
    place(horse({ metal: 'copper', head: 'up', gear: 'armour' }), `translate(196 ${RIM + 4}) scale(0.48)`),
    place(horse({ metal: 'silver', head: 'sniff', gear: 'armour' }), `translate(${SX} ${GROUND}) scale(${HS})`),
    place(horse({ metal: 'gold', head: 'sniff', gear: 'armour' }), `translate(${GX} ${GROUND}) scale(${-HS} ${HS})`),
    place(lad({ mood: 'happy', arms: L_ARMS.pat }), ET),
    sparkles([[30, 112, 6], [378, 110, 7], [150, 96, 4], [252, 90, 5]]),
  ],
});
