import { PAL } from '../lib.mjs';
import { compose, dot, fish, place, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 7: splosh! The paper boat has fallen apart in the canal, and the tin
// soldier sinks down into the deep green water, still holding his rifle. A big fish swims up and
// opens its mouth wide to swallow him.

// the canal's surface at the top, with the bits of soggy newspaper floating on it
const air = 'M0 0L400 0L400 40C340 46 300 36 240 42C180 48 120 36 60 42C40 44 20 42 0 40Z';
const surface = 'M0 40C20 42 40 44 60 42C120 36 180 48 240 42C300 36 340 46 400 40';
const water = 'M0 40C20 42 40 44 60 42C120 36 180 48 240 42C300 36 340 46 400 40L400 300L0 300Z';
const bit1 = 'M40 34L72 30L76 42L46 46Z';
const bit2 = 'M100 40L122 34L130 44L106 50Z';
const print = 'M48 36l18 -2M50 41l16 -2M106 42l14 -4';
// weeds and stones at the bottom
const weeds = 'M24 300C18 270 34 250 26 220M40 300C46 276 34 258 44 236M354 300C348 280 360 262 354 244M372 300C378 282 368 266 376 250';
const weedFill = 'M24 300C18 270 34 250 26 220C32 250 22 270 30 300ZM40 300C46 276 34 258 44 236C40 258 50 276 46 300ZM354 300C348 280 360 262 354 244C362 262 354 280 360 300ZM372 300C378 282 368 266 376 250C374 266 384 282 378 300Z';
const stones = 'M140 300C146 288 170 286 178 300ZM300 300C304 292 320 290 326 300Z';
const bubbles = [dot(96, 80, 4), dot(108, 62, 3), dot(90, 52, 2.4), dot(124, 100, 2.6), dot(70, 112, 2.2), dot(150, 128, 3.2)].join('');
// he sinks down: little lines above him
const sink = 'M78 124l0 -16M92 118l0 -18M106 124l0 -14';

export default compose({
  title: 'The big fish',
  seed: 9107,
  washes: [
    { c: PAL.sky, o: 0.45, d: air },
    { c: PAL.green, o: 0.55, d: water },
    { c: PAL.sky, o: 0.35, d: water },
    { c: PAL.grey, o: 0.55, d: `${bit1}${bit2}` },
    { c: PAL.green, o: 0.85, d: weedFill },
    { c: PAL.grey, o: 0.7, d: stones },
  ],
  whites: `${bit1}${bit2}`,
  lines: [surface, bit1, bit2, weeds, stones],
  fine: [print, bubbles, sink],
  parts: [
    place(soldier({ look: 1 }), 'translate(76 274) rotate(14) scale(0.78)'),
    place(fish(), 'translate(262 196) rotate(-6) scale(0.98)'),
  ],
});
