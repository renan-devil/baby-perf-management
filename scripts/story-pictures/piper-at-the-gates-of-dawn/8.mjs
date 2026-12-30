import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { PORTLY_HEAD, RAT_ARMS, at, compose, dot, flowers, mole, place, portlySit, rat, shakeMarks } from './characters.mjs';

// The Piper at the Gates of Dawn, 8: Portly wakes up, stretches, and gives a happy little squeak when
// he sees his friends. Then he looks all round, as if he is looking for someone kind, who was playing
// with him; but there is nobody there. The Mole and the Rat smile down at him kindly.
// Portly turned so that his tail curls out to our right
const PT = 'translate(206 274) scale(-1.8 1.8)';
const MT = 'translate(92 272) scale(2.05)';
const RT = 'translate(324 274) scale(1.72)';

// the Mole holds out a paw to him ("Come along, Portly")
const moleArms = [
  [
    [-14, -40, 6],
    [-19, -31, 5.5],
    [-21, -24, 5],
  ],
  [
    [14, -40, 6],
    [26, -36, 5.5],
    [36, -30, 5],
  ],
];

// the morning sky, the sun, the grass of the clearing
const ground = 'M-10 164C80 158 160 162 240 160C310 158 360 162 410 160';
// its line stops behind the three friends
const groundLine = 'M-10 164C10 162 30 161 44 161M368 160C380 160 396 161 410 160';
const grass = `${ground}L410 310L-10 310Z`;
const sun = dot(206, 54, 22);

export default compose({
  title: 'Portly wakes up',
  seed: 9708,
  washes: [
    { c: PAL.sky, o: 0.35, d: `M-10 -10L410 -10L410 196C360 198 310 194 240 196C160 198 80 194 -10 200Z` },
    { c: PAL.ochre, o: 0.75, d: sun },
    { c: PAL.green, o: 0.5, d: grass },
  ],
  lines: [groundLine, sun],
  fine: [
    rays(206, 54, 30, 42, 12, 5),
    tufts(
      [
        [20, 200],
        [150, 296],
        [262, 298],
        [384, 196],
        [390, 292],
        [24, 296],
      ],
      11,
      81,
    ),
    // Portly looks all round: little marks either side of his head
    shakeMarks(...at(PORTLY_HEAD[0], PORTLY_HEAD[1] - 4, PT), 30),
    hatch(20, 180, 380, 182, 8, 6, 168, 23),
  ],
  parts: [
    place(mole({ mood: 'happy', look: 1, arms: moleArms }), MT),
    place(rat({ mood: 'smile', look: -1, arms: RAT_ARMS.hips, tail: false }), RT),
    place(portlySit({ mood: 'happy', look: 1 }), PT),
    flowers([
      [24, 250, PAL.rose, 1],
      [154, 290, PAL.ochre, 0.9],
      [386, 250, PAL.rose, 0.9],
    ]),
  ],
});
