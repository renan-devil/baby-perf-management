import { PAL, hatch, rays, transformPath, tufts } from '../lib.mjs';
import { bear, compose, dot, place, sister, sparkles } from './characters.mjs';

// Snow-White and Rose-Red, 4: spring has come, and the bear must go. As he squeezes out through the
// cottage door, his fur catches on the latch and tears a little, and something underneath shines
// like gold. Snow-White, saying goodbye, sees it and gasps.
const BEAR = 'translate(170 284) scale(-1 1)';
const SNOW = 'translate(364 284) scale(1.3)';

// the cottage wall on the left with its open doorway, under the thatched eaves
const wall = 'M0 60L130 74L130 284';
const eaves = 'M0 34C40 40 100 52 148 70C140 80 120 78 100 74C70 68 30 62 0 58';
const doorway = 'M40 284L40 112C40 98 118 98 118 112';
// the right-hand door post, hidden below where the bear passes in front of it
const post = 'M118 112L118 148';
const doorwayFill = 'M40 284L40 112C40 98 118 98 118 112L118 284Z';
// the latch on the post, a tuft of black fur caught on it, and the golden glint showing through
const latch = 'M113 140L125 140L125 148L113 148Z';
const torn = 'M122 148l7 14l-5 -2l-2 9l-4 -12Z';
const [gx, gy] = [139, 168];
const gold = `M${gx - 15} ${gy}C${gx - 9} ${gy - 10} ${gx + 14} ${gy - 10} ${gx + 18} ${gy}C${gx + 12} ${gy + 10} ${gx - 9} ${gy + 10} ${gx - 15} ${gy}Z`;
const tear = `M${gx - 16} ${gy}l4 -6l4 4l4 -6l4 4l4 -6l4 4l4 -6l4 6M${gx - 14} ${gy + 2}l4 6l4 -4l4 6l4 -4l4 6l4 -4l4 6`;
// the same patch in the bear's own frame, left out of his black fur so the gold shows bright
const hole = transformPath(gold, 'scale(-1 1) translate(-170 -284)');
// spring: flowers in the grass and the sun
const flowerAt = [[180, 290], [214, 280], [254, 292], [300, 280], [390, 278], [20, 292], [160, 274]];
const petals = flowerAt.map(([x, y]) => dot(x - 3, y, 2.4) + dot(x + 3, y, 2.4) + dot(x, y - 3, 2.4) + dot(x, y + 3, 2.4)).join('');
const hearts = flowerAt.map(([x, y]) => dot(x, y, 1.6)).join('');

export default compose({
  title: 'The bear goes away',
  seed: 474,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 284C100 278 200 282 300 276C340 274 370 276 400 274L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.32, d: 'M0 60L130 74L130 284L0 284Z' },
    { c: PAL.ochre, o: 0.85, d: `${eaves}Z` },
    { c: PAL.ink, o: 0.45, d: doorwayFill },
    { c: PAL.slate, o: 0.8, d: latch },
    { c: PAL.ochre, o: 1, d: gold },
    { c: PAL.ochre, o: 0.85, d: dot(350, 50, 20) },
    { c: PAL.rose, o: 0.85, d: petals },
    { c: PAL.ochre, o: 0.95, d: hearts },
  ],
  lines: [wall, eaves, doorway, post, 'M0 284C100 278 200 282 300 276C340 274 370 276 400 274', dot(350, 50, 20)],
  fine: [
    latch,
    torn,
    tear,
    gold,
    'M20 50l-4 -8M50 56l-4 -10M80 62l-3 -10M110 68l-2 -9',
    'M10 120l14 0M10 180l14 0M10 230l14 0',
    petals,
    rays(350, 50, 28, 40, 12, 7),
    tufts([[150, 286], [236, 282], [282, 288], [394, 282], [30, 290]], 9, 5),
    hatch(160, 296, 390, 296, 7, 5, 160, 3),
  ],
  parts: [
    place(bear({ mood: 'kind', hole }), BEAR),
    { fine: [torn], washes: [{ c: PAL.ink, o: 0.6, d: torn }] },
    sparkles([[gx + 8, gy - 26, 8], [gx + 28, gy - 14, 6], [gx - 4, gy - 44, 5], [gx + 24, gy - 40, 4]]),
    place(
      sister({
        who: 'snow',
        mood: 'wow',
        tilt: -6,
        arms: [
          [[-9, -72, 6], [-24, -76, 5.5], [-36, -86, 5]],
          [[9, -72, 6], [14, -62, 5.5], [5, -79, 5]],
        ],
      }),
      SNOW,
    ),
  ],
});
