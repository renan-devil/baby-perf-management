import { PAL, hatch, tufts } from '../lib.mjs';
import { SULTAN_MOUTH, basket, compose, farmer, place, sultan, wife } from './characters.mjs';

// Old Sultan, 2: across the hay field, proud old Sultan trots along with the baby's basket held
// gently in his mouth, while the farmer and his wife run to meet him with their arms open.
const SULTAN = 'translate(120 258) scale(1.15)';
const BASKET = `${SULTAN} translate(${SULTAN_MOUTH[0]} ${SULTAN_MOUTH[1]}) rotate(-18) scale(0.8)`;
const FARMER = 'translate(282 262) scale(-0.95 0.95)';
const WIFE = 'translate(352 264) scale(-0.92 0.92)';

const ground = 'M0 260C80 257 170 261 260 259C320 257 370 260 400 258';
// a hay stook far off, and the cut hay lying in rows
const stook = 'M206 214C210 196 218 186 224 184C230 186 238 196 242 214C232 217 216 217 206 214ZM224 184l0 -5';
const rows = 'M120 276c30 -3 70 -3 100 0M250 284c30 -3 70 -3 110 0M30 288c30 -3 60 -3 90 0';

export default compose({
  title: 'Sultan brings the baby home',
  seed: 4202,
  washes: [
    { c: PAL.ochre, o: 0.45, d: 'M0 256C80 253 170 257 260 255C320 253 370 256 400 254L400 300L0 300Z' },
    { c: PAL.green, o: 0.25, d: 'M0 270C80 266 170 272 260 268C320 266 370 270 400 268L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.8, d: stook },
    { c: PAL.sky, o: 0.3, d: 'M130 60C170 30 260 26 320 44C360 56 370 84 340 96C290 112 200 108 150 96C118 88 110 76 130 60Z' },
    { c: PAL.slate, o: 0.28, d: 'M40 264C40 256 120 254 180 255C230 256 250 259 246 264C240 270 180 272 140 272C90 272 40 270 40 264Z' },
  ],
  lines: [ground, stook],
  fine: [
    rows,
    hatch(210, 210, 238, 210, 4, 8, 100, 3),
    tufts([[20, 260], [236, 261], [390, 258]], 9, 8),
    hatch(100, 290, 380, 292, 8, 6, 160, 6),
  ],
  parts: [
    place(sultan({ pose: 'walk', mood: 'proud' }), SULTAN),
    place(basket(), BASKET),
    place(farmer(), FARMER),
    place(wife(), WIFE),
  ],
});
