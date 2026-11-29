import { PAL, hatch } from '../lib.mjs';
import { candle, compose, dot, father, oval, place, star5 } from './characters.mjs';

// Beauty and the Beast, 3: the empty castle. Lost in the snow, the father has found the castle open;
// he stands by a big crackling fireplace and holds out a hand to warm it, smiling, his eyes shut.
// Behind him a hot supper for one is laid on a table with a white cloth, a candle and a goblet, and
// snow falls past a tall window. There is nobody else at all.
const floor = 'M0 270C120 268 280 268 400 270';
const surround = 'M16 270L16 140L124 140L124 270';
const mantel = 'M8 140L132 140L132 128L8 128Z';
const opening = 'M34 270L34 198C34 172 106 172 106 198L106 270';
const logs = 'M42 268C40 260 48 256 70 258C92 256 100 260 98 268ZM50 258L92 250';
const flames = 'M48 258C40 238 52 222 58 206C60 222 66 224 68 214C72 200 80 192 84 180C86 196 92 206 90 216C96 210 98 204 98 198C104 216 100 242 92 258Z';
const inner = 'M60 258C56 244 64 236 68 228C70 238 74 238 76 232C80 240 86 246 82 258Z';
const warmth = 'M126 196c6 -4 10 4 16 0s10 4 16 0M128 214c6 -4 10 4 16 0s10 4 16 0M124 232c6 -4 10 4 16 0';
// the tall night window with falling snow
const win = 'M222 136L222 62C222 44 236 32 248 32C260 32 274 44 274 62L274 136Z';
const bars = 'M248 32L248 136M222 84L274 84';
const flakes = [[234, 56], [262, 70], [238, 108], [264, 118], [252, 50]].map(([x, y]) => star5(x, y, 2.6)).join('');
// the table, laid for one
const top = 'M228 206L396 206L396 214L228 214Z';
const cloth = 'M232 214L392 214L394 236C360 240 270 240 230 236Z';
const tableLegs = 'M246 238L246 270M378 238L378 270';
const plate = oval(290, 204, 24, 5);
const chicken = 'M274 202C270 190 282 182 294 184C306 184 312 192 308 202Z';
const drum = 'M306 192C314 188 318 182 322 182';
const bread = 'M246 206C244 196 252 192 260 192C268 192 274 196 272 206Z';
const goblet = 'M330 176C330 188 336 192 340 192C344 192 350 188 350 176ZM340 192L340 202M332 205C332 201 348 201 348 205Z';

export default compose({
  title: 'The Empty Castle',
  seed: 1303,
  washes: [
    { c: PAL.ochre, o: 0.25, d: 'M-10 270C-14 140 158 140 170 270Z' },
    { c: PAL.grey, o: 0.55, d: `${surround}Z${opening}Z`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.6, d: mantel },
    { c: PAL.slate, o: 0.6, d: `${opening}Z` },
    { c: PAL.terracotta, o: 0.8, d: logs },
    { c: PAL.red, o: 0.75, d: flames },
    { c: PAL.ochre, o: 1, d: flames },
    { c: PAL.ochre, o: 0.9, d: inner },
    { c: PAL.slate, o: 0.75, d: win },
    { c: PAL.sky, o: 0.4, d: win },
    { c: PAL.terracotta, o: 0.7, d: `${top}` },
    { c: PAL.ochre, o: 0.9, d: `${chicken}${bread}` },
    { c: PAL.terracotta, o: 0.5, d: chicken },
    { c: PAL.ochre, o: 1, d: goblet },
    { c: PAL.grey, o: 0.3, d: 'M10 270C120 264 280 264 390 270C386 280 280 284 200 284C120 284 14 280 10 270Z' },
  ],
  whites: flakes,
  lines: [floor, surround, mantel, opening, win, top, cloth, tableLegs],
  fine: [
    logs,
    flames,
    inner,
    warmth,
    bars,
    plate,
    chicken,
    drum,
    bread,
    goblet,
    'M242 226q10 6 22 4M300 230q14 4 26 0M350 226q14 6 30 2',
    hatch(20, 150, 20, 266, 6, 6, 0, 3),
    hatch(118, 152, 118, 266, 6, 6, 180, 4),
    'M254 196q4 -2 8 0',
  ],
  parts: [
    place(candle(26), 'translate(370 206)'),
    place(
      father({
        mood: 'smile',
        look: -1,
        arms: [
          [[-17, -94, 9], [-30, -88, 8.5], [-40, -86, 8.5], [-45, -88, 8.5]],
          [[17, -94, 9], [24, -80, 8.5], [16, -66, 8.5], [8, -64, 8.5]],
        ],
      }),
      'translate(188 270) scale(1.2)',
    ),
  ],
});
