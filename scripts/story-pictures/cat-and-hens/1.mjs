import { PAL, hatch, tufts } from '../lib.mjs';
import { cat, compose, henhouse, place } from './characters.mjs';

// The Cat and the Hens, 1 (cover): the sly ginger Cat, in a little black hat, round spectacles and a
// long slate coat, trots along the path towards the little wooden henhouse, swinging one paw and
// carrying a black doctor's bag in the other.
const CAT = 'translate(130 262) rotate(4) scale(1.45)';
const HOUSE = 'translate(306 222) scale(0.92)';
const ground = 'M0 214C90 208 200 212 290 214C340 215 380 212 400 211L400 300L0 300Z';
const path = 'M70 300C110 284 170 272 220 256C250 246 268 236 280 224L298 224C292 240 272 256 246 270C210 288 180 296 170 300Z';

export default compose({
  title: 'The Cat and the Hens',
  seed: 6101,
  washes: [
    { c: PAL.green, o: 0.4, d: ground },
    { c: PAL.ochre, o: 0.35, d: path },
    { c: PAL.sky, o: 0.25, d: 'M230 56C240 40 272 40 280 54C294 50 306 60 298 72C274 78 242 76 230 56Z' },
  ],
  lines: ['M0 214C60 210 120 210 170 211M352 213C372 212 388 212 400 211'],
  fine: [
    'M230 56C240 40 272 40 280 54C294 50 306 60 298 72',
    'M226 254C250 246 268 236 280 224M298 224C292 240 272 256 246 270',
    tufts([[24, 232], [360, 246], [384, 286], [250, 290], [210, 226]], 11, 5),
    hatch(330, 232, 380, 232, 4, 7, 170, 2),
    // trot, trot: little dust puffs behind her heels
    'M72 260q-6 -3 -10 1M64 266q-8 -2 -12 3',
  ],
  parts: [place(henhouse(), HOUSE), place(cat({ mood: 'sly', tilt: -4 }), CAT)],
});
