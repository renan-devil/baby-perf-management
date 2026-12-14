import { PAL, hatch } from '../lib.mjs';
import { A_ARMS, alice, compose, marmalade, merge, place } from './characters.mjs';

// Alice, 3: down, down, down the deep well. Alice floats slowly past the cupboards and bookshelves
// on its sides, her skirt puffed out like a parachute, holding the jar of orange marmalade she took
// from a shelf. Little dashes above her show how gently she falls.
const WL = 58;
const WR = 342;
const walls = [`M${WL} -10L${WL} 310`, `M${WR} -10L${WR} 310`];
// a shelf sticking out from a wall: [x0, x1, y]
const shelves = [
  [WL, WL + 62, 78],
  [WL, WL + 56, 196],
  [WR - 60, WR, 124],
  [WR - 54, WR, 250],
];
const plank = ([x0, x1, y]) => `M${x0} ${y}L${x1} ${y}L${x1} ${y + 5}L${x0} ${y + 5}Z`;
/** A row of books standing on a shelf at y, from x: [width, height, colour]. */
function books(x, y, list) {
  const out = { lines: [], washes: [] };
  for (const [w, h, c] of list) {
    const d = `M${x} ${y}L${x} ${y - h}L${x + w} ${y - h}L${x + w} ${y}`;
    out.lines.push(d);
    out.washes.push({ c, o: 0.75, d: `${d}Z` });
    x += w + 1;
  }
  return out;
}
/** A plain jar standing on a shelf. */
const jar = (x, y, c) => {
  const d = `M${x - 8} ${y}C${x - 9} ${y - 6} ${x - 9} ${y - 12} ${x - 7} ${y - 16}L${x + 7} ${y - 16}C${x + 9} ${y - 12} ${x + 9} ${y - 6} ${x + 8} ${y}Z`;
  return { lines: [d, `M${x - 8} ${y - 16}L${x + 8} ${y - 16}L${x + 8} ${y - 20}L${x - 8} ${y - 20}Z`], washes: [{ c, o: 0.55, d }] };
};
// a map hanging on a peg on the left wall, and a little framed picture on the right
const map = `M${WL + 8} 236L${WL + 50} 232L${WL + 52} 268L${WL + 10} 272Z`;
const mapMarks = `M${WL + 16} 248q10 -8 18 2q6 6 12 -2M${WL + 18} 262q8 -4 14 0`;
const frame = `M${WR - 46} 28L${WR - 10} 28L${WR - 10} 60L${WR - 46} 60Z`;
const framePic = `M${WR - 40} 54L${WR - 32} 42L${WR - 26} 50L${WR - 20} 44L${WR - 16} 54`;
const room = `M${WL} -10L${WR} -10L${WR} 310L${WL} 310Z`;
const brick = (x, y) => `M${x} ${y}l14 0M${x + 7} ${y + 8}l14 0`;

const ALICE = 'translate(200 254) scale(1.55)';
const [hx, hy] = A_ARMS.float[1][2];

export default compose({
  title: 'Down the well',
  seed: 9303,
  washes: [
    { c: PAL.terracotta, o: 0.12, d: room },
    { c: PAL.ochre, o: 0.1, d: room },
    { c: PAL.terracotta, o: 0.85, d: shelves.map(plank).join('') },
    { c: PAL.ochre, o: 0.75, d: map },
    { c: PAL.ochre, o: 0.9, d: frame },
    { c: PAL.sky, o: 0.5, d: `M${WR - 42} 32L${WR - 14} 32L${WR - 14} 56L${WR - 42} 56Z` },
    { c: PAL.slate, o: 0.16, d: `M0 -10L${WL} -10L${WL} 310L0 310ZM${WR} -10L410 -10L410 310L${WR} 310Z` },
  ],
  lines: [...walls, ...shelves.map(plank), map, frame],
  fine: [
    mapMarks,
    framePic,
    `M${WL + 30} 232l0 -6M${WR - 28} 28l0 -6`,
    brick(14, 40) + brick(24, 120) + brick(10, 210) + brick(358, 80) + brick(366, 180) + brick(356, 270),
    // she falls slowly: little dashes above her
    'M170 28l0 14M200 18l0 16M230 28l0 14M150 50l0 10M250 50l0 10',
    hatch(WL + 4, 300, WR - 4, 300, 0, 4, 90, 1),
  ],
  parts: [
    books(WL + 4, 78, [[8, 26, PAL.red], [7, 22, PAL.sky], [9, 28, PAL.green], [6, 20, PAL.ochre]]),
    jar(WL + 50, 78, PAL.ochre),
    books(WR - 56, 124, [[8, 24, PAL.green], [9, 28, PAL.red], [6, 20, PAL.slate]]),
    jar(WR - 16, 124, PAL.rose),
    books(WL + 6, 196, [[9, 24, PAL.slate], [7, 28, PAL.ochre], [8, 22, PAL.red]]),
    books(WR - 50, 250, [[7, 22, PAL.sky], [9, 26, PAL.terracotta], [8, 24, PAL.green]]),
    place(merge(alice({ pose: 'float', mood: 'wow', up: 1 }), place(marmalade(), `translate(${hx} ${hy + 8}) scale(0.9)`)), ALICE),
  ],
});
