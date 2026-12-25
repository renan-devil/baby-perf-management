import { PAL, hatch, tufts } from '../lib.mjs';
import { O_HAND, at, berryBasket, compose, elisa, oldWoman, place, tree } from './characters.mjs';

// The Wild Swans, 3: deep in the forest, Elisa meets a kind old woman with a basket of berries.
// The old woman looks at her and points the way: down the path, to the river.
const OW = 'translate(232 268) scale(1.18)';
const [hx, hy] = at(O_HAND[0], O_HAND[1], OW);
const finger = `M${hx + 3} ${hy - 2}l8 -3`;
const ground = 'M0 268C80 262 160 270 240 266C300 263 350 268 400 264';
// the path winding away to the right, and the river shining between the trees
const pathD = 'M300 300C300 286 330 276 360 270C376 266 392 262 400 261L400 272C380 278 350 286 344 300Z';
const river = 'M276 238C310 235 360 234 400 232L400 242C360 244 310 245 278 246C274 243 274 240 276 238Z';

export default compose({
  title: 'The kind old woman shows Elisa the way',
  seed: 7103,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 0L400 0L400 268L0 268Z' },
    { c: PAL.green, o: 0.5, d: 'M0 266C80 260 160 268 240 264C300 261 350 266 400 262L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.45, d: pathD },
    { c: PAL.sky, o: 0.9, d: river },
  ],
  lines: [ground],
  fine: [finger, 'M290 240q10 -2 20 0M352 237q8 -1 16 0', hatch(12, 284, 280, 286, 8, 6, 170, 7), tufts([[30, 268], [180, 270], [300, 266], [384, 262]], 10, 5)],
  parts: [
    place(tree({ r: 46, h: 120, seed: 2 }), 'translate(36 268)'),
    place(tree({ r: 36, h: 100, seed: 4, o: 0.5 }), 'translate(300 238) scale(0.7)'),
    place(tree({ r: 50, h: 140, seed: 5 }), 'translate(392 268)'),
    place(berryBasket(), 'translate(176 270) scale(1.05)'),
    place(elisa({ mood: 'happy', look: 1, arms: [[[-13, -83, 6], [-18, -70, 5.5], [-21, -58, 5.5], [-21, -52, 5.5]], [[13, -83, 6], [18, -72, 5.5], [10, -64, 5.5], [3, -64, 5.5]]] }), 'translate(112 270) scale(1.15)'),
    place(oldWoman({ mood: 'happy', look: -1 }), OW),
  ],
});
