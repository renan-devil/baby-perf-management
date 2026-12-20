import { PAL, hatch } from '../lib.mjs';
import { compose, dresser, place, tailor, teacup, tinyMouse } from './characters.mjs';

// The Tailor of Gloucester, 3: alone in his shop, the tailor hears little tip-tap noises from the
// dresser. He lifts an upturned teacup, and out hops a little mouse in a coat! Another teacup stands
// upside down beside it.
const floor = 'M0 290C90 287 200 292 300 289C340 288 370 290 400 289';
const K = 1.25;
const X = 140;
const Y = 290;
const arms = [
  [[-20, -104, 10], [-25, -88, 9], [-27, -72, 9], [-26, -62, 9]],
  [[20, -104, 10], [36, -114, 9], [50, -126, 9], [62, -136, 9]],
];
const hand = [X + 62 * K, Y - 136 * K];
const TOP = 192;

export default compose({
  title: 'A mouse under the teacup',
  seed: 37,
  washes: [
    { c: PAL.grey, o: 0.25, d: 'M20 70C40 30 160 26 240 28C330 30 384 40 388 100C392 170 392 230 386 288L16 290C10 220 12 140 20 70Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 288C100 285 200 290 300 287C340 286 370 288 400 287L400 300L0 300Z' },
  ],
  lines: [floor],
  // little hopping marks under the mouse, and a "boing" of surprise
  fine: [hatch(260, 296, 384, 297, 4, 8, 172, 4), 'M262 186q-6 -4 -12 -2M268 180q-4 -8 -12 -10', 'M300 120q6 -6 4 -14M310 126q8 -2 12 -10'],
  parts: [
    place(dresser({ w: 210, top: 98, rack: false }), `translate(282 ${Y})`),
    place(teacup({ upturned: true }), `translate(352 ${TOP}) scale(1.9)`),
    // the mouse who was under the cup hops out, all surprised
    place(tinyMouse({ who: 'tom', arms: 'reach', mood: 'wow' }), `translate(286 ${TOP - 6}) scale(-0.85 0.85)`),
    place(tailor({ mood: 'wow', tilt: 6, arms }), `translate(${X} ${Y}) scale(${K})`),
    place(teacup({ upturned: true, withSaucer: false }), `translate(${hand[0] + 14} ${hand[1] + 22}) rotate(-24) scale(1.9)`),
  ],
});
