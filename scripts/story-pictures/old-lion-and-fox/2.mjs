import { PAL, hatch, rays, transformPath, tufts } from '../lib.mjs';
import { compose, dot, lion, maneOut, pawShapes, place, vixen } from './characters.mjs';

// The Old Lion and the Fox, 2: the Fox bends her head and looks down at the sandy ground in front of
// the cave. Lots of footprints (the Goat's little split hooves, the Rabbit's long hopping feet, the
// Deer's bigger hooves) all point into the dark cave, and not one comes out. Inside, the old Lion,
// still wearing his cloth, peeps out with a sly grin: "Come closer, dear Fox…"
const f1 = (n) => Math.round(n * 10) / 10;
const FLOOR = 222; // where the sand meets the dark inside of the cave
const FT = 'translate(322 282) scale(-0.84 0.84)';
const LT = 'translate(98 160) scale(0.6) translate(-196 -150)';

// The rocky hill and the dark mouth of the cave; the darkness leaves out the Lion's mane.
const hill = `M-44 ${FLOOR + 4}C-44 100 16 20 100 16C190 14 238 90 240 ${FLOOR + 2}`;
const arch = `M0 ${FLOOR}C0 130 36 66 98 64C160 66 196 130 196 ${FLOOR}`;
const archClosed = `${arch}Z`;
const rock = `${hill}L196 ${FLOOR}C196 130 160 66 98 64C36 66 0 130 0 ${FLOOR}Z`;
const cracks = 'M14 46l10 10l12 0M180 40l-6 14M218 110l-8 10l4 12M220 190l10 -4';
const dark = `${archClosed}${transformPath(maneOut + pawShapes, LT)}`;

// The sand: from the cave across to the right edge, and down to the bottom of the picture.
const sandTop = `M0 ${FLOOR}L196 ${FLOOR}C260 ${FLOOR + 2} 300 ${FLOOR - 2} 340 ${FLOOR}C370 ${FLOOR + 1} 390 ${FLOOR} 400 ${FLOOR - 1}`;
const sandEdge = `M196 ${FLOOR}C216 ${FLOOR + 1} 236 ${FLOOR} 256 ${FLOOR + 1}`;

// ---------------------------------------------------------------------------------------------
// Footprints. Each is drawn pointing along +x (toes or hoof tips in front), then turned to point the
// way its animal walked: into the cave. They get smaller as they go back towards the cave.
const hoof = (k) =>
  `M${-6 * k} ${-1 * k}C${-7.5 * k} ${-6.5 * k} ${1 * k} ${-6.5 * k} ${7 * k} ${-1.2 * k}Z` +
  `M${-6 * k} ${1 * k}C${-7.5 * k} ${6.5 * k} ${1 * k} ${6.5 * k} ${7 * k} ${1.2 * k}Z`;
const oval = (x, y, rx, ry) => `M${x - rx} ${y}C${x - rx} ${y - ry * 1.33} ${x + rx} ${y - ry * 1.33} ${x + rx} ${y}C${x + rx} ${y + ry * 1.33} ${x - rx} ${y + ry * 1.33} ${x - rx} ${y}Z`;
// the Rabbit's hop: his two long back feet side by side, toes in front
const hop = (k) =>
  [
    oval(0, -4.5, 7, 2.6),
    oval(0, 4.5, 7, 2.6),
    oval(9.5, -6.2, 1.3, 1.1),
    oval(10.3, -4.4, 1.3, 1.1),
    oval(9.5, -2.6, 1.3, 1.1),
    oval(9.5, 2.6, 1.3, 1.1),
    oval(10.3, 4.4, 1.3, 1.1),
    oval(9.5, 6.2, 1.3, 1.1),
  ]
    .map((d) => transformPath(d, `scale(${k})`))
    .join('');

/** Prints along a gentle curve from (x0,y0) (near us) to (x1,y1) (the cave), all pointing to the cave. */
function trail(shape, x0, y0, x1, y1, bend, n, side, size) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const p = (s) => [x0 + (x1 - x0) * s + bend * 4 * s * (1 - s), y0 + (y1 - y0) * s];
    const [x, y] = p(t);
    const [xa, ya] = p(Math.min(1, t + 0.02));
    const [xb, yb] = p(Math.max(0, t - 0.02));
    const ang = (Math.atan2(ya - yb, xa - xb) * 180) / Math.PI;
    const k = size * (0.45 + (0.55 * (y - FLOOR)) / (300 - FLOOR));
    // left, right, left: a walker's prints step from side to side
    const off = side * (i % 2 ? 1 : -1) * 5 * k;
    const nx = -Math.sin((ang * Math.PI) / 180) * off;
    const ny = Math.cos((ang * Math.PI) / 180) * off;
    d += transformPath(shape(1), `translate(${f1(x + nx)} ${f1(y + ny)}) rotate(${f1(ang)}) scale(${f1(k * 100) / 100})`);
  }
  return d;
}

const rabbit = trail(hop, 120, 292, 36, FLOOR - 8, -6, 6, 0, 1.25);
const goat = trail(hoof, 200, 297, 136, FLOOR - 10, 6, 8, 1, 1.6);
const deer = trail(hoof, 268, 296, 176, FLOOR - 8, 10, 8, 1, 2);
const prints = goat + rabbit + deer;

export default compose({
  title: 'The Old Lion and the Fox',
  seed: 4412,
  washes: [
    { c: PAL.grey, o: 0.6, d: rock },
    { c: PAL.ochre, o: 0.25, d: rock },
    { c: PAL.ink, o: 0.55, d: dark, rule: 'evenodd' },
    { c: PAL.slate, o: 0.6, d: dark, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.5, d: `${sandTop}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.75, d: dot(352, 52, 19) },
  ],
  lines: [hill, arch, sandEdge],
  fine: [cracks, dot(352, 52, 19), rays(352, 52, 25, 36, 11, 4), hatch(30, 292, 90, 294, 3, 6, 160, 5), hatch(290, 294, 390, 296, 4, 6, 160, 7), tufts([[212, FLOOR], [392, FLOOR]], 8, 4)],
  once: `<path d="${prints}" fill="${PAL.slate}" fill-opacity="0.8" stroke-width="0.8"/>`,
  parts: [place(lion({ mood: 'sly', look: 3.4, body: 'paws' }), LT), place(vixen({ look: 'down' }), FT)],
});
