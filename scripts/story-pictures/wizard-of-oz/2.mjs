import { PAL, hatch } from '../lib.mjs';
import { compose, dorothyHead, merge, oval, place, totoHead } from './characters.mjs';

// The Wonderful Wizard of Oz, 2: the cyclone. The little wooden house spins high up in the
// whirling grey wind, tipped on its side; at the window, Dorothy holds Toto tight and the two of
// them look out, round-eyed. Leaves, a bucket and a little chair fly round with the wind.

// ---- the little one-room house (centre of the walls at 0,0), drawn upright, then tipped ----
const walls = 'M-56 -34L56 -34L56 44L-56 44Z';
const roof = 'M-66 -32L0 -78L66 -32Z';
const chimney = 'M30 -57L30 -82L42 -82L42 -49';
const door = 'M18 4L40 4L40 44L18 44Z';
const win = 'M-50 -24L14 -24L14 30L-50 30Z';
const planks = 'M14 -16L18 -16M42 -16L56 -16M42 2L56 2M42 20L56 20M14 20L18 20M-56 38L18 38M-56 -30L56 -30';
const sill = 'M-54 30L18 30L18 35L-54 35Z';
// Dorothy and Toto inside the window: her head and the top of her dress, Toto's head beside her
const dress = 'M-45 30C-45 20 -41 14 -33 12L-19 12C-11 14 -7 20 -7 30Z';
const collar = 'M-34 12.4C-32 17 -28 17 -26 14.6C-24 17 -20 17 -18 12.4C-23 11.4 -29 11.4 -34 12.4Z';
const people = merge(
  { lines: [dress], fine: [collar, 'M-43 24l34 0M-40 18l30 0M-36 14l0 16M-26 14l0 16M-16 14l0 16'], washes: [{ c: PAL.sky, o: 0.7, d: dress }], whites: [collar] },
  place(dorothyHead({ mood: 'wow', look: 1 }), 'translate(-28 -4) scale(1.05)'),
  place(totoHead({ mood: 'happy' }), 'translate(2 14) scale(1.2)'),
);
const house = merge(
  {
    lines: [walls, roof, chimney, door, win],
    fine: [planks, sill, oval(35, 24, 1.5, 1.5), '', 'M-56 -34L56 -34'],
    washes: [
      { c: PAL.terracotta, o: 0.55, d: `${walls}${win}`, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.45, d: `${walls}${win}`, rule: 'evenodd' },
      { c: PAL.slate, o: 0.8, d: `${roof}M30 -57L30 -82L42 -82L42 -49Z` },
      { c: PAL.terracotta, o: 0.6, d: door + sill },
    ],
  },
  people,
);

// ---- the whirling wind: grey curling bands all round, and some flying things ----
const swirls = [
  'M40 70C120 20 300 20 360 80C390 110 370 150 330 160',
  'M20 170C10 230 120 270 220 262C300 256 360 220 380 180',
  'M70 230C30 200 30 140 70 110',
  'M330 40C380 60 396 110 386 150',
  'M110 46C170 24 250 26 300 46',
  'M60 260C120 290 250 292 320 270',
];
const bands = 'M40 70C120 20 300 20 360 80C390 110 370 150 330 160C350 140 360 110 340 90C290 44 130 40 60 82ZM20 170C10 230 120 270 220 262C300 256 360 220 380 180C362 230 300 270 220 276C120 282 4 240 20 170Z';
const leaf = (x, y, r) => place({ lines: ['M-6 0C-4 -5 4 -5 6 0C4 5 -4 5 -6 0Z'], fine: ['M-6 0L6 0'], washes: [{ c: PAL.green, o: 0.85, d: 'M-6 0C-4 -5 4 -5 6 0C4 5 -4 5 -6 0Z' }] }, `translate(${x} ${y}) rotate(${r}) scale(1.3)`);
const bucket = place({ lines: ['M-8 -8L8 -8L6 8L-6 8Z', 'M-8 -8C-8 -18 8 -18 8 -8'], fine: [oval(0, -8, 8, 2)], washes: [{ c: PAL.grey, o: 0.8, d: 'M-8 -8L8 -8L6 8L-6 8Z' }] }, 'translate(338 214) rotate(30)');
const chair = place(
  { lines: ['M-8 -20L-8 10M8 -20L8 10M-8 -2L8 -2M-8 -20L8 -20', 'M-8 -2L-10 10M8 -2L10 10'], fine: ['M-8 -12L8 -12'], washes: [{ c: PAL.ochre, o: 0.7, d: 'M-9 -4L9 -4L9 0L-9 0Z' }] },
  'translate(66 150) rotate(-40)',
);

export default compose({
  title: 'The house in the cyclone',
  seed: 802,
  washes: [
    { c: PAL.grey, o: 0.5, d: bands },
    { c: PAL.slate, o: 0.28, d: bands },
  ],
  lines: swirls.slice(0, 2),
  fine: [...swirls.slice(2), 'M96 100q20 -14 40 -10M276 236q24 -6 40 -24M120 250q-20 -6 -30 -20', hatch(140, 70, 260, 66, 5, 10, 160, 3)],
  parts: [place(house, 'translate(200 160) rotate(-16) scale(1.45)'), leaf(110, 74, 20), leaf(300, 120, -40), leaf(90, 210, 60), leaf(250, 262, 10), bucket, chair],
});
