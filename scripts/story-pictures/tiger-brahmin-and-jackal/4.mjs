import { PAL, hatch, tufts } from '../lib.mjs';
import { BUFFALO_YOKE, at, brahmin, buffalo, compose, dot, f, jackal, limb, place } from './characters.mjs';

// The Tiger, the Brahmin and the Jackal, 4: up on the field, the old Buffalo plods round and round,
// turning the creaking water wheel (little clay pots on its rim tip water into a channel). Down on
// the dusty road, a little Jackal with big pointy ears trots up towards the sad old Brahmin.
const FIELD = 190;
const WHEEL = [74, 122];
const R = 50;
const BT = `translate(204 ${FIELD}) scale(0.72)`;
const yoke = at(...BUFFALO_YOKE, BT);
const rim = dot(WHEEL[0], WHEEL[1], R) + dot(WHEEL[0], WHEEL[1], R - 8);
const spokes = [0, 45, 90, 135]
  .map((a) => {
    const c = Math.cos((a * Math.PI) / 180) * (R - 8);
    const s = Math.sin((a * Math.PI) / 180) * (R - 8);
    return `M${f(WHEEL[0] - c)} ${f(WHEEL[1] - s)}L${f(WHEEL[0] + c)} ${f(WHEEL[1] + s)}`;
  })
  .join('');
const pots = Array.from({ length: 10 }, (_, i) => {
  const a = ((i * 36 + 10) * Math.PI) / 180;
  return dot(WHEEL[0] + Math.cos(a) * (R + 3), WHEEL[1] + Math.sin(a) * (R + 3), 5.5);
}).join('');
const hub = dot(...WHEEL, 7);
const posts = `M56 ${FIELD}L68 128M92 ${FIELD}L80 128`;
const well = `M22 ${FIELD}L22 ${FIELD - 20}L126 ${FIELD - 20}L126 ${FIELD}`;
const wellFill = `${well}Z`;
const bricks = `M22 ${FIELD - 10}L126 ${FIELD - 10}M46 ${FIELD - 20}l0 10M76 ${FIELD - 20}l0 10M106 ${FIELD - 20}l0 10M36 ${FIELD - 10}l0 10M62 ${FIELD - 10}l0 10M92 ${FIELD - 10}l0 10M116 ${FIELD - 10}l0 10`;
const pole = limb([[WHEEL[0] + 6, WHEEL[1], 4], [yoke[0], yoke[1], 4]]);
// round and round: two curved arrows by the rim, the way the wheel turns
const arc = (a0, a1, r) => {
  const p = (a) => [WHEEL[0] + Math.cos((a * Math.PI) / 180) * r, WHEEL[1] + Math.sin((a * Math.PI) / 180) * r];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const [hx, hy] = p(a1 - 9);
  const [ix, iy] = [WHEEL[0] + (hx - WHEEL[0]) * 1.12, WHEEL[1] + (hy - WHEEL[1]) * 1.12];
  const [jx, jy] = [WHEEL[0] + (hx - WHEEL[0]) * 0.88, WHEEL[1] + (hy - WHEEL[1]) * 0.88];
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}M${f(ix)} ${f(iy)}L${f(x1)} ${f(y1)}L${f(jx)} ${f(jy)}`;
};
const creak = arc(200, 245, R + 16) + arc(290, 335, R + 16);
const fieldLine = `M0 ${FIELD}C100 ${FIELD - 2} 200 ${FIELD + 2} 296 ${FIELD - 1}`;
const field = `${fieldLine}C300 ${FIELD + 4} 300 ${FIELD + 10} 290 ${FIELD + 14}C200 ${FIELD + 18} 100 ${FIELD + 16} 0 ${FIELD + 18}Z`;
// the dusty road along the bottom
const roadTop = 'M0 262C120 256 260 256 400 258';
const road = `${roadTop}L400 300L0 300Z`;

export default compose({
  title: 'The Tiger, the Brahmin and the Jackal',
  seed: 5104,
  washes: [
    { c: PAL.green, o: 0.5, d: field },
    { c: PAL.ochre, o: 0.5, d: road },
    { c: PAL.grey, o: 0.6, d: wellFill },
    { c: PAL.terracotta, o: 0.35, d: wellFill },
    { c: PAL.terracotta, o: 0.6, d: rim, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.5, d: rim, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.85, d: pots },
    { c: PAL.ochre, o: 0.7, d: `${pole}Z` },
    { c: PAL.sky, o: 0.8, d: `M126 ${FIELD + 2}C160 ${FIELD + 4} 190 ${FIELD + 6} 250 ${FIELD + 8}L250 ${FIELD + 13}C190 ${FIELD + 11} 160 ${FIELD + 9} 126 ${FIELD + 8}Z` },
    { c: PAL.sky, o: 0.8, d: 'M122 140C128 150 127 160 125 168L119 168C121 160 121 152 117 144Z' },
  ],
  lines: [rim, pots, posts, well, pole, fieldLine],
  fine: [spokes, hub, bricks, creak, roadTop, hatch(20, 282, 380, 286, 12, 6, 160, 5), tufts([[300, FIELD], [150, FIELD]], 8, 4)],
  parts: [
    place(buffalo(), BT),
    place(jackal({ pose: 'trot' }), 'translate(196 284) scale(0.82)'),
    place(brahmin({ mood: 'sad', arms: 'stick', look: 2 }), 'translate(350 280) scale(-0.95 0.95)'),
  ],
});
