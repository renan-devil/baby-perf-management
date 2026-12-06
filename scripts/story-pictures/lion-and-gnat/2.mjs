import { PAL, hatch, rng, transformPath, tufts } from '../lib.mjs';
import { compose, dot, gnat, oval, place } from './characters.mjs';

// The Lion and the Gnat, 2: the proud Gnat has flown straight into a spider's web strung between two
// tall grass stalks. He is stuck, wriggling and jiggling, while a small, friendly-looking Spider
// tiptoes along a thread towards him.
const f1 = (n) => Math.round(n * 10) / 10;
const GNAT = 'translate(176 152) rotate(-18) scale(2.1)';
const SPIDER = 'translate(290 92) rotate(-10) scale(1.15)';

// The web: spokes out from its middle to an oval edge, and rings that sag a little between them.
const C = [200, 140];
const RX = 136;
const RY = 106;
const SPOKES = 13;
const r = rng(23);
const spokes = Array.from({ length: SPOKES }, (_, i) => {
  const a = ((i + 0.3 + (r() - 0.5) * 0.3) / SPOKES) * Math.PI * 2;
  return [Math.cos(a), Math.sin(a), 0.92 + r() * 0.1];
});
const pt = ([cx, cy], k, s) => [cx + s[0] * RX * k * s[2], cy + s[1] * RY * k * s[2]];
let web = '';
for (const s of spokes) {
  const [x, y] = pt(C, 1, s);
  web += `M${C[0]} ${C[1]}L${f1(x)} ${f1(y)}`;
}
for (const k of [0.13, 0.27, 0.42, 0.57, 0.72, 0.87, 1]) {
  for (let i = 0; i < SPOKES; i++) {
    const a = spokes[i];
    const b = spokes[(i + 1) % SPOKES];
    const [x1, y1] = pt(C, k, a);
    const [x2, y2] = pt(C, k, b);
    const sag = 0.9; // the thread dips towards the middle
    const [mx, my] = [C[0] + ((x1 + x2) / 2 - C[0]) * sag, C[1] + ((y1 + y2) / 2 - C[1]) * sag];
    web += `M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}`;
  }
}

// Two tall grass stalks with seed heads, and the threads that tie the web to them.
const stalkL = 'M58 300C52 230 46 150 56 44';
const stalkR = 'M344 300C350 226 354 150 342 40';
const seedL = 'M56 44C48 30 50 14 58 6C66 16 66 32 56 44Z';
const seedR = 'M342 40C334 26 336 10 344 2C352 12 352 28 342 40Z';
const seedMarks = 'M56 34l-4 -4M57 24l4 -4M56 16l-3 -3M342 30l-4 -4M343 20l4 -4M342 12l-3 -3';
const leaves = 'M54 210C34 196 24 176 26 160C40 172 50 186 54 210ZM348 196C366 184 376 166 376 150C362 160 352 174 348 196Z';
const anchors = spokes
  .filter(([x]) => Math.abs(x) > 0.6)
  .map((s) => {
    const [x, y] = pt(C, 1, s);
    const sx = s[0] < 0 ? 52 : 348;
    return `M${f1(x)} ${f1(y)}L${sx} ${f1(y + s[1] * 14)}`;
  })
  .join('');

// The Gnat wriggles: jiggle marks on both sides, and the threads round him wobble.
// (drawn round the Gnat in his own coordinates, then placed with him)
const jiggles = transformPath(
  'M-27 -6q-3 2 0 4q3 2 0 4q-3 2 0 4M-32 -8q-3 2 0 4q3 2 0 4q-3 2 0 4M28 -14q3 2 0 4q-3 2 0 4q3 2 0 4M33 -16q3 2 0 4q-3 2 0 4q3 2 0 4M-4 21l-1 4M4 22l0 4M12 21l1 4',
  GNAT,
);
const sweat = transformPath('M22 -17C20.5 -14.5 20.5 -12.5 22 -12C23.5 -12.5 23.5 -14.5 22 -17Z', GNAT);

// The Spider, round and smiling, tiptoeing: eight thin legs with high knees and pointy toes.
const sBody = oval(0, 0, 16, 14);
const sLegs = [
  'M-10 2C-20 -14 -30 -14 -36 -4L-38 2',
  'M-12 6C-24 -4 -34 2 -38 12L-38 18',
  'M-10 9C-18 10 -26 16 -28 26L-27 31',
  'M-5 12C-8 18 -12 24 -12 32L-11 36',
  'M10 -2C18 -20 30 -24 38 -14L40 -8',
  'M12 4C26 -4 36 2 40 12L41 17',
  'M10 9C20 12 26 20 28 28L28 33',
  'M4 12C6 20 8 26 6 34L7 38',
].join('');
const sFace = 'M-9 4Q-4 9 1 4M-14 -11Q-10 -14 -6 -12M-3 -12Q1 -14 4 -11';
const spider = {
  lines: [sBody],
  fine: [sLegs, sFace],
  washes: [
    { c: PAL.slate, o: 0.6, d: sBody },
    { c: PAL.rose, o: 0.35, d: sBody },
    { c: PAL.rose, o: 0.75, d: oval(-12, 3, 3.6, 2.4) + oval(5, 3, 3.6, 2.4) },
  ],
  whites: [dot(-9, -4, 4) + dot(1, -4, 4)],
  fills: [dot(-11, -2, 2) + dot(-1, -2, 2)],
  glints: [dot(-11.6, -2.8, 0.7) + dot(-1.6, -2.8, 0.7)],
};
// the eyes' ink rings go with the face lines
spider.fine.push(dot(-9, -4, 4) + dot(1, -4, 4));
// tiptoe marks: little dashes where its toes just touch the thread
const tiptoe = 'M244 120l-3 3M250 128l-2 4M262 128l1 4';

export default compose({
  title: 'The gnat is stuck in the web',
  seed: 72,
  washes: [
    { c: PAL.green, o: 0.5, d: 'M0 262C60 256 120 266 200 258C280 252 340 264 400 256L400 300L0 300Z' },
    { c: PAL.green, o: 0.55, d: leaves },
    { c: PAL.ochre, o: 0.65, d: seedL + seedR },
    { c: PAL.sky, o: 0.16, d: oval(200, 140, 150, 118) },
    { c: PAL.sky, o: 0.6, d: sweat },
  ],
  lines: [stalkL, stalkR, seedL, seedR],
  fine: [
    leaves,
    seedMarks,
    jiggles,
    sweat,
    tiptoe,
    tufts([[30, 270], [90, 266], [150, 270], [250, 266], [310, 270], [372, 266]], 14, 5),
    hatch(110, 290, 300, 290, 10, 6, 160, 4),
  ],
  once: `<g opacity="0.6" stroke-width="1.05"><path d="${web}"/><path d="${anchors}"/></g>`,
  parts: [place(spider, SPIDER), place(gnat({ mood: 'scared', legs: 'kick' }), GNAT)],
});
