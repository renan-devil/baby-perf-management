import { PAL, tufts } from '../lib.mjs';
import { bird, compose, merge, note, noteHead, nutSack, paw, place, squirrel, timmy } from './characters.mjs';

// The Tale of Timmy Tiptoes, 2: the other squirrels point crossly at Timmy and his sack of nuts
// (they think he has stolen theirs), while a little bird sings on a branch above.
const TIMMY = 'translate(184 270) scale(1.32)';
const T_PLUMP = 0.2;
const [sx, sy] = paw('forward', T_PLUMP);
const SACK = `${TIMMY} translate(${sx} ${sy + 2})`;
const RIGHT = 'translate(334 270) scale(-1.15 1.15)';
const LEFT = 'translate(68 268) scale(1.06)';
const BIRD = 'translate(176 76) scale(-1.5 1.5)';

// a bare branch reaching in from the top left, where the bird sits
const branch = 'M0 58C50 62 120 70 190 76C210 78 230 80 250 76M0 72C50 76 120 82 190 84C210 85 230 84 250 76';
const branchWash = 'M0 58C50 62 120 70 190 76C210 78 230 80 250 76C230 84 210 85 190 84C120 82 50 76 0 72Z';
const ground = 'M0 268C80 266 160 270 240 268C300 267 360 270 400 268';
// cross little puffs over the other squirrels' heads
const cross = 'M300 166l-6 -8M312 160l-1 -10M324 164l5 -8M68 170l-5 -7M78 164l0 -9M88 168l4 -7';
const notes = merge(
  { fine: [note(206, 54, 1.1), note(224, 34, 0.95), note(202, 18, 0.8)], fills: [noteHead(206, 54, 1.1), noteHead(224, 34, 0.95), noteHead(202, 18, 0.8)] },
);

export default compose({
  title: 'The other squirrels are cross with Timmy',
  seed: 9202,
  washes: [
    { c: PAL.ochre, o: 0.38, d: 'M0 264C80 262 160 266 240 264C300 263 360 266 400 264L400 298L0 298Z' },
    { c: PAL.grey, o: 0.5, d: branchWash },
    { c: PAL.ochre, o: 0.3, d: branchWash },
  ],
  lines: [ground, branch],
  fine: [cross, tufts([[130, 268], [270, 270], [390, 268]], 8, 5)],
  parts: [
    notes,
    place(bird(), BIRD),
    place(squirrel({ kind: 'pale', mood: 'cross', arms: 'point', tail: 'full', seed: 8 }), LEFT),
    place(squirrel({ kind: 'pale', mood: 'cross', arms: 'point', tail: 'full', seed: 9 }), RIGHT),
    place(timmy({ mood: 'back', arms: 'forward', tail: 'full' }), TIMMY),
    place(nutSack(), SACK),
  ],
});
