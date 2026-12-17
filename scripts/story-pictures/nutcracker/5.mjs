import { PAL, hatch } from '../lib.mjs';
import { compose, dot, mouse, mouseKing, oval, place } from './characters.mjs';

// The Nutcracker, 5: the clock strikes midnight, and out of the holes in the floor come mice, mice and
// more mice, led by the big Mouse King with his seven little golden crowns.
const floor = 'M0 236C100 233 200 237 300 234C340 233 380 235 400 234';
const boards = 'M0 256C120 253 260 257 400 254M0 280C120 277 260 281 400 278';
// mouse holes in the skirting and cracks between the boards
const holeL = 'M28 236C28 210 62 210 62 236Z';
const holeR = 'M352 236C352 214 380 214 380 236Z';
const crack = 'M150 279C162 275 176 277 188 274C178 280 162 281 150 279Z';
// the wall clock striking twelve
const clockFace = oval(110, 62, 17, 17);
const clockRim = oval(110, 62, 21, 21);
const hands = 'M110 62L110 48M110 62L111 50';

export default compose({
  title: 'At midnight the mice come out, led by the Mouse King',
  seed: 8105,
  washes: [
    { c: PAL.slate, o: 0.13, d: 'M0 0L400 0L400 236L0 236Z' },
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.75, d: clockRim },
    { c: PAL.ink, o: 0.9, d: holeL + holeR + crack },
  ],
  whites: clockFace,
  lines: [floor, holeL, holeR, clockRim],
  fine: [
    boards,
    clockFace,
    hands,
    'M110 47l0 3M110 74l0 3M95 62l3 0M122 62l3 0',
    'M136 46q6 -4 12 -2M138 58q8 0 14 2M136 72q6 4 10 8M84 46q-6 -4 -12 -2M82 58q-8 0 -14 2M84 72q-6 4 -10 8',
    hatch(10, 292, 380, 294, 10, 6, 165, 4),
    'M30 120l0 6M27 123l6 0M360 50l0 6M357 53l6 0M190 30l0 6M187 33l6 0',
  ],
  fills: dot(110, 62, 1.8),
  parts: [
    place(mouseKing({ mood: 'cross' }), 'translate(262 252) scale(1.18)'),
    place(mouse(), 'translate(82 240) scale(1.35)'),
    place(mouse(), 'translate(126 270) scale(1.45)'),
    place(mouse(), 'translate(50 288) scale(1.25)'),
    place(mouse(), 'translate(360 272) scale(-1.4 1.4)'),
    place(mouse(), 'translate(176 250) scale(1.1)'),
  ],
});
