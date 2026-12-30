import { PAL, transformPath } from '../lib.mjs';
import { P_LAP, SKIP_PAINT, at, compose, dot, oval, place, princess, skipjack } from './characters.mjs';

// The Leaping Match, 5: Ping! The Skipjack gives a funny little hop sideways and lands right in the
// Princess's lap, and she flings up her arms and laughs and laughs. A dotted line shows his hop.
const PRINCESS = 'translate(212 292) scale(2)';
const [lx, ly] = at(P_LAP[0], P_LAP[1], PRINCESS);
const SKIP = `translate(${lx - 2} ${ly + 6}) rotate(-8) scale(1.2)`;
// his stick and wax, in her own coordinates (undoing PRINCESS), are left unpainted in her skirt so
// they keep their own colours
const hole = transformPath(SKIP_PAINT, `scale(0.5) translate(-212 -292) ${SKIP}`);
const floor = 'M0 270C120 266 280 268 400 266L400 300L0 300Z';

// his hop: a little dotted arc coming in from the left
const hop = [];
for (let i = 0; i <= 9; i++) {
  const t = (i / 9) * 0.8;
  const x = (1 - t) ** 2 * 30 + 2 * t * (1 - t) * 90 + t * t * (lx - 40);
  const y = (1 - t) ** 2 * 268 + 2 * t * (1 - t) * 120 + t * t * (ly - 20);
  hop.push(`<path d="${dot(Math.round(x * 10) / 10, Math.round(y * 10) / 10, 1.8)}"/>`);
}

export default compose({
  title: 'The Skipjack lands in the Princess’s lap',
  seed: 7105,
  washes: [
    { c: PAL.ochre, o: 0.3, d: floor },
    { c: PAL.slate, o: 0.35, d: oval(212, 293, 76, 6) },
  ],
  fine: [
    // ha ha ha: bursts of laughter each side of her head
    'M100 40l-12 -8M94 58l-14 0M100 76l-12 8M324 40l12 -8M330 58l14 0M324 76l12 8',
    // ping! little marks where he landed
    `M${lx - 30} ${ly - 30}l-8 -6M${lx + 30} ${ly - 32}l8 -6M${lx - 34} ${ly - 14}l-9 0`,
  ],
  fills: hop.join(''),
  parts: [place(princess({ mood: 'laugh', arms: 'up', tilt: -4, hole }), PRINCESS), place(skipjack(), SKIP)],
});
