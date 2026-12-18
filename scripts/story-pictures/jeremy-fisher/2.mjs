import { PAL, rng, transformPath, tufts } from '../lib.mjs';
import { at, basket, compose, coatHole, jeremy, leafBoat, place } from './characters.mjs';

// The Tale of Mr. Jeremy Fisher, 2: Mr. Jeremy stands on his lily-leaf boat and pushes it across the
// pond with a long stick, swish, swish, his fishing basket beside him and the reeds ahead.

const WATER = 150;
const water = `M0 ${WATER}C90 ${WATER - 3} 180 ${WATER + 2} 260 ${WATER}C320 ${WATER - 2} 370 ${WATER + 1} 400 ${WATER}L400 300L0 300Z`;
const shore = `M0 ${WATER}C60 ${WATER - 2} 100 ${WATER - 1} 130 ${WATER}M262 ${WATER}C320 ${WATER - 2} 370 ${WATER + 1} 400 ${WATER}`;

// The boat is gliding to the left; Mr. Jeremy stands in its middle.
const BOAT = 'translate(186 238)';
const J = 'translate(180 194) scale(2)';
const [ax, ay] = at(23, -32, J);
const [bx, by] = at(32, -17, J);
// the long stick through both hands, down into the water behind the boat
const dx = (bx - ax) / (by - ay);
const top = [ax - dx * 14, ay - 14];
const BOT = 282;
const stick = `M${top[0].toFixed(1)} ${top[1].toFixed(1)}L${(ax + dx * (BOT - ay)).toFixed(1)} ${BOT}`;
const stickUnder = `M${(ax + dx * (BOT - ay)).toFixed(1)} ${BOT}`;

// the wake behind the boat (on the right), and swish marks by the stick
const wake = 'M306 262c18 4 40 6 62 4M300 276c22 5 46 6 70 3M300 248c14 2 28 2 40 0';
const swish = 'M300 170c8 -8 18 -10 28 -8M304 182c8 -6 16 -7 24 -5';
// reeds ahead, on the left, standing in the water
const reeds = 'M30 262C28 230 26 200 20 170M44 266C44 232 46 210 52 184M56 262C55 244 52 230 46 216';
const reedHeads = 'M18 172C16 160 19 150 23 152C26 156 24 166 20 174ZM50 186C49 174 53 166 56 168C58 172 56 180 53 188Z';
const reedFill = 'M20 170C26 200 28 230 30 262L34 262C32 230 30 200 23 170ZM52 184C46 210 44 232 44 266L48 266C48 232 50 210 55 184Z';
// a few raindrops still falling
const r = rng(41);
let rain = '';
for (let i = 0; i < 26; i++) {
  const x = 10 + r() * 380;
  const y = 10 + r() * 100;
  if (x > 130 && x < 280 && y > 50) continue;
  const l = 7 + r() * 5;
  rain += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-l * 0.28).toFixed(1)} ${l.toFixed(1)}`;
}
const rings = [[90, 192], [346, 196], [120, 288], [380, 230], [250, 296]]
  .map(([x, y]) => `M${x - 7} ${y}c4 -2.5 10 -2.5 14 0`)
  .join('');

const coat = transformPath(coatHole((WATER - 194) / 2), J);
export default compose({
  title: 'Mr. Jeremy paddles his lily-leaf boat',
  seed: 523,
  washes: [
    { c: PAL.green, o: 0.7, d: reedFill },
    { c: PAL.terracotta, o: 0.75, d: reedHeads },
    { c: PAL.ochre, o: 0.55, d: `${stick}L${(ax + dx * (BOT - ay) + 3).toFixed(1)} ${BOT}L${(top[0] + 3).toFixed(1)} ${top[1].toFixed(1)}Z` },
  ],
  after: [{ c: PAL.sky, o: 0.55, d: water + coat, rule: 'evenodd' }],
  lines: [shore, stick, reeds, reedHeads],
  fine: [wake, swish, rain, rings, stickUnder, tufts([[96, 150], [300, 150], [360, 150]], 8, 6)],
  parts: [
    place(leafBoat(200), BOAT),
    place(basket(), 'translate(118 240) scale(1.4)'),
    place(jeremy({ pose: 'paddle', mood: 'calm', look: [-1.6, 0] }), J),
  ],
});
