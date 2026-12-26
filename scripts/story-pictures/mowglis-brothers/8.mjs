import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, firePot, leaves, mowgli, nightSky, place } from './characters.mjs';

// Mowgli's Brothers, 8: Mowgli runs back through the night jungle carrying the little clay pot of
// glowing coals, blowing gently on them to keep them alive. Fff, fff.
const G = 266;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M20 30C40 4 150 -2 210 12C246 22 250 64 220 80C180 100 90 98 50 86C14 74 4 50 20 30Z';

// running to the right: the back leg kicked up behind, the front leg reaching forward
const legs = [
  [[-7, -28, 10], [-18, -16, 9], [-30, -14, 8]],
  [[7, -28, 10], [16, -14, 9], [18, -2, 8]],
];
// one arm swings back as he runs, the other holds the pot out in front of him
const arms = [
  [[-12, -58, 8], [-24, -50, 7], [-34, -40, 6.5]],
  [[12, -58, 8], [24, -54, 7], [33, -44, 6.5]],
];
const MT = `translate(176 ${G - 4}) rotate(6) scale(1.45)`;
// speed marks behind him, and his breath on the coals
const speed = 'M96 150l-30 -2M100 170l-38 0M98 190l-28 2';
const blow = 'M9 -71q6 0 10 3M9 -67q5 2 8 6';

export default compose({
  title: 'Mowgli runs home with the Red Flower',
  seed: 48,
  washes: [{ c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [speed, tufts([[40, G], [130, G + 1], [300, G], [384, G - 1]], 9, 9), hatch(20, 284, 380, 284, 12, 6, 160, 5)],
  parts: [
    nightSky(sky, [64, 46], 18, [[120, 30, 3], [180, 60, 3], [150, 76, 3]]),
    place(leaves([-150, -110, -70, -30], 40), 'translate(226 -14) rotate(180)'),
    place(leaves([-170, -140, -110, -80, -50], 46), `translate(370 ${G})`),
    place(leaves([100, 130, 160, 190], 40), 'translate(404 20)'),
    place(leaves([110, 140, 170], 36), 'translate(330 -6)'),
    place(leaves([-170, -130, -100, -10], 36), `translate(30 ${G})`),
    place(leaves([-20, 10, 40], 38), 'translate(-4 150)'),
    place(mowgli({ legs, arms, mood: 'wow', lookY: 1.2, look: 0.6 }), MT),
    place(firePot({ glow: true }), `${MT} translate(44 -30) scale(0.9)`),
    place({ fine: [blow] }, MT),
  ],
});
