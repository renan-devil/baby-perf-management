import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, eldest, place, sparkle, table } from './characters.mjs';

// 3: the eldest son, now a carpenter, says "Little table, be set!" and pop! the little table is
// suddenly covered with a white cloth, roast chicken, bread, apple pie and a big jug of lemonade.
const ground = 'M0 266C90 263 200 268 300 265C340 264 370 266 400 265';
const TX = 'translate(268 266) scale(1.55)';

export default compose({
  title: 'Little table, be set!',
  seed: 403,
  washes: [{ c: PAL.green, o: 0.35, d: 'M0 262C90 259 200 264 300 261C340 260 370 262 400 261L400 300L0 300Z' }],
  lines: [ground],
  fine: [
    hatch(10, 284, 390, 286, 13, 8, 165, 4),
    tufts([[16, 266], [176, 266], [384, 265]], 9, 5),
    // pop! a burst of magic round the feast
    // (only the rays above the table)
    rays(268, 150, 112, 128, 18, 7, 8)
      .split('M')
      .filter((seg) => seg && Number(seg.split(/[ L]/)[1]) < 120)
      .map((seg) => `M${seg}`)
      .join(''),
    sparkle(160, 76, 8),
    sparkle(372, 64, 7),
    sparkle(214, 44, 6),
    'M150 128q-8 -6 -6 -14M146 148q-10 0 -14 -8',
  ],
  parts: [
    place(
      eldest({
        mood: 'shout',
        look: 1.5,
        arms: [
          [[-18, -106, 10], [-32, -122, 9], [-40, -142, 9]],
          [[18, -106, 10], [36, -114, 9], [54, -124, 9]],
        ],
      }),
      'translate(84 266) scale(1.22)',
    ),
    place(table({ laid: true }), TX),
  ],
});
