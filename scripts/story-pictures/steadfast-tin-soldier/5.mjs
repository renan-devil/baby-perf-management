import { PAL, hatch } from '../lib.mjs';
import { C_ARMS, child, compose, place, soldierInBoat } from './characters.mjs';

// The Steadfast Tin Soldier, 5: after the rain, two boys have folded a little boat out of newspaper,
// put the tin soldier in it and set it in the gutter. Swoosh! Off it sails down the rushing water,
// the soldier standing straight and tall in the middle.

// the pavement the boys stand on, the kerb, and the gutter full of rushing rainwater
const pavement = 'M0 150L400 150L400 222L0 222Z';
const kerb = 'M0 222L270 222M324 222L400 222'; // (not across the soldier)
const gutter = 'M0 230C100 226 300 226 400 230L400 286C300 290 100 290 0 286Z';
const road = 'M0 286C100 290 300 290 400 286L400 300L0 300Z';
const ripples = 'M20 246c14 -4 24 4 38 0M70 266c14 -4 24 4 38 0M120 248c14 -4 24 4 38 0M130 272c14 -4 24 4 38 0M360 248c10 -4 16 4 26 0M362 272c10 -4 16 4 26 0';
const swoosh = 'M186 238C200 242 210 242 222 238M180 256C196 260 210 260 226 256M190 274C202 277 212 277 222 274';
const slabs = 'M40 150L32 222M110 150L106 222M196 150L196 222M374 150L380 222';

export default compose({
  title: 'Off he sails',
  seed: 9105,
  washes: [
    { c: PAL.grey, o: 0.35, d: pavement },
    { c: PAL.sky, o: 0.7, d: gutter },
    { c: PAL.slate, o: 0.25, d: gutter },
    { c: PAL.grey, o: 0.55, d: road },
  ],
  lines: [kerb, 'M0 286C100 290 300 290 400 286'],
  fine: [ripples, swoosh, slabs, hatch(10, 296, 390, 298, 10, 6, 165, 3)],
  parts: [
    place(
      child({
        who: 'cap',
        mood: 'joy',
        arms: [C_ARMS.down[0], [[11, -74, 7], [26, -74, 6.5], [42, -80, 6]]],
      }),
      'translate(152 214) scale(1.3)',
    ),
    place(child({ who: 'curly', mood: 'happy', tilt: 6 }), 'translate(72 216) scale(1.22)'),
    place(soldierInBoat({ look: -0.6 }), 'translate(296 262) scale(0.86)'),
  ],
});
