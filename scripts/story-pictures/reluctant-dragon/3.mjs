import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { B_ARMS, compose, dragon, dragonHeadAt, oval, person, place, purr } from './characters.mjs';

// The Reluctant Dragon, 3: on a warm, sunny morning the huge dragon lies stretched out on the grass,
// chin on his paws, purring like a giant cat. He opens one eye as the Boy waves hello.
const G = 256;
const DS = 0.82;
const DT = `translate(176 ${G}) scale(${DS})`;
const BT = `translate(352 ${G + 2}) scale(1.05)`;
const ground = `M0 ${G - 2}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
const sun = oval(60, 54, 22, 22);
const [px, py] = dragonHeadAt(20, -34, 'doze').map((v, i) => (i ? G + v * DS : 176 + v * DS));
const flowers = [[40, 280], [150, 288], [300, 284], [386, 272]].map(([x, y]) => oval(x, y, 3, 3)).join('');

export default compose({
  title: 'The Boy says hello to the huge dragon, who lies purring on the warm grass with one eye open',
  seed: 5103,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.9, d: sun },
    { c: PAL.ochre, o: 0.14, d: oval(60, 54, 70, 60) },
    { c: PAL.rose, o: 0.8, d: flowers },
  ],
  lines: [ground, sun],
  fine: [rays(60, 54, 30, 46, 12, 9), purr(px - 6, py - 6), flowers, tufts([[20, G - 2], [262, G - 1], [396, G - 1], [120, G]], 9, 3), hatch(10, 286, 390, 284, 12, 6, 165, 8)],
  parts: [
    place(dragon({ pose: 'doze', mood: 'wink', look: [2.4, 0.6] }), DT),
    place(person({ mood: 'happy', arms: B_ARMS.wave, look: [-1.4, 0], tilt: -6 }), BT),
  ],
});
