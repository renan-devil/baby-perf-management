import { PAL, hatch, zed } from '../lib.mjs';
import { compose, dot, goldenBird, place, prince, sparkle } from './characters.mjs';

// The Golden Bird, 5: in a castle room, the prince lifts the golden bird out of its plain wooden cage
// towards the fine golden cage beside it, while a soldier sleeps on his stool. Snore... snore...
const floor = 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260';
// a few big stones of the castle wall and an arched window with the night outside
const stone = (x, y, w, h) => `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`;
const stones = [stone(300, 70, 46, 24), stone(330, 98, 44, 22), stone(26, 80, 44, 22)].join('');
const windowArch = 'M170 110L170 54C170 30 214 30 214 54L214 110Z';
const bars = 'M192 34L192 110M170 74L214 74';

// the plain wooden cage (on the floor, left of the prince), its little door open
const WC = 'translate(150 262)';
const wooden = 'M-30 0L30 0L30 -60L-30 -60Z';
const woodenBars = 'M-15 0L-15 -60M0 0L0 -60M15 0L15 -60M-30 -6L30 -6M-30 -54L30 -54';
const door = 'M30 -46L48 -40L48 -12L30 -16';
// the fine golden cage (on the floor, right of the prince)
const GC = 'translate(296 262)';
const goldBase = 'M-36 0L36 0L34 -10L-34 -10Z';
const dome = 'M-30 -10L-30 -62C-30 -96 30 -96 30 -62L30 -10';
const goldBars = [-15, 0, 15].map((x) => `M${x} -10L${x} -64Q${x * 0.6} -88 0 -90`).join('') + 'M-30 -40L30 -40';
const ring = 'M0 -91C-6 -91 -7 -102 0 -102C7 -102 6 -91 0 -91Z';
// the soldier's spear, leaning on the wall beside him
const spear = 'M92 262L108 104M102 112L109 88L116 112Z';

export default compose({
  title: 'In a castle room, the prince lifts the golden bird towards the golden cage',
  seed: 4105,
  washes: [
    { c: PAL.grey, o: 0.18, d: stones },
    { c: PAL.grey, o: 0.28, d: 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260L392 282C300 286 100 286 10 282Z' },
    { c: PAL.slate, o: 0.55, d: windowArch },
    { c: PAL.sky, o: 0.3, d: windowArch },
    { c: PAL.terracotta, o: 0.55, d: `${wooden}${door}Z`, t: WC },
    { c: PAL.grey, o: 0.35, d: wooden, t: WC },
    { c: PAL.ochre, o: 0.95, d: goldBase + ring, t: GC },
    { c: PAL.ochre, o: 0.3, d: `${dome}Z`, t: GC },
    { c: PAL.grey, o: 0.7, d: 'M102 112L109 88L116 112Z' },
  ],
  whites: dot(186, 50, 1.6) + dot(204, 90, 1.3),
  lines: [floor, windowArch, spear],
  fine: [stones, bars, sparkle(262, 128, 5), sparkle(350, 180, 5), sparkle(338, 140, 4), hatch(20, 274, 380, 274, 12, 7, 168, 2),  zed(72, 166, 7), zed(80, 146, 9), zed(92, 120, 12)],
  parts: [
    { lines: [wooden, door].map((d) => d), fine: [woodenBars] },
    { lines: [goldBase, dome, ring], fine: [goldBars] },
  ]
    .map((p, i) => place(p, i ? GC : WC))
    .concat([
      place(prince({ guard: true, mood: 'sleep', tilt: 14, legs: [[[-9, -54, 11], [-20, -66, 10.5], [-27, -64, 10], [-31, -50, 8.5]], [[9, -54, 11], [20, -66, 10.5], [27, -64, 10], [31, -50, 8.5]]] }), 'translate(52 310)'),
      place(
        prince({
          mood: 'peep',
          tilt: 6,
          arms: [
            [[-15, -92, 8.5], [-2, -86, 8], [12, -84, 7.5], [26, -88, 7.5]],
            [[15, -92, 8.5], [24, -90, 8], [34, -90, 7.5], [40, -92, 7.5]],
          ],
        }),
        'translate(218 262) scale(1.1)',
      ),
      place(goldenBird({ wings: 'fold', glow: false }), 'translate(264 150) scale(0.62)'),
    ]),
});
