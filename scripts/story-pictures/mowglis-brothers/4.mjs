import { PAL, hatch } from '../lib.mjs';
import { compose, place, shereKhanStuck, wolf } from './characters.mjs';

// Mowgli's Brothers, 4: inside the cave. Shere Khan has pushed his great striped head and shoulders
// into the narrow mouth of the cave and is stuck there; Mother Wolf stands in front of him, glaring.
const G = 262;
const floor = `M-4 ${G}C90 ${G - 2} 180 ${G + 2} 300 ${G}C340 ${G} 380 ${G - 1} 404 ${G}`;
// the cave's rock: its ceiling and its right-hand wall, with the narrow mouth in the wall
const ceiling = 'M-10 112C40 58 120 40 200 44C238 46 262 62 272 86C278 140 270 200 266 262';
const mouth = 'M298 262C294 220 284 150 300 116C312 96 368 96 380 116C396 150 386 220 382 262';
// the rim of the mouth as drawn: hidden where the tiger's fat cheeks bulge out in front of it
const rim = 'M298 262C297 246 296 230 294 214M290 178C286 154 288 130 300 116C312 96 368 96 380 116C392 130 394 154 390 178M386 214C384 230 383 246 382 262';
const rockD = `M-10 -10L410 -10L410 ${G}L266 ${G}C270 200 278 140 272 86C262 62 238 46 200 44C120 40 40 58 -10 112Z${mouth}Z`;
// little marks: the tiger squeezing and wriggling in the narrow mouth
const squeeze = 'M280 222l-9 -2M282 236l-9 2M396 222l8 -2M394 236l8 2M316 84q4 -6 10 -4M352 82q6 -2 10 4';

export default compose({
  title: 'Shere Khan is stuck in the mouth of the cave',
  seed: 44,
  washes: [
    { c: PAL.grey, o: 0.58, d: rockD, rule: 'evenodd' },
    { c: PAL.slate, o: 0.2, d: rockD, rule: 'evenodd' },
    { c: PAL.slate, o: 0.3, d: `${mouth}Z` },
    { c: PAL.sky, o: 0.18, d: `${mouth}Z` },
    { c: PAL.ochre, o: 0.28, d: `${floor}L404 300L-4 300Z` },
    { c: PAL.grey, o: 0.22, d: `${floor}L404 300L-4 300Z` },
  ],
  lines: [floor, ceiling, rim],
  fine: [
    squeeze,
    'M40 40l12 8l2 12M120 20l8 10M300 40l-10 12l2 12M380 60l-8 8',
    hatch(150, 26, 260, 30, 6, 7, 250, 3),
    
    hatch(20, 282, 380, 282, 12, 6, 160, 9),
    'M60 274l6 -2M210 278l6 -2M320 290l6 -2',
  ],
  parts: [
    place(shereKhanStuck({ look: -3 }), `translate(340 ${G - 88}) scale(1.15)`),
    place(wolf({ who: 'mother', pose: 'stand', mood: 'glare', head: 'rotate(-4)', tail: 'up' }), `translate(132 ${G}) scale(1.05)`),
  ],
});
