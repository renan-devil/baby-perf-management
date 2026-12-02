import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, herbs, jemima, kep, merge, onion, place } from './characters.mjs';

// The Tale of Jemima Puddle-Duck, 4: at the farm kitchen door, Kep the collie, sitting on the step
// with his head on one side, asks Jemima why she is carrying two onions. She holds them under her
// wing, with a sprig of garden herbs in her bill.
const ground = 'M0 252C80 249 160 254 222 252M380 252C388 251 394 252 400 251';

// The farmhouse wall of whitewashed stone, and the open kitchen door glowing warm inside
const wall = 'M222 252L222 40L400 30';
const stones = 'M222 70l14 -1M222 120l12 0M226 170l10 0M222 214l12 0M384 90l14 -1M386 140l12 0M384 190l14 0';
const doorway = 'M242 252L242 92C242 70 270 58 306 58C342 58 372 70 372 92L372 252';
const lintel = 'M236 94C236 62 268 50 306 50C346 50 378 62 378 94';
const step = 'M228 252L228 260L386 260L386 252M228 252L240 252M374 252L386 252';

// A big question hanging over Kep's head
const question = 'M262 100C262 92 276 90 278 98C280 104 270 106 270 114M270 121l0 1.5';

export default compose({
  title: 'Kep the collie asks Jemima about her two onions',
  seed: 94,
  washes: [
    { c: PAL.green, o: 0.34, d: 'M0 248C80 245 160 250 230 248L400 247L400 300L0 300Z' },
    { c: PAL.grey, o: 0.3, rule: 'evenodd', d: 'M222 252L222 40L400 30L400 252ZM242 252L242 92C242 70 270 58 306 58C342 58 372 70 372 92L372 252Z' },
    { c: PAL.ochre, o: 0.55, d: 'M242 252L242 92C242 70 270 58 306 58C342 58 372 70 372 92L372 252Z' },
    { c: PAL.terracotta, o: 0.3, d: 'M242 252L242 92C242 70 270 58 306 58C342 58 372 70 372 92L372 140C330 120 290 130 242 150Z' },
    { c: PAL.grey, o: 0.4, d: 'M228 252L228 260L386 260L386 252Z' },
    { c: PAL.green, o: 0.6, d: 'M206 252C198 240 202 226 212 230C216 220 228 224 226 236C232 238 232 248 228 252Z' },
  ],
  lines: [ground, wall, doorway, step],
  fine: [
    stones,
    lintel,
    question,
    'M210 240l6 -8M220 244l2 -10',
    hatch(20, 272, 380, 274, 11, 7, 165, 4),
    tufts([[30, 251], [196, 252], [380, 251]], 9, 6),
  ],
  parts: [
    place(
      merge(
        jemima({ pose: 'stand', mood: 'plain', tilt: -4 }),
        place(onion(), 'translate(-4 8) rotate(-10) scale(0.95)'),
        place(onion(), 'translate(14 10) rotate(12) scale(0.95)'),
        place(herbs(), 'translate(58 -58) rotate(64) scale(0.9)'),
      ),
      'translate(122 204) scale(1.25)',
    ),
    place(kep({ tilt: -16 }), 'translate(318 253) scale(1.3)'),
  ],
});
