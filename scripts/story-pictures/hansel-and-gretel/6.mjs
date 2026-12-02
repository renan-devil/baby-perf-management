import { PAL, hatch } from '../lib.mjs';
import { compose, place, witch } from './characters.mjs';

// Hansel and Gretel, 6: the door of the gingerbread house opens and a very old woman comes out,
// leaning on her crooked stick and smiling a sugary smile; with her other hand she beckons the
// children in.
const W = 'translate(196 284) scale(1.68)';
// the gingerbread wall with an arched doorway (the doorway itself is left as bright paper)
const arch = 'M104 286L104 110C104 20 288 20 288 110L288 286';
const archOuter = 'M88 286L88 108C88 2 304 2 304 108L304 286';
const wallFill = `M0 0L400 0L400 286L0 286Z${archOuter}Z`;
const step = 'M70 286L322 286L330 298L62 298Z';
const lolly = (x, y, c) => ({ x, y, c });
const sweets = [lolly(40, 80, PAL.red), lolly(352, 70, PAL.sky), lolly(30, 200, PAL.green), lolly(362, 190, PAL.ochre), lolly(60, 140, PAL.ochre), lolly(340, 130, PAL.red)];
const swirl = (x, y) => `M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M${x} ${y}q4 -1 3 3q-1 5 -6 3q-5 -3 -2 -8q4 -5 10 -1`;
const sparkles = 'M70 40l0 8M66 44l8 0M330 30l0 8M326 34l8 0M372 250l0 8M368 254l8 0M20 250l0 8M16 254l8 0';

export default compose({
  title: 'The old woman in the doorway',
  seed: 5106,
  washes: [
    { c: PAL.terracotta, o: 0.6, d: wallFill, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.55, d: wallFill, rule: 'evenodd' },
    { c: PAL.rose, o: 0.75, d: `${archOuter}L288 286L288 110C288 20 104 20 104 110L104 286Z` },
    { c: PAL.grey, o: 0.5, d: step },
    ...sweets.map(({ x, y, c }) => ({ c, o: 0.85, d: `M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z` })),
  ],
  lines: [arch, archOuter, step],
  fine: [
    ...sweets.map(({ x, y }) => swirl(x, y)),
    ...sweets.map(({ x, y }) => `M${x} ${y + 9}L${x} ${y + 30}`),
    'M20 30l14 0M360 230l14 0M44 250l12 0',
    hatch(80, 292, 320, 292, 12, 6, 160, 3),
  ],
  once: `<path d="${sparkles}" stroke-width="1.4"/>`,
  parts: [
    place(
      witch({
        mood: 'sweet',
        arms: [
          [[-17, -84, 9], [-28, -92, 8.5], [-32, -106, 8]],
          [[17, -84, 9], [24, -72, 8.5], [30, -62, 8]],
        ],
      }),
      W,
    ),
  ],
});
