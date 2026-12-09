import { PAL, rays } from '../lib.mjs';
import { at, compose, gerda, kai, leaf, place, rose } from './characters.mjs';

// The Snow Queen, 2: while they look at a picture book under the roses, Kai rubs his eye: a tiny
// splinter of the goblin's mirror has flown into it (the little glint). Gerda looks at him, worried.
const K = 'translate(138 340) scale(2.3)';
const G = 'translate(264 340) scale(2.3)';

// the glint by Kai's eye, and the splinter's sparkling trail coming down from the sky
const [gx, gy] = at(10, -86, K);
const star = (x, y, r) => `M${x} ${y - r}L${x + r * 0.25} ${y - r * 0.25}L${x + r} ${y}L${x + r * 0.25} ${y + r * 0.25}L${x} ${y + r}L${x - r * 0.25} ${y + r * 0.25}L${x - r} ${y}L${x - r * 0.25} ${y - r * 0.25}Z`;
const glint = star(gx + 14, gy - 12, 11);
const trail = [star(gx + 34, gy - 42, 4), star(gx + 52, gy - 66, 3), star(gx + 66, gy - 88, 2.4)].join('');

// the open picture book Gerda holds
const book = 'M-26 -50L-1 -46L-1 -30L-26 -34ZM1 -46L26 -50L26 -34L1 -30Z';
const bookLines = 'M-22 -45l16 2M-22 -41l16 2M5 -40l6 -6l6 5l4 -3M5 -36l16 -2';

// the rose box in front, with the bush behind the children
const box = 'M0 256L400 256M0 264L400 264';
const boxFill = 'M0 256L400 256L400 300L0 300Z';
const stems = 'M40 256C30 200 40 140 70 100M360 256C372 200 362 130 330 96';

export default compose({
  title: 'A splinter of the mirror flies into Kai’s eye',
  seed: 9102,
  washes: [
    { c: PAL.ochre, o: 0.6, d: boxFill },
    { c: PAL.terracotta, o: 0.5, d: boxFill },
    { c: PAL.sky, o: 0.7, d: glint + trail },
  ],
  whites: glint,
  lines: [box],
  fine: [stems, 'M20 280l60 0M110 286l70 0M230 280l60 0M320 288l60 0', glint, trail, rays(gx + 14, gy - 12, 14, 21, 8, 5)],
  parts: [
    ...[[44, 210, 200], [62, 140, 240], [356, 210, -20], [340, 136, -60], [30, 120, 260], [372, 120, -80]].map(([x, y, a]) => leaf(x, y, a, 13)),
    ...[[36, 170, 11], [70, 100, 12], [366, 166, 11], [330, 96, 12], [52, 236, 9], [350, 236, 9]].map(([x, y, r], i) => rose(x, y, r, i % 2 ? PAL.red : PAL.rose)),
    place(
      kai({
        mood: 'ouch',
        tilt: 6,
        upper: true,
        arms: [
          [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
          [[13, -60, 7], [22, -68, 6.5], [9, -78, 6]],
        ],
      }),
      K,
    ),
    place(
      gerda({
        mood: 'worried',
        tilt: -8,
        upper: true,
        arms: [
          [[-13, -60, 7], [-20, -50, 6.5], [-22, -42, 6]],
          [[13, -60, 7], [20, -50, 6.5], [22, -42, 6]],
        ],
      }),
      G,
    ),
    place({ lines: [book], fine: [bookLines], washes: [{ c: PAL.green, o: 0.35, d: 'M5 -40l6 -6l6 5l4 -3L21 -34L5 -32Z' }], whites: [book] }, G),
  ],
});
