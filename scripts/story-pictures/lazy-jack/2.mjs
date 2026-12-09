import { PAL, hatch, tufts } from '../lib.mjs';
import { J_ARMS, J_LEGS, at, compose, f, jack, oval, place } from './characters.mjs';

// Lazy Jack, 2: Jack walks home along the road, pleased with himself, with the jug of milk pushed
// into his coat pocket. Slosh, splash! The milk jumps out of the jug, runs down his coat and drips
// all along the road behind him. The same Jack as on the cover, walking.
const J = 'translate(196 274) scale(1.62)';

/** A drop of milk: a little teardrop at (x, y), size s, its tip pointing at angle a (degrees). */
const drop = (x, y, s, a = -90) =>
  place({ lines: [`M0 ${-2 * s}C${s * 0.6} ${-s} ${s} ${-0.2 * s} ${s} ${0.3 * s}C${s} ${s} ${-s} ${s} ${-s} ${0.3 * s}C${-s} ${-0.2 * s} ${-s * 0.6} ${-s} 0 ${-2 * s}Z`] }, `translate(${f(x)} ${f(y)}) rotate(${a + 90})`).lines[0];

// the jug's neck, rim and spout poking out of the pocket (in Jack's own coordinates)
const jugNeck = 'M5 -58L3 -68C3 -73 7 -76 11 -76C15 -76 19 -74 19 -69L18 -59';
const jugRim = oval(11, -76, 8, 2.8);
const jugSpout = 'M17 -78L27 -83L20 -72';
const jugHandle = 'M4 -70C-3 -70 -3 -61 4 -60';
const jugFill = 'M5 -58L3 -68C3 -73 7 -76 11 -76C15 -76 19 -74 19 -69L18 -59Z';

// splashes of milk jumping out of the jug (in picture coordinates, around the spout)
const [sx, sy] = at(27, -83, J);
const drops = [
  drop(sx + 50, sy - 14, 5, -20),
  drop(sx + 66, sy + 6, 4.5, 10),
  drop(sx + 30, sy - 30, 4.2, -60),
  drop(sx + 62, sy + 34, 4, 50),
  drop(sx + 46, sy + 56, 3.5, 80),
  drop(sx + 78, sy - 16, 3.2, -15),
].join('');
// a big tongue of milk slopping out of the spout and curling over to the right
const splash = `M${f(sx - 3)} ${f(sy + 2)}C${f(sx + 6)} ${f(sy - 14)} ${f(sx + 28)} ${f(sy - 18)} ${f(sx + 40)} ${f(sy - 4)}C${f(sx + 46)} ${f(sy + 4)} ${f(sx + 46)} ${f(sy + 16)} ${f(sx + 40)} ${f(sy + 22)}C${f(sx + 38)} ${f(sy + 12)} ${f(sx + 34)} ${f(sy + 2)} ${f(sx + 24)} ${f(sy - 2)}C${f(sx + 14)} ${f(sy - 4)} ${f(sx + 6)} ${f(sy)} ${f(sx - 3)} ${f(sy + 2)}Z`;
// milk running down the coat below the pocket, and dripping off the hem
const runs = 'M8 -43C7 -38 9 -36 8 -32M13 -42C14 -38 12 -36 13 -33M17 -44C18 -40 19 -38 18 -35';
const runsFill = 'M6 -43C5 -38 7 -35 7 -31C9 -30 10 -32 9 -35C11 -33 12 -31 14 -32C15 -35 13 -37 15 -40C17 -37 18 -34 19 -35C20 -38 19 -41 18 -44Z';
const [hx, hy] = at(14, -30, J);
const fall = [drop(hx, hy + 16, 3, 90), drop(hx + 4, hy + 34, 3, 90)].join('');
// puddles and drips left along the road behind him
const puddles = `${oval(254, 282, 22, 4.5)}${oval(110, 276, 14, 3.2)}${oval(64, 272, 10, 2.6)}${oval(28, 268, 7, 2)}`;
const trail = [drop(150, 278, 2.6, 90), drop(86, 274, 2.4, 90), drop(44, 270, 2.2, 90)].join('');

const milk = drops + splash + fall + trail;

export default compose({
  title: 'Lazy Jack: the jug of milk',
  seed: 63,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 256C80 252 160 258 240 255C300 253 350 256 400 254L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.3, d: 'M0 262C80 260 200 266 400 270L400 290C260 292 100 282 0 274Z' },
    { c: PAL.green, o: 0.2, d: 'M0 196C70 182 140 180 210 192C270 202 330 178 400 186L400 256L0 256Z' },
  ],
  after: [
    { c: PAL.sky, o: 0.6, d: milk + puddles },
    { c: PAL.slate, o: 0.35, d: transformRuns() },
    { c: PAL.slate, o: 0.4, d: place({ lines: [jugFill] }, J).lines[0] },
    { c: PAL.sky, o: 0.5, d: place({ lines: [jugFill] }, J).lines[0] },
  ],
  whites: milk + puddles + place({ lines: [runsFill, jugRim] }, J).lines.join(''),
  lines: ['M0 260C80 258 200 264 400 268'],
  fine: [
    milk,
    puddles,
    'M0 196C70 182 140 180 210 192C270 202 330 178 400 186',
    hatch(20, 288, 380, 292, 10, 7, 165, 4),
    tufts([[30, 258], [118, 260], [320, 258], [384, 256]], 9, 5),
    // slosh lines round the jug
    `M${f(sx + 30)} ${f(sy + 34)}q8 -2 12 -8M${f(sx + 24)} ${f(sy + 46)}q12 -2 18 -10`,
  ],
  parts: [
    place(jack({ mood: 'happy', tilt: -6, arms: J_ARMS.swing, legs: J_LEGS.walk }), J),
    place({ lines: [jugNeck, jugRim, jugSpout, jugHandle], fine: [runs] }, J),
  ],
});

function transformRuns() {
  // wet patches on the coat: under the pocket and down to the hem
  return place({ lines: ['M3 -44C2 -38 4 -34 3 -32C9 -30 15 -30 21 -32C20 -36 19 -40 19 -44C14 -46 8 -46 3 -44Z'] }, J).lines[0];
}
