import { PAL } from '../lib.mjs';
import { compose, doctor, flakes, place, swallow } from './characters.mjs';

// Doctor Dolittle, 5: on a snowy winter evening, a little swallow sits on the window sill and tells
// the Doctor that the monkeys far away are ill.
const G = 280;
const win = 'M44 50L204 50L204 176L44 176Z';
const bars = 'M124 50L124 176M44 113L204 113';
const sill = 'M34 176L214 176L218 188L30 188Z';
const snow = flakes([[66, 72], [100, 92], [160, 66], [186, 96], [72, 140], [150, 140], [104, 160], [184, 150]], 3.5);

export default compose({
  title: 'On a snowy evening, a little swallow sits on the window sill and tells the Doctor the news',
  seed: 6105,
  washes: [
    { c: PAL.terracotta, o: 0.22, d: `M0 0L400 0L400 ${G}L0 ${G}Z` },
    { c: PAL.slate, o: 0.6, d: win },
    { c: PAL.sky, o: 0.4, d: win },
    { c: PAL.ochre, o: 0.6, d: sill },
    { c: PAL.ochre, o: 0.25, d: 'M220 120C260 80 380 90 390 160C396 220 380 270 300 280C240 286 210 230 220 120Z' },
  ],
  lines: [win, sill, `M0 ${G}L400 ${G}`],
  fine: [bars, snow, 'M140 150l-6 -4M138 160l-8 0M226 140l6 -6'],
  parts: [
    place(swallow(), `translate(170 176) scale(-2 2)`),
    place(doctor({ mood: 'wow', look: [-1.8, 0] }), `translate(310 ${G}) scale(1.0)`),
  ],
});
