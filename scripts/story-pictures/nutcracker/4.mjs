import { PAL, hatch } from '../lib.mjs';
import { M_ARMS, compose, marie, nutcracker, place } from './characters.mjs';

// The Nutcracker, 4: Marie has tied her white ribbon round the Nutcracker's chin and tucks him into
// the doll's little bed, the blanket pulled up to his nose.
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
// the doll's bed, seen from its foot: two posts, a curved headboard rail, the quilt and the pillow
const postL = 'M206 262L206 92C206 85 216 85 216 92L216 262';
const postR = 'M334 262L334 92C334 85 344 85 344 92L344 262';
const rail = 'M216 104C240 88 310 88 334 104L334 116C310 100 240 100 216 116Z';
const pillow = 'M220 186C216 166 232 156 250 156M300 156C318 156 334 166 330 186';
const quilt = 'M212 182C250 176 300 176 338 182L342 236C300 242 250 242 208 236Z';
const sheet = 'M212 182C250 176 300 176 338 182L339 194C300 188 250 188 211 194Z';
const frame = 'M204 236L346 236L346 250L204 250Z';
// little hearts on the quilt
const heart = (x, y) => `M${x} ${y + 4}C${x - 6} ${y} ${x - 5} ${y - 5} ${x} ${y - 2}C${x + 5} ${y - 5} ${x + 6} ${y} ${x} ${y + 4}Z`;
const hearts = [heart(236, 212), heart(275, 222), heart(314, 210), heart(256, 204), heart(296, 228)].join('');

export default compose({
  title: 'Marie tucks the Nutcracker into the doll’s bed',
  seed: 8104,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.8, d: `${postL}Z${postR}Z${rail}${frame}` },
    { c: PAL.sky, o: 0.7, d: quilt },
    { c: PAL.rose, o: 0.9, d: hearts },
  ],
  lines: [floor, postL, postR, rail, frame, quilt],
  fine: [pillow, sheet, hearts, 'M206 250L206 262M344 250L344 262', hatch(10, 284, 380, 286, 12, 7, 165, 4)],
  parts: [
    place(nutcracker({ mood: 'sleep', head: 'tucked', withRibbon: true }), 'translate(275 293) scale(1.1)'),
    place(
      marie({
        mood: 'happy',
        tilt: 10,
        arms: [M_ARMS.down[0], [[13, -60, 7], [28, -58, 6.5], [42, -42, 6]]],
      }),
      'translate(136 262) scale(1.9)',
    ),
  ],
});
