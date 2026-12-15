import { PAL, tufts } from '../lib.mjs';
import { CLIMB_HILL, P_ARMS, apple, compose, glassHill, hillAtHeight, hillPoint, horse, place, princess, sparkles, speed } from './characters.mjs';

// The Princess on the Glass Hill, 7: a knight in copper armour on the copper horse gallops a third of
// the way up the glass hill, and the Princess, on top, rolls a golden apple down towards him.
const HILL = CLIMB_HILL;
const ground = 'M0 284C80 281 160 286 240 283C300 281 350 285 400 283';
const top = (HILL.tx0 + HILL.tx1) / 2;
const k = hillPoint(HILL, hillAtHeight(HILL, 0.33));
const HT = `translate(${k.x} ${k.y + 3}) rotate(${k.angle * 0.8}) scale(0.66)`;
// the apple, rolling down the slope above him
const a = hillPoint(HILL, hillAtHeight(HILL, 0.68));
const ar = (a.angle * Math.PI) / 180;
const AX = a.x + Math.sin(ar) * 10;
const AY = a.y - Math.cos(ar) * 10;
// roll, roll, roll: curly marks behind it, up the slope
const roll = `M${AX + 14} ${AY - 16}c6 -6 14 -4 14 2c0 5 -7 6 -8 1M${AX + 34} ${AY - 34}c6 -6 14 -4 14 2c0 5 -7 6 -8 1`;

export default compose({
  title: 'The copper knight',
  seed: 9107,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [tufts([[16, 284], [130, 285]], 9, 4), roll, speed(k.x - 74, k.y - 30, k.angle * 0.8, 3, 24, 11)],
  parts: [
    glassHill(HILL),
    place(princess({ sit: true, apples: 2, arms: P_ARMS.roll, mood: 'happy', look: [-1, 0.5] }), `translate(${top} ${HILL.ty + 2}) scale(0.62)`),
    place(horse({ metal: 'copper', pose: 'climb', head: 'reach', gear: 'rider' }), HT),
    place(apple(9), `translate(${AX} ${AY}) rotate(-40)`),
    sparkles([[AX - 16, AY - 12, 5], [60, 70, 6], [210, 60, 5]]),
  ],
});
