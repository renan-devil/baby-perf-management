import { PAL } from '../lib.mjs';
import { compose, dot, jeremy, leafBoat, oval, place } from './characters.mjs';

// The Tale of Mr. Jeremy Fisher, 4: ker-pflop! An enormous trout leaps right out of the pond with its
// mouth wide open, and Mr. Jeremy goes head over heels off his lily leaf. Funny, not frightening: the
// trout is round-eyed and goofy, with no teeth.

const WATER = 206;
const water = `M0 ${WATER}C90 ${WATER - 3} 180 ${WATER + 2} 260 ${WATER}C320 ${WATER - 2} 370 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const shore = `M0 ${WATER}C20 ${WATER - 1} 40 ${WATER - 1} 50 ${WATER}`;

// The trout, facing left, centre at (0, 0), about 190 long: a fat curved body, a big open mouth,
// a round surprised eye, fins and a forked tail; green-and-ochre back, a rosy stripe, spots.
const body =
  'M-56 2L-96 -22C-82 -38 -40 -42 0 -40C36 -38 60 -24 72 -8L98 -32C92 -12 92 12 98 32L72 8C60 26 36 38 0 38C-40 38 -68 36 -90 28Z';
const mouth = 'M-56 2L-96 -22C-102 -2 -99 14 -90 28Z';
const back = 'M-96 -22C-82 -38 -40 -42 0 -40C36 -38 60 -24 72 -8C40 -14 0 -16 -40 -12C-60 -10 -76 -14 -96 -22Z';
const stripe = 'M-44 -4C-10 -10 30 -8 70 0C30 4 -10 6 -44 4Z';
const gill = 'M-46 -26C-38 -10 -38 10 -44 28';
const dorsal = 'M-14 -40L-2 -56C8 -54 18 -48 24 -38';
const fin = 'M-26 18L-16 34C-10 32 -6 26 -4 18';
const tailLines = 'M78 -10L92 -22M78 0L92 0M78 10L92 22';
const spots = [[-20, -24], [0, -28], [20, -22], [40, -18], [-6, 20], [16, 22], [36, 16], [-30, -16]]
  .map(([x, y]) => dot(x, y, 1.7))
  .join('');
const EYE = [-54, -22];
const trout = {
  lines: [body, dorsal, fin],
  fine: [gill, tailLines, mouth, dot(EYE[0], EYE[1], 7.5), 'M-64 -32q8 -6 16 -2'],
  washes: [
    { c: PAL.green, o: 0.7, d: body },
    { c: PAL.ochre, o: 0.55, d: back },
    { c: PAL.rose, o: 0.8, d: stripe },
    { c: PAL.ochre, o: 0.6, d: `${dorsal}Z${fin}Z` },
    { c: PAL.red, o: 0.85, d: mouth },
    { c: PAL.rose, o: 0.9, d: oval(-86, 6, 5, 7) },
    { c: PAL.terracotta, o: 0.8, d: spots },
  ],
  whites: [dot(EYE[0], EYE[1], 7.5)],
  fills: [dot(EYE[0] - 3, EYE[1] - 1.5, 3.4)],
  glints: [dot(EYE[0] - 4.2, EYE[1] - 2.8, 1)],
};
const T = 'translate(282 160) rotate(26) scale(1.08)';

// Mr. Jeremy, head over heels in the air in front of the trout's mouth
const J = 'translate(104 80) rotate(200) scale(1.5)';
// his lily leaf tipped up on its edge at the left
const BOAT = 'translate(78 222) rotate(-18)';
// the splash where the trout burst out of the water, with flying drops
const splash = 'M300 210C304 190 312 184 318 196C322 176 332 172 336 192C342 178 352 180 354 198C362 186 374 190 374 206';
const drops = dot(292, 178, 2.6) + dot(384, 170, 2.4) + dot(390, 192, 2) + dot(300, 158, 1.8) + dot(372, 150, 2);
// ripples spreading from the splash
const ripples = 'M270 222c20 6 60 8 120 2M290 236c20 4 60 5 90 0M30 270c12 -3 26 -3 38 0M320 262c14 -3 30 -3 44 0M140 286c12 -3 26 -3 38 0';
const spin = 'M32 124C18 102 24 64 50 48M50 48l-10 1M50 48l-3 9';

export default compose({
  title: 'An enormous trout leaps out of the pond',
  seed: 541,
  washes: [{ c: PAL.sky, o: 0.45, d: `${splash}Z` }],
  after: [{ c: PAL.sky, o: 0.55, d: water }],
  lines: [shore, splash],
  fine: [drops, ripples, spin],
  parts: [
    place(leafBoat(150), BOAT),
    place(trout, T),
    place(jeremy({ pose: 'tumble', mood: 'wow', look: [1.6, 0] }), J),
  ],
});
