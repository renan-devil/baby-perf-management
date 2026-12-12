import { PAL, hatch, tufts } from '../lib.mjs';
import { HORSE_IN_SHAFTS, at, car, caravan, compose, dust, horse, place } from './characters.mjs';

// Mr Toad and the Open Road, 8: poop-poop! A shiny red motor car roars past in a cloud of dust, so
// fast and so close, and the old grey horse rears up in fright in front of the caravan.
const CT = 'translate(78 214) scale(0.74)';
// the horse has jumped forward, out of the shafts' reach
const HT = `${CT} translate(${HORSE_IN_SHAFTS + 44} 0)`;
const KT = 'translate(140 292) scale(1.04)';
// his head, up in the air
const [hx, hy] = at(...at(80, -142, 'rotate(-30 -30 -8)'), HT);

// the horn's "poop-poop!": sound marks bursting from the bell of the horn
const horn = at(-56, -59, KT);
const poop = [0, 1, 2].map((i) => {
  const r = 8 + i * 7;
  return `M${horn[0] - r * 0.5} ${horn[1] - r}C${horn[0] - r * 1.1} ${horn[1] - r * 0.6} ${horn[0] - r * 1.1} ${horn[1] + r * 0.2} ${horn[0] - r * 0.7} ${horn[1] + r * 0.6}`;
});
// speed lines behind the car, and fright marks round the horse's head
const speed = 'M226 228L262 228M236 240L276 240M230 216L252 216';
const fright = `M${hx - 14} ${hy - 12}l-6 -10M${hx} ${hy - 18}l0 -12M${hx + 14} ${hy - 12}l6 -10M${hx + 24} ${hy}l12 -4`;

const nearEdge = 'M0 296C120 292 280 296 400 292';
const farEdge = 'M0 214C120 210 280 214 400 208';
const road = `${farEdge}L400 300L0 300Z`;

export default compose({
  title: 'Poop-poop!',
  seed: 9108,
  washes: [
    { c: PAL.green, o: 0.35, d: `M0 214C120 210 280 214 400 208L400 196C280 200 120 196 0 202Z` },
    { c: PAL.ochre, o: 0.4, d: road },
  ],
  lines: [farEdge],
  fine: [...poop, speed, fright, tufts([[24, 212], [370, 208]], 8, 6), hatch(40, 300, 360, 298, 6, 6, 170, 2)],
  parts: [
    place(caravan({ steps: false }), CT),
    place(horse({ pose: 'rear' }), HT),
    place(
      dust([
        [236, 268, 16],
        [262, 256, 20],
        [296, 262, 24],
        [334, 250, 26],
        [370, 262, 24],
        [394, 244, 20],
        [252, 284, 12],
        [318, 282, 14],
        [356, 286, 12],
      ]),
      '',
    ),
    place(car(), KT),
  ],
});
