import { PAL } from '../lib.mjs';
import { dot, merge, oval } from '../stone-soup/characters.mjs';

// The Lion and the Gnat: the Gnat, shared by the two pictures. He is drawn once here, side on and
// facing right (+x), with the middle of his body at (0, 0): a striped grey tail end, a round middle,
// a round head with one big eye, a pointy little nose, two feelers, two see-through wings and six
// thin legs. A real gnat is a speck, so the pictures draw him much bigger than life, to read at
// thumbnail size. The build only draws files named <n>.mjs, so this file is not a picture.

export { compose, place, merge, dot, oval, at } from '../stone-soup/characters.mjs';

const tailEnd = 'M-1 -4C-8 -7 -19 -4 -21 2C-22 7 -14 9 -1 6Z';
const middle = oval(4, 0, 6.5, 6);
const head = dot(14, -2, 5.5);
const stripes = 'M-8 -5.2C-9.6 -1.5 -9.6 3 -8 7M-14 -4C-15.4 -1 -15.4 3 -14 6.4';
const nose = 'M19.5 -0.5L27 1.5L19 1.8';
const feelers = 'M12 -7C11 -12 13 -16 17 -17M16 -7C18 -11 22 -13 25 -12';
const wingBack = 'M1 -5C-5 -15 -17 -21 -21 -16C-24 -11 -12 -5 1 -5Z';
const wingFront = 'M5 -5C4 -17 -2 -26 -8 -24C-13 -21 -6 -10 5 -5Z';
const wingVeins = 'M0 -6C-6 -11 -12 -14 -17 -15M4 -7C2 -13 -1 -18 -5 -21';

/** Legs: 'dangle' hang down under him as he flies; 'kick' flail every which way (stuck). */
const LEGS = {
  dangle: 'M0 5L-4 12L-7 14M4 6L3 14L1 17M8 5L11 12L14 14',
  kick: 'M0 5L-6 10L-8 16M3 6L-1 15L3 19M8 5L13 9L15 4M6 6L10 14L16 15M2 -2L-3 1M10 4L16 0L20 -4',
};

/**
 * The Gnat. mood: 'cheeky' (a big grin, his eye narrowed: "I can beat you!") or 'scared' (eye wide,
 * a little "o" of a mouth, eyebrow up). legs: 'dangle' or 'kick'.
 */
export function gnat({ mood = 'cheeky', legs = 'dangle' } = {}) {
  const wings = wingBack + wingFront;
  const body = {
    lines: [tailEnd, middle, head],
    fine: [stripes, nose, feelers, wingBack, wingFront, wingVeins, LEGS[legs]],
    washes: [
      { c: PAL.sky, o: 0.45, d: wings },
      { c: PAL.slate, o: 0.95, d: tailEnd + middle + head },
      { c: PAL.ink, o: 0.3, d: tailEnd + middle },
      { c: PAL.rose, o: 0.6, d: oval(13, 2, 2.4, 1.6) },
    ],
    whites: [wings],
  };
  const face = { lines: [], fine: [], whites: [dot(15, -3.5, 3)], fills: [], glints: [] };
  if (mood === 'scared') {
    face.fine.push(dot(15, -3.5, 3), 'M12 -9.5Q15 -12 18.5 -10', oval(18.6, 2.6, 1.3, 1.6));
    face.fills.push(dot(16, -3.5, 1.4));
    face.glints.push(dot(15.6, -4, 0.5));
  } else {
    face.fine.push(dot(15, -3.5, 3), 'M12 -6.5L18.5 -5.2', 'M16 3.2Q18.5 5.5 20.5 2.6');
    face.fills.push(dot(16.3, -2.8, 1.5));
    face.glints.push(dot(15.9, -3.3, 0.5));
  }
  return merge(body, face);
}
