import { PAL, hatch } from '../lib.mjs';
import { at, bareTree, compose, flakeField, glow, lantern, merge, mole, moleScarf, moleWorry, oval, place, rat } from './characters.mjs';

// The Wild Wood, 7: everything is white now. The Mole and the Rat trudge through snow up to their
// knees (scrunch, scrunch), between white trees that all look the same, the Rat holding up his
// lantern and the tired Mole plodding along beside him. They are lost. The snow keeps falling.
const MT = 'translate(152 254) scale(1.6)';
const RT = 'translate(256 262) scale(1.6)';

const ratArms = [
  [
    [-14, -55, 6.5],
    [-22, -44, 6],
    [-24, -33, 5.5],
  ],
  [
    [14, -55, 6.5],
    [27, -66, 6],
    [30, -86, 5.5],
  ],
];
const ratty = merge(rat({ mood: 'happy', look: -1, arms: ratArms, upper: true }), place(lantern(), 'translate(30 -86)'));
const moly = merge(mole({ mood: 'happy', look: 1, upper: true }), moleScarf(), moleWorry());
const [lx, ly] = at(30, -66, RT);

// the deep snow: its surface (each friend sunk in it to the knees) and the deep holes they leave behind
const snowTop = 'M0 232C40 228 90 236 122 232C160 228 200 240 230 234C270 230 310 236 340 230C370 226 390 230 400 228';
const holes = oval(80, 240, 12, 4) + oval(46, 248, 11, 3.6) + oval(18, 256, 10, 3.2) + oval(112, 252, 10, 3.6);
// little heaps of snow pushed up in front of them as they wade
const heaps = 'M120 244C126 232 138 230 146 236C154 228 170 230 176 238C182 236 188 240 190 246ZM222 246C228 232 242 230 250 236C258 228 276 230 282 240C288 238 294 242 296 248Z';
const drifts = 'M60 274q30 -10 60 0M200 282q30 -10 60 0M300 266q20 -8 40 0';

export default compose({
  title: 'Lost in the snow',
  seed: 9407,
  washes: [
    { c: PAL.slate, o: 0.65, d: `M-10 -10L410 -10L410 230L-10 230Z` },
    { c: PAL.grey, o: 0.25, d: `M-10 -10L410 -10L410 230L-10 230Z` },
    { c: PAL.sky, o: 0.3, d: `M-10 240C100 236 300 244 410 238L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.45, d: holes },
    ...glow(lx, ly + 10, 130, 0.32),
  ],
  lines: [snowTop],
  after: [],
  fine: [holes, drifts, hatch(20, 294, 380, 296, 6, 5, 168, 77)],
  parts: [
    place(bareTree({ h: 180, w: 20, lean: 10, seed: 11, fill: [{ c: PAL.grey, o: 0.6 }] }), 'translate(36 232)'),
    place(bareTree({ h: 150, w: 16, lean: -6, seed: 12, fill: [{ c: PAL.grey, o: 0.6 }] }), 'translate(104 226)'),
    place(bareTree({ h: 200, w: 22, lean: -10, seed: 13, fill: [{ c: PAL.grey, o: 0.6 }] }), 'translate(360 228)'),
    place(moly, MT),
    place(ratty, RT),
    { whites: [heaps], fine: [heaps] },
    flakeField(0, 6, 400, 220, 40, 71),
  ],
});
