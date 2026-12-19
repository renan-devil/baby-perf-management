import { PAL, hatch } from '../lib.mjs';
import { broom, compose, limb, oval, place, tittlemouse } from './characters.mjs';

// The Tale of Mrs. Tittlemouse, 1 (cover): the tiny wood mouse, in her white apron and cap, sweeps
// her tidy sandy passage under the hedge, swish, swish, swish.
const MOUSE = 'translate(150 254) scale(1.85)';

// The passage: an earthy bank all round, with a wide rounded tunnel cut through it, a sandy floor,
// and roots of the hedge hanging down from the roof.
const bank = 'M0 0L400 0L400 300L0 300ZM18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300Z';
const arch = 'M18 300L18 140C18 60 100 26 200 26C300 26 382 60 382 140L382 300';
const floor = 'M18 246C120 240 280 240 382 246L382 300L18 300Z';
const roots = [
  limb([[236, 26, 8], [232, 44, 6], [238, 60, 4], [232, 76, 2]]),
  limb([[234, 46, 3.5], [246, 56, 2.5], [248, 66, 1.5]]),
  limb([[318, 36, 7], [322, 52, 5], [316, 66, 3.5], [320, 78, 2]]),
  limb([[70, 52, 6], [74, 66, 4], [70, 78, 2]]),
];
// little puffs of dust where the broom swishes, and swish marks
const dust = `${oval(314, 246, 8, 5)}${oval(328, 238, 6, 4)}${oval(338, 248, 5, 3.5)}`;
const swish = 'M318 226q14 -8 26 -4M326 236q16 -8 30 -2M326 216q10 -6 20 -4';

export default compose({
  title: 'The Tale of Mrs. Tittlemouse',
  seed: 211,
  washes: [
    { c: PAL.terracotta, o: 0.45, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: floor },
    { c: PAL.grey, o: 0.45, d: dust },
    { c: PAL.terracotta, o: 0.7, d: roots.map((d) => `${d}Z`).join('') },
  ],
  lines: [arch, ...roots],
  fine: [
    'M18 246C120 240 280 240 382 246',
    dust,
    swish,
    hatch(30, 272, 120, 290, 6, 6, 10, 3),
    hatch(250, 270, 370, 288, 6, 6, 170, 5),
  ],
  parts: [place(broom(), MOUSE), place(tittlemouse({ arms: 'sweep', mood: 'busy' }), MOUSE)],
});
