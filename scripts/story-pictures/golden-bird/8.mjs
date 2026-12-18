import { PAL, hatch, tufts, zed } from '../lib.mjs';
import { compose, dot, fox, oval, place, prince, sparkle } from './characters.mjs';

// The Golden Bird, 8: by moonlight the fox digs away the great hill with its paws, sending earth
// flying, while the prince sleeps. Scritch, scratch, scritch!
const ground = 'M10 262C100 259 200 263 300 260C340 259 370 261 392 260';
// the great hill, with a big bite already dug out of its side where the fox is working
const hill = 'M256 260C258 238 266 226 280 218C272 196 276 168 294 146C314 122 344 110 366 112C384 116 392 140 392 180C392 220 390 246 390 260';
const hillFill = `${hill}Z`;
// the moon and its light
const moon = oval(96, 60, 24, 24);
const night = 'M20 150C14 110 26 50 70 30C130 8 240 14 300 20C350 26 384 50 386 90C388 104 386 110 380 112C350 106 314 122 294 146C280 160 270 170 256 160C200 140 100 160 20 150Z';
// clods of earth flying back over the fox
const clods = [[170, 140, 7], [140, 164, 6], [200, 112, 6], [128, 124, 5], [178, 176, 5], [226, 96, 5], [104, 150, 4]];
const arcs = 'M250 222C226 170 200 146 178 140M254 230C220 196 180 176 148 166M252 214C240 150 222 112 206 110';

export default compose({
  title: 'By moonlight the fox digs away the hill while the prince sleeps',
  seed: 4108,
  washes: [
    { c: PAL.slate, o: 0.38, d: night + moon, rule: 'evenodd' },
    { c: PAL.sky, o: 0.3, d: night + moon, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: moon },
    { c: PAL.green, o: 0.55, d: hillFill },
    { c: PAL.terracotta, o: 0.45, d: 'M256 260C258 238 266 226 280 218C290 230 288 248 282 260Z' },
    { c: PAL.terracotta, o: 0.6, d: clods.map(([x, y, r]) => dot(x, y, r)).join('') },
    { c: PAL.grey, o: 0.4, d: clods.map(([x, y, r]) => dot(x, y, r)).join('') },
    { c: PAL.green, o: 0.35, d: `${ground}L392 284C300 288 100 288 10 284Z` },
  ],
  lines: [ground, hill, moon],
  fine: [
    ...clods.map(([x, y, r]) => dot(x, y, r)),
    'M268 236l8 4M270 248l8 0M264 224l6 6',
    sparkle(200, 40, 5),
    sparkle(300, 60, 4),
    sparkle(30, 100, 4),
    hatch(20, 274, 380, 274, 12, 7, 168, 4),
    tufts([[300, 124], [350, 110], [380, 260]], 9, 7),
    zed(72, 204, 7),
    zed(62, 182, 9),
    zed(74, 154, 12),
  ],
  once: `<path d="${arcs}" stroke-dasharray="2 6"/>`,
  parts: [
    place(prince({ mood: 'sleep' }), 'translate(152 238) rotate(-90) scale(0.82)'),
    place(
      fox({
        mood: 'shut',
        head: [48, -52, 24],
        tail: [[-28, -42, 12], [-40, -56, 18], [-46, -72, 20], [-44, -90, 15], [-38, -102, 6]],
        legs: [
          [[-18, -34, 10], [-24, -18, 7.5], [-26, -2, 7]],
          [[-10, -32, 9], [-6, -16, 7], [-8, -2, 7]],
          [[14, -34, 9], [26, -40, 7.5], [40, -32, 7]],
          [[24, -36, 9], [36, -24, 7.5], [42, -8, 7]],
        ],
      }),
      'translate(226 262) scale(1.05)',
    ),
  ],
});
