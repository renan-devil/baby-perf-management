import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, fox, leopard, place } from './characters.mjs';

// The Fox and the Leopard, 1 (cover): in the morning sunshine the proud Leopard shows off his golden,
// spotted coat, chin up and eyes shut with pleasure, while the little red Fox sits and watches him.
const LEOPARD = 'translate(150 252) scale(1.05)';
const FOX = 'translate(334 252) scale(-1 1)';

const ground = 'M0 252C80 249 170 254 260 251C320 249 370 252 400 250';
const sun = dot(346, 54, 22);
/** A little four-pointed sparkle at (x, y), size s. */
const star = (x, y, s) =>
  `M${x} ${y - s}Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y}Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s}Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y}Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s}Z`;
const sparkles = [star(112, 112, 8), star(206, 58, 7), star(270, 112, 6), star(52, 54, 6)];

export default compose({
  title: 'The proud Leopard and the little Fox',
  seed: 4417,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 248C80 245 170 250 260 247C320 245 370 248 400 246L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.9, d: sun },
    { c: PAL.ochre, o: 0.85, d: sparkles.join('') },
    { c: PAL.slate, o: 0.28, d: 'M40 258C40 250 120 247 180 248C240 249 262 253 258 258C252 264 200 266 150 266C90 266 40 264 40 258Z' },
    { c: PAL.slate, o: 0.28, d: 'M296 256C296 251 330 250 350 251C372 252 378 255 376 258C372 262 350 262 334 262C312 262 296 260 296 256Z' },
  ],
  lines: [ground, sun],
  fine: [
    rays(346, 54, 28, 42, 12, 5),
    ...sparkles,
    hatch(20, 284, 380, 286, 12, 6, 160, 6),
    tufts([[24, 252], [272, 251], [388, 250]], 9, 8),
  ],
  parts: [place(fox('watch'), FOX), place(leopard('stand', 'proud'), LEOPARD)],
});
