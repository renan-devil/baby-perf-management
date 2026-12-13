import { PAL, hatch, tufts } from '../lib.mjs';
import { coin, compose, donkey, eldest, goat, place, second, sparkle, table, tailor, youngest } from './characters.mjs';

// 10: back home, the whole family stands round the magic table full of food, cheering; the gold
// donkey looks on beside them, and the goat hangs her head: "Meh... I'm sorry. I told a fib."
const floor = 'M0 268C90 265 200 270 300 267C340 266 370 268 400 267';
const TT = 'translate(196 268) scale(1.5)';
// people stand behind the table: their waists at its back edge (y = 268 - 76 × 1.5)
const behind = (x, k = 0.92) => `translate(${x} ${268 - 76 * 1.5 + 58 * k}) scale(${k})`;
const UP_L = [[-18, -106, 10], [-30, -122, 9], [-36, -142, 9]];
const UP_R = [[18, -106, 10], [30, -122, 9], [36, -142, 9]];
const DOWN_L = [[-18, -106, 10], [-24, -90, 9], [-26, -72, 9]];
const DOWN_R = [[18, -106, 10], [24, -90, 9], [26, -72, 9]];
const coins = [[106, 162], [124, 164], [268, 163], [286, 161], [160, 166]];

export default compose({
  title: 'A feast for everyone',
  seed: 410,
  washes: [{ c: PAL.ochre, o: 0.3, d: 'M0 264C90 261 200 266 300 263C340 262 370 264 400 263L400 300L0 300Z' }],
  lines: [floor],
  fine: [
    hatch(10, 286, 390, 288, 13, 8, 165, 4),
    tufts([[372, 268]], 8, 5),
    sparkle(112, 70, 6),
    sparkle(300, 58, 6),
    sparkle(206, 24, 5),
  ],
  parts: [
    place(eldest({ mood: 'beam', upper: true, arms: [UP_L, DOWN_R] }), behind(122)),
    place(tailor({ mood: 'beam', upper: true, arms: [DOWN_L, DOWN_R] }), behind(170, 0.98)),
    place(second({ mood: 'beam', upper: true, arms: [DOWN_L, UP_R] }), behind(218)),
    place(youngest({ mood: 'beam', upper: true, arms: [DOWN_L, UP_R] }), behind(268)),
    place(table({ laid: true, low: true }), TT),
    ...coins.map(([x, y]) => place(coin(5), `translate(${x} ${y})`)),
    place(goat({ mood: 'sorry', head: 30 }), 'translate(34 268) scale(0.76)'),
    place(donkey({ mood: 'happy' }), 'translate(366 268) scale(-0.6 0.6)'),
  ],
});
