import { PAL, hatch, tufts } from '../lib.mjs';
import { L_ARMS, apple, compose, jug, lad, loaf, pie, place, sausages, tablecloth } from './characters.mjs';

// The Lad who went to the North Wind, 2: "Cloth, spread yourself!" The magic tablecloth lies on the
// grass, covered with bread, a pie, a jug and sausages, and the Lad throws up his hands in wonder.
const C = 'translate(148 166)';
const L = 'translate(326 250) scale(1.35)';

/** A little four-pointed twinkle at (x, y) of size s. */
const twinkle = (x, y, s) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}M${x - s * 0.5} ${y - s * 0.5}l${s} ${s}M${x + s * 0.5} ${y - s * 0.5}l${-s} ${s}`;

export default compose({
  title: 'The magic tablecloth spreads itself with food',
  seed: 72,
  washes: [
    // the meadow, with a hole where the white cloth lies on it
    { c: PAL.green, o: 0.4, rule: 'evenodd', d: 'M0 150C80 142 160 146 240 150C300 153 350 146 400 148L400 300L0 300ZM56 166L240 166L260 236L36 236Z' },
  ],
  lines: ['M0 150C30 147 50 146 60 146M232 150C258 152 274 152 288 151M368 148C380 147 392 148 400 148'],
  fine: [
    twinkle(26, 176, 7),
    twinkle(56, 120, 5),
    twinkle(266, 180, 6),
    twinkle(140, 118, 8),
    twinkle(224, 104, 5),
    twinkle(92, 86, 4),
    twinkle(186, 74, 4),
    'M40 158l-8 -4M256 162l9 -6M106 146l-4 -9M190 144l4 -9',
    hatch(20, 266, 180, 272, 12, 6, 160, 3),
    hatch(230, 276, 390, 268, 10, 6, 160, 4),
    tufts([[20, 240], [290, 256], [390, 244], [36, 280], [200, 284], [120, 150]], 9, 5),
  ],
  parts: [
    place(tablecloth(92, 70), C),
    place(loaf(), 'translate(96 200) scale(1.35)'),
    place(pie(), 'translate(154 192) scale(1.35)'),
    place(jug(), 'translate(212 206) scale(1.3)'),
    place(sausages(), 'translate(86 224) scale(1.5)'),
    place(apple(), 'translate(162 226) scale(1.3)'),
    place(apple(), 'translate(180 222) scale(1.15)'),
    place(lad({ mood: 'wow', arms: L_ARMS.hands }), L),
  ],
});
