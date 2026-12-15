import { PAL, tufts } from '../lib.mjs';
import { L_ARMS, at, compose, horse, horseMouth, lad, moon, nightSky, oval, place, sparkle } from './characters.mjs';

// The Princess on the Glass Hill, 4: in the moonlit meadow, Espen holds out a piece of bread on his
// open hand to the big copper-coloured horse, which carries a saddle and a whole suit of copper
// armour on its back. Sniff, sniff!
const GROUND = 266;
const ES = 1.2;
const ET = `translate(104 ${GROUND}) scale(${ES})`;
const [hx, hy] = at(48, -84, ET);
// the bread, resting on his open hand
const bread = oval(hx + 1, hy - 7, 9, 5.5);
const crumbs = `M${hx - 6} ${hy - 9}l3 1M${hx + 2} ${hy - 11}l3 0`;
// the horse, facing left, its mouth just beyond the bread
const HS = 0.98;
const [mx] = horseMouth('sniff');
const HX = hx + 14 + mx * HS;
const HY = GROUND;
const HT = `translate(${HX} ${HY}) scale(${-HS} ${HS})`;
const ground = `M0 ${GROUND}C90 ${GROUND - 3} 190 ${GROUND + 3} 290 ${GROUND}C340 ${GROUND - 2} 370 ${GROUND + 1} 400 ${GROUND}`;
const stars = [sparkle(170, 36, 4), sparkle(250, 22, 3), sparkle(110, 70, 3)].join('');
// sniff marks by the horse's nose
const sniff = `M${hx + 4} ${hy - 22}q-4 -4 0 -8M${hx + 12} ${hy - 26}q-4 -4 0 -8`;

export default compose({
  title: 'Here you are, beautiful horse',
  seed: 9104,
  washes: [...nightSky(132), { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` }, { c: PAL.ochre, o: 0.7, d: stars }],
  lines: [ground],
  fine: [stars, sniff, tufts([[24, GROUND], [210, GROUND + 1], [384, GROUND]], 9, 6)],
  parts: [
    place(moon(16), 'translate(46 40)'),
    place(horse({ metal: 'copper', head: 'sniff', gear: 'armour' }), HT),
    place(lad({ mood: 'gentle', arms: L_ARMS.offer }), ET),
    { lines: [bread], fine: [crumbs, `M${hx - 4} ${hy - 9}q4 -3 9 -1`], washes: [{ c: PAL.ochre, o: 0.85, d: bread }, { c: PAL.terracotta, o: 0.35, d: bread }] },
  ],
});
