import { K_NOSE, at, compose, dot, grasshopper, kingHead, place } from './characters.mjs';

// The Leaping Match, 4: Splat! The Grasshopper lands right on the end of the King's big round nose,
// his hind leg still kicked up behind him, and the King, seen close up, goes cross-eyed looking at
// him, his mouth a surprised "o". A dotted line shows the Grasshopper's jump coming in from the left.
const HEAD = 'translate(200 202) scale(4.1)';
const [nx, ny] = at(K_NOSE[0], K_NOSE[1] - 4.2, HEAD); // the top of his nose
const HOPPER = `translate(${nx - 2} ${ny + 1}) scale(0.92)`;

// his jump: a dotted arc from the bottom left, over and down towards the King's nose
const jump = [];
for (let i = 0; i <= 12; i++) {
  const t = (i / 12) * 0.86;
  const x = (1 - t) ** 2 * 20 + 2 * t * (1 - t) * 90 + t * t * 165;
  const y = (1 - t) ** 2 * 292 + 2 * t * (1 - t) * -40 + t * t * 120;
  jump.push(`<path d="${dot(Math.round(x * 10) / 10, Math.round(y * 10) / 10, 1.8)}"/>`);
}

export default compose({
  title: 'The Grasshopper lands on the King’s nose',
  seed: 7104,
  // splat: little bursts each side of his feet
  fine: [`M${nx - 16} ${ny + 2}l-10 -4M${nx - 17} ${ny + 9}l-10 2M${nx + 16} ${ny + 2}l10 -4M${nx + 17} ${ny + 9}l10 2`],
  fills: jump.join(''),
  parts: [place(kingHead({ look: 'cross' }), HEAD), place(grasshopper({ pose: 'land' }), HOPPER)],
});
