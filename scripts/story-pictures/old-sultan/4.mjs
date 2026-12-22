import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { cat, compose, place, sultan } from './characters.mjs';

// Old Sultan, 4: off to the forest, side by side: old Sultan limps along on his stiff legs, and his
// brave friend the three-legged cat marches beside him, her tail held straight up like a sword.
const SULTAN = 'translate(130 262) scale(1.08)';
const CAT = 'translate(286 262) scale(1.05)';

const ground = 'M0 262C80 259 170 263 260 261C320 259 370 262 400 260';
// a few forest trunks at the edges and a path
const trees = 'M372 262C376 200 372 120 378 40M398 262C394 200 398 120 396 40M14 262C18 210 14 140 20 70M38 262C34 210 38 140 36 70';
const path = 'M40 268C120 274 260 276 380 270';
// the tip of her tail glints like a sword
const glint = rays(253, 145, 6, 13, 6, 4, 10);

export default compose({
  title: 'Sultan and the brave cat',
  seed: 4404,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 258C80 255 170 259 260 257C320 255 370 258 400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.35, d: 'M30 262C120 258 260 258 390 262L392 276C260 282 120 280 30 274Z' },
    { c: PAL.ochre, o: 0.5, d: 'M374 262C378 200 374 120 380 40L396 40C396 120 392 200 396 262ZM16 262C20 210 16 140 22 70L36 70C36 140 32 210 36 262Z' },
    { c: PAL.green, o: 0.45, d: 'M340 70C340 30 400 20 410 40L410 100C390 110 350 104 340 70ZM-10 30C10 10 60 20 56 60C50 90 10 96 -10 80Z' },
  ],
  lines: [ground, trees],
  fine: [path, glint, hatch(40, 288, 380, 290, 10, 6, 160, 6), tufts([[60, 262], [220, 262], [350, 261]], 9, 8)],
  parts: [place(sultan({ pose: 'walk', mood: 'plod' }), SULTAN), place(cat({ pose: 'walk' }), CAT)],
});
