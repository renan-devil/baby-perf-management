import { PAL, hatch } from '../lib.mjs';
import { G_LEGS, K_LEGS, compose, gerda, kai, leaf, merge, place, rose } from './characters.mjs';

// The Snow Queen, 1 (cover): high up under the roofs, Gerda and Kai sit together on a little bench
// between their two windows, under the rose bush that grows from the two wooden boxes.
const K = 'translate(178 250) scale(1.3)';
const G = 'translate(224 250) scale(1.3)';

// the two attic windows, each in its own bit of wall under a roof
const wallL = 'M0 70L66 40L66 258L0 258Z';
const wallR = 'M400 70L334 40L334 258L400 258Z';
const roofL = 'M-4 74L70 36M0 60L66 30L74 36';
const roofR = 'M404 74L330 36M400 60L334 30L326 36';
const winL = 'M12 112L56 112L56 196L12 196ZM34 112L34 196M12 154L56 154';
const winR = 'M344 112L388 112L388 196L344 196ZM366 112L366 196M344 154L388 154';
const sillL = 'M6 196L62 196L62 204L6 204Z';
const sillR = 'M338 196L394 196L394 204L338 204Z';
// the gutter they sit above, the roof falling away to the street below
const ledge = 'M0 258L400 258M0 266L400 266';
const roofFill = 'M0 266L400 266L400 300L0 300Z';
// distant roofs and chimneys
const town = 'M70 214L96 196L122 214M250 214L282 190L314 214M110 214L110 200L118 200L118 208M300 198L300 184L308 184L308 194';
// the rose boxes and the bench
const boxL = 'M68 226L140 226L136 258L72 258Z';
const boxR = 'M260 226L332 226L328 258L264 258Z';
const boxGrain = 'M76 238l52 0M78 248l48 0M268 238l52 0M270 248l48 0';
const bench = 'M142 211L156 211M199 211L203 211M246 211L258 211M146 211L146 258M254 211L254 258';
// the rose stems arch over the children's heads
const stems = 'M104 226C96 170 110 104 160 74C182 62 214 60 238 70C290 92 306 170 296 226M110 226C112 180 126 130 168 98M290 226C286 182 272 132 232 100';

const roses = [
  [100, 196, 8], [98, 154, 9], [112, 116, 9], [138, 88, 8], [170, 70, 9], [204, 64, 8.5], [236, 70, 9],
  [266, 88, 8], [288, 120, 9], [300, 158, 9], [298, 198, 8], [126, 140, 6.5], [274, 140, 6.5], [154, 104, 6],
];
const leaves = [
  [104, 180, 200], [90, 136, 230], [124, 100, 250], [156, 80, 280], [190, 60, 300], [222, 64, 330], [254, 76, 330],
  [280, 104, 10], [306, 140, 0], [296, 178, -20], [120, 160, 20], [280, 160, 160], [180, 92, 40], [228, 90, 120],
];

export default compose({
  title: 'Gerda and Kai sit together among the roses',
  seed: 9101,
  washes: [
    { c: PAL.sky, o: 0.3, d: 'M66 60C110 40 160 52 200 40C250 30 300 48 334 44L334 214L66 214Z' },
    { c: PAL.slate, o: 0.32, d: 'M66 214L70 214L96 196L122 214L250 214L282 190L314 214L334 214L334 258L66 258Z' },
    { c: PAL.ochre, o: 0.35, d: wallL + wallR },
    { c: PAL.terracotta, o: 0.7, d: 'M-4 74L70 36L66 30L0 60ZM404 74L330 36L334 30L400 60Z' },
    { c: PAL.sky, o: 0.45, d: 'M12 112L56 112L56 196L12 196ZM344 112L388 112L388 196L344 196Z' },
    { c: PAL.terracotta, o: 0.6, d: roofFill },
    { c: PAL.grey, o: 0.3, d: roofFill },
    { c: PAL.terracotta, o: 0.55, d: boxL + boxR + sillL + sillR },
    { c: PAL.ochre, o: 0.6, d: boxL + boxR + 'M142 209L258 209L258 213L142 213Z' },
    { c: PAL.green, o: 0.6, d: 'M72 228C80 220 130 220 138 228ZM262 228C270 220 322 220 330 228Z' },
  ],
  lines: [wallL, wallR, roofL, roofR, winL, winR, sillL, sillR, ledge, boxL, boxR, bench],
  fine: [
    town,
    boxGrain,
    stems,
    hatch(10, 280, 390, 286, 18, 8, 160, 4),
    'M20 128l10 -6M350 130l10 -6M24 170l8 -4M354 172l8 -4',
  ],
  parts: [
    ...leaves.map(([x, y, a]) => leaf(x, y, a, 11)),
    ...roses.map(([x, y, r], i) => rose(x, y, r, i % 3 === 1 ? PAL.red : PAL.rose)),
    place(kai({ mood: 'happy', tilt: -5, legs: K_LEGS.sit }), K),
    place(
      gerda({
        mood: 'shut',
        tilt: 6,
        legs: G_LEGS.sit,
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-17, -40, 6]],
          [[13, -60, 7], [17, -50, 6.5], [12, -42, 6]],
        ],
      }),
      G,
    ),
    merge(rose(240, 196, 5, PAL.red)),
  ],
});
