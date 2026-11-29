import { PAL, hatch, tufts } from '../lib.mjs';
import { B_ARMS, SISTERS, beauty, compose, father, horse, place } from './characters.mjs';

// Beauty and the Beast, 2: news of the ship. The father rides off to town on his brown horse,
// turning in the saddle to wave goodbye; at the door of the little thatched cottage Beauty waves
// back, while her two grand big sisters stand on either side, hands on their hips.
const ground = 'M0 272C120 270 280 270 400 272';
const walls = 'M14 272L14 160L188 160L188 272';
const roof = 'M2 168C30 120 70 86 101 72C132 86 172 120 200 168C140 175 60 175 2 168Z';
const door = 'M74 272L74 196C74 172 128 172 128 196L128 272';
const chimney = 'M140 104L140 80L156 80L156 120';
const smoke = 'M148 72C140 62 154 56 146 44C140 36 150 28 146 18';
const H = 'translate(292 272) scale(0.9)';
const WAVE_R = [B_ARMS.down[0], [[12, -80, 7], [24, -84, 6.5], [30, -98, 6.5], [32, -106, 6.5]]];
const HIPS = [
  [[-12, -80, 7], [-24, -70, 6.5], [-20, -60, 6.5], [-15, -60, 6.5]],
  [[12, -80, 7], [24, -70, 6.5], [20, -60, 6.5], [15, -60, 6.5]],
];
// the father turns in the saddle and waves back with his right hand (on our left)
const RIDE = {
  look: -1,
  arms: [
    [[-17, -94, 9], [-30, -100, 8.5], [-38, -116, 8.5], [-40, -126, 8.5]],
    [[17, -94, 9], [26, -80, 8.5], [24, -66, 8.5], [18, -60, 8.5]],
  ],
  legs: [[[8, -24, 10], [16, -8, 9], [12, 12, 8]]],
};

export default compose({
  title: 'Goodbye, Papa!',
  seed: 1302,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 270C120 266 280 266 400 270L400 290C280 294 120 294 0 290Z' },
    { c: PAL.rose, o: 0.28, d: `${walls}Z` },
    { c: PAL.ochre, o: 0.15, d: `${walls}Z` },
    { c: PAL.ochre, o: 0.85, d: roof },
    { c: PAL.terracotta, o: 0.6, d: `${chimney}Z` },
  ],
  lines: [ground, walls, roof, door, chimney],
  fine: [
    smoke,
    hatch(40, 140, 100, 100, 7, 10, 60, 3),
    hatch(110, 104, 170, 150, 7, 10, 120, 4),
    'M30 220l12 0M160 210l12 0M24 248l10 0M168 244l10 0',
    tufts([[214, 272], [376, 272], [20, 274]], 9, 5),
    'M222 232l-14 0M218 248l-18 0M226 216l-10 0',
  ],
  parts: [
    place(beauty({ ...SISTERS.rose, mood: 'happy', look: 1, arms: HIPS }), 'translate(44 272) scale(0.72)'),
    place(beauty({ ...SISTERS.ochre, mood: 'happy', look: 1, arms: HIPS }), 'translate(158 272) scale(0.72)'),
    place(beauty({ mood: 'happy', look: 1, arms: WAVE_R }), 'translate(101 272) scale(0.72)'),
    place(horse(), H),
    place(father({ mood: 'happy', ...RIDE }), `${H} translate(-2 -71) scale(0.8)`),
  ],
});
