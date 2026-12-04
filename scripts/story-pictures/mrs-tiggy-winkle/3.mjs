import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, dot, f, hanky, oval, place } from './characters.mjs';

// The Tale of Mrs. Tiggy-winkle, 3: everybody's washing hangs on Mrs. Tiggy-winkle's line, drying in
// the breeze: Cock Robin's red waistcoat, Peter Rabbit's little blue jacket, a lamb's woolly coat, and
// Lucie's own three white handkerchiefs and her pinafore. Cock Robin perches on the post.

// The washing line, sagging between two posts, and where things hang from it
const sag = (x) => f(100 + 16.5 * (1 - ((x - 200) / 180) ** 2));
const line = 'M20 100C120 122 280 122 380 100';
const posts = 'M14 262L16 94M22 94L20 262M378 262L380 94M386 94L384 262';
const postFill = 'M14 262L16 94L22 94L20 262ZM378 262L380 94L386 94L384 262Z';
const ground = 'M0 262C100 259 300 264 400 260';
const peg = (x) => `M${x - 2} ${sag(x) - 4}L${x + 2} ${sag(x) - 4}L${x + 2} ${sag(x) + 6}L${x - 2} ${sag(x) + 6}Z`;
const hangAt = (x, part, s = 1.4) => place(part, `translate(${x} ${sag(x) + 1}) scale(${s})`);

// Cock Robin's red waistcoat: a V neck, a pointed hem and two brass buttons
const waistcoat = () => {
  const d = 'M-16 0L-6 0L0 14L6 0L16 0L18 32L5 37L0 33L-5 37L-18 32Z';
  return {
    lines: [d],
    fine: ['M-16 0C-12 6 -12 12 -17 16M16 0C12 6 12 12 17 16', 'M0 14L0 33', dot(3, 20, 1.8), dot(3, 27, 1.8)],
    washes: [{ c: PAL.red, o: 0.75, d }, { c: PAL.ochre, o: 0.9, d: dot(3, 20, 1.8) + dot(3, 27, 1.8) }],
  };
};

// Peter Rabbit's little blue jacket, sleeves out, with brass buttons
const jacket = () => {
  const d = 'M-12 0L12 0L26 10L22 19L15 14L16 40L-16 40L-15 14L-22 19L-26 10Z';
  const buttons = dot(3, 14, 2) + dot(3, 23, 2) + dot(3, 32, 2);
  return {
    lines: [d],
    fine: ['M-12 0L0 10L12 0M0 10L0 40', buttons],
    washes: [{ c: PAL.sky, o: 0.85, d }, { c: PAL.ochre, o: 0.95, d: buttons }],
  };
};

// A lamb's woolly coat, all curls
const woolly = () => {
  const d = 'M-19 0C-6 4 6 4 19 0L23 30C10 37 -10 37 -23 30Z';
  let curls = '';
  for (const [x, y] of [[-12, 10], [-2, 9], [9, 11], [-15, 21], [-5, 20], [6, 22], [15, 20], [-9, 29], [3, 30], [13, 29]]) {
    curls += `M${x} ${y}c-3 -3 3 -6 4 -2c1 3 -3 4 -3 1`;
  }
  return { lines: [d], fine: [curls], washes: [{ c: PAL.grey, o: 0.4, d }, { c: PAL.ochre, o: 0.2, d }] };
};

// Lucie's pinafore, with its straps and a frilled hem
const pinafore = () => {
  const d = 'M-9 12L9 12L10 22C14 28 17 36 19 44L-19 44C-17 36 -14 28 -10 22Z';
  return {
    lines: [d],
    fine: ['M-9 12L-11 0M9 12L11 0', 'M-19 44q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0q2 3 4 0', 'M-8 30L8 30'],
    whites: [d],
    washes: [{ c: PAL.sky, o: 0.1, d }],
  };
};

// Cock Robin (feet at 0,0, facing right): a round brown bird with a red breast and his tail cocked up
const robinBody = oval(-1, -8, 10, 7.5);
const robinHead = oval(7, -17, 6.5, 6.5);
const robinBreast = 'M7 -13C14 -13 14 -4 7 -2C2 -2 1 -9 7 -13Z';
const robinTail = 'M-10 -9L-21 -18L-18 -6Z';
const robin = {
  lines: [robinBody, robinHead, robinTail, 'M-3 -1L-4 3M2 -1L2 3'],
  fine: ['M13 -18l6 1.5l-6 2', 'M-7 -11q5 -3 9 1'],
  washes: [
    { c: PAL.terracotta, o: 0.55, d: robinBody + robinHead + robinTail },
    { c: PAL.red, o: 0.85, d: robinBreast },
    { c: PAL.ochre, o: 0.9, d: 'M13 -18l6 1.5l-6 2Z' },
  ],
  fills: [dot(9, -19, 1.4)],
  glints: [dot(8.6, -19.4, 0.4)],
};

// Mrs. Tiggy-winkle's wicker washing basket on the grass, a striped cloth still in it
const basketBody = 'M-36 -26L-30 0C-12 4 12 4 30 0L36 -26Z';
const basketWeave = 'M-34 -17L34 -17M-32 -8L32 -8M-22 -26L-20 1M-8 -26L-7 2M6 -26L6 2M20 -26L19 1';
const basketCloth = 'M-30 -26C-26 -36 -12 -34 -6 -30C2 -38 18 -36 28 -26Z';
const basket = {
  lines: [basketBody, 'M-36 -26C-36 -30 36 -30 36 -26'],
  fine: [basketWeave, basketCloth],
  washes: [
    { c: PAL.ochre, o: 0.7, d: basketBody },
    { c: PAL.terracotta, o: 0.25, d: basketBody },
    { c: PAL.rose, o: 0.6, d: basketCloth },
  ],
};

// A breeze
const breeze = 'M240 50C260 44 280 50 300 44M262 64C278 60 292 64 308 60M80 56C100 50 116 56 132 50';

const PEGS = [50, 78, 112, 152, 186, 226, 252, 282, 312, 336, 364];

export default compose({
  title: 'Everybody’s washing on the line',
  seed: 143,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.6, d: postFill },
    { c: PAL.ochre, o: 0.85, d: PEGS.map(peg).join('') },
  ],
  lines: [line, posts, ground],
  fine: [
    PEGS.map(peg).join(''),
    breeze,
    hatch(30, 280, 380, 282, 12, 7, 165, 4),
    tufts([[40, 262], [96, 262], [150, 262], [260, 262], [320, 262], [362, 261]], 9, 6),
  ],
  parts: [
    hangAt(64, waistcoat()),
    hangAt(132, jacket()),
    hangAt(206, woolly()),
    hangAt(252, hanky(22), 1.2),
    hangAt(282, hanky(22), 1.2),
    hangAt(312, hanky(22), 1.2),
    place(pinafore(), `translate(350 ${sag(350)}) scale(1.3)`),
    place(basket, 'translate(200 266)'),
    place(robin, 'translate(19 94) scale(1.6)'),
  ],
});
