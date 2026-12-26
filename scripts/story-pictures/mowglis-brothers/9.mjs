import { PAL, hatch, tufts } from '../lib.mjs';
import { at, burningBranch, compose, handOf, mowgli, nightSky, place, shereKhanRunning } from './characters.mjs';

// Mowgli's Brothers, 9: Mowgli waves the burning branch, the sparks fly, and Shere Khan yowls, turns
// tail and runs away into the night with his tail between his legs.
const G = 266;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M40 24C70 2 180 -2 220 14C250 28 248 70 220 84C180 100 100 98 60 86C24 74 16 44 40 24Z';

// Mowgli stands firm, the branch held high in his raised hand, his other arm out
const arms = [
  [[-12, -58, 8], [-24, -72, 7], [-30, -90, 6.5]],
  [[12, -58, 8], [22, -48, 7], [30, -40, 6.5]],
];
const legs = [
  [[-7, -28, 10], [-12, -14, 9], [-15, -3, 8]],
  [[7, -28, 10], [12, -14, 9], [15, -3, 8]],
];
const MT = `translate(326 ${G}) scale(1.35)`;
const [hx, hy] = at(...handOf(arms[0]), MT);

// Shere Khan running off to the left (flipped), looking back over his shoulder
const ST = `translate(176 ${G - 6}) scale(-0.82 0.82)`;
// dust and speed marks behind him, sparks flying at him
const dust =
  'M268 262C260 263 256 256 262 252C259 245 267 240 273 245C275 238 285 237 288 244C294 241 302 246 299 253C305 255 304 262 297 262Z' +
  'M244 258C239 259 238 252 243 251C243 246 250 246 251 251C255 251 255 258 250 258Z';
const speed = 'M262 206l30 0M256 222l36 1M264 238l24 1';
const sparks = 'M206 96l-7 -4M196 116l-9 0M214 76l-4 -7M190 136l-7 3M232 60l-1 -8';

export default compose({
  title: 'Shere Khan runs away from the Red Flower',
  seed: 49,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.3, d: dust },
  ],
  lines: [ground],
  fine: [dust, speed, tufts([[24, G], [214, G + 1], [384, G - 1]], 9, 2), hatch(20, 284, 380, 284, 12, 6, 160, 7)],
  once: sparks,
  parts: [
    nightSky(sky, [80, 44], 17, [[140, 30, 3], [190, 66, 3], [120, 76, 3]]),
    place(shereKhanRunning({ look: -3 }), ST),
    place(burningBranch(), `translate(${hx} ${hy}) rotate(-38) scale(1)`),
    place(mowgli({ arms, legs, mood: 'shout', look: -1.5 }), MT),
  ],
});
