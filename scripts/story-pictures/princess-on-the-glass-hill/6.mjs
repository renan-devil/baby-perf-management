import { PAL } from '../lib.mjs';
import { bonk } from '../hans-in-luck/characters.mjs';
import { CLIMB_HILL, compose, glassHill, hillAtHeight, hillPoint, horse, knightOnGround, place, princess, sparkles, speed } from './characters.mjs';

// The Princess on the Glass Hill, 6: the princes and knights gallop at the glass hill, but slip,
// slide, skid! One knight comes skidding down the glass, his horse's legs braced, and at the bottom
// another horse has tumbled over onto its back, legs in the air, while its knight sits in the grass,
// dizzy but not hurt. The Princess sits on top, far away.
const HILL = CLIMB_HILL;
const G = 284;
const ground = `M0 ${G}C80 ${G - 3} 160 ${G + 2} 240 ${G - 1}C300 ${G - 3} 350 ${G + 1} 400 ${G - 1}`;
const top = (HILL.tx0 + HILL.tx1) / 2;
const k = hillPoint(HILL, hillAtHeight(HILL, 0.58));
// skidding down, facing downhill (left), along the slope
const ST = `translate(${k.x + 4} ${k.y + 3}) rotate(${k.angle}) scale(-0.58 0.58)`;
// the heap at the bottom: a horse on its back, legs in the air, and its knight sitting beside it
const HS = 0.68;
const HT = `translate(176 ${G - 100 * HS}) rotate(-6) scale(${HS} ${-HS})`;
const KT = 'translate(40 282) scale(0.66)';
// skid marks on the glass behind the slider, and dizzy stars over the heap
const s1 = hillPoint(HILL, hillAtHeight(HILL, 0.74));
const r = (k.angle * Math.PI) / 180;
const skid = `M${s1.x} ${s1.y + 4}l${30 * Math.cos(r)} ${30 * Math.sin(r)}M${s1.x + 8} ${s1.y + 12}l${30 * Math.cos(r)} ${30 * Math.sin(r)}`;
const stars = `${bonk(22, 200, 3, 8, 5)}${bonk(52, 190, 3, 7, 5, 20)}`;
// kicking marks round the upturned legs
const kicks = 'M120 196q-6 -6 -2 -14M238 190q6 -6 2 -14M166 172l0 -10M196 174l4 -9';
const bump = 'M100 282l-8 -10M244 282l8 -10M250 272l12 -2';

export default compose({
  title: 'Slip, slide, skid!',
  seed: 9106,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` }, { c: PAL.ochre, o: 0.9, d: stars }],
  lines: [ground],
  fine: [skid, stars, bump, kicks, speed(k.x + 74, k.y - 44, 180 + k.angle, 3, 22, 10)],
  parts: [
    glassHill(HILL),
    place(princess({ sit: true, apples: 3, mood: 'wow', look: [-1, 0.5] }), `translate(${top} ${HILL.ty + 2}) scale(0.62)`),
    place(horse({ metal: 'white', pose: 'slide', head: 'reach', gear: 'rider', arm: 'flail' }), ST),
    place(horse({ metal: 'dark', pose: 'climb', head: 'down', gear: 'saddle' }), HT),
    place(knightOnGround({ metal: 'dark', arm: 'flail' }), KT),
    sparkles([[250, 40, 5]]),
  ],
});
