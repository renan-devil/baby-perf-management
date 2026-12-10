import { PAL, hatch } from '../lib.mjs';
import { compose, geppetto, oval, pinocchio, place } from './characters.mjs';

// Pinocchio, 7: deep inside the belly of the Terrible Dogfish, far off in the dark, a little light:
// it is Geppetto, sitting at a small table by a candle. Pinocchio runs to him with his arms out,
// and the old man turns, astonished and overjoyed.
const floor = 'M0 270C120 264 280 264 400 270';

// the dark belly all round, with a pool of candlelight in the middle
const glow = oval(250, 176, 150, 116);
const dark = `M-10 -10L410 -10L410 310L-10 310Z${glow}`;
const ribs =
  'M6 290C-6 190 30 90 120 34M60 18C140 -4 260 -4 340 18M394 290C406 190 370 90 290 34M30 120C50 80 70 60 96 44M370 120C350 80 330 60 304 44';

// the little table, the candle in its holder and its flame
const tableTop = 'M298 206L380 206L380 214L298 214Z';
const tableLegs = 'M304 214L304 268M374 214L374 268';
const candle = 'M334 178L344 178L344 204L334 204Z';
const holder = 'M326 204C326 210 352 210 352 204Z';
const flame = 'M339 160C333 168 334 176 339 177C344 176 345 168 339 160Z';
const shine = 'M339 146l0 -8M324 154l-6 -5M354 154l6 -5M318 170l-8 0M360 170l8 0';

// old fish bones on the floor of the belly
const bones = (x, y) =>
  `M${x} ${y}L${x + 34} ${y}M${x + 34} ${y}l8 -6M${x + 34} ${y}l8 6M${x} ${y}c-6 -6 -10 -2 -10 0c0 2 4 6 10 0` +
  [8, 15, 22, 29].map((d) => `M${x + d} ${y - 7}L${x + d} ${y + 7}`).join('');

// the stool Geppetto sits on
const stool = 'M226 224L268 224L268 230L226 230ZM230 230L228 268M264 230L266 268';

export default compose({
  title: 'Inside the Terrible Dogfish',
  seed: 707,
  washes: [
    { c: PAL.slate, o: 0.85, d: dark, rule: 'evenodd' },
    { c: PAL.slate, o: 0.3, d: `${oval(250, 176, 168, 132)}${oval(250, 176, 130, 98)}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.32, d: oval(300, 180, 92, 80) },
    { c: PAL.ochre, o: 0.55, d: oval(339, 168, 22, 22) },
    { c: PAL.terracotta, o: 0.6, d: `${tableTop}M302 214L306 214L306 268L302 268ZM372 214L376 214L376 268L372 268Z${stool}` },
  ],
  after: [{ c: PAL.ochre, o: 0.95, d: flame }, { c: PAL.red, o: 0.5, d: 'M339 166C336 170 336 175 339 176C342 175 342 170 339 166Z' }],
  whites: candle,
  lines: [floor, ribs, tableTop, tableLegs, candle, holder, stool],
  fine: [bones(24, 284), bones(352, 290), flame, shine, hatch(110, 278, 300, 276, 8, 6, 170, 7)],
  parts: [
    place(
      geppetto({
        mood: 'wow',
        look: -1,
        sit: true,
        arms: [
          [[-17, -94, 9], [-32, -96, 8], [-44, -104, 7.5], [-48, -108, 7.5]],
          [[17, -94, 9], [30, -88, 8], [42, -84, 7.5], [48, -82, 7.5]],
        ],
      }),
      'translate(246 268) scale(1.2)',
    ),
    place(
      pinocchio({
        mood: 'laugh',
        look: 1,
        arms: [
          [[-11, -63, 5.2], [-21, -56, 4.2], [-30, -50, 4.2]],
          [[11, -63, 5.2], [22, -66, 4.2], [33, -72, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-16, -22, 4.4], [-26, -14, 4.4]],
          [[6, -33, 5], [16, -26, 4.4], [20, -10, 4.4]],
        ],
      }),
      'translate(112 266) rotate(8) scale(1.15)',
    ),
  ],
});
