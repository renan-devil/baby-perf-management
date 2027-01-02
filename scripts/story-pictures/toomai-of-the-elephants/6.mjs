import { PAL, hatch } from '../lib.mjs';
import { K_SEAT, T_ARMS, at, compose, kalaNag, moon, night, place, ripples, toomaiRide, tree } from './characters.mjs';

// Toomai of the Elephants, 6: Kala Nag wades across a moonlit river in the forest, with Little Toomai
// holding on tight to his neck and ears.
const W = 212; // the water line
const KT = `translate(196 ${W + 8 + 44 * 0.9}) scale(0.9)`;
const [sx, sy] = at(...K_SEAT, KT);
const water = `M-4 ${W}C80 ${W - 3} 160 ${W + 3} 240 ${W}C300 ${W - 2} 360 ${W + 2} 404 ${W}`;
const bank = `M-4 ${W - 4}C20 ${W - 16} 50 ${W - 18} 74 ${W - 2}`;
const sky = 'M230 -4L404 -4L404 96C376 104 334 100 300 86C262 70 236 40 230 -4Z';
// waves round his legs where he breaks the water
const [lx] = at(-108, 0, KT);
const [rx] = at(88, 0, KT);
const wake = `M${lx - 22} ${W + 2}q6 -6 12 -2q6 -6 12 -1M${rx + 2} ${W + 2}q6 -6 12 -2q6 -6 12 -1q5 -5 10 -1`;
// the moon's light on the water, left as paper
const glint = (x, y, w) => `M${x} ${y}C${x + w * 0.3} ${y - 2} ${x + w * 0.7} ${y - 1} ${x + w} ${y + 1}C${x + w * 0.7} ${y + 4} ${x + w * 0.3} ${y + 4} ${x} ${y}Z`;

export default compose({
  title: 'Across the moonlit river',
  seed: 4106,
  washes: [
    { c: PAL.sky, o: 0.55, d: `${water}L404 304L-4 304Z` },
    { c: PAL.slate, o: 0.28, d: `${water}L404 304L-4 304Z` },
    { c: PAL.green, o: 0.42, d: `${bank}C50 ${W + 2} 20 ${W + 2} -4 ${W + 2}Z` },
  ],
  whites: [glint(330, 226, 34), glint(318, 246, 50), glint(336, 268, 40), glint(322, 288, 56)].join(''),
  lines: [water, bank],
  fine: [ripples([[120, 236, 24], [210, 250, 26], [270, 230, 20], [60, 256, 24], [170, 280, 22], [250, 290, 26], [90, 292, 20], [20, 230, 18]]), wake, hatch(10, W - 6, 60, W - 10, 4, 6, 240, 4)],
  parts: [
    night(sky, [[338, 46, 26]], [[250, 20, 3], [394, 84, 2.5], [290, 90, 2.5]]),
    moon(338, 46, 26),
    place(tree(130, 62), `translate(34 ${W - 10}) scale(0.9)`),
    place(kalaNag({ trunk: 'wade', wade: 44, rider: true, look: [1, -0.4] }), KT),
    place(toomaiRide({ arms: T_ARMS.hold, mood: 'happy', look: 1.3 }), `translate(${sx} ${sy}) scale(0.9)`),
  ],
});
