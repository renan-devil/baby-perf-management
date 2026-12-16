import { PAL, hatch } from '../lib.mjs';
import { androcles, compose, crowdRow, lion, merge, place } from './characters.mjs';

// Androcles and the Lion, 9: the lion who bounds out of the gate is his own friend from the cave! He
// lies down at Androcles' feet and licks his hand, and Androcles hugs his big furry neck. Behind them
// the crowd in the arena.
const GROUND = 270;
const WALL = 146;
const rows = [];
for (let k = 0; k < 5; k++) rows.push(crowdRow(200, 700, 520, 668 - k * 24, 246 - k * 0.6, 294 + k * 0.6, 24 + k, 3.8, 31 + k));
const crowd = merge(...rows);
const wall = `M0 ${WALL}L400 ${WALL}M0 ${WALL + 16}L400 ${WALL + 16}`;
const sandTop = `M0 ${WALL + 16}L400 ${WALL + 16}L400 300L0 300Z`;
const heart = (x, y, s) => `M${x} ${y + 6 * s}C${x - 10 * s} ${y - 1 * s} ${x - 6 * s} ${y - 9 * s} ${x} ${y - 4 * s}C${x + 6 * s} ${y - 9 * s} ${x + 10 * s} ${y - 1 * s} ${x} ${y + 6 * s}Z`;
const hearts = heart(296, 104 + 60, 1.1) + heart(318, 136 + 50, 0.8);

const LS = 1.35;
const AS = 1.2;
const AX = 252;
const lick = [[-11, -88, 8], [14, -66, 7], [48, -54, 7]];
const hug = [[11, -88, 8], [28, -104, 7], [40, -114, 7]];

export default compose({
  title: 'Friends again',
  seed: 3909,
  washes: [
    { c: PAL.grey, o: 0.4, d: `M0 0L400 0L400 ${WALL}L0 ${WALL}Z` },
    { c: PAL.terracotta, o: 0.55, d: `M0 ${WALL}L400 ${WALL}L400 ${WALL + 16}L0 ${WALL + 16}Z` },
    { c: PAL.ochre, o: 0.5, d: sandTop },
    { c: PAL.rose, o: 0.9, d: hearts },
  ],
  lines: [wall, hearts],
  fine: [hatch(20, 285, 380, 288, 12, 6, 160, 5), hatch(30, 200, 120, 204, 5, 5, 160, 9)],
  parts: [
    crowd,
    place(lion({ pose: 'lie', mood: 'lick' }), `translate(160 ${GROUND}) scale(${LS})`),
    place(androcles({ legs: 'kneel', mood: 'content', tilt: -10, arms: [lick, hug] }), `translate(${AX} ${GROUND}) scale(${-AS} ${AS})`),
  ],
});
