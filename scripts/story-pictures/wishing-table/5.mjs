import { PAL, hatch, tufts } from '../lib.mjs';
import { DONKEY_MOUTH, at, coin, compose, donkey, place, second, sparkle } from './characters.mjs';

// 5: the second son, now a miller, spreads a cloth and cries "Bricklebrit!", and clink, clink, clink!
// gold coins tumble out of the grey donkey's mouth onto the cloth, like rain.
const ground = 'M0 266C90 263 200 268 300 265C340 264 370 266 400 265';
const DT = 'translate(120 266) scale(1.2)';
const [mx, my] = at(...DONKEY_MOUTH, DT);
const cloth = `M${mx - 44} 262L${mx + 34} 258L${mx + 48} 280L${mx - 36} 286Z`;
const rain = [
  [0, 10], [-8, 30], [8, 44], [-4, 62], [10, 76], [-12, 84],
];
const heap = [
  [-14, 268], [0, 270], [14, 268], [-6, 262], [8, 262], [1, 255], [-24, 274], [24, 273],
];

export default compose({
  title: 'Bricklebrit!',
  seed: 405,
  washes: [
    { c: PAL.green, o: 0.35, d: 'M0 262C90 259 200 264 300 261C340 260 370 262 400 261L400 300L0 300Z' },
  ],
  whites: cloth,
  lines: [ground, cloth],
  fine: [
    hatch(10, 290, 390, 292, 13, 8, 165, 4),
    tufts([[16, 266], [390, 265]], 9, 5),
    sparkle(mx - 26, my + 34, 6),
    sparkle(mx + 28, my + 20, 7),
    sparkle(mx + 32, my + 70, 5),
    // clink! clink!
    'M196 188l-7 -4M196 200l-9 0M262 204l7 -3M262 216l9 0',
  ],
  parts: [
    place(donkey({ mood: 'coins' }), DT),
    ...rain.map(([dx, dy]) => place(coin(6.5), `translate(${mx + dx} ${my + dy}) rotate(${dx * 4})`)),
    ...heap.map(([dx, y]) => place(coin(6.5), `translate(${mx + dx} ${y})`)),
    place(
      second({
        mood: 'shout',
        look: -1.5,
        arms: [
          [[-18, -106, 10], [-34, -116, 9], [-50, -128, 9]],
          [[18, -106, 10], [30, -122, 9], [38, -142, 9]],
        ],
      }),
      'translate(340 266) scale(1.2)',
    ),
  ],
});
