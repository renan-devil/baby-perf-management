import { PAL, rng, tufts } from '../lib.mjs';
import { compose, hare, place } from '../hare-and-frogs/characters.mjs';
import { dog } from '../mitten/characters.mjs';

// The Hare with Many Friends, 2: the little hare hides at the bottom of a deep hole under the hedge,
// eyes wide, while far away along the top of the ground the dogs run straight past.
const ground = 'M0 150C80 146 160 148 240 147C300 146 360 148 400 150';
// the earth under the ground, cut open to show her burrow
const earth = 'M0 150C80 146 160 148 240 147C300 146 360 148 400 150L400 300L0 300Z';
const burrow = 'M118 150C116 176 126 200 150 216C176 234 200 252 238 254C272 256 290 240 288 220C286 198 262 188 236 190C214 192 196 188 180 176C164 164 156 154 152 150';
const burrowFill = `${burrow}Z`;
// the hedge: a row of round leafy bumps standing on the ground
const r = rng(5);
// the outline is a chain of round bumps running up one side, over the top and down the other
const bumps = [[40, 150], [44, 124], [66, 104], [98, 92], [132, 86], [166, 88], [198, 94], [228, 108], [248, 128], [254, 150]];
let hedge = `M${bumps[0][0]} ${bumps[0][1]}`;
for (let i = 1; i < bumps.length; i++) {
  const [x0, y0] = bumps[i - 1];
  const [x1, y1] = bumps[i];
  const mx = (x0 + x1) / 2 + (y0 + y1 - 2 * 120) * 0.12 * (x1 < 150 ? 1 : -1) * 0;
  const my = (y0 + y1) / 2 - 14 - r() * 4;
  hedge += `Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1} ${y1}`;
}
const hedgeWash = 'M38 150C38 110 80 80 140 78C200 80 250 110 254 150Z';
const leaves = 'M70 130l6 -4M100 112l5 3M136 126l6 -3M170 104l4 4M204 132l6 -2M220 116l4 4M120 98l5 -3M84 138l4 3';
const speed = 'M262 126l16 0M266 136l12 0M318 130l10 0';

export default compose({
  title: 'Safe in the hole under the hedge',
  seed: 63,
  washes: [
    { c: PAL.ochre, o: 0.35, d: earth },
    { c: PAL.terracotta, o: 0.28, d: burrowFill },
    { c: PAL.green, o: 0.6, d: hedgeWash },
  ],
  lines: [ground, burrow, hedge],
  fine: [leaves, speed, tufts([[16, 150], [270, 149], [360, 150]], 9, 4)],
  parts: [
    place(hare({ mood: 'surprised', look: [1.4, -1.4] }), 'translate(214 252) scale(1.0)'),
    place(dog({ run: true }), 'translate(284 148) scale(1.3)'),
    place(dog({ run: true }), 'translate(346 147) scale(1.2)'),
  ],
});
