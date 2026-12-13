import { PAL, hatch, tufts } from '../lib.mjs';
import { DONKEY_MOUTH, at, coin, compose, donkey, place, sack, sparkle, table } from './characters.mjs';

// The Magic Table, the Gold Donkey and the Stick in the Sack (cover): the three magic presents side
// by side: the little table laid with a feast, the grey donkey with gold coins tumbling from his
// mouth, and the sack with the wooden stick peeking out.
const ground = 'M0 260C80 257 170 262 250 259C320 257 360 260 400 259';
const DT = 'translate(276 258) scale(1.05)';
const [mx, my] = at(...DONKEY_MOUTH, DT);
const falling = [
  [mx - 2, my + 8, 6.5],
  [mx + 6, my + 30, 6.5],
  [mx + 1, my + 54, 6.5],
];
const pile = [
  [mx - 10, 258, 6.5],
  [mx + 4, 259, 6.5],
  [mx + 17, 258, 6.5],
  [mx - 3, 250, 6.5],
  [mx + 11, 250, 6.5],
];

export default compose({
  title: 'The Magic Table, the Gold Donkey and the Stick in the Sack',
  seed: 401,
  washes: [{ c: PAL.green, o: 0.35, d: 'M0 256C80 253 170 258 250 255C320 253 360 256 400 255L400 300L0 300Z' }],
  lines: [ground],
  fine: [
    hatch(20, 282, 380, 284, 12, 7, 165, 4),
    tufts([[16, 260], [230, 260], [392, 259]], 9, 5),
    sparkle(24, 96, 7),
    sparkle(176, 70, 6),
    sparkle(mx - 22, my + 52, 6),
  ],
  parts: [
    place(table({ laid: true }), 'translate(76 260) scale(1.1)'),
    place(donkey({ mood: 'coins' }), DT),
    ...falling.map(([x, y, r]) => place(coin(r), `translate(${x} ${y})`)),
    ...pile.map(([x, y, r]) => place(coin(r), `translate(${x} ${y})`)),
    place(sack(), 'translate(176 262) scale(1)'),
  ],
});
