import { PAL, hatch } from '../lib.mjs';
import { D_HEAD, L_HEAD, S_HEAD, T_HEAD, compose, dorothy, dot, greenSpecs, lion, oval, place, scarecrow, sparkles, tinman, toto } from './characters.mjs';

// The Wonderful Wizard of Oz, 7: the four friends and Toto, all wearing green spectacles, arrive
// under the great shining green gateway of the Emerald City: the Scarecrow, Dorothy with Toto at her
// feet, the Tin Woodman and the Lion. Green towers glitter above the arch.

// ---- the gateway: a thick green arch studded with emeralds, open in the middle ----
const outer = 'M22 282L22 150C22 76 378 76 378 150L378 282';
const inner = 'M52 282L52 154C52 108 348 108 348 154L348 282';
const archFill = 'M22 282L22 150C22 76 378 76 378 150L378 282L348 282L348 154C348 108 52 108 52 154L52 282Z';
const studs = [
  [37, 170],
  [37, 210],
  [37, 250],
  [363, 170],
  [363, 210],
  [363, 250],
  [60, 116],
  [120, 96],
  [200, 90],
  [280, 96],
  [340, 116],
];
const studD = studs.map(([x, y]) => oval(x, y, 5, 6)).join('');
// ---- green towers above the arch ----
const towers = 'M120 96L120 54L132 40L144 54L144 92M176 90L176 30C176 18 200 6 200 6C200 6 224 18 224 30L224 90M256 92L256 48L268 34L280 48L280 96';
const towerFill = 'M120 96L120 54L132 40L144 54L144 92ZM176 90L176 30C176 18 200 6 200 6C200 6 224 18 224 30L224 90ZM256 92L256 48L268 34L280 48L280 96Z';
const windows = 'M196 40L204 40L204 54L196 54ZM129 60L135 60L135 70L129 70ZM265 56L271 56L271 66L265 66Z';

// ---- the friends ----
const ST = 'translate(84 282) scale(0.92)';
const DT = 'translate(138 282) scale(1.1)';
const TT = 'translate(218 282) scale(0.95)';
const LT = 'translate(300 282) scale(-0.66 0.66)';
const totoT = 'translate(173 284) scale(0.85)';

export default compose({
  title: 'At the gates of the Emerald City',
  seed: 807,
  washes: [
    { c: PAL.green, o: 0.75, d: archFill },
    { c: PAL.green, o: 0.55, d: towerFill },
    { c: PAL.sky, o: 0.3, d: towerFill },
    { c: PAL.green, o: 0.9, d: studD },
  ],
  lines: [outer, inner, towers, 'M14 282L386 282'],
  fine: [studD, windows, hatch(60, 292, 340, 292, 10, 5, 170, 3)],
  glints: studs.map(([x, y]) => `<path d="${dot(x - 1.6, y - 2, 1.2)}"/>`).join(''),
  parts: [
    sparkles([
      [100, 30, 6],
      [300, 24, 7],
      [160, 18, 4],
      [244, 14, 4],
      [10, 60, 5],
      [390, 70, 5],
    ]),
    place(scarecrow({ mood: 'happy' }), ST),
    place(greenSpecs(5.2, -2.5, 3.8), `${ST} translate(${S_HEAD[0]} ${S_HEAD[1]})`),
    place(dorothy({ mood: 'happy' }), DT),
    place(greenSpecs(4.5, 0.5, 3.3), `${DT} translate(${D_HEAD[0]} ${D_HEAD[1]})`),
    place(tinman({ mood: 'happy' }), TT),
    place(greenSpecs(4.6, -3.4, 3.6), `${TT} translate(${T_HEAD[0]} ${T_HEAD[1]})`),
    place(lion({ mood: 'happy', tail: 'down' }), LT),
    place(greenSpecs(7.4, -7, 4.8), `${LT} translate(${L_HEAD[0]} ${L_HEAD[1]}) scale(1.15)`),
    place(toto({ mood: 'happy' }), totoT),
    place({ fine: [dot(14, -28, 3.4), 'M10.6 -29L3 -30'], washes: [{ c: PAL.green, o: 0.85, d: dot(14, -28, 3.4) }] }, totoT),
  ],
});
