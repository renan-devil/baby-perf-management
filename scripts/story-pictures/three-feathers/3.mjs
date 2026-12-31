import { PAL } from '../lib.mjs';
import { CUSHION_SEAT, Y_ARMS, compose, cushion, littleToad, place, toad, youth } from './characters.mjs';

// The Three Feathers, 3: at the bottom of the steps, in a warm, cosy hall under the ground, a great,
// fat, green Toad sits on a big soft cushion, with lots of little toads hopping all round her,
// ribbit! Dummling bows politely: "Good morning."
const CUSHION = 'translate(272 252) scale(1.05)';
const TOAD = `${CUSHION} translate(${CUSHION_SEAT[0]} ${CUSHION_SEAT[1]})`;
const DUM = 'translate(98 268) scale(1.42)';

// the hall: a round earthy vault with roots poking through, the wooden door he came in by on the
// left, and the floor
const vault = 'M0 70C60 30 140 16 210 18C290 20 360 40 400 70';
const door = 'M2 262L2 156C2 128 34 128 34 156L34 262';
const floor = 'M0 262C30 261 50 261 66 261M130 260C200 258 300 258 400 262';
const floorWash = 'M0 262C100 258 300 258 400 262L400 300L0 300Z';
const roots = 'M120 23C122 34 118 42 124 52M128 40q6 4 6 10M300 28C298 40 304 46 300 58M300 46q-6 2 -8 8';

const LITTLE = [
  // [x, y, scale, look, mood, bow]
  [196, 292, 0.34, [-2, 0], 'happy', false],
  [142, 291, 0.36, [-1.4, 0.4], 'happy', true],
  [254, 294, 0.33, [-2, 0], 'wow', false],
  [312, 293, 0.34, [-2, 0], 'happy', false],
  [366, 292, 0.32, [-2, -0.4], 'happy', false],
];
// one little toad in mid-hop, up in the air
const HOP = 'translate(374 150) rotate(-14) scale(0.3)';

export default compose({
  title: 'Dummling bows to the big Toad in the hall under the ground',
  seed: 3103,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `${vault}L400 262L0 262Z` },
    { c: PAL.terracotta, o: 0.3, d: 'M0 0L400 0L400 70C360 40 290 20 210 18C140 16 60 30 0 70Z' },
    { c: PAL.terracotta, o: 0.6, d: `${door}Z` },
    { c: PAL.ochre, o: 0.2, d: floorWash },
  ],
  lines: [vault, door, floor],
  fine: [roots, 'M18 138L18 262M10 206l4 0', 'M10 280q20 -4 40 0M340 276q20 -3 40 0'],
  parts: [
    place(cushion(), CUSHION),
    place(toad({ mood: 'happy', look: [-2.2, 0] }), TOAD),
    ...LITTLE.map(([x, y, s, look, mood, bow]) => place(littleToad({ look, mood, bow, s }), `translate(${x} ${y})`)),
    place(littleToad({ look: [-2, 0], s: 1 }), HOP),
    { fine: ['M358 166q-4 8 -2 16M368 172q-2 6 2 12'] },
    place(youth({ mood: 'gentle', arms: Y_ARMS.bow, lean: 20 }), DUM),
  ],
});
