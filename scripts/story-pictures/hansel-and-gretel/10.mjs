import { PAL, hatch, tufts } from '../lib.mjs';
import { at, compose, father, gretel, hansel, mother, pearl, place } from './characters.mjs';

// Hansel and Gretel, 10: home at last! At the cottage door Mother and Father hug Hansel and Gretel,
// and the pearls and jewels the children brought from the old woman's house roll out of Gretel's
// apron onto the ground.
const S = 1.25;
const F = `translate(126 274) scale(${S})`;
const Hn = `translate(185 274) scale(${S})`;
const Gr = `translate(250 274) scale(${S})`;
const M = `translate(316 274) scale(${S})`;
const ground = 'M0 274C100 270 200 276 300 272C340 271 370 272 400 272';
// the cottage on the left: wall, thatched roof and the open door
const wall = 'M88 274L88 96';
const wallFill = 'M0 96L88 96L88 274L0 274Z';
const roof = 'M-6 100L96 100L70 40L-6 40';
const thatch = 'M10 50l-4 12M26 46l-4 14M42 48l-4 14M58 50l-4 14M74 64l-4 14M18 76l-4 14M36 74l-4 14M54 78l-4 14';
const doorway = 'M18 274L18 150C18 124 70 124 70 150L70 274';
const doorwayFill = `${doorway}Z`;
const doorLeaf = 'M18 274L18 150L4 156L4 278Z';
const step = 'M10 274L80 274L84 282L6 282Z';
// Gretel's apron gathered up into a pouch, and the pearls rolling out of it
const [ax, ay] = at(0, -22, Gr);
const pouch = `M${ax - 16} ${ay - 6}C${ax - 18} ${ay + 10} ${ax + 18} ${ay + 10} ${ax + 17} ${ay - 6}`;
const pearls = [
  pearl(ax - 8, ay - 4, 4.4),
  pearl(ax + 2, ay - 5, 4.4),
  pearl(ax + 11, ay - 3, 4.2),
  pearl(ax + 20, ay + 6, 4.4),
  pearl(ax + 27, ay + 18, 4.4),
  pearl(ax + 30, ay + 31, 4.6),
  // the ones that have rolled away over the grass, in front of everyone's feet
  pearl(ax + 22, ay + 46, 5),
  pearl(ax + 44, ay + 44, 5),
  pearl(ax + 64, ay + 48, 4.6),
  pearl(ax - 4, ay + 48, 5),
  pearl(ax - 28, ay + 45, 4.8),
  pearl(ax - 52, ay + 49, 4.6),
  pearl(ax + 8, ay + 54, 4.6),
];
const roll = `M${ax + 74} ${ay + 48}l8 0M${ax + 72} ${ay + 42}l6 0M${ax - 62} ${ay + 49}l-8 0M${ax - 62} ${ay + 43}l-6 0`;
// hearts of happiness over their heads
const heart = (x, y, s) => `M${x} ${y + s}C${x - s * 1.6} ${y - s * 0.2} ${x - s * 0.8} ${y - s * 1.4} ${x} ${y - s * 0.5}C${x + s * 0.8} ${y - s * 1.4} ${x + s * 1.6} ${y - s * 0.2} ${x} ${y + s}Z`;
const hearts = heart(200, 136, 6) + heart(230, 120, 8) + heart(262, 140, 5);

export default compose({
  title: 'Home at last',
  seed: 5110,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.45, d: wallFill },
    { c: PAL.ochre, o: 0.8, d: `${roof}Z` },
    { c: PAL.terracotta, o: 0.3, d: `${roof}Z` },
    { c: PAL.slate, o: 0.7, d: doorwayFill },
    { c: PAL.terracotta, o: 0.8, d: doorLeaf },
    { c: PAL.grey, o: 0.5, d: step },
    { c: PAL.red, o: 0.75, d: hearts },
  ],
  lines: [ground, wall, roof, doorway, doorLeaf, step],
  fine: [thatch, hearts, roll, 'M8 200l6 0M8 236l6 0', hatch(330, 290, 390, 292, 4, 6, 160, 3), tufts([[340, 274], [384, 272], [100, 276]], 9, 5)],
  parts: [
    place(
      father({
        mood: 'shut',
        arms: [
          [[-20, -110, 10], [-25, -92, 9.5], [-27, -74, 9]],
          [[20, -110, 10], [30, -92, 9.5], [36, -67, 9]],
        ],
      }),
      F,
    ),
    place(
      mother({
        mood: 'shut',
        arms: [
          [[-18, -102, 9], [-30, -88, 8.5], [-39, -64, 8]],
          [[18, -102, 9], [24, -86, 8.5], [20, -70, 8]],
        ],
      }),
      M,
    ),
    place(
      hansel({
        mood: 'laugh',
        arms: [
          [[-13, -60, 7], [-20, -58, 6.5], [-27, -60, 6]],
          [[13, -60, 7], [19, -50, 6.5], [23, -42, 6]],
        ],
      }),
      Hn,
    ),
    place(
      gretel({
        mood: 'laugh',
        arms: [
          [[-13, -60, 7], [-19, -50, 6.5], [-23, -42, 6]],
          [[13, -60, 7], [19, -44, 6.5], [16, -28, 6]],
        ],
      }),
      Gr,
    ),
    { lines: [pouch], washes: [{ c: PAL.grey, o: 0.2, d: `${pouch}Z` }], whites: [`${pouch}Z`] },
    ...pearls,
  ],
});
