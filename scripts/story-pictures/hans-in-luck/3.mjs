import { PAL, hatch, tufts } from '../lib.mjs';
import { COW_KICK_HOOF, H_ARMS, H_LEGS, at, bonk, burst, compose, cow, hans, hansCap, place } from './characters.mjs';

// Hans in Luck, 3: Hans sat down to milk the cow into his cap, but not a drop came out, and the cross
// cow kicks him over: Hans tips backwards with his arms flung up, his empty cap flies off, and a
// "bonk!" burst shows where her hoof hit him.
const COW = 'translate(274 260) scale(1.1)';
const H = 'translate(178 280) rotate(-28) scale(1.3)';
const [hx, hy] = at(COW_KICK_HOOF[0], COW_KICK_HOOF[1], COW);
const star = bonk(hx - 12, hy - 2, 7, 15, 7, 8);

export default compose({
  title: 'Hans in Luck: the cow kicks',
  seed: 47,
  washes: [
    { c: PAL.green, o: 0.32, d: 'M0 258C80 254 160 260 240 257C300 255 350 258 400 256L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.22, d: 'M300 60m-40 0a40 40 0 1 0 80 0a40 40 0 1 0 -80 0Z' },
  ],
  after: [{ c: PAL.ochre, o: 0.9, d: star }, { c: PAL.red, o: 0.35, d: star }],
  lines: ['M0 260C80 256 160 262 240 259C300 257 350 260 400 258'],
  fine: [
    hatch(20, 280, 380, 282, 12, 7, 165, 4),
    tufts([[24, 258], [96, 260], [368, 258]], 9, 5),
    star,
    burst(hx - 12, hy - 2, 19, 30, 9, 7, 10),
    // the cap's flight: a looping dotted path and spin marks
    'M70 70l-8 -6M78 62l-4 -9M86 66l2 -10',
  ],
  once: '<path d="M140 160C120 120 110 96 92 86" stroke-width="1.2" stroke-dasharray="3 4"/>',
  parts: [
    place(cow({ kick: true }), COW),
    place(hans({ mood: 'wow', arms: H_ARMS.flail, legs: H_LEGS.sit, cap: false, toes: [-1, 1] }), H),
    place(hansCap(), 'translate(78 86) rotate(160) scale(1.3)'),
  ],
});
