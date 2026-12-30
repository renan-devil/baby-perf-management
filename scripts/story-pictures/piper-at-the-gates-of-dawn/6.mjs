import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { MOLE_ARMS, birch, compose, flowers, glow, mole, oval, panPipes, place, rat, twinkle, willow } from './characters.mjs';

// The Piper at the Gates of Dawn, 6: in a little round clearing on the island, the light grows warm
// and golden, like the inside of a buttercup. The Mole and the Rat stand still and bow their heads,
// full of a great, happy wonder, not afraid at all. In the grass lie a set of reed pan-pipes. We do
// not see the Piper, the kind Friend of the little creatures: only his warm, gentle light.
const MT = 'translate(124 262) rotate(7) scale(1.75)';
const RT = 'translate(296 264) rotate(-7) scale(1.55)';

// both with their paws together in front of them
const ratArms = [
  [
    [-14, -55, 6.5],
    [-19, -42, 6],
    [-6, -36, 5.5],
  ],
  [
    [14, -55, 6.5],
    [19, -42, 6],
    [6, -36, 5.5],
  ],
];

// the clearing: the green wood all round, the golden light in the middle, the grass
const wood = 'M-10 -10L410 -10L410 220L-10 220Z';
const light = oval(204, 120, 150, 120);
const ground = 'M-10 214C80 208 160 212 240 210C310 208 360 212 410 210';
// its line stops where the Mole and the Rat stand in front of it
const groundLine = 'M-10 214C30 211 60 210 84 210M166 211C190 211 220 210 252 210M342 209C364 210 390 211 410 210';
const grass = `${ground}L410 310L-10 310Z`;

export default compose({
  title: 'The golden light in the clearing',
  seed: 9706,
  washes: [
    { c: PAL.green, o: 0.45, d: `${wood}${light}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.15, d: `${wood}${light}`, rule: 'evenodd' },
    ...glow(204, 116, 170, 0.34),
    { c: PAL.green, o: 0.45, d: grass },
    { c: PAL.ochre, o: 0.22, d: oval(204, 240, 170, 36) },
  ],
  lines: [groundLine],
  fine: [
    rays(204, 110, 60, 96, 20, 3).replace(/M[^M]*/g, (m) => (Number(m.match(/L[-\d.]+ ([-\d.]+)/)[1]) < 150 && Math.abs(Number(m.match(/^M([-\d.]+)/)[1]) - 204) < 96 ? m : '')),
    tufts(
      [
        [20, 230],
        [70, 290],
        [180, 296],
        [250, 286],
        [370, 232],
        [390, 296],
      ],
      11,
      41,
    ),
    hatch(20, 300, 380, 300, 8, 6, 168, 13),
  ],
  once: [twinkle(150, 80, 5), twinkle(262, 70, 6), twinkle(204, 40, 4), twinkle(300, 140, 4), twinkle(110, 140, 4)].map((d) => `<path d="${d}"/>`).join(''),
  parts: [
    place(willow({ h: 140, side: 1, seed: 11, o: 0.55 }), 'translate(36 216) scale(0.72)'),
    place(birch({ h: 150, seed: 7 }), 'translate(376 212)'),
    place(mole({ mood: 'smile', arms: MOLE_ARMS.carry }), MT),
    place(rat({ mood: 'smile', arms: ratArms }), RT),
    place(panPipes(), 'translate(174 288) rotate(-14) scale(1.15)'),
    flowers([
      [40, 270, PAL.rose, 0.9],
      [340, 290, PAL.ochre, 0.9],
      [236, 298, PAL.rose, 0.8],
    ]),
  ],
});
