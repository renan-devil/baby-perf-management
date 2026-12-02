import { PAL, hatch, tufts } from '../lib.mjs';
import { DUCK_BACK, compose, cutOut, duck, gretel, hansel, kidOutline, place } from './characters.mjs';

// Hansel and Gretel, 9: on the way home a wide river bars the way. A kind white duck carries them
// across one at a time: here Hansel rides on its back and waves, while Gretel waits her turn on
// the bank and waves back.
const D = [262, 246];
const DS = 1.3;
const HS = 1.15;
// Hansel sits on the duck's back: his waist (y = -34) at the duck's back
const H = `translate(${D[0] + DUCK_BACK[0] * DS} ${D[1] + DUCK_BACK[1] * DS + 34 * HS}) scale(${HS})`;
const G = 'translate(62 206) scale(1.2)';
// the far bank, the near bank where Gretel stands, and the water between
// the river and the far bank leave out the two children
const holes = (box) => cutOut(kidOutline(G, { right: true }), box) + cutOut(kidOutline(H, { left: true, upper: true }), box);
const farBox = [0, 104, 400, 124];
const riverBox = [0, 124, 400, 300];
// (the bank's lines stop behind Gretel)
const farBank = 'M0 106C14 105 28 105 38 105M106 106C160 108 200 106 240 103C300 99 360 105 400 101';
const farEdge = 'M0 124C14 123 28 123 38 123M106 124C160 126 200 126 240 123C300 119 360 125 400 121';
const nearBank = 'M0 206C40 204 86 204 112 210C136 218 146 244 158 268C164 280 170 292 176 300';
const nearFill = `${nearBank}L0 300Z`;
const ripples =
  'M150 150q10 -4 20 0q10 4 20 0M310 146q10 -4 20 0q10 4 20 0M350 210q8 -3 16 0q8 3 16 0M196 280q10 -4 20 0q10 4 20 0M320 286q10 -4 20 0q10 4 20 0M370 252q8 -3 16 0';
// ripples round the duck and its wake behind it
const wake = `M${D[0] - 74} ${D[1] + 2}l-30 -8M${D[0] - 74} ${D[1] + 8}l-34 8M${D[0] - 60} ${D[1] + 12}q30 6 60 2q30 -4 60 0`;
const bushes = 'M126 106C120 90 136 82 146 90C152 78 172 80 172 94C182 92 186 104 178 106M200 104C206 88 224 82 232 90C240 80 258 86 256 100M320 100C318 86 334 80 342 88C350 80 366 86 364 100';

export default compose({
  title: 'The white duck carries Hansel across the river',
  seed: 5109,
  washes: [
    { c: PAL.green, o: 0.5, d: `M0 104L400 104L400 124L0 124Z${holes(farBox)}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.7, d: `${bushes}Z` },
    { c: PAL.sky, o: 0.6, d: `M0 124L400 124L400 300L0 300Z${holes(riverBox)}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.6, d: nearFill },
    { c: PAL.ochre, o: 0.3, d: nearFill },
  ],
  lines: [farBank, farEdge, nearBank],
  fine: [ripples, wake, bushes, hatch(10, 240, 100, 250, 6, 7, 150, 3), tufts([[20, 206], [104, 208], [150, 250]], 9, 5), 'M30 40c3 -5 8 -5 10 0M44 34c3 -5 8 -5 10 0'],
  parts: [
    place(duck(), `translate(${D[0]} ${D[1]}) scale(${DS})`),
    place(
      hansel({
        mood: 'laugh',
        upper: true,
        arms: [
          [[-13, -60, 7], [-22, -72, 6.5], [-28, -86, 6]],
          [[13, -60, 7], [17, -50, 6.5], [18, -40, 6]],
        ],
      }),
      H,
    ),
    place(
      gretel({
        mood: 'happy',
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-18, -40, 6]],
          [[13, -60, 7], [22, -72, 6.5], [28, -86, 6]],
        ],
      }),
      G,
    ),
  ],
});
