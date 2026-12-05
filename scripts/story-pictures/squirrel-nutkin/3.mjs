import { PAL, tufts, transformPath, zed } from '../lib.mjs';
import { O_HULL, S_ARMS, at, compose, feather, oak, owl, place, squirrel } from './characters.mjs';

// The Tale of Squirrel Nutkin, 3: Old Brown dozes in his doorway with his eyes shut, while cheeky
// Nutkin creeps up and tickles him under the beak with a feather.
const OAK = 'translate(270 284) scale(1.2)';
const IN_DOOR = 'translate(0 -18) scale(0.9)';
const OWL = `${OAK} ${IN_DOOR}`;
const NUT = 'translate(140 276) scale(1.2)';
// the feather sits in Nutkin's paw and reaches to the owl's chin
const [hx, hy] = at(S_ARMS.forward[2][0], S_ARMS.forward[2][1], NUT);
const FEATHER = `translate(${hx} ${hy}) rotate(28) scale(1.6)`;

// the ground, broken where the trunk stands
const ground = 'M0 276C60 274 120 278 180 276M362 276C376 275 390 276 400 276';
const wiggle = 'M212 208c-4 -2 -6 -6 -6 -10M218 230c-5 0 -8 -2 -10 -5';
const sneak = 'M58 262c-6 0-10 -2-12 -5M64 270c-8 2-14 1-18 -2';

export default compose({
  title: 'A feather for Old Brown',
  seed: 63,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 272C80 270 160 274 240 272C300 271 360 274 400 272L400 298L0 298Z' },
  ],
  lines: [ground],
  fine: [zed(334, 94, 9), zed(350, 68, 12), zed(368, 38, 15), wiggle, sneak, tufts([[24, 276], [96, 277], [196, 276]], 9, 9)],
  parts: [
    place(oak({ cut: transformPath(O_HULL, IN_DOOR), crown: false }), OAK),
    place(owl({ eyes: 'shut' }), OWL),
    place(squirrel({ mood: 'happy', arms: 'forward', tail: 'full', seed: 5 }), NUT),
    place(feather(), FEATHER),
  ],
});
