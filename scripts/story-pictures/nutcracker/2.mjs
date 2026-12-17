import { PAL, hatch } from '../lib.mjs';
import { DR_ARMS, compose, dot, drosselmeier, marie, nutcracker, oval, place } from './characters.mjs';

// The Nutcracker, 2: Godfather Drosselmeier, with a black patch over one eye, winks and holds out the
// little wooden Nutcracker on his hand; Marie clasps her hands in delight.
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
// a round wall clock with a swinging pendulum (tick-tock)
const clockFace = oval(352, 50, 17, 17);
const clockRim = oval(352, 50, 21, 21);
const hands = 'M352 50L352 38M352 50L360 54';
const pendulum = 'M352 71L346 98';
const bob = oval(345, 102, 5, 5);

export default compose({
  title: 'Godfather Drosselmeier holds out the Nutcracker',
  seed: 8102,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.75, d: clockRim },
    { c: PAL.ochre, o: 0.9, d: bob },
  ],
  whites: clockFace,
  lines: [floor, clockRim, pendulum, bob],
  fine: [
    clockFace,
    hands,
    'M352 35l0 3M352 62l0 3M337 50l3 0M364 50l3 0',
    'M326 94q-5 4 -4 10M321 90q-7 6 -6 16M366 94q5 4 4 10M371 90q7 6 6 16',
    hatch(10, 284, 380, 286, 12, 7, 165, 4),
  ],
  fills: dot(352, 50, 1.8),
  parts: [
    place(
      drosselmeier({
        mood: 'wink',
        arms: [DR_ARMS.down[0], [[18, -86, 9], [32, -86, 8.5], [46, -84, 8]]],
      }),
      'translate(116 262) scale(1.75)',
    ),
    place(nutcracker({ mood: 'happy' }), 'translate(197 113) scale(0.55)'),
    place(
      marie({
        mood: 'wow',
        arms: [
          [[-13, -60, 7], [-12, -48, 6.5], [-3, -52, 6]],
          [[13, -60, 7], [12, -48, 6.5], [3, -52, 6]],
        ],
      }),
      'translate(284 262) scale(1.95)',
    ),
  ],
});
