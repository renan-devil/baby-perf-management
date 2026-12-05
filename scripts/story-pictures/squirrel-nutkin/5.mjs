import { PAL, tufts, transformPath } from '../lib.mjs';
import { O_HULL, O_TUFT_CUT, compose, oak, owl, place, squirrel, tuft } from './characters.mjs';

// The Tale of Squirrel Nutkin, 5: Nutkin hurries home with a short, stubby tail, looking back over
// his shoulder, while Old Brown sits in his doorway with a big red tuft of tail in his beak.
const OAK = 'translate(296 284) scale(1.1)';
const IN_DOOR = 'translate(0 -18) scale(0.9)';
const OWL = `${OAK} ${IN_DOOR}`;
const NUT = 'translate(108 272) scale(-1.5 1.5)';

// the ground, broken where the trunk stands
const ground = 'M0 272C60 270 120 274 180 272C196 272 206 272 212 272M380 272C388 272 394 272 400 272';
// hurry: speed lines behind him, little puffs of dust, and a sweat drop of surprise
const speed = 'M178 214l30 -2M182 228l34 0M176 242l26 1';
const dust = 'M170 268c-6 0-8 -6-3 -8c0 -6 8 -6 9 -1c5 -1 7 5 3 8ZM190 262c-4 0-5 -4-2 -5c0 -4 5 -4 6 -1c3 0 4 4 1 5Z';
const drop = 'M128 160c-3 4-4 8-1 10c3 2 6 -1 5 -4c-1 -2-2 -4-4 -6Z';

export default compose({
  title: 'A short, stubby tail',
  seed: 65,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 268C80 266 160 270 240 268C300 267 360 270 400 268L400 298L0 298Z' },
    { c: PAL.grey, o: 0.3, d: dust },
    { c: PAL.sky, o: 0.6, d: drop },
  ],
  lines: [ground],
  fine: [speed, dust, drop, tufts([[20, 272], [70, 273], [160, 273]], 9, 9)],
  parts: [
    place(oak({ cut: transformPath(O_HULL, IN_DOOR), crown: false }), OAK),
    place(owl({ eyes: 'half', cut: O_TUFT_CUT, chest: false }), OWL),
    place(tuft(), OWL),
    place(squirrel({ mood: 'back', body: 'run', tail: 'stub', seed: 5 }), NUT),
  ],
});
