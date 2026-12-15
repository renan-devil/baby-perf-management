import { PAL } from '../lib.mjs';
import { H_ARMS, S_ARMS, S_LEGS, at, compose, ladder, place, shepherdess, star, sweep } from './characters.mjs';

// The Shepherdess and the Chimney-Sweep, 3: inside the dark, sooty chimney, the chimney-sweep climbs
// his ladder and holds the shepherdess's hand to help her up, towards one little star twinkling far
// above in the small bright opening at the top.
const OPEN = [200, 30];
const opening = 'M184 14L216 14L216 40L184 40Z';
// a little light falls down the shaft from the opening, so the middle is less dark than the walls
const beam = 'M184 40L216 40L300 300L100 300Z';
const all = 'M0 0L400 0L400 300L0 300Z';
// soot-black brick walls on either side
const edge = (y) => (84 * Math.max(0, y - 40)) / 260;
const bricks = () => {
  let d = '';
  let row = 0;
  for (let y = 8; y < 300; y += 22, row++) {
    const spans = [
      [0, 184 - edge(y + 22) - 8],
      [216 + edge(y + 22) + 8, 400],
    ];
    for (const [x0, x1] of spans) {
      if (x1 - x0 < 10) continue;
      d += `M${Math.round(x0)} ${y}L${Math.round(x1)} ${y}`;
      for (let x = (row % 2 ? 20 : 0) + 40; x < x1; x += 40) if (x > x0 + 4) d += `M${x} ${y}L${x} ${y + 22}`;
    }
  }
  return d;
};
const SW = 'translate(216 206) scale(1.22)';
// his left arm reaches straight down to her
const DOWN = [[-12, -82, 6.5], [-17, -64, 5.5], [-16, -46, 4.6]];
const hand = at(-16, -46, SW);
const SH_S = 1.12;
const SH = `translate(${hand[0] - 22 * SH_S} ${hand[1] + 108 * SH_S}) scale(${SH_S})`;

export default compose({
  title: 'Up the dark chimney',
  seed: 9403,
  washes: [
    { c: PAL.slate, o: 0.8, d: all + beam + opening, rule: 'evenodd' },
    { c: PAL.ink, o: 0.5, d: all + beam + opening, rule: 'evenodd' },
    { c: PAL.grey, o: 0.6, d: beam },
    { c: PAL.slate, o: 0.25, d: beam },
    { c: PAL.sky, o: 0.35, d: opening },
    { c: PAL.ochre, o: 1, d: star(OPEN[0], OPEN[1] - 3, 8) },
  ],
  lines: [opening],
  fine: [bricks(), star(OPEN[0], OPEN[1] - 3, 8)],
  parts: [ladder(216, 300, 216, 44, 50, 24, [62, 196]), place(shepherdess({ arm: H_ARMS.up, withBase: false, crook: false, mood: 'look' }), SH), place(sweep({ arms: [DOWN, S_ARMS.climb], legs: S_LEGS.climb, carry: false, withBase: false }), SW)],
});
