import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { alice, compose, place, whiteRabbit } from './characters.mjs';

// Alice, 2: Alice jumps up and runs across the meadow after the White Rabbit, just in time to see
// him pop down a big rabbit hole under the hedge: only his white tail and kicking hind legs are left.
const GROUND = 250;
// a long bumpy hedge on the right, the dark hole among its roots
let hedge = 'M318 252C308 232 310 206 326 192';
const bumps = [[344, 164], [370, 144], [396, 138], [404, 140]];
for (const [x, y] of bumps) hedge += `Q${x - 18} ${y - 22} ${x} ${y}`;
const hedgeFill = `${hedge}L404 254L318 252Z`;
const HOLE = [292, 250];
// the hole: a dark round opening among the roots
const hole = 'M260 258C256 238 270 226 292 226C314 226 328 238 324 258C306 262 278 262 260 258Z';
const roots = 'M326 238q8 6 6 16M338 222q6 -4 12 0M254 252q-6 -2 -10 2';
// the rabbit dives head first into the hole
const RT = `translate(${HOLE[0]} ${HOLE[1] - 6}) scale(1.6)`;
const ground = `M0 ${GROUND + 24}C80 ${GROUND + 20} 160 ${GROUND + 26} 300 ${GROUND + 6}`;

export default compose({
  title: 'Down the rabbit hole',
  seed: 9202,
  washes: [
    { c: PAL.green, o: 0.3, d: `M0 ${GROUND + 24}C80 ${GROUND + 20} 160 ${GROUND + 26} 300 ${GROUND + 6}L404 254L404 300L0 300Z` },
    { c: PAL.green, o: 0.75, d: hedgeFill },
    { c: PAL.slate, o: 0.25, d: hedgeFill },
  ],
  after: [
    { c: PAL.slate, o: 0.9, d: hole },
    { c: PAL.ink, o: 0.6, d: transformPath(hole, `translate(${HOLE[0]} ${HOLE[1]}) scale(0.8) translate(${-HOLE[0]} ${-HOLE[1]})`) },
  ],
  lines: [hedge, hole, ground],
  fine: [
    roots,
    'M340 200q8 -6 16 0M372 172q8 -6 16 0M360 230q6 -5 12 0M384 206q6 -5 12 0',
    hatch(20, 290, 380, 294, 10, 5, 160, 5),
    tufts([[40, 280], [200, 284], [260, 270], [390, 272]], 9, 6),
    // her quick steps through the grass
    'M28 200l-18 0M32 216l-24 0M28 232l-14 0',
    // whoosh! round his kicking feet
    'M232 150q-8 10 -6 22M252 138q-6 -6 -14 -4M350 144q8 8 6 20M332 134q6 -6 14 -4',
  ],
  parts: [
    place(whiteRabbit({ pose: 'hind' }), RT),
    place(alice({ pose: 'run', look: 1, mood: 'wow' }), `translate(96 ${GROUND + 22}) scale(1.55)`),
  ],
});
