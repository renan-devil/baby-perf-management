import { PAL } from '../lib.mjs';
import { WIN_SILL, at, bez, bramble, compose, enchantressHead, merge, place, plait, prince, tower } from './characters.mjs';

// Rapunzel, 8: "Ha!" The Prince lets go and tumbles, whoosh, from the tower window, where the
// Enchantress peers out beside the cut plait, down into a big, soft, prickly bramble bush.
const H = 200;
const TT = 'translate(86 280) scale(1.0)';
const [sx, sy] = at(...WIN_SILL(H), TT);
const plaitFall = [...bez([sx + 14, sy - 2], [sx + 20, sy + 2], [sx + 22, sy + 10], [sx + 22, sy + 20], 3), ...bez([sx + 22, sy + 20], [sx + 23, 180], [sx + 21, 210], [sx + 22, 232], 8).slice(1)];
const PT = 'translate(236 162) rotate(118) translate(0 60) scale(0.9)';

// whoosh: two arcs from the window to the prince, and little stars of surprise
const whoosh = 'M146 120C186 104 222 112 236 140M150 136C182 124 206 132 218 152';
const pops = 'M286 120l6 -6M292 132l8 -2M276 108l2 -8';

export default compose({
  title: 'The Prince falls into the brambles',
  seed: 8108,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M30 160C30 70 110 14 200 14C292 14 372 70 372 160C372 210 366 240 362 280L38 280C34 240 30 210 30 160Z' },
    { c: PAL.green, o: 0.5, d: 'M14 280C110 272 290 272 388 280C392 288 384 294 366 297C260 302 130 302 34 297C16 294 10 288 14 280Z' },
  ],
  lines: ['M16 280C120 276 280 276 384 280'],
  fine: [whoosh, pops],
  parts: [
    place(tower({ h: H, win: 'open', seed: 3, pennant: false, ivy: false }), TT),
    merge(
      place(enchantressHead({ mood: 'cross' }), `translate(${sx - 2} ${sy - 18}) scale(0.62)`),
      { lines: [`M${sx - 14} ${sy}C${sx - 12} ${sy - 8} ${sx - 8} ${sy - 10} ${sx - 2} ${sy - 10}C${sx + 6} ${sy - 10} ${sx + 10} ${sy - 8} ${sx + 12} ${sy}`], washes: [{ c: PAL.slate, o: 0.7, d: `M${sx - 14} ${sy}C${sx - 12} ${sy - 8} ${sx - 8} ${sy - 10} ${sx - 2} ${sy - 10}C${sx + 6} ${sy - 10} ${sx + 10} ${sy - 8} ${sx + 12} ${sy}Z` }] },
    ),
    plait(plaitFall, 7, { tuft: false, bow: false }),
    place(bramble(), 'translate(262 282) scale(1.05)'),
    place(
      prince({
        mood: 'oops',
        arms: [
          [[-13, -83, 7.5], [-28, -96, 7], [-34, -114, 6.5]],
          [[13, -83, 7.5], [28, -96, 7], [36, -112, 6.5]],
        ],
        legs: [
          [[-7, -42, 9], [-18, -28, 8.5], [-14, -10, 8]],
          [[7, -42, 9], [12, -22, 8.5], [22, -8, 8]],
        ],
      }),
      PT,
    ),
  ],
});
