import { PAL, hatch } from '../lib.mjs';
import { compose, crownedFlyingSwan, farSwan, place, queenBust, tower } from './characters.mjs';

// The Wild Swans, 2: the new queen leans out of her castle window and points, cross, as the eleven
// princes, now white swans with little golden crowns, fly away over the towers.
const SILL = 206;
const Q = `translate(116 ${SILL + 88 * 0.95}) scale(0.95)`;
// the big tower on the left, with its battlements and the arched window
const wall = 'M24 300L24 78L44 78L44 62L64 62L64 78L90 78L90 62L110 62L110 78L136 78L136 62L156 62L156 78L182 78L182 62L202 62L202 78L214 78L214 300';
const win = `M62 ${SILL}L62 146C62 98 170 98 170 146L170 ${SILL}Z`;
const winLine = `M62 ${SILL}L62 146C62 98 170 98 170 146L170 ${SILL}`;
const sill = `M52 ${SILL}L180 ${SILL}L182 ${SILL + 10}L50 ${SILL + 10}Z`;
const wallFill = `${wall}Z`;
const stones = 'M30 240l20 0M70 252l22 0M120 238l22 0M160 256l22 0M188 228l20 0M36 120l18 0M182 132l20 0M40 180l16 0M184 186l18 0M100 280l22 0';
const swans = ['translate(246 58) rotate(-14) scale(0.5)', 'translate(340 100) rotate(-12) scale(0.42)', 'translate(306 24) rotate(-10) scale(0.32)'];
const far = [[350, 22, 0.9], [372, 34, 0.8], [384, 18, 0.7], [362, 10, 0.6], [394, 30, 0.6]].map(([x, y, s]) => farSwan(x, y, s));

export default compose({
  title: 'The new queen points from her window, as the swans fly away',
  seed: 7102,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M0 0L400 0L400 300L0 300Z' },
    { c: PAL.grey, o: 0.6, d: wallFill + win, rule: 'evenodd' },
    { c: PAL.slate, o: 0.15, d: wallFill + win, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: win },
    { c: PAL.grey, o: 0.7, d: sill },
    { c: PAL.green, o: 0.55, d: 'M214 280C260 270 330 276 400 268L400 300L214 300Z' },
  ],
  lines: [wall, winLine, sill],
  fine: [stones, hatch(226, 290, 392, 288, 7, 6, 168, 6)],
  parts: [
    place(tower(54, 120), 'translate(270 284)'),
    place(tower(44, 80, { flag: false }), 'translate(352 280)'),
    place(queenBust(), Q),
    ...far,
    ...swans.map((t) => place(crownedFlyingSwan(), t)),
  ],
});
