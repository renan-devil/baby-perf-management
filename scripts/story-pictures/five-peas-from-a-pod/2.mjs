import { PAL, tufts } from '../lib.mjs';
import { peter } from '../boy-who-cried-wolf/characters.mjs';
import { compose, pea, place, plant, pod } from './characters.mjs';

// Five Peas from a Pod, 2: a boy pops the peas one by one into his little pea-shooter and puffs
// them out, far into the wide world: up and away they fly over the garden, each with a "Whee!"
const B = 'translate(94 272) scale(1.75)';
// the pea-shooter: a little ochre tube from his lips, held up by his right hand, pointing up and away
const tube = 'M0 -82L42 -112L45 -108L3 -78Z';
const hold = [[9, -68, 6.5], [22, -74, 5.5], [23, -95, 5.5]];
// the empty pod in his other hand
const podHand = 'translate(-25 -30) rotate(96) scale(0.11)';
const hang = [[-9, -68, 6.5], [-18, -56, 5.5], [-24, -46, 5.5]];
const ground = 'M0 268C100 262 280 262 400 266';
const groundWash = `${ground}L400 300L0 300Z`;

// the flying peas, one after another along a big arc, each with a few speed lines behind it
const FLY = [
  [214, 70, 1.15, 'wow'],
  [264, 56, 1.25, 'smile'],
  [318, 60, 1.3, 'wow'],
  [364, 90, 1.35, 'smile'],
];
const trail = 'M182 74C214 50 262 34 316 40C344 44 370 62 386 96';
function dashes(d, n) {
  // short dashes along the trail: sample the cubic segments by hand
  const nums = d.match(/-?\d+\.?\d*/g).map(Number);
  const [x0, y0, a1, b1, a2, b2, x1, y1, c1, d1, c2, d2, x2, y2] = nums;
  const bez = (p0, p1, p2, p3, t) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3;
  let out = '';
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const seg = t < 0.75 ? [x0, y0, a1, b1, a2, b2, x1, y1, t / 0.75] : [x1, y1, c1, d1, c2, d2, x2, y2, (t - 0.75) / 0.25];
    const [p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y, u] = seg;
    const v = Math.min(1, u + 0.012 * (t < 0.75 ? 1 : 3));
    out += `M${bez(p0x, p1x, p2x, p3x, u).toFixed(1)} ${bez(p0y, p1y, p2y, p3y, u).toFixed(1)}L${bez(p0x, p1x, p2x, p3x, v).toFixed(1)} ${bez(p0y, p1y, p2y, p3y, v).toFixed(1)}`;
  }
  return out;
}
const speed = FLY.map(([x, y, s], i) => {
  const a = [-0.45, -0.12, 0.25, 0.75][i]; // the direction of flight (radians)
  const back = (k, off) => {
    const px = -Math.sin(a) * off;
    const py = Math.cos(a) * off;
    const r = 11 * s;
    return `M${(x - Math.cos(a) * (r + 4) + px).toFixed(1)} ${(y - Math.sin(a) * (r + 4) + py).toFixed(1)}l${(-Math.cos(a) * k).toFixed(1)} ${(-Math.sin(a) * k).toFixed(1)}`;
  };
  return back(14, -5) + back(20, 0) + back(12, 5);
}).join('');

export default compose({
  title: 'Off into the wide world',
  seed: 572,
  washes: [
    { c: PAL.green, o: 0.5, d: groundWash },
  ],
  lines: [ground],
  fine: [speed, tufts([[24, 266], [190, 263], [262, 262], [350, 264]], 9, 11)],
  once: `<path d="${dashes(trail, 22)}"/>`,
  parts: [
    // the pea plant in the garden, a pod still hanging on it
    place(plant({ h: 120 }), 'translate(318 266) scale(1.05)'),
    place(pod(), 'translate(332 192) rotate(100) scale(0.16)'),
    place(peter({ mood: 'puff', tilt: -6, arms: [hang, hold] }), B),
    place({ lines: [tube], fine: ['M38 -109L41 -105'], washes: [{ c: PAL.ochre, o: 0.95, d: tube }] }, B),
    place(pod(), `${B} ${podHand}`),
    ...FLY.map(([x, y, s, mood]) => place(pea({ r: 11 * s, mood, look: [1.2, -0.6] }), `translate(${x} ${y})`)),
  ],
});
