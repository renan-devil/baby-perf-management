import { PAL, rng, tufts } from '../lib.mjs';
import { brahmin, compose, dot, f, limb, place } from './characters.mjs';

// The Tiger, the Brahmin and the Jackal, 3: the poor Brahmin stands before a big shady Banyan Tree,
// his hand held open: "Tree, Tree, is it fair?" The tree spreads wide, with long roots hanging down
// from its branches, some of them grown down into the ground like extra trunks. A sleepy, grumpy
// face in its bark: the tree is about to answer "Nobody is fair."
const GROUND = 254;
const groundLine = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;

/** A lumpy closed outline of leafy bumps round (cx, cy). */
function crown(cx, cy, rx, ry, n, bump, seed) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.06);
    if (i === 0) d += `M${f(x)} ${f(y)}`;
    else {
      const [qx, qy] = pt(((i - 0.5) / n) * Math.PI * 2, 1 + bump * (0.8 + r() * 0.5));
      d += `Q${f(qx)} ${f(qy)} ${f(x)} ${f(y)}`;
    }
  }
  return `${d}Z`;
}
const canopy = crown(160, 82, 150, 52, 22, 0.16, 7);
const leafMarks = (() => {
  const r = rng(11);
  let d = '';
  for (let i = 0; i < 40; i++) {
    const x = 30 + r() * 260;
    const y = 50 + r() * 60;
    d += `M${f(x)} ${f(y)}q3 -4 7 -1`;
  }
  return d;
})();
const trunk = 'M128 254C134 220 136 180 130 140C124 126 108 118 90 116M180 254C174 220 172 180 178 140C184 126 204 116 226 114';
const trunkFill = 'M128 254C134 220 136 180 130 140C124 126 108 118 90 116L226 114C204 116 184 126 178 140C172 180 174 220 180 254Z';
const bark = 'M142 240C144 222 142 206 144 196M166 236C164 220 166 210 164 200';
// the tree's face: sleepy half-shut eyes and a sulky mouth
const face = 'M140 168q6 4 12 0M158 168q6 4 12 0M146 186Q155 181 164 186';
const brows = 'M140 162l12 -2M158 160l12 2';
// hanging aerial roots, and two that have reached the ground and become pillars
const hang = [
  [32, 108, 170], [46, 116, 200], [62, 122, 150], [80, 124, 226], [104, 126, 180], [206, 126, 170], [222, 124, 214],
  [246, 122, 160], [262, 118, 196], [280, 112, 150], [296, 104, 132],
].map(([x, y0, y1], i) => `M${x} ${y0}C${x + (i % 2 ? 3 : -3)} ${f(y0 + (y1 - y0) / 3)} ${x + (i % 2 ? -3 : 3)} ${f(y0 + (2 * (y1 - y0)) / 3)} ${x + (i % 2 ? 1 : -1)} ${y1}`).join('');
const pillars = [limb([[56, 120, 5], [54, 190, 6], [57, GROUND, 8]]), limb([[262, 118, 5], [264, 190, 6], [261, GROUND, 8]])];

export default compose({
  title: 'The Tiger, the Brahmin and the Jackal',
  seed: 5103,
  washes: [
    { c: PAL.ochre, o: 0.4, d: `${groundLine}L400 300L0 300Z` },
    { c: PAL.green, o: 0.3, d: `M0 ${GROUND + 1}C60 ${GROUND - 4} 120 ${GROUND - 6} 250 ${GROUND}L250 266C160 270 60 268 0 266Z` },
    { c: PAL.slate, o: 0.45, d: `${trunkFill}${pillars.map((p) => `${p}Z`).join('')}` },
    { c: PAL.terracotta, o: 0.35, d: `${trunkFill}${pillars.map((p) => `${p}Z`).join('')}` },
    { c: PAL.green, o: 0.72, d: canopy },
    { c: PAL.green, o: 0.35, d: 'M30 96C80 120 240 120 300 96C280 128 60 132 30 96Z' },
    { c: PAL.ochre, o: 0.4, d: dot(360, 48, 18) },
  ],
  lines: [canopy, trunk, ...pillars],
  fine: [leafMarks, hang, bark, face, brows, dot(360, 48, 18), tufts([[20, GROUND], [210, GROUND], [300, GROUND], [390, GROUND]], 9, 4)],
  parts: [place(brahmin({ mood: 'sad', arms: 'ask', look: 2 }), `translate(342 ${GROUND}) scale(-1 1)`)],
});
