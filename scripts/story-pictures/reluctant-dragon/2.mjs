import { PAL, hatch, tufts } from '../lib.mjs';
import { B_LEGS, compose, dragonEyes, person, place, puff, sky, star, strawHat } from './characters.mjs';

// The Reluctant Dragon, 2: at dusk the shepherd runs home down the hill as fast as he can, his straw
// hat flying off, while two big eyes and a puff of smoke peep out of the dark cave behind him.
const hill = 'M0 140C50 132 100 140 150 164C210 194 300 238 400 256';
const hillFill = `${hill}L400 300L0 300Z`;
const skyFill = 'M-10 -10L410 -10L410 256C300 238 210 194 150 164C100 140 50 132 0 140L-10 140Z';
// the cave: a rocky arch up on the hill, with a dark mouth
const rocks = 'M2 140C0 96 26 64 62 62C98 62 122 92 124 150';
const mouth = 'M22 140C20 110 38 90 62 89C86 89 102 108 104 146';
const rockMarks = 'M18 92q6 -6 12 -1M84 70q6 -4 11 2M110 104q5 -4 9 2';
// the shepherd, leaning forward as he runs down the slope
const ST = 'translate(272 230) rotate(12) scale(1.45)';
const arms = [
  [[-11, -57, 7], [-24, -62, 6.5], [-30, -78, 6]],
  [[11, -57, 7], [24, -64, 6.5], [32, -78, 6]],
];
// his hat, blown off behind him, and speed marks
const HT = 'translate(206 112) rotate(-28) scale(1.1)';
const speed = 'M214 196l-30 -6M220 214l-26 -4M224 178l-22 -6';
const fly = 'M230 128q10 4 14 14M222 140q8 6 10 14';
const shake = 'M318 104q4 4 0 8M326 100q5 5 0 12M236 92q-4 4 0 8';

export default compose({
  title: 'The shepherd runs home down the hill in the dusk, while two big eyes peep out of a cave behind him',
  seed: 5102,
  washes: [
    { c: PAL.rose, o: 0.26, d: skyFill },
    { c: PAL.ochre, o: 0.14, d: skyFill },
    ...sky(70, [[PAL.slate, 0.2]]),
    { c: PAL.green, o: 0.45, d: hillFill },
    { c: PAL.slate, o: 0.18, d: hillFill },
    { c: PAL.grey, o: 0.5, d: `${rocks}L104 146C102 108 86 89 62 89C38 90 20 110 22 140Z` },
    { c: PAL.ink, o: 0.72, d: `${mouth}L22 140Z` },
    { c: PAL.ochre, o: 0.7, d: star(330, 30, 4) + star(380, 60, 3) },
  ],
  lines: [hill, rocks, mouth],
  fine: [rockMarks, speed, fly, shake, star(330, 30, 4), star(380, 60, 3), tufts([[170, 172], [360, 246], [130, 152]], 9, 4), hatch(140, 272, 390, 284, 9, 6, 160, 6)],
  parts: [
    place(dragonEyes({ look: [2.6, 0.8] }), 'translate(54 128) scale(1.15)'),
    puff(98, 66, 16, 12, 5, 0.45),
    puff(122, 42, 10, 8, 8, 0.4),
    puff(136, 24, 6, 5, 2, 0.35),
    place(person({ mood: 'scared', tunic: 'green', beard: true, arms, legs: B_LEGS.run, look: [1.4, 0] }), ST),
    place(strawHat(), HT),
  ],
});
