import { PAL, hatch, transformPath } from '../lib.mjs';
import { arm, compose, dot, merge, moleSit, oval, place, rat, ripples } from './characters.mjs';

// The River Bank, 10: that evening, in the Rat's cosy parlour. A bright fire crackles in the
// fireplace, and the Mole sits snug in a big green armchair, in a warm red dressing gown and
// slippers, while the Rat tells him stories of the river. Through the little window, the moon
// shines on the river, lapping softly outside (lap, lap, lap).
const MT = 'translate(176 230) scale(1.45)';
const RT = 'translate(62 262) scale(1.22)';

// the Mole's dressing gown (in his own units): a red gown with a shawl collar, a belt with its ends
// hanging, red sleeves and red slippers
const gown = 'M-13 -50C-16 -42 -20 -30 -19 -16C-12 -11 12 -11 19 -16C20 -30 16 -42 13 -50C8 -46 4 -42 0 -36C-4 -42 -8 -46 -13 -50Z';
const gownLines = 'M-13 -50C-8 -46 -4 -42 0 -36C4 -42 8 -46 13 -50M-18 -28C-6 -26 6 -26 18 -28M2 -27l-3 10M5 -27l2 10';
const sleeves = [
  [
    [-14, -42, 7.5],
    [-19, -32, 7],
    [-8, -26, 6],
  ],
  [
    [14, -42, 7.5],
    [19, -32, 7],
    [8, -26, 6],
  ],
].map((pts) => arm(pts, [{ c: PAL.red, o: 0.62 }], { r: 4.4, hand: { c: PAL.rose, o: 0.85 } }));
const slippers = oval(-10, -9, 6.4, 7.4) + oval(10, -9, 6.4, 7.4);
// his fur is left out under the gown, so the gown stays a clear red
const sitting = moleSit({ mood: 'happy', look: -1, arms: [], feet: false });
sitting.washes = sitting.washes.map((w, i) => (i < 2 ? { ...w, d: w.d + gown, rule: 'evenodd' } : w));
const cosyMole = merge(
  sitting,
  { lines: [gown], fine: [gownLines, slippers, 'M-14 -14q4 -3 8 0M6 -14q4 -3 8 0'], washes: [{ c: PAL.red, o: 0.62, d: gown }, { c: PAL.red, o: 0.7, d: slippers }] },
  ...sleeves,
);

// the big armchair
const back = 'M124 204C120 156 122 120 136 108C154 94 198 94 216 108C230 120 232 156 228 204';
const armL = 'M104 256L104 176C104 162 132 162 132 176L132 256Z';
const armR = 'M220 256L220 176C220 162 248 162 248 176L248 256Z';
const seat = 'M130 216L222 216L222 256L130 256Z';
// the chair's green is left out where the Mole sits (his outline, as in the Toad story)
const moleShape = transformPath('M-13 -50C-13 -60 -7 -65 0 -65C7 -65 13 -60 13 -50C16 -42 20 -30 18 -16C12 -11 -12 -11 -18 -16C-20 -30 -16 -42 -13 -50Z', MT);
const chairBack = `${back}Z${moleShape}`;
const chairSeat = seat + transformPath(slippers, MT);
const chairFeet = 'M108 256L110 264M244 256L242 264';
const buttons = 'M150 130l0 0.1M176 124l0 0.1M202 130l0 0.1';

// the Rat tells his river stories, one paw up in the air
const ratArms = [
  [
    [-14, -55, 6.5],
    [-20, -43, 6],
    [-21, -33, 5.5],
  ],
  [
    [14, -55, 6.5],
    [26, -64, 6],
    [30, -80, 5.5],
  ],
];

// the fireplace, the fire and its glow
const surround = 'M272 264L272 116L386 116L386 264';
const mantel = 'M262 116L396 116L396 104L262 104Z';
const opening = 'M290 264L290 186C290 158 368 158 368 186L368 264Z';
const logs = 'M300 258L356 246M302 246L358 258';
const flames =
  'M304 244C298 228 306 214 314 206C314 218 320 222 322 214C322 200 330 188 338 180C336 196 346 202 348 214C352 208 356 206 358 200C362 214 360 234 352 244Z';
const flamesIn = 'M318 244C316 234 322 226 326 222C326 230 332 232 334 226C338 232 340 238 338 244Z';
const stones = 'M280 140l12 0M352 132l16 0M278 200l8 0M374 176l8 0M376 230l8 0M280 236l6 0';
const candle = 'M286 104L286 84L292 84L292 104Z';
const crackle = 'M330 168l-2 -8M344 172l4 -7M316 172l-4 -6';

// the little window with the moon over the river
const win = 'M24 52L112 52L112 126L24 126Z';
const winBars = 'M68 52L68 126M24 88L112 88';
const floor = 'M0 264C100 262 300 266 400 264';
const rug = oval(200, 280, 110, 12);

export default compose({
  title: 'Stories by the fire',
  seed: 9310,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 0L400 0L400 264L0 264Z' },
    { c: PAL.terracotta, o: 0.35, d: `${floor}L400 300L0 300Z` },
    { c: PAL.red, o: 0.45, d: rug },
    { c: PAL.slate, o: 0.75, d: win },
    { c: PAL.ochre, o: 0.85, d: dot(46, 70, 8) },
    { c: PAL.grey, o: 0.6, d: `${surround}Z${mantel}` },
    { c: PAL.terracotta, o: 0.4, d: mantel },
    { c: PAL.ink, o: 0.75, d: opening + flames, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.9, d: flames },
    { c: PAL.red, o: 0.6, d: flames },
    { c: PAL.ochre, o: 0.9, d: flamesIn },
    { c: PAL.terracotta, o: 0.8, d: 'M300 254L356 242L358 252L302 262Z' },
    { c: PAL.ochre, o: 0.3, d: oval(330, 230, 90, 60) },
    ...[
      { c: PAL.green, o: 0.7 },
      { c: PAL.slate, o: 0.2 },
    ].flatMap((w) => [
      { ...w, d: chairBack, rule: 'evenodd' },
      { ...w, d: chairSeat, rule: 'evenodd' },
      { ...w, d: armL + armR },
    ]),
    { c: PAL.ochre, o: 0.7, d: candle },
  ],
  lines: [floor, back, armL, armR, surround, mantel, opening, win],
  fine: [
    seat,
    chairFeet,
    buttons,
    winBars,
    dot(46, 70, 8),
    ripples([
      [74, 114, 16],
      [36, 118, 14],
      [86, 104, 12],
    ]),
    logs,
    flames,
    flamesIn,
    stones,
    candle,
    'M289 84q-3 -6 0 -10q3 4 0 10',
    crackle,
    hatch(30, 290, 380, 292, 6, 6, 168, 91),
  ],
  parts: [place(rat({ mood: 'happy', look: 1, arms: ratArms, tail: false }), RT), place(cosyMole, MT)],
});
