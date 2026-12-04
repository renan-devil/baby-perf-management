import { PAL, hatch, tufts } from '../lib.mjs';
import { at, basket, compose, daddy, place, spear, taffy, tree } from './characters.mjs';

// How the First Letter Was Written, 1 (cover): big shaggy Tegumai and little Taffy walk down to the
// river to fish, Daddy with his spear, Taffy with her little basket, singing.
const ground = 'M0 236C70 232 130 238 196 236C240 235 270 238 290 240';
const bank = 'M290 240C300 250 310 262 330 266C360 270 384 268 400 266';
const river = 'M240 300C262 278 296 270 340 268C370 266 390 266 400 266L400 300Z';
const ripples = 'M300 282c8 -2 16 -2 22 0M352 276c6 -2 12 -2 18 0M330 292c8 -2 16 -2 24 0';

// the people are drawn a little bigger than the scene, about their feet
const G = 'translate(200 238) scale(1.16) translate(-200 -238)';
const D = `${G} translate(140 238)`;
const dad = daddy({ legs: 'walk', arms: [[[-4, -52], [-12, -32], [-18, -14, 8.5]], [[4, -52], [16, -36], [26, -40, 8.5]]] });
const [hx, hy] = at(D, ...dad.hands[1]);

const T = `${G} translate(238 238)`;
const girl = taffy({ legs: 'walk', mouth: 'oh', arms: [[[-4, -27], [-11, -17], [-16, -9, 6]], [[4, -27], [12, -17], [19, -13, 6]]] });
const [gx, gy] = at(T, ...girl.hands[1]);

// singing: two little notes floating up from Taffy
const notes = 'M292 116l0 -14l8 3l0 13M286 116a4 3 -20 1 0 6 0M294 118a4 3 -20 1 0 6 0';

export default compose({
  title: 'Tegumai and Taffy go down to the river to fish',
  seed: 711,
  washes: [
    { c: PAL.green, o: 0.32, d: `${ground}L290 240C300 250 310 262 330 266C320 280 280 290 240 300L0 300Z` },
    { c: PAL.sky, o: 0.6, d: river },
    { c: PAL.ochre, o: 0.55, d: 'M372 40C372 26 392 22 398 34C402 44 394 54 384 54C376 54 372 48 372 40Z' },
  ],
  lines: [ground, bank],
  fine: [ripples, hatch(10, 256, 220, 262, 10, 6, 160, 5), tufts([[24, 236], [96, 236], [210, 236], [282, 240]], 9, 8), 'M368 30l-8 -4M366 46l-9 2M384 18l0 -8'],
  once: notes,
  parts: [
    place(tree(110, 16, 5), 'translate(52 236)'),
    place(spear(150), `translate(${hx - 59} ${hy + 38}) rotate(-33) scale(1.1)`),
    place(dad, D),
    place(basket(), `translate(${gx + 2} ${gy + 22}) scale(1.05)`),
    place(girl, T),
  ],
});
