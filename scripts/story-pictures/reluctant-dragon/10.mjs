import { PAL, hatch, tufts } from '../lib.mjs';
import { B_ARMS, B_LEGS, G_ARMS, G_LEGS, at, compose, dragon, dragonHeadAt, george, handOf, horse, horseMouth, merge, moon, note, person, place, sky, spear, star } from './characters.mjs';

// The Reluctant Dragon, 10: late at night, under the moon, the three friends walk home down the hill
// together: Saint George leading his horse, the Boy in the middle, and the happy dragon at the back,
// singing his own little song, a little out of tune. La-la-laaa!
const hill = [[0, 192], [130, 200], [270, 234], [400, 262]];
const hillD = `M${hill[0].join(' ')}C${hill.slice(1).flat().join(' ')}`;
/** The height of the hill line at x (on the curve). */
function groundAt(x) {
  let best = [0, 0];
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    const px = k.reduce((s, c, j) => s + c * hill[j][0], 0);
    const py = k.reduce((s, c, j) => s + c * hill[j][1], 0);
    if (i === 0 || Math.abs(px - x) < Math.abs(best[0] - x)) best = [px, py];
  }
  return best[1] + 2;
}
// the dragon, walking downhill (tipped a little with the slope), singing
const DX = 106;
const DS = 0.48;
const DT = `translate(${DX} ${groundAt(DX)}) rotate(7) scale(${DS})`;
const [mx, my] = at(...dragonHeadAt(52, 0, 'walk'), DT);
const notes = merge(note(mx + 8, my - 18, 15, -10), note(mx + 26, my - 38, 13, 6), note(mx + 4, my - 54, 12, -16));
// the Boy in the middle, looking back at the dragon
const BX = 222;
const BT = `translate(${BX} ${groundAt(BX)}) scale(0.7)`;
// the horse, walking, led by Saint George by the reins
const HX = 290;
const HS = 0.5;
const HT = `translate(${HX} ${groundAt(HX)}) rotate(5) scale(${HS})`;
const GX = 366;
const GS = 0.56;
const GT = `translate(${GX} ${groundAt(GX)}) scale(${GS})`;
const [rx, ry] = at(...handOf(G_ARMS.lead, 0), GT);
const [hmx, hmy] = at(...horseMouth('down'), HT);
const reins = `M${hmx} ${hmy}C${(hmx + rx) / 2} ${Math.max(hmy, ry) + 8} ${rx - 4} ${ry + 4} ${rx} ${ry}`;
const [sx, sy] = at(...handOf(G_ARMS.lead, 1), GT);
const stars = [star(60, 40, 4), star(130, 26, 3), star(210, 52, 3), star(250, 22, 4), star(386, 96, 3)].join('');

export default compose({
  title: 'Under the moon, the three friends walk home down the hill: Saint George leading his horse, the Boy, and the dragon singing',
  seed: 5110,
  washes: [
    ...sky(96),
    { c: PAL.green, o: 0.4, d: `${hillD}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.28, d: `${hillD}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.75, d: stars },
  ],
  lines: [hillD],
  fine: [stars, reins, tufts([[20, 194], [160, 206], [250, 230], [396, 262]], 8, 15), hatch(20, 260, 380, 290, 10, 6, 160, 15)],
  parts: [
    place(moon(18), 'translate(320 44)'),
    place(dragon({ pose: 'walk', mood: 'sing' }), DT),
    notes,
    place(person({ mood: 'happy', arms: B_ARMS.down, legs: B_LEGS.walk, look: [-1.4, 0], tilt: -6 }), BT),
    place(horse({ pose: 'walk', head: 'down' }), HT),
    spear(sx, sy, -84, 92, 8, -1),
    place(george({ mood: 'happy', arms: G_ARMS.lead, legs: G_LEGS.walk, look: [-1.2, 0] }), GT),
  ],
});
