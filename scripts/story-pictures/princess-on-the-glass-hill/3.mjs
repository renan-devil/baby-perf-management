import { PAL } from '../lib.mjs';
import { L_ARMS, L_LEGS, compose, dot, lad, place, shake } from './characters.mjs';

// The Princess on the Glass Hill, 3: inside the shaking barn at midnight. Rumble, rumble! Espen sits
// in the hay and holds on tight to a post, while dust falls from the roof. If it gets no worse than
// that, he can stand it.
const ET = 'translate(166 298) scale(1.36)';
// the roof beam across the top, the rafters, and the post Espen holds on to
const beam = 'M-10 46L410 40L410 60L-10 66Z';
const rafters = 'M40 0L60 46M150 0L140 44M290 0L300 42M380 0L370 41';
const post = 'M200 62L202 300M218 61L219 300';
const postFill = 'M200 62L218 61L219 300L202 300Z';
// the hay: a soft heap filling the bottom of the barn
const hay = 'M-10 262C40 238 90 242 130 246C170 230 250 236 290 248C330 236 380 240 410 256L410 310L-10 310Z';
const straws =
  'M30 256l-6 -10M44 252l4 -12M70 248l-2 -11M96 250l6 -9M260 246l-4 -11M300 248l5 -10M330 244l-2 -11M360 246l6 -10M388 252l-3 -10M120 270l8 -6M240 274l-8 -6M340 270l8 -5';
// the dust falling from the beam: little dots and short streaks
const dust = [
  [70, 80, 2.2], [76, 98, 1.6], [66, 118, 2], [80, 140, 1.5], [130, 84, 1.8], [140, 106, 2.2], [126, 130, 1.6],
  [250, 80, 2], [244, 102, 1.6], [256, 124, 2.2], [330, 84, 1.9], [338, 108, 1.6], [326, 132, 2.1], [344, 156, 1.5],
  [190, 74, 1.6], [186, 92, 1.3],
].map(([x, y, r]) => dot(x, y, r)).join('');
const dustLines = 'M100 74l0 10M100 92l0 6M290 72l0 10M290 90l0 6M234 76l0 8M160 76l0 9M370 72l0 9';
// the planks of the back wall, faint
const wall = 'M30 70L28 240M110 68L112 236M300 66L298 238M372 64L374 246';

export default compose({
  title: 'Espen holds on tight',
  seed: 9103,
  washes: [
    { c: PAL.terracotta, o: 0.5, d: beam },
    { c: PAL.ink, o: 0.12, d: beam },
    { c: PAL.terracotta, o: 0.55, d: postFill },
    { c: PAL.ochre, o: 0.75, d: hay },
    { c: PAL.slate, o: 0.6, d: dust },
  ],
  lines: [beam, post],
  fine: [wall, rafters, straws, 'M206 120l6 4M207 180l7 3M206 240l6 3', dustLines],
  parts: [
    place(lad({ mood: 'brave', arms: L_ARMS.hold, legs: L_LEGS.sit, look: [1, 0] }), ET),
    { lines: [shake(232, 150, 1, 34), shake(188, 34, -1, 22), shake(395, 30, 1, 22)] },
    { fine: [dust] },
  ],
});
