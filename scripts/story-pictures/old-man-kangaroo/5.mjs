import { PAL, hatch, rays, transformPath } from '../lib.mjs';
import { at, compose, dingo, newKangaroo, place } from './characters.mjs';

// The Sing-Song of Old Man Kangaroo, 5: at five o'clock exactly they are both back. Kangaroo, now
// with his long back legs and big strong tail, sits on his tail like a stool, worn out (droopy eyes,
// drops of sweat). Yellow-Dog Dingo flops down beside him with his tongue hanging out. Phew!
// The low afternoon sun sits over the red ground.

const KT = 'translate(168 258) rotate(-5) scale(1.22)';
const HEAD = 'translate(12 -98) rotate(4)';
const roo = place(newKangaroo({ pose: 'stand', headT: HEAD, eye: 'tired' }), KT);
const DT = 'translate(304 262) scale(-1.1 1.1)';
const dog = place(dingo({ pose: 'flop', eye: 'shut', tongueOut: true }), DT);

// red ground and a low, late sun
const ground = 'M8 258C90 254 170 260 250 256C320 253 360 258 392 256';
const groundWash = 'M8 256C90 252 170 258 250 254C320 251 360 256 392 254L392 284C320 290 230 280 150 286C90 290 40 282 8 284Z';
const sun = 'M334 160C334 142 362 142 362 160C362 178 334 178 334 160Z';
const sunRays = rays(348, 160, 22, 32, 10, 8, 10);

// drops of sweat flying off Kangaroo's head, and Dingo's panting puffs
const drop = 'M0 0C-3 5 -4.5 8 -4.5 10.5C-4.5 14 4.5 14 4.5 10.5C4.5 8 3 5 0 0Z';
const HT = `${KT} ${HEAD}`;
const drops = [
  [...at(HT, 34, -30), 20],
  [...at(HT, 54, -16), 40],
  [...at(HT, -14, -34), -30],
]
  .map(([x, y, r]) => transformPath(drop, `translate(${x} ${y}) rotate(${r})`))
  .join('');
const pants = 'M222 236q-6 -4 -12 -2M218 226q-5 -5 -11 -4';

export default compose({
  title: 'At five o’clock, Kangaroo and Dingo are tired out',
  seed: 95,
  washes: [
    { c: PAL.terracotta, o: 0.38, d: groundWash },
    { c: PAL.ochre, o: 0.75, d: sun },
    { c: PAL.terracotta, o: 0.3, d: sun },
  ],
  after: [{ c: PAL.sky, o: 0.85, d: drops }],
  lines: [ground],
  fine: [sun, sunRays, drops, pants, hatch(20, 272, 120, 270, 7, 8, 172, 4, 0.5), hatch(250, 274, 380, 272, 7, 8, 172, 6, 0.5)],
  parts: [roo, dog],
});
