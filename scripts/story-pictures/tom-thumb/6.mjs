import { PAL, hatch, tufts } from '../lib.mjs';
import { at, compose, cook, cookHand, oval, place, robber } from './characters.mjs';

// Tom Thumb, 6: woken by Tom's shouting, the cook comes to the door in her nightcap and nightgown,
// holding up a candle that throws a warm glow; and the two robbers run off into the night as fast as
// their legs will go, looking back in fright.
const COOK = 'translate(104 262) scale(1.05)';
const [cx, cy] = at(...cookHand('up', 1), COOK);
const flame = [cx, cy - 26];

// the house front, with the open doorway lit up behind her
const wall = 'M0 262L0 -4L196 -4L196 262Z';
const doorway = 'M48 262L48 104C48 72 160 72 160 104L160 262Z';
const step = 'M36 262L172 262L176 272L32 272Z';
const glow = oval(flame[0], flame[1], 64, 64);

export default compose({
  title: 'Tom Thumb: the cook and her candle',
  seed: 76,
  washes: [
    { c: PAL.slate, o: 0.5, d: 'M196 0L400 0L400 262L196 262Z' },
    { c: PAL.sky, o: 0.35, d: 'M196 0L400 0L400 262L196 262Z' },
    { c: PAL.slate, o: 0.35, d: 'M0 262L400 262L400 300L0 300Z' },
    { c: PAL.green, o: 0.4, d: 'M196 262L400 262L400 300L196 300Z' },
    { c: PAL.grey, o: 0.55, d: `${wall}${doorway}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.55, d: doorway },
    { c: PAL.ochre, o: 0.5, d: glow },
    { c: PAL.grey, o: 0.6, d: step },
  ],
  whites: oval(340, 46, 16, 16),
  lines: [wall, doorway, step],
  fine: [
    // candle light rays
    'M' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      return `${(flame[0] + Math.cos(a) * 16).toFixed(1)} ${(flame[1] + Math.sin(a) * 16).toFixed(1)}L${(flame[0] + Math.cos(a) * 26).toFixed(1)} ${(flame[1] + Math.sin(a) * 26).toFixed(1)}`;
    }).join('M'),
    // the robbers' dust and speed lines
    'M232 246c-6 -6 -2 -14 6 -12c2 -8 14 -8 14 0c6 -2 10 6 4 10',
    'M300 238c-5 -5 -1 -11 5 -9c2 -6 11 -5 10 1',
    'M226 180l-20 0M230 196l-26 2M290 168l-18 0M296 184l-24 2',
    'M12 60l20 0M150 54l24 0M10 120l14 0M176 140l14 0',
    tufts([[220, 262], [380, 262]], 8, 5),
    hatch(210, 286, 390, 286, 6, 6, 165, 3),
  ],
  glints: oval(340, 46, 16, 16),
  parts: [
    place(cook({ mood: 'wow', look: 1, arms: ['out', 'up'] }), COOK),
    place(robber('grey', { mood: 'wow', look: -1, arms: ['swingB', 'swingF'], legs: ['runB', 'runF'], lean: 14 }), 'translate(270 250) scale(0.66)'),
    place(robber('red', { mood: 'wow', look: -1, arms: ['swingF', 'swingB'], legs: ['runB', 'runF'], lean: 14 }), 'translate(346 244) scale(0.62)'),
  ],
});
