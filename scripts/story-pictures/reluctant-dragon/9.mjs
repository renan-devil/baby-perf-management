import { PAL, hatch, tufts } from '../lib.mjs';
import { G_ARMS, burst, compose, dragon, horse, person, place } from './characters.mjs';

// The Reluctant Dragon, 9: after the gentlest little tap of the spear, the dragon flops over on his
// back with his paws in the air, smiling ("I give up!"), while Saint George raises his spear and the
// whole village cheers from the hill behind.
const G = 272;
const DT = `translate(146 ${G}) scale(0.66)`;
const HT = `translate(322 ${G}) scale(-0.72 0.72)`;
const ground = `M0 ${G - 2}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
// the hill behind, with the cheering crowd on it
const hill = 'M0 168C40 150 90 146 140 156C152 158 162 162 170 166';
const up = [
  [[-11, -57, 7], [-22, -66, 6.5], [-27, -82, 6]],
  [[11, -57, 7], [22, -66, 6.5], [27, -82, 6]],
];
const crowd = [
  [26, 162, 'rose', 'fair', true],
  [58, 154, 'sky', 'dark', false],
  [92, 152, 'green', 'brown', false],
  [126, 156, 'red', 'red', true],
];
const cheer = burst(20, 120, 8, 14, -160, -110, 2) + burst(132, 114, 8, 14, -70, -20, 2) + burst(75, 106, 8, 14, -110, -70, 2);
// "I give up!": little wobble marks round his paws
const wobble = 'M206 180q5 -4 1 -9M212 194q5 -3 2 -8M96 182q-5 -4 -1 -9';

export default compose({
  title: 'The dragon lies on his back with his paws in the air, smiling, while Saint George raises his spear and the crowd cheers',
  seed: 5109,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.green, o: 0.22, d: `${hill}C150 176 120 180 80 178C50 177 20 182 0 180Z` },
  ],
  lines: [ground, hill],
  fine: [cheer, wobble, tufts([[262, G - 1], [396, G - 1], [230, G]], 9, 14), hatch(10, 290, 390, 288, 12, 6, 165, 14)],
  parts: [
    ...crowd.map(([x, y, tunic, hair, bun]) => place(person({ mood: 'shout', tunic, hair, bun, skirt: bun, arms: up }), `translate(${x} ${y}) scale(0.42)`)),
    place(dragon({ pose: 'back', mood: 'laugh' }), DT),
    place(horse({ pose: 'stand', head: 'up', rider: true, riderArms: G_ARMS.raise, mood: 'happy', look: [1, 0], spearA: -90, spearUp: 100 }), HT),
  ],
});
