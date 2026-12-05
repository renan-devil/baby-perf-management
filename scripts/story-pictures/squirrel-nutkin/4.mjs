import { PAL, tufts } from '../lib.mjs';
import { O_TOP, at, compose, owl, place, squirrel } from './characters.mjs';

// The Tale of Squirrel Nutkin, 4: boing! Nutkin jumps right on top of Old Brown's head, and the owl's
// eyes open very wide as he flaps his wings out on his doorstep: HOO!
const OWL = 'translate(214 268) scale(1.22)';
const [tx, ty] = at(O_TOP[0], O_TOP[1], OWL);
const NUT = `translate(${tx - 4} ${ty + 4})`;

const ground = 'M20 268C90 266 160 270 230 268C300 266 350 269 384 268';
const root = 'M300 268C318 262 338 262 352 268M86 268C96 263 110 263 120 268';
// his jump, as a dotted arc from the ground, and the owl's surprise: little strokes and two "!"
const jump = 'M44 266C60 170 110 90 172 84';
const startle = 'M160 132l-12 -4M156 146l-14 2M268 132l12 -4M272 146l14 2';
const bangs = 'M366 52l-3 26M382 54l-6 26';
// a few leaves shaken loose
const leaf = (x, y) => `M${x} ${y}c4 -6 12 -6 16 0c-4 6 -12 6 -16 0Z`;
const leaves = [leaf(70, 60), leaf(316, 40), leaf(364, 170), leaf(40, 140)];

export default compose({
  title: 'Boing! On top of Old Brown',
  seed: 64,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M10 264C90 262 160 266 230 264C300 262 350 265 392 264L392 294C300 298 100 298 10 294Z' },
    { c: PAL.green, o: 0.6, d: leaves.join('') },
  ],
  lines: [ground, bangs],
  fine: [startle, root, ...leaves, 'M74 60l10 0M320 40l10 0M368 170l10 0M44 140l10 0', tufts([[30, 268], [140, 269], [370, 268]], 9, 9)],
  once: `<path d="${jump}" stroke-dasharray="2 7"/>`,
  fills: '<path d="M359 92a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM371 94a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',
  parts: [place(owl({ eyes: 'wide', wings: 'flap' }), OWL), place(squirrel({ mood: 'happy', arms: 'up', tail: 'full', seed: 5 }), NUT)],
});
