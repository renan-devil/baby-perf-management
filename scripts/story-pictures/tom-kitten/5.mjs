import { PAL, transformPath, tufts } from '../lib.mjs';
import { HAT_SHAPE, JACKET_SHAPE, TROUSERS_SHAPE, UPENDED_SHAPE, at, compose, duck, duckShape, duckUpended, floatingJacket, floatingTrousers, place, tomHat, tucker } from './characters.mjs';

// The Tale of Tom Kitten, 5: the three Puddle-Ducks have gone into the pond. Mr Drake, on the left,
// looks round in a puzzle; Jemima is upended in the middle, dabbling, only her tail and feet in the
// air; Rebeccah swims on the right. Tom Kitten's blue jacket and trousers, his straw hat and Moppet's
// tucker have all come off (there were no buttons) and float away on the water.
const pond = 'M20 140C60 112 170 104 250 108C330 112 386 130 392 170C398 220 370 272 300 286C220 300 110 298 50 280C10 266 0 230 4 196C6 170 10 152 20 140Z';
const bank = 'M0 128C40 104 160 92 250 96C330 100 386 112 400 124';

// [transform, duck options] for the two swimming ducks; the waterline is at y = 8 of a duck
const DRAKE = ['translate(112 206) scale(1.04)', { pose: 'swim', drake: true, mood: 'puzzled', tilt: 6 }];
const REBECCAH = ['translate(318 174) scale(-0.84 0.84)', { pose: 'swim', tilt: 4 }];
const JEMIMA = 'translate(212 222) scale(1.1)';

/** Little ripples on the water, centred on (x, y), w wide. */
const ripple = (x, y, w) => `M${x - w} ${y}q${w / 2} 3 ${w} 0q${w / 2} -3 ${w} 0M${x - w * 0.6} ${y + 6}q${w * 0.6} 2.4 ${w * 1.2} 0`;
const waterline = (t) => {
  const [x0, y0] = at(t, -38, 8);
  const [x1] = at(t, 40, 8);
  const [a, b] = [Math.min(x0, x1), Math.max(x0, x1)];
  return `M${a - 8} ${y0}q8 3 16 0M${b - 8} ${y0}q8 3 16 0M${a + 10} ${y0 + 5}C${a + 30} ${y0 + 8} ${b - 30} ${y0 + 8} ${b - 10} ${y0 + 5}`;
};

// the clothes, drifting away
const JACKET = 'translate(286 250) rotate(-10) scale(1.05)';
const TROUSERS = 'translate(358 216) rotate(14) scale(0.95)';
const HAT = 'translate(176 270) rotate(-8) scale(1.05)';
const TUCKER = 'translate(62 248) rotate(12) scale(1.05)';

// everything on the water is left out of the water's washes, so it keeps its own colours
const holes = [
  ...[DRAKE, REBECCAH].map(([t, o]) => transformPath(duckShape({ pose: 'swim', tilt: o.tilt }), t)),
  transformPath(UPENDED_SHAPE, JEMIMA),
  transformPath(JACKET_SHAPE, JACKET),
  transformPath(TROUSERS_SHAPE, TROUSERS),
  transformPath(HAT_SHAPE, HAT),
].join('');

// reeds and bulrushes at the edges of the pond
const reeds = 'M22 150C20 120 22 96 26 70M30 152C32 126 36 104 44 84M14 156C10 134 6 116 0 104M376 140C378 110 376 90 372 66M384 144C388 120 394 104 400 96';
const bulrush = 'M23 76C21 70 22 60 26 56C30 60 30 70 28 76ZM371 72C369 66 370 56 374 52C378 56 378 66 376 72Z';

export default compose({
  title: 'The Puddle-Ducks in the pond',
  seed: 88,
  washes: [
    { c: PAL.green, o: 0.38, d: `M0 128C40 104 160 92 250 96C330 100 386 112 400 124L400 300L0 300Z${pond}`, rule: 'evenodd' },
    { c: PAL.sky, o: 0.7, d: pond + holes, rule: 'evenodd' },
    { c: PAL.slate, o: 0.12, d: pond + holes, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.7, d: bulrush },
  ],
  lines: [pond, bank],
  fine: [
    reeds,
    bulrush,
    waterline(DRAKE[0]),
    waterline(REBECCAH[0]),
    ripple(212, 226, 24),
    ripple(286, 266, 26),
    ripple(358, 234, 18),
    ripple(176, 280, 18),
    ripple(62, 262, 16),
    ripple(150, 150, 14) + ripple(250, 190, 12),
    tufts([[70, 112], [150, 100], [320, 102]], 8, 11),
  ],
  parts: [
    place(duck(DRAKE[1]), DRAKE[0]),
    place(duck(REBECCAH[1]), REBECCAH[0]),
    place(duckUpended(), JEMIMA),
    place(floatingJacket(), JACKET),
    place(floatingTrousers(), TROUSERS),
    place(tomHat(), HAT),
    place(tucker(), TUCKER),
  ],
});
