import { PAL, rays, tufts } from '../lib.mjs';
import { at, compose, dot, jeremy, leafBoat, oval, place } from './characters.mjs';

// The Tale of Mr. Jeremy Fisher, 3: a big water beetle comes up from under the lily leaf and tweaks
// the toe of Mr. Jeremy's galosh. Tweak! Mr. Jeremy jumps up in the air with his eyes popping.

const WATER = 178;
const water = `M0 ${WATER}C90 ${WATER - 3} 180 ${WATER + 2} 260 ${WATER}C320 ${WATER - 2} 370 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const shore = `M0 ${WATER}C30 ${WATER - 2} 50 ${WATER - 1} 70 ${WATER}M300 ${WATER}C340 ${WATER - 2} 370 ${WATER + 1} 400 ${WATER}`;

const BOAT = 'translate(128 218)';
// Mr. Jeremy is up in the air above his leaf, arms flung up, knees pulled up
const J = 'translate(170 168) rotate(-4) scale(1.85)';
const toe = at(40, -6, J);

// The water beetle, drawn here pointing up (head at the top), centre at (0, 0): a shiny dark oval
// shell split down the middle, a small head with feelers, and six legs; the front one reaches up.
const shell = oval(0, 6, 15, 21);
const head = oval(0, -17, 8, 6);
const split = 'M0 -12L0 26';
const legs =
  'M-13 -4C-22 -8 -26 -14 -28 -22M13 -4C20 -12 22 -22 20 -34' + // front legs, the right one reaching up
  'M-14 6C-24 6 -30 10 -34 16M14 6C24 6 30 10 34 16' +
  'M-12 18C-20 24 -24 30 -24 38M12 18C20 24 24 30 24 38';
const feelers = 'M-4 -22C-8 -30 -12 -32 -16 -32M4 -22C6 -30 10 -34 14 -34';
const BR = 'rotate(14) scale(-1.3 1.3)';
const reach = at(20, -34, BR);
const B = `translate(${toe[0] + 4 - reach[0]} ${toe[1] + 8 - reach[1]}) ${BR}`;
const beetle = {
  lines: [shell, head, legs],
  fine: [split, feelers, 'M20 -34l-3 -3M20 -34l2 -4'],
  washes: [
    { c: PAL.slate, o: 0.95, d: shell + head },
    { c: PAL.ink, o: 0.45, d: shell },
  ],
  fills: [],
  glints: [oval(-6, 0, 2.2, 7), dot(-3, -18, 1.3), dot(3, -18, 1.3)],
};

// "Tweak!": a little star burst between the beetle's reaching leg and the galosh
const [sx, sy] = [toe[0] + 10, toe[1] - 2];
const burst = rays(sx, sy, 5, 14, 8, 3);
// surprise marks above Mr. Jeremy's head, and jump lines under him
const surprise = 'M150 36l-4 -14M178 30l0 -15M206 36l4 -14';
const jumpLines = 'M120 176l0 9M146 180l0 9M206 180l0 9M232 176l0 9';
// bubbles rising from where the beetle came up
const bubbles = dot(338, 240, 2.6) + dot(344, 228, 2) + dot(339, 217, 1.5);
const ripples = 'M262 214c14 -4 34 -4 48 0M266 222c10 3 26 3 36 0M60 236c12 -3 26 -3 38 0M330 270c12 -3 26 -3 38 0M90 280c10 -3 22 -3 32 0';

export default compose({
  title: 'A water beetle tweaks Mr. Jeremy’s toe',
  seed: 529,
  washes: [],
  after: [{ c: PAL.sky, o: 0.55, d: water }],
  lines: [shore],
  fine: [burst, surprise, jumpLines, bubbles, ripples, tufts([[40, 178], [350, 178]], 8, 2)],
  parts: [
    place(leafBoat(196), BOAT),
    place(beetle, B),
    place(jeremy({ pose: 'jump', mood: 'wow', look: [1.4, 1.4] }), J),
  ],
});
