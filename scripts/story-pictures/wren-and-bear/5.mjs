import { PAL, tufts } from '../lib.mjs';
import { bear, bee, compose, fox, place } from './characters.mjs';

// The Wren and the Bear, 5: a little Bee tickles the Fox right under his tail. "Hee hee! Ho ho!"
// He giggles and wriggles, and down comes his tail, so the Bear turns and runs away. Gallop!
const ground = 'M0 256C90 252 180 258 270 254C330 252 370 255 400 253';
const FOX = 'translate(150 258) rotate(-4) scale(1.25)';
// his tail drooping right down behind him
const TAIL = [[-28, -42, 12], [-40, -36, 17], [-48, -24, 19], [-50, -11, 15], [-47, -1, 6]];
const HEAD = [44, -66, -10];
// a big laughing mouth, in the fox's head frame
const laugh = 'M13 6C16 15 25 15 29 5C24 7 18 7 13 6Z';
const BEE = 'translate(86 208) rotate(12) scale(1.7)';
const BEAR = 'translate(316 250) scale(-0.58 0.58)';
// giggles round the fox's head, wriggles round his body, tickles by the bee, the bear's dust
const giggles = 'M196 120q4 -6 10 -4M206 132q6 -4 12 0M184 112q2 -7 8 -8M224 150l8 -2M222 162l9 2';
const wriggles = 'M110 176q-5 4 0 8q5 4 0 8M186 196q5 4 0 8q5 4 0 8';
const tickles = 'M112 188l3 -8M120 196l8 -4M60 198l-9 -2M62 212l-8 4';
const speed = 'M266 184l-14 0M262 198l-16 1M264 212l-12 1';
const cloud = 'M290 70C302 54 332 54 340 68C354 64 370 74 362 86C338 92 302 90 290 70Z';
const dust = 'M246 250q-6 -6 -12 -2q-6 -6 -12 0M262 254q-4 -5 -10 -2';

export default compose({
  title: 'The fox giggles and wriggles as a little bee tickles him, his tail drooping down, and the bear turns to run',
  seed: 7105,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.22, d: cloud },
  ],
  lines: [ground],
  fine: [cloud.replace(/Z$/, ''), giggles, wriggles, tickles, speed, dust, tufts([[20, 262], [180, 262], [380, 260], [60, 288], [300, 290]], 10, 11)],
  parts: [
    place(bear({ legs: 'run', mood: 'scared', head: 6 }), BEAR),
    place(fox({ body: 'stand', mood: 'shut', tail: TAIL, head: HEAD }), FOX),
    place(
      { lines: [laugh], washes: [{ c: PAL.red, o: 0.85, d: laugh }] },
      `${FOX} translate(${HEAD[0]} ${HEAD[1]}) rotate(${HEAD[2]})`,
    ),
    place(bee({ queen: false }), BEE),
  ],
});
