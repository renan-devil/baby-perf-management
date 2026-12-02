import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, fox, jemima, place } from './characters.mjs';

// The Tale of Jemima Puddle-Duck, 1 (cover): in a clearing in the wood, Jemima, in her blue bonnet
// and pink shawl, tilts her head at an elegant gentleman with black ears and sandy whiskers, who sits
// on a tree stump (on his own bushy tail) reading a newspaper.
const ground = 'M0 252C90 248 190 254 270 251C330 249 370 252 400 250';

// Two tree trunks framing the clearing, with leafy crowns over the top
const trees = 'M18 251C24 200 20 120 28 0M54 251C48 200 52 120 46 0M352 251C358 190 354 110 362 0M388 251C384 190 388 110 384 0';
const bark = 'M30 200c3 6 3 12 0 18M40 140c-3 6-3 12 0 16M36 80c2 5 2 9 0 13M364 190c3 6 3 12 0 18M374 120c-3 6-3 12 0 16M368 60c2 5 2 9 0 13';
const crownL = 'M0 70C14 76 36 72 50 60C64 66 80 56 84 42C96 38 100 22 92 10C96 4 94 0 90 0L0 0Z';
const crownR = 'M400 64C386 72 364 70 350 58C336 64 320 54 318 40C306 36 302 20 310 10C306 4 308 0 312 0L400 0Z';

// The tree stump he sits on, with its rings
// (only the edges his legs and tail leave showing)
const stump = 'M262 186C262 196 261 204 261 210M259 226C258 236 257 244 256 252M337 236C338 242 339 247 340 251M256 252C276 256 318 256 340 251';
const stumpTop = 'M262 186C262 182 268 180 276 179M318 179C326 180 330 182 330 186';
const rings = 'M262 186C262 190 266 192 270 193';
const roots = 'M256 252C250 254 244 256 238 256M340 251C348 252 354 255 358 258';

// Foxgloves: tall stems hung with pink bells
const bells = (x, y, n) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const yy = y + i * 10;
    const side = i % 2 ? 1 : -1;
    d += `M${x} ${yy}c${side * 6} -1 ${side * 10} 4 ${side * 10} 10c${side * -4} 1 ${side * -7} 0 ${side * -9} -3Z`;
  }
  return d;
};
const glovesStems = 'M222 252C222 220 220 190 222 156M366 252C366 226 368 200 366 176';
const gloves = bells(222, 162, 7) + bells(366, 182, 5);

export default compose({
  title: 'Jemima meets the gentleman with sandy whiskers',
  seed: 91,
  washes: [
    { c: PAL.green, o: 0.34, d: 'M0 248C90 244 190 250 270 247C330 245 370 248 400 246L400 300L0 300Z' },
    { c: PAL.green, o: 0.6, d: `${crownL}${crownR}` },
    { c: PAL.ochre, o: 0.5, d: 'M18 251C24 200 20 120 28 0L46 0C52 120 48 200 54 251ZM352 251C358 190 354 110 362 0L384 0C388 110 384 190 388 251Z' },
    { c: PAL.terracotta, o: 0.25, d: 'M18 251C24 200 20 120 28 0L36 0C32 120 34 200 34 251ZM352 251C358 190 354 110 362 0L370 0C366 110 368 190 368 251Z' },
    { c: PAL.ochre, o: 0.6, d: 'M262 186C262 210 260 236 256 252C276 256 318 256 340 251C334 236 330 210 330 186Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M262 186C262 210 260 236 256 252C266 254 274 254 280 254C278 230 278 206 280 190Z' },
    { c: PAL.ochre, o: 0.35, d: 'M262 186C262 178 330 178 330 186C330 194 262 194 262 186Z' },
    { c: PAL.rose, o: 0.85, d: gloves },
    { c: PAL.green, o: 0.5, d: 'M214 252C210 244 214 238 222 240C228 238 234 244 230 252ZM358 252C354 244 358 238 366 240C372 238 378 244 374 252Z' },
  ],
  lines: [ground, trees, crownL, crownR, stump, stumpTop],
  fine: [
    bark,
    rings,
    roots,
    glovesStems,
    gloves,
    'M10 40c3-5 8-5 10 0M60 30c3-5 8-5 10 0M340 30c3-5 8-5 10 0M370 44c3-5 8-5 10 0',
    'M288 214c3 4 3 10 0 14M314 206c-3 5-3 10 0 14',
    hatch(70, 272, 390, 274, 12, 7, 165, 4),
    tufts([[70, 251], [184, 252], [246, 252], [392, 250]], 9, 6),
  ],
  parts: [
    place(jemima({ pose: 'stand', mood: 'puzzled', tilt: 22 }), 'translate(122 202) scale(1.25)'),
    place(fox({ arms: 'paper' }), 'translate(304 184) scale(1.18)'),
  ],
});
