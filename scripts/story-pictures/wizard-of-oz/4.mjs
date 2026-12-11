import { PAL, hatch, tufts } from '../lib.mjs';
import { S_ARMS, at, compose, dorothy, dot, f, limb, place, scarecrow, toto, woof } from './characters.mjs';

// The Wonderful Wizard of Oz, 4: beside a cornfield, Dorothy lifts the friendly Scarecrow down from
// his pole. He is as light as a feather, being stuffed with straw, and he smiles and waves his arms;
// on top of the empty pole sits a crow, and Toto barks up at it.
const ground = 'M0 280C120 276 280 276 400 280';

// ---- the pole with its crossbar, empty now, and the crow on top ----
const pole = limb([[318, 280, 7], [318, 92, 7]]);
const bar = limb([[270, 132, 6], [366, 128, 6]]);
const crowBody = 'M-14 -6C-12 -16 0 -20 8 -16C12 -22 20 -22 22 -16C24 -12 22 -8 18 -7C14 0 4 2 -4 0L-20 -2Z';
const wing = 'M-6 -12C0 -6 8 -6 12 -10';
const crow = {
  lines: [crowBody],
  fine: [wing, 'M22 -15L29 -13L22 -11', 'M2 0l-1 6M8 0l1 6'],
  washes: [
    { c: PAL.ink, o: 0.72, d: crowBody },
    { c: PAL.slate, o: 0.5, d: crowBody },
    { c: PAL.ochre, o: 1, d: 'M22 -15L29 -13L22 -11Z' },
  ],
  whites: [dot(16, -15, 2)],
  fills: [dot(16.4, -15, 1)],
};

// ---- corn stalks at each side ----
function corn(x, y, h, s = 1) {
  const stalk = `M${x} ${y}C${x + 2 * s} ${y - h * 0.4} ${x - 2 * s} ${y - h * 0.7} ${x + 3 * s} ${y - h}`;
  const leaves = [0.3, 0.5, 0.7]
    .map((t, i) => {
      const ly = y - h * t;
      const d = i % 2 ? 1 : -1;
      return `M${x} ${f(ly)}C${x + d * 14} ${f(ly - 10)} ${x + d * 24} ${f(ly - 4)} ${x + d * 30} ${f(ly + 6)}C${x + d * 20} ${f(ly - 2)} ${x + d * 10} ${f(ly - 2)} ${x} ${f(ly + 4)}Z`;
    })
    .join('');
  const cy = y - h * 0.58;
  const cob = `M${x + 2} ${f(cy)}C${x + 10} ${f(cy - 4)} ${x + 12} ${f(cy - 18)} ${x + 8} ${f(cy - 24)}C${x + 2} ${f(cy - 18)} ${x} ${f(cy - 8)} ${x + 2} ${f(cy)}Z`;
  const tassel = `M${x + 3 * s} ${y - h}l-5 -8M${x + 3 * s} ${y - h}l1 -10M${x + 3 * s} ${y - h}l6 -7`;
  return { lines: [stalk], fine: [leaves, cob, tassel], washes: [{ c: PAL.green, o: 0.8, d: leaves }, { c: PAL.ochre, o: 0.95, d: cob }, { c: PAL.green, o: 0.6, d: `${stalk}l3 0L${x + 3} ${y}Z` }] };
}

// ---- the Scarecrow, lifted off the pole and tipping towards Dorothy ----
const ST = 'translate(214 226) rotate(-14) scale(1.12)';
const DT = 'translate(120 280) scale(1.5)';
// Dorothy's hands hold him round the middle: find those points in Dorothy's own units
const inD = ([x, y]) => [f((x - 120) / 1.5), f((y - 280) / 1.5)];
const [h1x, h1y] = inD(at(-22, -60, ST));
const [h2x, h2y] = inD(at(-20, -82, ST));

export default compose({
  title: 'Dorothy meets the Scarecrow',
  seed: 804,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 278C120 274 280 274 400 278L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.55, d: `${pole}Z${bar}Z` },
    { c: PAL.ochre, o: 0.4, d: `${pole}Z${bar}Z` },
  ],
  lines: [ground, pole, bar],
  fine: [tufts([[60, 280], [250, 278], [350, 280]], 8, 5), 'M312 140l12 -6M312 124l12 6', hatch(10, 292, 380, 292, 10, 5, 170, 3)],
  once: 'M300 70q-4 -4 -2 -8M346 74q4 -4 2 -8',
  parts: [
    corn(18, 280, 190, 1),
    corn(40, 282, 150, -1),
    corn(384, 280, 200, -1),
    place(crow, 'translate(318 96) scale(1.25)'),
    place(
      scarecrow({
        mood: 'laugh',
        look: -1,
        tilt: 8,
        arms: [S_ARMS.out[0].map(([x, y, w], i) => [x, y - i * 10, w]), S_ARMS.out[1].map(([x, y, w], i) => [x, y - i * 12, w])],
        legs: [
          [[-8, -50, 10], [-14, -30, 9], [-12, -12, 8.5]],
          [[8, -50, 10], [14, -30, 9], [20, -14, 8.5]],
        ],
      }),
      ST,
    ),
    place(
      dorothy({
        mood: 'happy',
        look: 1,
        up: 1,
        arms: [
          [[-11, -75, 5], [f(h2x - 8), f((h2y - 75) / 2 + 2), 4.6], [h2x, h2y, 4.4]],
          [[11, -75, 5], [f(h1x - 4), f((h1y - 75) / 2 + 6), 4.6], [h1x, h1y, 4.4]],
        ],
      }),
      DT,
    ),
    place(toto({ mood: 'bark' }), 'translate(252 282) scale(1.35)'),
    place({ fine: [woof(1.1)] }, 'translate(290 236) rotate(-40)'),
  ],
});
