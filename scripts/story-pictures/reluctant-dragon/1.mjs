import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { B_ARMS, B_LEGS, at, book, compose, dragon, oval, person, place } from './characters.mjs';

// The Reluctant Dragon, 1 (cover): the big, gentle blue-green dragon lies smiling in the sun outside
// his cave on the green hill, while the Boy sits beside his snout, reading him a book.
const G = 258;
const DT = `translate(186 ${G}) scale(0.86)`;
const BS = 1.3;
const BT = `translate(352 ${G + 24}) scale(${BS})`;
const [bx, by] = at(0, -36, BT);
// the cave: a rocky mound on the hill behind, with a dark round mouth
const MOUND = 'M0 190C6 146 30 112 66 104C96 98 120 110 132 128';
const mound = MOUND;
const mouth = 'M22 190C20 164 32 144 52 141C72 139 86 156 88 178';
const stones = 'M36 124q6 -6 12 0M78 110q6 -5 11 1M110 118q5 -4 10 1M12 160q5 -5 10 0';
const sun = oval(352, 52, 20, 20);
const ground = `M0 ${G - 4}C80 ${G - 8} 160 ${G + 2} 250 ${G - 2}C320 ${G - 5} 370 ${G} 400 ${G - 2}`;
const flowers = [[220, 284], [262, 276], [60, 280], [380, 270]].map(([x, y]) => oval(x, y, 3, 3)).join('');

export default compose({
  title: 'A big, gentle dragon lies smiling outside his cave, while a boy sits beside him reading a book',
  seed: 5101,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.45, d: `${MOUND}C120 140 100 156 88 178L88 190L0 190Z` },
    { c: PAL.green, o: 0.3, d: `${MOUND}C120 140 100 156 88 178L88 190L0 190Z` },
    { c: PAL.ink, o: 0.55, d: `${mouth}L88 190L22 190Z` },
    { c: PAL.ochre, o: 0.9, d: sun },
    { c: PAL.rose, o: 0.8, d: flowers },
  ],
  lines: [ground, mound, mouth, sun],
  fine: [stones, flowers, rays(352, 52, 28, 42, 11, 5), tufts([[16, G - 4], [248, G - 2], [392, G - 2], [140, G]], 9, 7), hatch(10, 284, 390, 282, 12, 6, 165, 4)],
  parts: [
    place(dragon({ pose: 'lie', mood: 'happy', look: [2.2, 1.6] }), DT),
    place(person({ mood: 'happy', arms: B_ARMS.book, legs: B_LEGS.sit, look: [0, 1.2], tilt: -4 }), BT),
    place(book(), `translate(${bx} ${by}) rotate(-8) scale(${BS})`),
  ],
});
