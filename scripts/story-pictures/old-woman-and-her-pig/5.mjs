import { PAL, tufts } from '../lib.mjs';
import { ARMS, compose, joy, meadow, oldWoman, pig, place, stile } from './characters.mjs';

// The Old Woman and Her Pig, 5: everyone does what they were asked at last, all down the line, and the
// little pig goes hop! right over the stile. The old woman laughs and claps her hands with joy.
const W = 'translate(76 268) scale(1.4)';
const S = 'translate(272 262) scale(1.25)';
const P = 'translate(258 126) scale(1.75)';
const sun = 'M350 44a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z';
// the dotted path of his jump, from the ground on this side up over the stile
const arc = [[150, 258], [166, 204], [186, 168], [208, 148]];
const dots = Array.from({ length: 6 }, (_, i) => {
  const t = i / 6;
  const k = [(1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t ** 2, t ** 3];
  const x = k.reduce((s, w, j) => s + w * arc[j][0], 0);
  const y = k.reduce((s, w, j) => s + w * arc[j][1], 0);
  return `M${x.toFixed(1)} ${y.toFixed(1)}l1.5 -1.5`;
}).join('');

export default compose({
  title: 'Hop! The pig jumps over the stile at last',
  seed: 5105,
  parts: [
    { washes: [{ c: PAL.ochre, o: 0.5, d: sun }], fine: [sun.replace(/Z$/, '')] },
    meadow(262),
    place(stile({ left: 44, right: 90 }), S),
    place(oldWoman({ mood: 'laugh', arms: ARMS.clap }), W),
    joy(76, 150, 52),
    { once: [dots] },
    place(pig({ pose: 'hop' }), P),
    { fine: [tufts([[20, 264], [150, 267], [384, 262], [200, 265]], 9, 4)] },
  ],
});
