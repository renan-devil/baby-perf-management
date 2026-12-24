import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { boat, compose, dot, oval, place, ratHead, ripples } from './characters.mjs';

// The River Bank, 4: across the river, in a dark hole in the far bank, something twinkles like a
// little star (his bright eye), and then a small brown face appears, with neat whiskers, little ears and bright,
// twinkling eyes: the Water Rat! His little blue boat is tied up by his front door.
const HT = 'translate(214 266) scale(1.75)';

// the far bank: a steep wall of earth with grass on top, and the Rat's round front door in it
const bankTop = 'M0 66C80 60 160 68 240 62C300 58 350 64 400 60';
const bankFoot = 'M0 172C90 168 180 176 260 170C320 166 360 172 400 168';
const bankFill = 'M0 66C80 60 160 68 240 62C300 58 350 64 400 60L400 168C360 172 320 166 260 170C180 176 90 168 0 172Z';
const hole = oval(214, 126, 54, 48);
// the Rat's head and ears as one outline, left out of the dark of the hole so his fur stays bright
const ratShape = transformPath(
  'M-14 -80L-14 -87C-17 -87 -20 -89 -21 -91C-24 -102 -13 -105 -9 -95C-6 -97 -3 -98 0 -98C3 -98 6 -97 9 -95C13 -105 24 -102 21 -91C20 -89 17 -87 14 -87L14 -80C13 -72 6 -64 2 -61C1 -60 -1 -60 -2 -61C-6 -64 -13 -72 -14 -80Z',
  HT,
);
const roots = 'M60 80c4 8 2 16 8 22M120 72c-2 10 4 16 2 26M320 76c4 8 0 16 6 22M370 72c-4 8 0 14 -2 22';
const earth = 'M30 120l10 2M90 140l12 -2M300 130l10 2M350 112l12 0M150 96l8 2';
// his two front paws resting on the doorstep
const paws = dot(194, 168, 5) + dot(234, 168, 5);
// the boat, tied to a post by the door
const BT = 'translate(82 190) scale(0.78)';
const post = 'M150 186L150 150M156 186L156 150';
const rope = 'M150 160C130 170 120 174 110 172';
// the near bank, where the Mole sits watching (just out of the picture)
const nearBank = 'M0 270C100 264 250 272 400 266';

export default compose({
  title: 'The Water Rat peeps out of his hole',
  seed: 9304,
  washes: [
    { c: PAL.terracotta, o: 0.5, d: bankFill },
    { c: PAL.ochre, o: 0.35, d: bankFill },
    { c: PAL.green, o: 0.7, d: 'M0 66C80 60 160 68 240 62C300 58 350 64 400 60L400 78C300 84 120 80 0 82Z' },
    { c: PAL.ink, o: 0.85, d: hole + ratShape + paws, rule: 'evenodd' },
    { c: PAL.slate, o: 0.6, d: hole + ratShape + paws, rule: 'evenodd' },
    { c: PAL.sky, o: 0.6, d: 'M0 172C90 168 180 176 260 170C320 166 360 172 400 168L400 270C250 272 100 264 0 270Z' },
    { c: PAL.green, o: 0.5, d: `${nearBank}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.6, d: 'M148 186L148 150L158 150L158 186Z' },
    { c: PAL.rose, o: 0.6, d: paws },
  ],
  lines: [bankTop, bankFoot, hole, nearBank, post],
  fine: [
    roots,
    earth,
    paws,
    rope,
    ripples([
      [20, 208, 30],
      [180, 214, 26],
      [300, 200, 30],
      [250, 240, 24],
      [60, 246, 30],
      [356, 236, 24],
    ]),
    'M200 184c8 -3 22 -3 30 0',
    tufts(
      [
        [30, 268],
        [120, 272],
        [220, 270],
        [330, 270],
        [380, 266],
      ],
      12,
      15,
    ),
    tufts([[40, 66], [140, 66], [290, 62], [380, 62]], 8, 16),
    hatch(20, 290, 380, 292, 8, 6, 168, 41),
  ],
  parts: [place(ratHead({ mood: 'happy', look: 0 }), HT), place(boat(), BT)],
});
