import { PAL, hatch } from '../lib.mjs';
import { DWARVES, bed, compose, oval, place } from './characters.mjs';

// Snow White, 4: inside the little cottage everything is small and neat: seven little plates and
// seven little cups on the table, and seven little beds in a row against the wall.
const floor = 'M0 192C100 190 300 194 400 191';
const top = 'M28 226C120 220 280 220 372 226L380 252C280 258 120 258 20 252Z';
const edge = 'M20 252L20 260C120 266 280 266 380 260L380 252';
const legs = 'M34 262L32 298M366 262L368 298M120 266L120 298M280 266L280 298';
const xs = [0, 1, 2, 3, 4, 5, 6].map((i) => 56 + i * 48);
const plates = xs.map((x) => oval(x, 240, 15, 5.5)).join('');
const inner = xs.map((x) => oval(x, 240, 9, 3.2)).join('');
const cup = (x) => `M${x + 12} 223L${x + 25} 223L${x + 24} 238C${x + 22} 240.5 ${x + 15} 240.5 ${x + 13} 238Z`;
const cups = xs.map(cup);
const handles = xs.map((x) => `M${x + 25} 227q6 1 -1 7`).join('');
const spoons = xs.map((x) => `M${x - 21} 236l-3 10`).join('');
const win = 'M176 40L224 40L224 92L176 92Z';

export default compose({
  title: 'Inside the cottage: seven little plates, seven little cups and seven little beds',
  seed: 7304,
  washes: [
    { c: PAL.ochre, o: 0.22, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.2, d: `${floor}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.55, d: win },
    { c: PAL.terracotta, o: 0.6, d: top + cups.join('') + `${edge}Z`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: top + cups.join(''), rule: 'evenodd' },
  ],
  after: [...xs.map((x, i) => ({ c: DWARVES[i].cap, o: 0.85, d: cups[i] }))],
  whites: plates,
  lines: [floor, top, edge, legs, win],
  fine: [
    'M200 40L200 92M176 66L224 66',
    plates,
    inner,
    cups.join(''),
    handles,
    spoons,
    'M60 230l40 -1M240 229l50 0',
    hatch(10, 196, 390, 200, 14, 6, 170, 3),
  ],
  parts: xs.map((x, i) => place(bed(DWARVES[i].cap), `translate(${x} 188)`)),
});
