import { PAL, rays, rng } from '../lib.mjs';
import { R_HEAD, R_PLAIT, at, bez, compose, enchantress, moon, place, plait, rapunzel, scissors, star } from './characters.mjs';

// Rapunzel, 7: in the tower room the Enchantress, comically cross, snips off Rapunzel's long golden plait
// with a huge pair of scissors (snip, snap!), and Rapunzel says "oh!".
const RT = 'translate(120 274) scale(1.35)';
const [hx, hy] = at(R_HEAD[0] + R_PLAIT[0], R_HEAD[1] + R_PLAIT[1], RT);
const cut = [hx + 18, hy + 36];
const top = bez([hx, hy], [hx + 8, hy + 10], [cut[0] - 4, cut[1] - 14], cut, 6);
const fallen = [
  ...bez([cut[0] + 4, cut[1] + 10], [cut[0] + 10, cut[1] + 40], [cut[0] + 2, 250], [cut[0] + 8, 266], 9),
  ...bez([cut[0] + 8, 266], [cut[0] + 12, 276], [cut[0] + 34, 278], [cut[0] + 46, 270], 4).slice(1),
];
const ST = `translate(${cut[0] + 34} ${cut[1] + 2}) rotate(-6) scale(1.05)`;
const ET = 'translate(300 274) scale(1.25)';
const [gx, gy] = at(24, 0, ST);
const [lx, ly] = [(gx - 300) / 1.25, (gy - 274) / 1.25];

const win = 'M180 120L180 72C180 36 240 36 240 72L240 120Z';
const floor = 'M24 272C120 268 280 268 376 272';
const r = rng(71);
let stones = '';
for (let y = 50; y < 250; y += 22) {
  for (let k = 0; k < 4; k++) {
    const x = 40 + k * 85 + r() * 40;
    if (x > 166 && x < 248 && y < 130) continue;
    if (x > 70 && x < 350 && y > 80) continue;
    stones += `M${x.toFixed(1)} ${y}q8 -1.5 16 0`;
  }
}
// "snip!" burst at the cut, little falling marks beside the cut plait, cross puffs by her hat
const snip = rays(cut[0] + 2, cut[1] + 5, 9, 17, 7, 4, -90);
const swish = `M${cut[0] + 22} ${cut[1] + 24}q4 6 0 12M${cut[0] + 28} ${cut[1] + 34}q4 6 0 12M${cut[0] - 6} ${cut[1] + 28}q-4 6 0 12`;
const puffs = 'M356 112c4 -6 10 -2 8 4M362 128c6 -4 10 2 6 6M246 96c-4 -6 -10 -2 -8 4';

export default compose({
  title: 'The Enchantress cuts off the plait',
  seed: 8107,
  washes: [
    { c: PAL.grey, o: 0.35, rule: 'evenodd', d: `M30 160C30 70 110 20 200 20C292 20 372 70 372 160C372 210 368 240 364 272L36 272C32 240 30 210 30 160Z${win}` },
    { c: PAL.sky, o: 0.6, d: win },
    { c: PAL.ochre, o: 0.35, d: 'M24 272C120 268 280 268 376 272C380 284 372 294 356 296C260 300 130 300 44 296C28 292 20 284 24 272Z' },
  ],
  lines: [floor, 'M180 120L180 72C180 36 240 36 240 72L240 120', 'M174 120L246 120L245 126L175 126Z'],
  fine: [stones, snip, swish, puffs, 'M60 286l30 0M150 290l40 0M250 286l36 0M320 292l26 0', 'M200 60q4 -4 8 0q4 -4 8 0'],
  parts: [
    place(
      rapunzel({
        mood: 'surprised',
        arms: [
          [[-11, -76, 7], [-24, -74, 6.5], [-15, -90, 6]],
          [[11, -76, 7], [24, -74, 6.5], [15, -90, 6]],
        ],
      }),
      RT,
    ),
    plait(top, 8, { bow: false, tuft: false }),
    plait(fallen, 7.5),
    place(enchantress({ mood: 'cross', arms: [[[-13, -80, 8], [-36, -72, 7.5], [lx, ly, 7]], [[13, -80, 8], [30, -64, 7.5], [18, -50, 7]]] }), ET),
    place(scissors(22), ST),
  ],
});
