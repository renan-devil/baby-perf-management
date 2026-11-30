import { PAL, hatch, tufts } from '../lib.mjs';
import { K_ARMS, M_ARMS, M_HANDS, basket, compose, kid, mother, place } from './characters.mjs';

// The Wolf and the Seven Little Kids, 1 (cover): Mother Goat sets off with her basket and waves
// goodbye; three of her little kids wave back from the open door of the cottage.
const ground = 'M0 252C90 250 180 254 260 252C320 251 360 253 400 252';
const wall = 'M206 252L206 142M370 142L370 252';
const roof = 'M192 146L288 70L386 146Z';
const chimney = 'M334 108L334 80L350 80L350 120';
const door = 'M224 252L224 178C224 154 326 154 326 178L326 252';
const doorLeaf = 'M326 176L344 168L344 252';
const path = 'M248 254C230 266 200 278 150 290M304 254C300 270 290 284 270 300';
const MT = 'translate(112 252)';
const [bx, by] = M_HANDS.goodbye[0];

export default compose({
  title: 'Goodbye, my dears!',
  seed: 101,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.3, d: 'M248 254C230 266 200 278 150 290L150 300L270 300C290 284 300 270 304 254Z' },
    { c: PAL.ochre, o: 0.42, d: 'M206 252L206 142L370 142L370 252Z' },
    { c: PAL.terracotta, o: 0.7, d: roof },
    { c: PAL.terracotta, o: 0.55, d: 'M334 108L334 80L350 80L350 120Z' },
    { c: PAL.slate, o: 0.55, d: 'M224 252L224 178C224 154 326 154 326 178L326 252Z' },
    { c: PAL.green, o: 0.65, d: 'M326 176L344 168L344 252L326 252Z' },
    { c: PAL.red, o: 0.7, d: 'M356 236a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM209 236a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z' },
  ],
  lines: [ground, wall, roof, chimney, door, doorLeaf],
  fine: [
    path,
    'M360 240L360 252M213 240L213 252M342 56c4 -6 2 -12 6 -18M346 64c5 -5 8 -4 12 -10',
    hatch(210, 160, 218, 240, 5, 6, 100, 4),
    hatch(350, 180, 364, 240, 4, 7, 100, 5),
    hatch(240, 110, 330, 110, 5, 9, 130, 6),
    hatch(20, 276, 130, 276, 7, 6, 160, 2),
    tufts([[20, 252], [184, 253], [392, 252], [70, 251]], 10, 4),
    'M333 210L338 208',
  ],
  parts: [
    place(kid({ arms: K_ARMS.wave, pop: true }), 'translate(246 252) scale(-0.95 0.95)'),
    place(kid({ arms: K_ARMS.wave, pop: true }), 'translate(305 252) scale(0.95)'),
    place(kid({ arms: K_ARMS.up, pop: true }), 'translate(276 254) scale(0.82)'),
    place(mother({ arms: M_ARMS.goodbye, look: 1.2 }), MT),
    place(basket(), `${MT} translate(${bx} ${by - 3})`),
  ],
});
