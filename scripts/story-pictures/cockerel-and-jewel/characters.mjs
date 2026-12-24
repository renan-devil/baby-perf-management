import { PAL, hatch, rays } from '../lib.mjs';
import { cockerel, compose, dot, merge, place } from '../cockerel-dog-and-fox/characters.mjs';

// The Cockerel and the Jewel: the farmyard and the jewel, drawn once here and placed in both
// pictures. The little red Cockerel is the one from "The Cockerel, the Dog and the Fox" (feet at
// 0,0, facing right), tipped forward so that he looks down, scratches and pecks.
export { cockerel, compose, dot, merge, place };

const f = (n) => Math.round(n * 10) / 10;

/** The Cockerel bent down, his head tipped towards the ground (tilt in degrees). */
export const bending = (tilt) => `rotate(${tilt} 4 -4)`;

// The farmyard ground: a soft green-ochre band with a scatter of straw.
export const GROUND_Y = 248;
export function farmyard() {
  const ground = 'M0 249C80 245 170 251 250 247C320 244 360 249 400 246';
  const groundWash = 'M0 245C80 241 170 247 250 243C320 240 360 245 400 242L400 300L0 300Z';
  return {
    lines: [ground],
    fine: [hatch(10, 286, 390, 288, 12, 6, 168, 21)],
    washes: [
      { c: PAL.green, o: 0.35, d: groundWash },
      { c: PAL.ochre, o: 0.25, d: groundWash },
    ],
  };
}

/** A little heap of golden straw, centred at (cx, base y), w wide. */
export function straw(cx, y, w, seed = 1) {
  const h = w * 0.22;
  const heap = `M${f(cx - w / 2)} ${y}C${f(cx - w / 3)} ${f(y - h)} ${f(cx + w / 3)} ${f(y - h)} ${f(cx + w / 2)} ${y}Z`;
  let stalks = '';
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < Math.round(w / 9); i++) {
    const x = cx - w / 2 + 6 + rnd() * (w - 12);
    const top = y - h * (0.2 + rnd() * 0.6);
    const a = (rnd() - 0.5) * 1.6;
    const l = 10 + rnd() * 12;
    stalks += `M${f(x)} ${f(top + 4)}l${f(Math.sin(a) * l)} ${f(-Math.cos(a) * l * 0.5)}`;
  }
  return { fine: [heap.replace(/Z$/, ''), stalks], washes: [{ c: PAL.ochre, o: 0.6, d: heap }] };
}

/** The jewel: a big red stone in a gold ring, centre 0,0, about 22 wide, with a sparkle. */
export function jewel({ sparkle = true } = {}) {
  const band = 'M-11 6C-11 -2 11 -2 11 6C11 12 -11 12 -11 6ZM-7 6C-7 2 7 2 7 6C7 9 -7 9 -7 6Z';
  const stone = 'M-8 -2L-4 -9L4 -9L8 -2L0 5Z';
  const facets = 'M-8 -2L8 -2M-4 -9L-2 -2L0 5M4 -9L2 -2';
  const marks = sparkle ? [rays(0, -3, 14, 22, 8, 5, 10)] : [];
  return {
    lines: [stone, ...marks],
    fine: [band, facets],
    washes: [
      { c: PAL.ochre, o: 0.9, d: band, rule: 'evenodd' },
      { c: PAL.red, o: 0.95, d: stone },
      { c: PAL.rose, o: 0.5, d: 'M-4 -9L4 -9L2 -2L-2 -2Z' },
    ],
    glints: [dot(-2.5, -5.5, 1.3)],
  };
}

/** A little heap of golden corn grains, centred at (cx, base y). */
export function corn(cx, y, n = 14, seed = 2) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let grains = '';
  for (let i = 0; i < n; i++) {
    const row = Math.floor(Math.sqrt(i));
    const x = cx + (rnd() - 0.5) * (34 - row * 8);
    const gy = y - 3 - row * 5 - rnd() * 2;
    grains += `M${f(x - 2.6)} ${f(gy)}a2.6 2 0 1 0 5.2 0a2.6 2 0 1 0 -5.2 0Z`;
  }
  return { fine: [grains], washes: [{ c: PAL.ochre, o: 0.95, d: grains }] };
}

/** The wooden water trough, its feet at 0,0, 80 wide. */
export function trough() {
  const box = 'M-40 -34L40 -34L34 0L-34 0Z';
  const water = 'M-36 -30C-20 -32 20 -28 36 -30';
  return {
    lines: [box],
    fine: [water, 'M-30 -22l56 0M-28 -12l52 0', 'M-34 0l-3 6M34 0l3 6'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: box },
      { c: PAL.grey, o: 0.35, d: box },
      { c: PAL.sky, o: 0.7, d: 'M-37 -34L37 -34L36 -29C20 -27 -20 -31 -36 -29Z' },
    ],
  };
}

/** The farmyard fence: posts and two rails across the back, from x1 to x2 (base y). */
export function fence(x1, x2, y) {
  let posts = '';
  for (let x = x1; x <= x2; x += 46) posts += `M${x} ${y}L${x + 1} ${y - 60}L${x + 7} ${y - 64}L${x + 12} ${y - 59}L${x + 12} ${y}`;
  const rails = `M${x1 - 6} ${y - 46}L${x2 + 18} ${y - 48}M${x1 - 6} ${y - 24}L${x2 + 18} ${y - 25}`;
  return { lines: [posts], fine: [rails], washes: [{ c: PAL.terracotta, o: 0.35, d: posts }, { c: PAL.grey, o: 0.3, d: posts }] };
}
