import { PAL, hatch, tufts } from '../lib.mjs';
import { H_ARMS, H_LEGS, compose, goldLump, hans, place, sparkles } from './characters.mjs';

// Hans in Luck, 1 (cover): Hans walks along the road home, smiling, with the shining lump of gold he
// was given for seven years' work, as big as his head and partly wrapped in a cloth, on his
// shoulder. Hans and the gold are drawn in characters.mjs and placed here.
const H = 'translate(188 268) scale(1.7)';

export default compose({
  title: 'Hans in Luck',
  seed: 41,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 262C80 258 160 264 240 261C300 259 350 262 400 260L400 300L0 300Z' },
    { c: PAL.green, o: 0.2, d: 'M0 214C70 198 140 196 210 208C270 218 330 192 400 200L400 262L0 262Z' },
    { c: PAL.ochre, o: 0.3, d: 'M110 300C140 284 160 274 166 264L222 264C242 276 270 288 296 300Z' },
    { c: PAL.ochre, o: 0.2, d: 'M290 70m-48 0a48 48 0 1 0 96 0a48 48 0 1 0 -96 0Z' },
  ],
  lines: ['M0 266C80 262 160 268 240 265C300 263 350 266 400 264'],
  fine: [
    'M0 214C70 198 140 196 210 208C270 218 330 192 400 200',
    hatch(20, 282, 380, 284, 12, 7, 165, 4),
    tufts([[34, 264], [110, 266], [300, 264], [372, 264]], 9, 5),
  ],
  parts: [
    place(goldLump(), `${H} translate(36 -106) scale(1.2)`),
    place(hans({ mood: 'happy', tilt: -5, arms: H_ARMS.carry, legs: H_LEGS.walk, toes: [-1, 1] }), H),
    sparkles([[302, 46, 8], [318, 100, 6], [266, 26, 5.5], [298, 146, 6.5]]),
  ],
});
