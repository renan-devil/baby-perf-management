import { PAL, hatch } from '../lib.mjs';
import { baby, bigPeach, compose, oldMan, oldWoman, place } from './characters.mjs';

// Momotaro, 2: CRACK! The giant peach splits in two and out jumps a baby boy, arms up; the old woman
// and the old man look on, amazed.
// burst marks above and around the baby only (not over the peach)
const burst = [200, 225, 250, 272, 292, 312, 335]
  .map((deg, i) => {
    const a = (deg * Math.PI) / 180;
    const r1 = 58 + (i % 2) * 6;
    const r2 = r1 + 14;
    return `M${(200 + Math.cos(a) * r1).toFixed(1)} ${(130 + Math.sin(a) * r1).toFixed(1)}L${(200 + Math.cos(a) * r2).toFixed(1)} ${(130 + Math.sin(a) * r2).toFixed(1)}`;
  })
  .join('');
const floor = 'M0 266C100 263 200 268 300 264C340 263 370 265 400 264';

export default compose({
  title: 'Out jumps a baby boy',
  seed: 52,
  washes: [{ c: PAL.ochre, o: 0.35, d: 'M0 262C100 259 200 264 300 260C340 259 370 261 400 260L400 296C300 300 100 298 0 296Z' }],
  lines: [floor],
  fine: [
    burst,
    hatch(14, 282, 386, 284, 12, 8, 172, 5),
  ],
  parts: [
    place(bigPeach(46), 'translate(200 266)'),
    place(baby({ mood: 'laugh' }), 'translate(200 140) scale(1.2)'),
    place(
      oldWoman({
        mood: 'wow',
        look: 1,
        arms: [
          [[-18, -92, 11], [-24, -100, 10], [-24, -112, 10], [-20, -118, 10]],
          [[18, -92, 11], [30, -100, 10], [40, -110, 10], [46, -120, 10]],
        ],
      }),
      'translate(74 266) scale(1.22)',
    ),
    place(
      oldMan({
        mood: 'wow',
        look: -1,
        arms: [
          [[-19, -98, 11], [-32, -106, 10], [-42, -116, 10], [-46, -126, 10]],
          [[19, -98, 11], [28, -106, 10], [30, -118, 10], [26, -126, 10]],
        ],
      }),
      'translate(330 266) scale(1.18)',
    ),
  ],
});
