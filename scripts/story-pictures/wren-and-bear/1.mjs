import { PAL, transformPath, tufts } from '../lib.mjs';
import { bear, compose, notes, place, wren } from './characters.mjs';

// The Wren and the Bear, 1 (cover): high up on a branch of the hedge, the tiny brown Wren sings her
// lovely song, tirra-lirra, and below her the big brown Bear lifts his head and looks up at her in
// surprise.
const ground = 'M0 250C90 246 180 252 270 248C330 246 370 249 400 247';
// the branch of the hedge, coming in from the left, with a twig hanging down and a few leaves
const branch = 'M0 132C40 128 90 124 176 116M0 146C40 140 90 134 176 120M60 136C70 150 74 160 72 170';
const leaf = (x, y, a, l = 16) => {
  const r = (a * Math.PI) / 180;
  const ex = x + Math.cos(r) * l;
  const ey = y + Math.sin(r) * l;
  const nx = -Math.sin(r) * l * 0.32;
  const ny = Math.cos(r) * l * 0.32;
  const mx = (x + ex) / 2;
  const my = (y + ey) / 2;
  const f = (n) => Math.round(n * 10) / 10;
  return `M${f(x)} ${f(y)}Q${f(mx + nx)} ${f(my + ny)} ${f(ex)} ${f(ey)}Q${f(mx - nx)} ${f(my - ny)} ${f(x)} ${f(y)}Z`;
};
const leaves = [
  leaf(22, 130, 205, 24),
  leaf(46, 128, 250, 24),
  leaf(64, 138, 105, 24),
  leaf(72, 170, 60, 20),
  leaf(72, 170, 130, 20),
  leaf(174, 117, 330, 20),
  leaf(176, 119, 40, 20),
  leaf(96, 134, 80, 22),
].join('');
const WREN = 'translate(110 125) rotate(-8) scale(2.05)';
const BEAR = 'translate(300 256) scale(1.08)';
const HEAD = 34;

export default compose({
  title: 'A tiny brown wren sings on a branch, and a big brown bear looks up at her in surprise',
  seed: 7101,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.6, d: 'M0 132C40 128 90 124 176 116L176 120C90 134 40 140 0 146Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M0 132C40 128 90 124 176 116L176 120C90 134 40 140 0 146Z' },
    { c: PAL.green, o: 0.75, d: leaves },
    { c: PAL.sky, o: 0.22, d: 'M250 52C262 36 292 36 300 50C314 46 330 56 322 68C298 74 262 72 250 52Z' },
  ],
  lines: [branch, ground],
  fine: [
    leaves,
    ...notes(170, 92, 1.1),
    'M250 52C262 36 292 36 300 50C314 46 330 56 322 68',
    // little surprise marks round the top of the bear's head
    transformPath('M-106 -86l-6 -10M-92 -92l-1 -12M-78 -90l5 -10', `${BEAR} translate(0 -10) rotate(${HEAD} -62 -62)`),
    tufts([[30, 256], [120, 262], [216, 254], [380, 256], [60, 284], [330, 286]], 10, 5),
  ],
  parts: [place(bear({ head: HEAD, mood: 'surprised' }), BEAR), place(wren({ beak: 'open' }), WREN)],
});
