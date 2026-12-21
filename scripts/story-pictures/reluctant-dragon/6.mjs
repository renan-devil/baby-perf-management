import { PAL, hatch, tufts } from '../lib.mjs';
import { G_ARMS, at, burst, compose, cottage, horse, person, place } from './characters.mjs';

// The Reluctant Dragon, 6: Saint George rides into the village on his tall white horse, in shining
// armour, with his long spear and its little red pennant, and the villagers cheer. Hooray!
const G = 274;
const HT = `translate(132 ${G}) scale(0.84)`;
const ground = `M0 ${G - 3}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
const up = [
  [[-11, -57, 7], [-22, -66, 6.5], [-27, -82, 6]],
  [[11, -57, 7], [22, -66, 6.5], [27, -82, 6]],
];
const V1 = `translate(264 ${G}) scale(0.82)`;
const V2 = `translate(240 ${G}) scale(0.64)`;
// cheering marks round the villagers' raised hands
const [bx, by] = at(-27, -82, V2);
const [cx, cy] = at(27, -82, V1);
const cheer = burst(bx, by, 7, 13, -170, -110, 3) + burst(cx, cy, 8, 15, -70, -10, 3);

export default compose({
  title: 'Saint George rides into the village on his tall white horse, in shining armour, and the villagers cheer',
  seed: 5106,
  washes: [{ c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` }],
  lines: [ground],
  fine: [cheer, tufts([[14, G - 3], [240, G - 1], [396, G - 1]], 9, 2), hatch(10, 290, 390, 290, 12, 6, 165, 11)],
  parts: [
    place(cottage(), `translate(344 ${G}) scale(0.9)`),
    place(horse({ pose: 'walk', head: 'down', rider: true, riderArms: G_ARMS.ride, mood: 'happy', look: [1.2, 0], spearA: -84, spearUp: 124 }), HT),
    place(person({ mood: 'shout', tunic: 'rose', hair: 'fair', bun: true, skirt: true, arms: up, look: [-1.2, 0] }), V1),
    place(person({ mood: 'shout', tunic: 'sky', hair: 'dark', arms: up, look: [-1.2, 0] }), V2),
  ],
});
