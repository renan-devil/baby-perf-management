import { PAL, rays, tufts } from '../lib.mjs';
import { PAW, at, bear, cheese, compose, ground, lion, place, tree } from './characters.mjs';

// The Lion, the Bear and the Fox, 1 (cover): on the forest path, the Lion (left) and the Bear
// (right) both lean back and tug at the big round cheese between them, growling. Pull! Tug! Pull!
const L = 'translate(88 252) rotate(-7) scale(1.55)';
const B = 'translate(312 252) rotate(7) scale(-1.6 1.6)';
const [lx, ly] = at(PAW[0], PAW[1], L);
const [bx, by] = at(PAW[0], PAW[1], B);
const C = `translate(${(lx + bx) / 2} ${(ly + by) / 2 + 4})`;
// tug marks either side of the cheese, and little growl lines over their heads
const tug = 'M186 128l-6 -8M200 124l0 -10M214 128l6 -8';
const sun = 'M326 50a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z';

export default compose({
  title: 'The Lion and the Bear tug at the cheese',
  seed: 9611,
  parts: [
    { washes: [{ c: PAL.ochre, o: 0.55, d: sun }], fine: [sun.replace(/Z$/, ''), rays(344, 50, 24, 34, 9, 4)] },
    tree(),
    place(tree(150, 48), 'translate(-10 252)'),
    ground(),
    place(lion(), L),
    place(bear(), B),
    place(cheese(34), C),
    { fine: [tug, tufts([[30, 254], [176, 254], [380, 252], [250, 256]], 9, 5)] },
  ],
});
