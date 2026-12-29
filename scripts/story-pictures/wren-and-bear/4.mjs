import { PAL, tufts } from '../lib.mjs';
import { bear, compose, fox, gnat, place } from './characters.mjs';

// The Wren and the Bear, 4: the Bear tells the clever Fox his plan: hold your bushy tail up high, and
// everyone charges! High up, a little Gnat hides under a leaf and listens to every word.
const ground = 'M0 256C90 252 180 258 270 254C330 252 370 255 400 253';
// a twig hanging in from the top right corner, with one big leaf for the gnat to hide under
const twig = 'M400 14C380 18 364 20 346 26';
const leaf = 'M350 26C326 12 268 20 240 56C274 72 326 64 350 26Z';
const vein = 'M348 28C320 38 280 48 246 55M320 37l-8 -9M298 44l-7 -9M274 50l-5 -8M324 36l-2 10M302 43l-1 11M278 49l1 9';
// the fox's tail held straight up, high in the air
const TAIL = [[-28, -42, 12], [-38, -60, 19], [-42, -82, 22], [-38, -104, 17], [-30, -118, 7]];
const FOX = 'translate(306 258) scale(-1.4 1.4)';
const BEAR = 'translate(88 258) scale(-0.72 0.72)';
const GNAT = 'translate(296 88) scale(-1.15 1.15)';
// the gnat listening: little sound curves by her head, and the bear's words
const listen = 'M268 80q-4 6 0 12M260 76q-7 10 0 20';
const talk = 'M200 196l10 -5M204 208l11 0M194 186l6 -9';

export default compose({
  title: 'A little gnat hides under a leaf, listening, while the fox holds his bushy red tail up high in front of the other animals',
  seed: 7104,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.5, d: 'M400 14C380 18 364 20 346 26L348 29C366 23 380 22 400 19Z' },
    { c: PAL.green, o: 0.8, d: leaf },
  ],
  lines: [ground, twig, leaf],
  fine: [vein, listen, talk, tufts([[20, 262], [150, 264], [230, 260], [380, 260], [60, 288], [320, 290]], 10, 9)],
  parts: [
    place(bear({ head: 24, mood: 'talk' }), BEAR),
    place(fox({ body: 'stand', mood: 'happy', tail: TAIL }), FOX),
    place(gnat({ mood: 'cheeky' }), GNAT),
  ],
});
