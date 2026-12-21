import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, noTail, place } from './characters.mjs';

// The Fox Without a Tail, 1 (cover): the red fox looks back over his shoulder in dismay. Where his
// long bushy tail used to be there is only a little stub, a dotted ghost of the tail and a puff of stars.
const FOX = 'translate(214 262) scale(1.6)';

const ground = 'M0 258C80 255 170 260 260 257C320 255 370 258 400 256';
/** A little four-pointed star at (x, y), size s. */
const star = (x, y, s) =>
  `M${x} ${y - s}Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y}Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s}Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y}Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s}Z`;
const stars = [star(70, 118, 9), star(46, 158, 6), star(96, 104, 5), star(34, 116, 5)];
// where the tail was: a dotted outline of the lost tail, curving away behind him
const ghost = 'M104 186C84 184 64 180 46 168C30 156 22 140 26 128C34 126 42 134 52 146C66 160 84 166 104 168';
const puff = 'M84 160c-6 -2 -6 -9 0 -10c1 -6 9 -7 11 -2c5 -2 10 3 7 8c3 4 -1 9 -6 7c-3 4 -10 3 -12 -3Z';
// the "oh!" shock marks by his head
const shock = 'M188 86l-12 -6M194 74l-8 -10M206 68l-2 -12';

export default compose({
  title: 'The fox who lost his tail',
  seed: 731,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 254C80 251 170 256 260 253C320 251 370 254 400 252L400 300L0 300Z' },
    { c: PAL.slate, o: 0.3, d: 'M120 262C120 254 180 250 230 251C280 252 310 256 306 262C300 268 250 270 210 270C160 270 120 268 120 262Z' },
    { c: PAL.ochre, o: 0.85, d: stars.join('') },
    { c: PAL.sky, o: 0.35, d: puff },
  ],
  lines: [ground],
  fine: [
    ...stars,
    puff,
    shock,
    hatch(30, 284, 370, 286, 12, 6, 160, 6),
    tufts([[34, 258], [120, 259], [330, 257], [378, 256]], 9, 8),
  ],
  once: `<path d="${ghost}" stroke-dasharray="2 6" stroke-width="1.4"/>`,
  parts: [place(noTail('stand', 'dismay'), FOX)],
});
