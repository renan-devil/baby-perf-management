import { PAL, hatch, tufts } from '../lib.mjs';
import { at, brokenSpear, compose, daddy, merge, mummy, place, spearPoint, stranger, taffy } from './characters.mjs';

// How the First Letter Was Written, 9: the whole tribe comes running down to the river, Mummy first
// and the muddy Stranger behind, and finds Daddy sitting peacefully on the bank mending his spear,
// tie, tie, tie, with Taffy beside him eating a banana.
const ground = 'M-40 236C80 232 170 238 260 235C320 233 370 236 440 234';
const bank = 'M150 264C220 258 300 262 440 258';
const river = 'M150 264C220 258 300 262 440 258L440 310L120 310Z';
const ripples = 'M220 280c10 -3 20 -3 28 0M320 276c10 -3 20 -3 28 0M290 292c8 -2 16 -2 22 0';

// Daddy and Taffy sit on the bank, facing left towards the people arriving
const DA = 'translate(286 252) scale(-1.15 1.15)';
const dad = daddy({ legs: 'sit', mouth: 'oh', eyes: 'open', lean: 8, arms: [[[-4, -52], [8, -32], [24, -24, 8.5]], [[4, -52], [18, -30], [34, -24, 8.5]]] });
const [h0x, h0y] = at(DA, ...dad.hands[0]);
const [h1x, h1y] = at(DA, ...dad.hands[1]);
// the two halves meet between his hands, where he ties them with string
const [mx, my] = [(h0x + h1x) / 2, (h0y + h1y) / 2];
const knot = `M${mx - 5} ${my - 5}l3 10M${mx - 1} ${my - 5}l3 10M${mx + 3} ${my - 5}l3 10M${mx + 6} ${my + 4}c4 4 6 10 4 14`;

const TA = 'translate(346 252) scale(-1.15 1.15)';
const girl = taffy({ legs: 'sit', mouth: 'smile', arms: [[[-4, -27], [4, -18], [12, -14]], [[4, -27], [18, -30], [17, -40, 6]]] });
const [bx, by] = at(TA, ...girl.hands[1]);
const banana = `M${bx + 2} ${by - 2}C${bx - 2} ${by - 12} ${bx - 10} ${by - 16} ${bx - 16} ${by - 14}C${bx - 10} ${by - 10} ${bx - 6} ${by - 4} ${bx - 2} ${by + 2}Z`;

// Mummy runs in from the left, the muddy Stranger close behind
const mum = mummy({ legs: 'walk', eyes: 'wide', mouth: 'gasp', lean: 12, arms: [[[-4, -52], [-16, -36], [-24, -24]], [[4, -52], [20, -50], [36, -56, 7.5]]] });
const man = stranger({ legs: 'walk', mud: true, bag: false, eyes: 'wide', mouth: 'flat', lean: 6, arms: [[[-4, -52], [-12, -34], [-18, -18]], [[4, -52], [14, -34], [22, -20]]] });

const scene = merge(
  {
    washes: [
      { c: PAL.green, o: 0.34, d: `M-40 236C80 232 170 238 260 235C320 233 370 236 440 234L440 258C300 262 220 258 150 264L120 310L-40 310Z` },
      { c: PAL.sky, o: 0.6, d: river },
      { c: PAL.ochre, o: 0.9, d: banana },
    ],
    lines: [ground, bank],
    fine: [ripples, banana, knot, 'M142 92l-6 -6M136 100l-8 0M86 120l-8 -4M80 128l-9 0', hatch(10, 254, 130, 262, 6, 6, 160, 2), tufts([[20, 236], [180, 236]], 9, 6)],
  },
  place(man, 'translate(80 240) scale(1.05)'),
  place(mum, 'translate(148 244) scale(1.15)'),
  place(brokenSpear(44), `translate(${mx + 44} ${my}) rotate(180)`),
  place(spearPoint(46), `translate(${mx - 2} ${my}) rotate(180)`),
  place(dad, DA),
  place(girl, TA),
);

export default compose({
  title: 'The tribe finds Daddy sitting peacefully by the river, mending his spear',
  seed: 719,
  parts: [place(scene, 'translate(190 300) scale(1.18) translate(-205 -290)')],
});
