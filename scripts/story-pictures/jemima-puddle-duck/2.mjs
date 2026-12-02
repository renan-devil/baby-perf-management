import { PAL, hatch } from '../lib.mjs';
import { compose, jemima, place, puff } from './characters.mjs';

// The Tale of Jemima Puddle-Duck, 2: Jemima flies high over the treetops of the wood, wings out,
// her bonnet on her head and her pink shawl flapping out behind her.

// Rounded treetops all along the bottom, two rows deep
// each crown a leafy lump of three bumps
const crowns = (y, xs, r, close = false) =>
  xs
    .map((x, i) => {
      const k = r * (i % 2 ? 1.08 : 0.94);
      const p = (a, b) => `${Math.round((x + a * k) * 10) / 10} ${Math.round((y - b * k) * 10) / 10}`;
      return `M${p(-1, 0)}C${p(-1.2, 0.7)} ${p(-0.8, 1.1)} ${p(-0.35, 0.95)}C${p(-0.2, 1.5)} ${p(0.6, 1.5)} ${p(0.55, 1.0)}C${p(1.0, 1.05)} ${p(1.25, 0.5)} ${p(1, 0)}${close ? `L${p(1, -2)}L${p(-1, -2)}Z` : ''}`;
    })
    .join('');
const BACK = [10, 62, 114, 166, 218, 270, 322, 374];
const FRONT = [-6, 52, 110, 168, 226, 284, 342, 400];
const frontRow = crowns(292, FRONT, 32);

// Little clouds and wind marks
const clouds = 'M40 70C30 70 28 58 38 56C38 46 54 44 58 52C64 46 76 50 74 60C82 62 80 70 72 70Z' + 'M346 92C338 92 336 82 344 81C345 73 357 72 360 78C365 74 374 77 372 85C378 86 377 92 371 92Z';
const wind = 'M96 128L128 126M88 144L122 143M104 160L128 160';

export default compose({
  title: 'Jemima flies over the treetops',
  seed: 92,
  washes: [
    // the sky, leaving a big puff of white cloud behind Jemima
    { c: PAL.sky, o: 0.4, rule: 'evenodd', d: 'M0 30C60 10 140 0 220 4C300 8 360 0 400 20L400 250L0 250Z' + puff(214, 104, 128, 86, 13, 1.18) },
    { c: PAL.paper, o: 0.9, d: clouds },
    { c: PAL.green, o: 0.5, d: crowns(258, BACK, 30, true) },
    { c: PAL.green, o: 0.75, d: crowns(292, FRONT, 32, true) },
    { c: PAL.ochre, o: 0.2, d: crowns(292, FRONT, 32, true) },
  ],
  lines: [frontRow, clouds],
  fine: [
    wind,
    hatch(30, 274, 380, 276, 12, 6, 125, 4),
    'M70 40l6 -3l6 3M90 30l5 -2l5 2',
  ],
  parts: [place(jemima({ pose: 'fly', mood: 'happy', tilt: -14 }), 'translate(222 148) rotate(14) scale(1.45)')],
});
