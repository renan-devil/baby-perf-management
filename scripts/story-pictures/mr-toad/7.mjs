import { PAL, hatch, tufts } from '../lib.mjs';
import { MORE_TOAD_ARMS, at, compose, openWindow, place, sheetRope, toad } from './characters.mjs';

// Mr Toad, 7: as soon as the Rat has gone, Toad ties his bedsheets together into a long rope, ties one
// end to the window and climbs down, down, down into the garden, in his best suit, with a cheeky smile.
const WT = 'translate(148 104) scale(1.05)';
const TT = 'translate(98 258) scale(1.1)';
// his right hand holds the rope
const [hx, hy] = at(46, -98, TT);
const rope = [
  [146, 106],
  [150, 140],
  [hx, hy],
  [152, 214],
  [148, 256],
  [152, 300],
];
const knots = [
  [149, 142],
  [152, 214],
  [150, 276],
];

// the stone wall of Toad Hall on the left, the garden on the right
const wallEdge = 'M236 -10L236 286';
const ground = 'M236 286C300 282 360 288 410 284';
const stones = [
  [20, 40],
  [180, 30],
  [30, 160],
  [196, 180],
  [20, 250],
  [200, 260],
  [60, 20],
]
  .map(([x, y]) => `M${x} ${y}l20 0l0 10`)
  .join('');
const bush = 'M256 286C240 286 236 266 250 260C246 242 268 232 280 244C288 228 314 232 316 250C334 252 336 280 322 286Z';

const sheets = sheetRope(rope, knots);
const tree = 'M330 150C300 150 290 120 306 104C300 76 326 60 346 72C360 52 392 60 392 86C410 96 406 130 388 140C380 154 350 158 330 150Z';
const trunk = 'M344 152L340 286L360 286L354 150';

export default compose({
  title: 'Toad climbs down the sheet rope',
  seed: 9607,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `M-10 -10L236 -10L236 310L-10 310Z${sheets.hole}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.3, d: `M-10 -10L236 -10L236 310L-10 310Z${sheets.hole}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.6, d: tree },
    { c: PAL.terracotta, o: 0.6, d: `${trunk}Z` },
    { c: PAL.sky, o: 0.3, d: `M236 -10L410 -10L410 284C360 288 300 282 236 286Z` },
    { c: PAL.green, o: 0.45, d: `${ground}L410 310L236 310Z` },
    { c: PAL.green, o: 0.7, d: bush },
    { c: PAL.red, o: 0.6, d: 'M266 262a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM300 250a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z' },
  ],
  lines: [wallEdge, ground, bush, tree, trunk],
  fine: [stones, tufts([[330, 286], [388, 284]], 8, 7), hatch(250, 300, 390, 300, 4, 6, 168, 9)],
  parts: [place(openWindow(), WT), sheets, place(toad({ mood: 'happy', look: 1, arms: MORE_TOAD_ARMS.rope }), TT)],
});
