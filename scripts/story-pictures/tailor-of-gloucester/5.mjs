import { PAL, hatch } from '../lib.mjs';
import { compose, note, place, shopFront, simpkin, snowDots } from './characters.mjs';

// The Tailor of Gloucester, 5: on Christmas Eve, late at night, Simpkin stands out in the snowy street
// with his ears pricked up. The tailor's shop window glows with candlelight, and little tunes come
// floating out of it.
const ground = 'M0 262C90 259 200 264 300 261C340 260 370 262 400 261';
const S = 'translate(300 262) scale(-1 1)'; // the shop, mirrored: the window to the left of the door
const roofSnow = 'M62 34C100 26 160 34 200 28C250 22 300 32 334 26C350 24 370 30 380 28L380 40C360 44 300 40 250 44C200 48 120 42 62 46Z';
const notes = [
  ['translate(150 96) rotate(-10)', 16, false],
  ['translate(196 84) rotate(8)', 18, true],
  ['translate(118 70) rotate(-6)', 15, false],
  ['translate(168 62) rotate(10)', 14, false],
  ['translate(82 96) rotate(-14)', 15, true],
];
const wall = 'M68 46L380 46L380 262L68 262Z';

export default compose({
  title: 'Music in the window',
  seed: 59,
  washes: [
    // the dark night sky all round
    { c: PAL.slate, o: 0.62, d: 'M0 0L400 0L400 262L0 262ZM68 46L68 262L380 262L380 46Z', rule: 'evenodd' },
    { c: PAL.slate, o: 0.2, d: wall },
    // the warm glow round the lit window
    { c: PAL.ochre, o: 0.35, d: 'M110 84C150 64 250 66 262 110C270 160 250 200 200 206C150 210 106 190 98 150C94 120 96 96 110 84Z' },
    { c: PAL.sky, o: 0.18, d: 'M0 260C100 257 200 262 300 259C340 258 370 260 400 259L400 300L0 300Z' },
  ],
  whites: `${roofSnow}${snowDots([[20, 30], [50, 70], [30, 120], [14, 200], [60, 20], [44, 150], [390, 60], [392, 150], [390, 220], [120, 16], [200, 12], [300, 14], [360, 10]])}`,
  lines: [ground, 'M62 46C120 42 200 48 250 44C300 40 360 44 380 40'],
  fine: [hatch(20, 280, 380, 284, 10, 8, 172, 6)],
  parts: [
    place(shopFront({ x0: -74, x1: 232, top: 216, night: true }), S),
    place(simpkin({ pose: 'sit', mood: 'up' }), 'translate(40 266) scale(1.35)'),
    ...notes.map(([t, s, d]) => place(note(s, d), t)),
  ],
});
