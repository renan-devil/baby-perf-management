import { PAL } from '../lib.mjs';
import { frog } from '../frog-and-ox/characters.mjs';

// The Two Frogs: Hop and Plop, shared by the two pictures. Both are the little sitting frog of
// The Frog and the Ox (bottom centre at 0,0, facing us, about 40 wide and 44 tall), placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture.
//   Hop (he): a bit bigger, olive-yellow green (an ochre wash over the green), no flower.
//   Plop (she): bright green, with her little pink flower behind her right eye.

export { compose, dot, merge, oval, place, at } from '../stone-soup/characters.mjs';

/** Hop: mood 'happy' | 'wow' | 'worried'; look: the pupils' shift [dx, dy]. */
export function hop({ mood = 'happy', look = [0, 0] } = {}) {
  const f = frog({ mood, look, flowered: false });
  // the ochre over the green body turns him olive, so he is never mistaken for Plop
  f.washes.splice(1, 0, { c: PAL.ochre, o: 0.4, d: f.washes[0].d, rule: 'evenodd' }, { c: PAL.ochre, o: 0.4, d: f.washes[1].d });
  return f;
}

/** Plop: mood 'happy' | 'wow' | 'worried'; look: the pupils' shift [dx, dy]. */
export function plop({ mood = 'happy', look = [0, 0] } = {}) {
  return frog({ mood, look, flowered: true });
}

// Their sizes: Hop is a little bigger than Plop in both pictures.
export const HOP_SCALE = 1.1;

/**
 * A placed frog's outline (body and legs) as path data, to cut out of a wash behind it with
 * fill-rule evenodd, so the ground's colour does not muddy the frog's green.
 */
export function silhouette(placed) {
  const body = placed.washes[0].d.split(/(?=M)/)[0];
  return body + placed.washes.find((w) => w.d !== placed.washes[0].d && !w.rule).d;
}
