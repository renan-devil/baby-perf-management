import { PAL, hatch, tufts } from '../lib.mjs';
import { button, compose, kitten, ping, place } from './characters.mjs';

// The Tale of Tom Kitten, 1 (cover): Tom Kitten stands proudly on his hind legs in his tight little
// blue suit and straw hat, chest puffed out, while the bottom button pops off his round tummy and
// flies away. Ping!
const T = 'translate(200 168) scale(2.42)';
const ground = 'M0 264C80 261 170 266 250 263C320 261 370 264 400 262';

// the button flying off to the right, with its path and a burst where it came from
const flying = place(button(-34, 27, 2.8), T);
const trail = place({ fine: ['M-9 17C-16 20 -22 23 -28 24', 'M-8 21C-14 24 -20 27 -27 29'], once: [ping(-2, 15, 4.6, 0.9)] }, T);

// a few daisies and tufts in the grass
const daisy = (x, y) => {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 2 * Math.PI;
    d += `M${(x + Math.cos(a) * 2.5).toFixed(1)} ${(y + Math.sin(a) * 2.5).toFixed(1)}l${(Math.cos(a) * 4).toFixed(1)} ${(Math.sin(a) * 4).toFixed(1)}`;
  }
  return d;
};

export default compose({
  title: 'Tom Kitten in his tight blue suit',
  seed: 23,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 260C80 257 170 262 250 259C320 257 370 260 400 258L400 300L0 300Z' },
    { c: PAL.grey, o: 0.22, d: 'M146 266C146 260 254 260 254 266C254 271 146 271 146 266Z' },
    { c: PAL.ochre, o: 0.85, d: 'M58 280a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM338 276a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM306 290a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z' },
  ],
  lines: [ground],
  fine: [
    hatch(20, 284, 390, 288, 12, 7, 165, 4),
    tufts([[36, 263], [104, 264], [296, 263], [372, 262]], 9, 5),
    daisy(61, 280) + daisy(341, 276) + daisy(309, 290),
  ],
  parts: [place(kitten({ outfit: 'suit', arms: 'proud', mood: 'happy', hat: true, buttons: 2 }), T), trail, flying],
});
