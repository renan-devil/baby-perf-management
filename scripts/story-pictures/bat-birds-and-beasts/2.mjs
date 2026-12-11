import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { BEAR_SHOULDER, EAGLE_SHOULDER, bear, compose, dot, eagle, flyingBat, place } from './1.mjs';

// The Bat, the Birds and the Beasts, 2: in the evening, the Birds and the Beasts make friends again:
// the cover's Eagle and Bear shake wing and paw, smiling, while the little Bat flies away all alone
// across the big round moon.

// The same Eagle and Bear as on the cover, a little smaller; his wing turned up a little and the
// Bear's arm down a little, so that wing and paw meet in the middle.
const ET = 'translate(120 268) scale(0.92)';
const BT = 'translate(291 267) scale(0.92)';
const wingUp = `rotate(-10 ${EAGLE_SHOULDER[0]} ${EAGLE_SHOULDER[1]})`;
const armDown = `rotate(-18 ${BEAR_SHOULDER[0]} ${BEAR_SHOULDER[1]})`;
// where wing and paw meet
const [HX, HY] = [196, 168];

// The Bat flies off up to the right, towards the moon, with a dotted trail behind him.
const BATT = 'translate(282 58) rotate(-8) scale(1.1)';
const moon = dot(366, 42, 25);
const craters = dot(374, 32, 4) + dot(356, 50, 2.6) + dot(376, 56, 3);
const trail = 'M178 116C192 94 210 80 232 72';
const flapMarks = 'M222 36c-4 3 -6 8 -5 13M216 30c-6 5 -8 12 -7 19';

/** A little four-pointed star twinkle. */
const star = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}`;
const stars = [star(36, 30, 5), star(104, 20, 4), star(166, 46, 5), star(24, 104, 4), star(84, 74, 3.5), star(384, 100, 4), star(140, 90, 3.5), star(330, 14, 3.5)];

const ground = 'M0 268C70 265 150 270 230 267C300 265 350 269 400 266';
// the evening sky: a loose wash over the top, above the two friends' heads
const sky =
  'M0 0L400 0L400 130C380 138 364 124 356 104C346 84 318 74 290 76C262 78 248 84 238 98C226 112 206 104 186 112C162 120 140 110 116 118C90 126 70 116 48 126C30 134 14 130 0 136Z';

export default compose({
  title: 'Friends again',
  seed: 4402,
  washes: [
    { c: PAL.slate, o: 0.32, d: sky },
    { c: PAL.sky, o: 0.3, d: sky },
    { c: PAL.ochre, o: 0.6, d: moon },
    { c: PAL.ochre, o: 0.35, d: craters },
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.2, d: `${ground}L400 300L0 300Z` },
  ],
  lines: [moon, ground],
  fine: [
    craters,
    ...stars,
    flapMarks,
    rays(HX, HY, 16, 26, 9, 5, 20),
    hatch(20, 288, 380, 290, 10, 6, 160, 6),
    tufts([[22, 268], [200, 268], [236, 267], [388, 266]], 9, 8),
  ],
  once: `<path d="${trail}" stroke-dasharray="2 7"/>`,
  parts: [place(eagle({ mood: 'happy', wing: wingUp }), ET), place(bear({ mood: 'happy', arm: armDown }), BT), place(flyingBat({ mood: 'sad' }), BATT)],
});
