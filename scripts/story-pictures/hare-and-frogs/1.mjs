import { PAL, rng } from '../lib.mjs';
import { compose, hare, place } from './characters.mjs';

// The Hare and the Frogs, 1 (cover): the timid little hare peeps out of the long grass, ears
// trembling, her big eye wide and worried.
const HARET = 'translate(168 300) scale(2.5)';

// Long grass in front of her: tall pointed blades rising from the bottom edge, leaning this way and that.
const r = rng(11);
const blades = [];
for (let i = 0; i < 19; i++) {
  const x = 48 + i * 16.5 + (r() - 0.5) * 8;
  const h = 70 + r() * 40 - Math.max(0, Math.abs(x - 200) - 90) * 0.35;
  const lean = (r() - 0.5) * 40;
  const w = 6 + r() * 3;
  const tipX = x + lean;
  const tipY = 296 - h;
  blades.push(
    `M${(x - w).toFixed(1)} 296C${(x - w + lean * 0.2).toFixed(1)} ${(296 - h * 0.5).toFixed(1)} ${(tipX - lean * 0.15).toFixed(1)} ${(tipY + h * 0.2).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}C${(tipX - lean * 0.1 + 2).toFixed(1)} ${(tipY + h * 0.25).toFixed(1)} ${(x + w + lean * 0.2).toFixed(1)} ${(296 - h * 0.45).toFixed(1)} ${(x + w).toFixed(1)} 296`,
  );
}
const grassWash = 'M24 298C36 262 70 240 120 232C170 226 240 226 290 234C334 242 364 266 376 298Z';

export default compose({
  title: 'The Hare and the Frogs',
  seed: 41,
  washes: [{ c: PAL.green, o: 0.45, d: grassWash }],
  after: [{ c: PAL.green, o: 0.7, d: blades.join('') }],
  fine: [blades.join('')],
  parts: [place(hare({ mood: 'worried', look: [-1.6, 0.3], upper: true, tremble: true }), HARET)],
});
