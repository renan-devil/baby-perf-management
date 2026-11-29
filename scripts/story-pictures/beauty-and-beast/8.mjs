import { PAL, tufts, zed } from '../lib.mjs';
import { beast, beautyHead, cloud, compose, dot, oval, place, roseBush } from './characters.mjs';

// Beauty and the Beast, 8: the dream. Far away at home, Beauty is fast asleep in bed. In a big dream
// cloud above her she sees the Beast lying on the grass in his rose garden, very still and weak, his
// eyes shut and his paws by his sides.
const dream = cloud(246, 112, 140, 88, 20, 10, 6);
const bubbles = `${oval(112, 196, 6, 5)}${oval(126, 182, 8, 7)}`;
const grass = 'M130 184C190 180 300 180 364 186';
// Beauty's bed: two bedposts, the pillow and the blanket
const posts = 'M26 290L26 222M200 290L200 236';
const knobs = `${oval(26, 218, 5, 5)}${oval(200, 232, 5, 5)}`;
const pillow = 'M40 246C34 232 44 222 56 224M104 226C114 224 120 236 116 248';
const blanket = 'M30 254C80 248 150 250 196 258L196 288C150 292 80 292 30 288Z';
const fold = 'M30 266C80 260 150 262 196 270';

export default compose({
  title: 'The Dream',
  seed: 1308,
  washes: [
    { c: PAL.sky, o: 0.22, d: dream },
    { c: PAL.sky, o: 0.35, d: bubbles },
    { c: PAL.green, o: 0.5, d: 'M128 182C190 176 300 176 366 184C360 194 330 200 300 201C240 203 170 202 146 198C136 194 128 188 128 182Z' },
    { c: PAL.sky, o: 0.8, d: blanket },
    { c: PAL.slate, o: 0.2, d: blanket },
    { c: PAL.terracotta, o: 0.8, d: knobs },
  ],
  lines: [posts, blanket],
  fine: [dream, bubbles, grass, knobs, pillow, fold, tufts([[150, 184], [262, 182], [356, 186]], 7, 3), zed(140, 232, 8), zed(156, 214, 10)],
  parts: [
    place(roseBush(56, 34, [[-12, -18], [12, -12, PAL.rose]], 2), 'translate(150 186)'),
    place(roseBush(60, 38, [[-14, -14], [8, -24], [16, -10, PAL.rose]], 5), 'translate(352 186)'),
    place(beast({ mood: 'sleep', tilt: 72 }), 'translate(318 150) rotate(-90) scale(0.7)'),
    place(beautyHead({ mood: 'sleep' }), 'translate(80 228) rotate(-6) scale(1.15)'),
    { glints: [dot(60, 140, 1.2)] },
  ],
});
