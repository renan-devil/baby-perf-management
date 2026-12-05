import { PAL, rng } from '../lib.mjs';
import { R_PLAIT, RS_HEAD, at, bez, compose, ladder, moon, place, plait, prince, rapunzelSitting, skein, star } from './characters.mjs';

// Rapunzel, 6: at night in the round room at the top of the tower, Rapunzel sits on her stool weaving
// a ladder out of silk, and the Prince hands her another skein.
const RT = 'translate(146 274) scale(1.45)';
const [ax, ay] = at(-8, -36, RT);
const [bx, by] = at(8, -36, RT);
const [hx, hy] = at(RS_HEAD[0] + R_PLAIT[0], RS_HEAD[1] + R_PLAIT[1], RT);
const hair = [
  ...bez([hx, hy], [hx + 8, hy + 10], [hx + 14, 230], [hx + 12, 262], 10),
  ...bez([hx + 12, 262], [hx + 12, 272], [hx + 28, 276], [hx + 40, 270], 4).slice(1),
];
const PT = 'translate(292 274) scale(1.4)';
const [kx, ky] = at(-46, -72, PT);

const railA = bez([ax, ay], [ax - 2, ay + 34], [ax - 30, 268], [44, 266], 9);
const railB = bez([bx, by], [bx + 2, by + 40], [bx - 30, 286], [52, 284], 9);

const win = 'M180 120L180 72C180 36 240 36 240 72L240 120Z';
const floor = 'M24 272C120 268 280 268 376 272';
const r = rng(61);
let stones = '';
for (let y = 50; y < 250; y += 22) {
  for (let k = 0; k < 4; k++) {
    const x = 40 + k * 85 + r() * 40;
    if (x > 166 && x < 248 && y < 130) continue;
    if (x > 90 && x < 330 && y > 80) continue;
    stones += `M${x.toFixed(1)} ${y}q8 -1.5 16 0`;
  }
}

export default compose({
  title: 'Rapunzel weaves a silk ladder',
  seed: 8106,
  washes: [
    { c: PAL.grey, o: 0.35, rule: 'evenodd', d: `M30 160C30 70 110 20 200 20C292 20 372 70 372 160C372 210 368 240 364 272L36 272C32 240 30 210 30 160Z${win}` },
    { c: PAL.slate, o: 0.85, d: win },
    { c: PAL.ochre, o: 0.9, d: moon(224, 76, 9) },
    { c: PAL.ochre, o: 0.4, d: 'M24 272C120 268 280 268 376 272C380 284 372 294 356 296C260 300 130 300 44 296C28 292 20 284 24 272Z' },
  ],
  lines: [floor, 'M180 120L180 72C180 36 240 36 240 72L240 120', 'M174 120L246 120L245 126L175 126Z'],
  fine: [stones, 'M60 286l30 0M150 290l40 0M250 286l36 0M320 292l26 0'],
  glints: star(196, 64, 3) + star(206, 100, 2.4),
  parts: [
    plait(hair, 8),
    place(
      rapunzelSitting({
        mood: 'happy',
        tilt: 6,
        arms: [
          [[-11, -58, 7], [-18, -46, 6.5], [-8, -36, 5.5]],
          [[11, -58, 7], [18, -46, 6.5], [8, -36, 5.5]],
        ],
      }),
      RT,
    ),
    ladder(railA, railB, PAL.sky, 1),
    place(
      prince({
        mood: 'happy',
        tilt: -6,
        arms: [
          [[-13, -83, 7.5], [-30, -78, 7], [-46, -72, 6.5]],
          [[13, -83, 7.5], [21, -66, 7], [24, -50, 6.5]],
        ],
      }),
      PT,
    ),
    place(skein(PAL.sky), `translate(${kx - 2} ${ky + 10}) rotate(-20) scale(1.3)`),
    place(skein(PAL.rose), 'translate(350 268) rotate(8) scale(1.1)'),
  ],
});
