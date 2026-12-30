import { PAL, hatch, tufts } from '../lib.mjs';
import { MOLE_ROW, RAT_POINT, at, boat, compose, drip, loosestrife, meadowsweet, mole, note, oar, place, rat, rings, ripples, weir, willow } from './characters.mjs';

// The Piper at the Gates of Dawn, 5: "Row, Mole, row!" The Mole rows as hard as he can (puff, puff),
// and the Rat, at the front, points the way, past tall creamy meadowsweet that smells of honey,
// towards the little island where the river splits round it and tumbles over the foaming weir.
const BT = 'translate(176 252) scale(1.24)';
const MT = `${BT} translate(-16 -11) scale(0.86)`;
const RT = `${BT} translate(52 -9) scale(0.84)`;

// the Mole's oars, pulled hard, their blades deep in the water
const handL = at(-32, -32, MT);
const handR = at(32, -32, MT);
const oars = [oar(...handL, handL[0] - 92, 262), oar(...handR, handR[0] + 28, 270)];
// puff, puff: effort marks and a drop of sweat by his head
const mHead = at(0, -51, MT);
const effort = `M${mHead[0] - 26} ${mHead[1] - 18}q-6 -4 -6 -12M${mHead[0] - 32} ${mHead[1] - 2}q-8 -2 -10 -8`;
const sweat = drip(mHead[0] + 22, mHead[1] - 22, 0.9);

// the far bank, the island with its willow and the weir in front of it, and the water
const farBank = 'M-10 150C60 146 120 150 180 148';
const island = 'M276 150C290 138 318 130 348 130C378 130 398 136 412 142';
const islandFill = `${island}L412 166C370 166 320 160 276 150Z`;
const water = 'M-10 150C60 146 120 150 180 148C220 148 250 150 276 150C320 160 370 166 412 166L412 310L-10 310Z';
const bankFill = `${farBank}L180 148L180 130C120 126 60 128 -10 132Z`;
// the near bank, bottom left, where the meadowsweet grows
const nearBank = 'M-10 236C20 236 44 246 58 270C64 282 66 296 66 310';
const nearFill = `${nearBank}L-10 310Z`;

export default compose({
  title: 'Row, Mole, row!',
  seed: 9705,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M-10 -10L410 -10L410 150L-10 150Z' },
    { c: PAL.ochre, o: 0.25, d: 'M-10 60C100 56 300 62 410 58L410 150L-10 150Z' },
    { c: PAL.green, o: 0.5, d: bankFill },
    { c: PAL.green, o: 0.6, d: islandFill },
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.green, o: 0.6, d: nearFill },
    { c: PAL.sky, o: 0.8, d: sweat },
  ],
  lines: [farBank, island, nearBank],
  fine: [
    effort,
    sweat,
    ripples([
      [100, 290, 26],
      [300, 296, 24],
      [360, 250, 22],
      [120, 170, 22],
      [200, 190, 20],
    ]),
    rings(handL[0] - 92, 262, 22),
    rings(handR[0] + 28, 270, 18),
    // the river rushing to the weir
    'M260 200c14 -4 30 -4 44 0M320 196c14 -4 30 -4 44 0M290 214c12 -3 24 -3 36 0',
    tufts(
      [
        [20, 130],
        [120, 128],
      ],
      9,
      27,
    ),
    'M60 60l7 -4l7 4M90 44l6 -3l6 3',
    hatch(0, 292, 50, 296, 3, 6, 168, 61),
  ],
  parts: [
    place(willow({ h: 110, side: -1, seed: 9 }), 'translate(340 144)'),
    weir(286, 412, 170),
    note(256, 62, 1, 8),
    note(218, 90, 0.9, -6),
    ...oars.slice(0, 1),
    place(mole({ mood: 'happy', look: 1, arms: MOLE_ROW, upper: true }), MT),
    place(rat({ mood: 'happy', look: 1, arms: RAT_POINT, upper: true }), RT),
    ...oars.slice(1),
    place(boat(), BT),
    meadowsweet([
      [22, 310, 180, 6, 1, 1.5],
      [48, 310, 140, -2, 2, 1.35],
      [68, 310, 100, 8, 3, 1.2],
      [30, 140, 46, 2, 4],
      [90, 138, 52, -2, 5],
      [150, 140, 42, 2, 6],
    ]),
    loosestrife([
      [34, 310, 120],
      [70, 140, 42],
    ]),
  ],
});
