import { PAL, hatch, zed } from '../lib.mjs';
import { compose, dot, innkeeper, place, table } from './characters.mjs';

// 4: at night, the sneaky innkeeper tiptoes away (creak, creak) with the magic table upside down on
// his hands, and leaves an ordinary old table in its place. The young man snores next door: z z z.
const floor = 'M0 268C90 265 200 270 300 267C340 266 370 268 400 267';
const win = 'M30 40L118 40L118 124L30 124ZM74 40L74 124M30 82L118 82';
const moon = 'M96 52C86 54 82 66 88 74C92 79 100 80 106 76C98 76 92 70 93 62C94 58 95 55 96 52Z';
// arms raised to hold the table up high
const ARMS_UP = [
  [[-18, -106, 10], [-34, -128, 9], [-40, -156, 9]],
  [[18, -106, 10], [34, -128, 9], [40, -156, 9]],
];
const IT = 'translate(270 268)';

export default compose({
  title: 'The innkeeper swaps the table',
  seed: 404,
  washes: [
    { c: PAL.slate, o: 0.3, d: 'M0 0L400 0L400 268L0 268Z' },
    { c: PAL.slate, o: 0.45, d: 'M30 40L118 40L118 124L30 124Z' },
    { c: PAL.ochre, o: 0.8, d: moon },
    { c: PAL.terracotta, o: 0.35, d: 'M0 264C90 261 200 266 300 263C340 262 370 264 400 263L400 300L0 300Z' },
  ],
  lines: [floor, win],
  fine: [
    moon,
    hatch(10, 284, 390, 286, 13, 8, 165, 4),
    // z z z from the young man's room
    zed(352, 40, 9),
    zed(368, 22, 12),
    zed(334, 58, 7),
    // creak, creak under the tiptoes
    'M232 276l-6 4M240 278l-2 6M300 262l6 4M304 254l8 0',
    dot(58, 60, 1) + dot(42, 100, 1) + dot(100, 108, 1),
  ],
  parts: [
    place(table({ old: true }), 'translate(108 268) scale(1.05)'),
    place(table(), `${IT} translate(0 -218) rotate(180) scale(0.82)`),
    place(innkeeper({ mood: 'sly', look: -1.8, legs: 'tiptoe', arms: ARMS_UP }), IT),
  ],
});
