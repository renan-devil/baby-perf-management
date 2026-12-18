import { PAL, rng, tufts } from '../lib.mjs';
import { transformPath } from '../lib.mjs';
import { at, compose, float, coatHole, jeremy, leafBoat, place } from './characters.mjs';

// The Tale of Mr. Jeremy Fisher, 1 (cover): Mr. Jeremy sits on his big lily leaf in the middle of the
// pond, in his mackintosh and galoshes, holding his rod out over the water while the rain comes down.

// The pond fills the bottom of the picture; its far bank is drawn only where Mr. Jeremy isn't.
const WATER = 172;
const water = `M0 ${WATER}C80 ${WATER - 3} 160 ${WATER + 2} 240 ${WATER}C300 ${WATER - 2} 360 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const shore = `M0 ${WATER}C40 ${WATER - 2} 70 ${WATER - 1} 96 ${WATER}M230 ${WATER}C300 ${WATER - 2} 360 ${WATER + 1} 400 ${WATER}`;

// Mr. Jeremy on his leaf, a little left of the middle. The pond and the leaf are not painted behind
// his mackintosh (coatHole), so it stays ochre.
const J = 'translate(160 236) scale(2)';
const [ax, ay] = at(2, -20, J);
const [bx, by] = at(24, -32, J);
// the rod runs through both hands and on out over the water
const TX = 336;
const tip = [TX, Math.round(by + ((by - ay) * (TX - bx)) / (bx - ax))];
const rod = `M${ax - (bx - ax) * 0.35} ${ay - (by - ay) * 0.35}L${tip[0]} ${tip[1]}`;
const FLOAT = [356, 238];
const line = `M${tip[0]} ${tip[1]}C${tip[0] + 8} ${tip[1] + 50} ${FLOAT[0]} ${FLOAT[1] - 60} ${FLOAT[0]} ${FLOAT[1] - 8}`;

// Rain: short slanted strokes scattered over the sky, keeping clear of Mr. Jeremy's head.
const r = rng(23);
let rain = '';
for (let i = 0; i < 70; i++) {
  const x = 6 + r() * 388;
  const y = 10 + r() * 150;
  if (x > 100 && x < 230 && y > 90) continue;
  if (Math.hypot(x - 160, y - 110) < 56) continue;
  const l = 7 + r() * 6;
  rain += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-l * 0.28).toFixed(1)} ${l.toFixed(1)}`;
}
// little rings where the drops hit the pond
const rings = [[34, 214], [80, 278], [262, 214], [300, 276], [384, 196], [216, 290], [24, 252], [130, 196], [380, 288]]
  .map(([x, y]) => `M${x - 7} ${y}c4 -2.5 10 -2.5 14 0M${x - 3} ${y + 3.5}c2 1 4 1 6 0`)
  .join('');
const floatRings = `M${FLOAT[0] - 14} ${FLOAT[1] + 4}c8 3 20 3 28 0M${FLOAT[0] - 9} ${FLOAT[1] + 9}c6 2 12 2 18 0`;
// a grey rain cloud along the top
const cloud = 'M0 0L400 0L400 22C384 34 366 26 356 20C344 34 316 30 306 20C292 32 262 30 254 18C240 30 214 28 204 18C190 30 162 28 154 18C140 30 112 28 104 20C92 32 62 30 54 20C40 30 14 30 0 22Z';
// reeds on the far bank, on the left
const reeds = 'M20 172C18 150 16 132 12 110M32 172C32 150 34 134 38 116M44 172C43 158 40 148 34 136';
const reedHeads = 'M10 112C8 102 11 92 15 94C18 98 16 108 12 114ZM36 118C35 108 39 100 42 102C44 106 42 114 39 120Z';

export default compose({
  title: 'Mr. Jeremy Fisher goes fishing in the rain',
  seed: 517,
  washes: [
    { c: PAL.slate, o: 0.45, d: cloud },
    { c: PAL.green, o: 0.7, d: 'M12 110C16 132 18 150 20 172L24 172C22 150 20 132 15 110ZM38 116C34 134 32 150 32 172L36 172C36 150 38 134 41 116Z' },
    { c: PAL.terracotta, o: 0.75, d: reedHeads },
  ],
  after: [{ c: PAL.sky, o: 0.55, d: water + transformPath(coatHole((WATER - 236) / 2), J), rule: 'evenodd' }],
  lines: [shore, rod, reeds, reedHeads],
  fine: [line, rain, rings, floatRings, 'M0 22C14 30 40 30 54 20M104 20C112 28 140 30 154 18M254 18C262 30 292 32 306 20M356 20C366 26 384 34 400 22', tufts([[60, 172], [372, 172]], 8, 4)],
  parts: [
    place(leafBoat(196, transformPath(coatHole(-13), `translate(-160 -238) ${J}`)), 'translate(160 238)'),
    place(jeremy({ pose: 'fish', mood: 'calm', look: [1.6, -0.6] }), J),
    place(float(), `translate(${FLOAT[0]} ${FLOAT[1]})`),
  ],
});
