import { PAL, hatch, tufts } from '../lib.mjs';
import { G_LEGS, H_LEGS, compose, cutOut, dot, gretel, hansel, kidOutline, place, trunk } from './characters.mjs';

// Hansel and Gretel, 2: night in the forest. In the moonlight the white pebbles Hansel dropped
// shine on the path, and the two children follow them home, hand in hand, towards the far little
// cottage with its lit window.
const hill = 'M0 136C60 130 120 134 180 130C240 126 300 122 400 126';
const skyFill = 'M0 0L400 0L400 126C300 122 240 126 180 130C120 134 60 130 0 136Z';
// the path winds from the front up to the cottage (a wash only: the children walk on it)
const pathFill = 'M20 300C70 270 120 250 180 236C240 222 290 196 316 160C322 150 326 140 328 130L340 130C340 146 336 162 326 180C306 214 270 240 240 260C210 280 200 290 196 300Z';
// the far cottage
const house = 'M318 130L318 108L346 108L346 130';
const roof = 'M312 110L332 90L352 110Z';
const win = 'M326 114L336 114L336 124L326 124Z';
// pebbles along the path, smaller as they go away
const pebbles = [
  [66, 286, 8],
  [112, 266, 7],
  [240, 248, 6.6],
  [274, 226, 5.8],
  [298, 204, 5],
  [313, 184, 4.2],
  [322, 166, 3.6],
  [328, 151, 3],
  [331, 139, 2.4],
];
const peb = pebbles.map(([x, y, r]) => `M${x - r} ${y}C${x - r} ${y - r * 0.9} ${x + r} ${y - r * 0.9} ${x + r} ${y}C${x + r} ${y + r * 0.7} ${x - r} ${y + r * 0.7} ${x - r} ${y}Z`).join('');
const sparkle = pebbles
  .slice(0, 6)
  .map(([x, y, r]) => `M${x} ${y - r - 3}l0 -${r * 0.9}M${x + r + 2} ${y - r * 0.8}l${r * 0.8} -${r * 0.5}M${x - r - 2} ${y - r * 0.8}l-${r * 0.8} -${r * 0.5}`)
  .join('');
const H = 'translate(150 272) scale(1.1)';
const G = 'translate(197 268) scale(1.1)';
// the night washes on the ground leave the children out, so their faces stay bright
const kids = cutOut(kidOutline(H, { trousers: true }), [0, 140, 400, 300]) + cutOut(kidOutline(G), [0, 140, 400, 300]);
const star = (x, y, s) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`;
const moon = dot(96, 56, 22);

export default compose({
  title: 'The white pebbles shine in the moonlight',
  seed: 5102,
  washes: [
    { c: PAL.slate, o: 0.6, d: skyFill },
    { c: PAL.sky, o: 0.4, d: skyFill },
    { c: PAL.ochre, o: 0.25, d: dot(96, 56, 34) },
    { c: PAL.green, o: 0.55, d: `${hill}L400 300L0 300Z${kids}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.35, d: `${hill}L400 300L0 300Z${kids}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: pathFill },
    { c: PAL.grey, o: 0.3, d: pathFill },
    { c: PAL.terracotta, o: 0.55, d: `${house}Z${roof}` },
    { c: PAL.ochre, o: 0.95, d: win },
    { c: PAL.ochre, o: 0.3, d: moon },
  ],
  whites: moon + peb,
  lines: [hill, house, roof, moon],
  fine: [
    win,
    'M331 114L331 124M326 119L336 119',
    'M88 48q4 -3 8 0M100 62q3 2 6 0',
    sparkle,
    star(200, 40, 4),
    star(250, 70, 3),
    star(170, 90, 3),
    star(290, 30, 4),
    hatch(20, 160, 110, 166, 6, 7, 160, 3),
    hatch(240, 290, 380, 292, 6, 7, 160, 9),
    tufts([[40, 140], [370, 134], [370, 290], [30, 296]], 9, 5),
  ],
  once: `<path d="${peb}" stroke-width="1.2"/>`,
  parts: [
    trunk(20, -10, 140, 24, 1),
    trunk(384, -10, 132, 20, 4),
    place(hansel({ mood: 'happy', legs: H_LEGS.walk, arms: [[[-13, -60, 7], [-17, -50, 6.5], [-18, -40, 6]], [[13, -60, 7], [18, -51, 6.5], [21, -43, 6]]] }), H),
    place(gretel({ mood: 'peepL', legs: G_LEGS.walk, arms: [[[-13, -60, 7], [-17, -51, 6.5], [-20, -43, 6]], [[13, -60, 7], [17, -50, 6.5], [18, -40, 6]]] }), G),
  ],
  after: [{ c: PAL.slate, o: 0.1, d: 'M0 0L400 0L400 300L0 300Z' }],
});
