import { PAL, hatch, rays } from '../lib.mjs';
import { MOLE_ROW, at, boat, compose, glow, mist, mole, oar, place, rat, rings, ripples, willow } from './characters.mjs';

// The Piper at the Gates of Dawn, 1 (cover): at first light, the Mole and the Rat row their little blue
// boat up the river towards a little island of willows and silver birches, through a golden mist.
// The Mole rows; the Rat, at the front, looks ahead. The Mole, the Rat and the boat are the ones from
// The River Bank and Mr Toad and the Open Road; this story's new things are in characters.mjs.
const BT = 'translate(128 248) scale(1.28)';
const MT = `${BT} translate(-14 -11) scale(0.86)`;
const RT = `${BT} translate(52 -9) scale(0.84)`;

// the Mole's oars, from his paws down into the water
const handL = at(-32, -32, MT);
const handR = at(32, -32, MT);
const oars = [oar(...handL, handL[0] - 86, 252), oar(...handR, handR[0] + 30, 258)];

// the golden dawn sky, the rising sun behind the island, the island and the river
const horizon = 'M-10 176C100 172 220 178 410 172';
const sky = 'M-10 -10L410 -10L410 172C220 178 100 172 -10 176Z';
const sun = 'M234 175C234 152 248 140 266 140C284 140 298 152 298 175';
const sunFill = `${sun}Z`;
const island = 'M306 182C318 168 340 160 364 160C390 160 404 164 420 170';
const islandFill = `${island}L420 190C380 192 340 190 306 182Z`;
const water = 'M-10 176C100 172 220 178 410 172L410 310L-10 310Z';

export default compose({
  title: 'The Piper at the Gates of Dawn',
  seed: 9701,
  washes: [
    { c: PAL.ochre, o: 0.4, d: sky },
    { c: PAL.rose, o: 0.25, d: 'M-10 100C100 96 300 104 410 98L410 172C220 178 100 172 -10 176Z' },
    ...glow(266, 170, 90, 0.4),
    { c: PAL.ochre, o: 0.7, d: sunFill },
    { c: PAL.rose, o: 0.2, d: sunFill },
    { c: PAL.green, o: 0.6, d: islandFill },
    { c: PAL.sky, o: 0.5, d: water },
    { c: PAL.ochre, o: 0.25, d: water },
    ...mist(
      [
        [-20, 230, 184, 9],
        [200, 430, 190, 12],
        [280, 430, 176, 10],
        [260, 430, 262, 12],
        [-20, 160, 292, 10],
      ],
      0.3,
    ),
  ],
  // the sun's path on the water
  whites: 'M250 184C260 183 276 183 286 184C276 186 260 186 250 184ZM258 202C272 200 296 200 310 202C296 205 272 205 258 202ZM270 224C280 222 296 222 306 224C296 226 280 226 270 224Z',
  lines: [horizon, island, sun],
  fine: [
    rays(266, 175, 40, 54, 16, 7, 6).replace(/M[^M]*/g, (m) => (Number(m.match(/^M[-\d.]+ ([-\d.]+)/)[1]) < 168 ? m : '')),
    ripples([
      [20, 290, 26],
      [210, 292, 24],
      [360, 270, 24],
      [380, 236, 20],
    ]),
    rings(handL[0] - 86, 252, 22),
    rings(handR[0] + 30, 258, 18),
    hatch(240, 190, 400, 190, 7, 5, 168, 77),
    'M30 120l8 -4l8 4M60 104l6 -3l6 3',
  ],
  parts: [
    place(willow({ h: 120, side: -1, seed: 3 }), 'translate(350 172)'),
    ...oars.slice(0, 1),
    place(mole({ mood: 'happy', look: 1, arms: MOLE_ROW, upper: true }), MT),
    place(rat({ mood: 'happy', look: 1, upper: true }), RT),
    ...oars.slice(1),
    place(boat(), BT),
  ],
});
