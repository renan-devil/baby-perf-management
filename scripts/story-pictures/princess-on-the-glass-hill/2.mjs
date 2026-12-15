import { PAL, tufts } from '../lib.mjs';
import { L_ARMS, L_LEGS, barn, compose, lad, moon, nightSky, place, shake, speed, sparkle } from './characters.mjs';

// The Princess on the Glass Hill, 2: Midsummer Night. Under the moon, the little barn in the meadow
// shakes and rumbles, and the eldest brother runs away from it as fast as he can.
const GROUND = 262;
const BX = 284;
const ground = `M0 ${GROUND}C90 ${GROUND - 3} 190 ${GROUND + 3} 290 ${GROUND}C340 ${GROUND - 2} 370 ${GROUND + 1} 400 ${GROUND}`;
// the rumble: zigzag cracks along the ground on both sides of the barn
const rumble = `M200 ${GROUND + 12}l6 -5l6 5l6 -5l6 5M330 ${GROUND + 16}l6 -5l6 5l6 -5l6 5l6 -5M250 ${GROUND + 26}l6 -5l6 5l6 -5`;
const stars = [sparkle(150, 40, 4), sparkle(240, 28, 3), sparkle(350, 46, 4), sparkle(100, 78, 3)].join('');

export default compose({
  title: 'The barn shakes',
  seed: 9102,
  washes: [...nightSky(150), { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` }, { c: PAL.ochre, o: 0.7, d: stars }],
  lines: [ground],
  fine: [stars, tufts([[20, GROUND], [180, GROUND + 1], [380, GROUND]], 9, 5), speed(150, 170, 0, 3, 26, 12)],
  parts: [
    { once: [rumble] },
    place(moon(17), 'translate(52 44)'),
    place(barn(), `translate(${BX} ${GROUND}) rotate(-3) scale(1.15)`),
    { lines: [shake(BX - 82, 190, -1, 40), shake(BX + 80, 190, 1, 40), 'M260 110l-6 -10M284 102l0 -12M308 110l6 -10'] },
    place(lad({ who: 'brother', mood: 'scared', arms: L_ARMS.up, legs: L_LEGS.run, toes: [-1, -1], look: [1.2, 0] }), `translate(98 ${GROUND}) rotate(-8) scale(1.12)`),
    { fine: ['M124 108c3 -6 6 -6 4 -10M132 120c3 -5 6 -5 4 -9'] },
  ],
});
