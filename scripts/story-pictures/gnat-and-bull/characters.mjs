import { ox } from '../frog-and-ox/characters.mjs';
import { dot } from '../stone-soup/characters.mjs';

// The Gnat and the Bull: the big brown Bull is the ox from The Frog and the Ox, and the tiny Gnat is
// the one from The Lion and the Gnat (both drawn once there). This file only lets the Bull roll his
// eye. The Bull faces left with his hooves at y = 0; his eye is at (-72, -92) and the tip of his
// front horn at about (-62, -131). The build only draws files named <n>.mjs, so this is not a picture.

export { compose, place, merge, dot, oval } from '../stone-soup/characters.mjs';
export { gnat } from '../lion-and-gnat/characters.mjs';

/** The Bull. look: 'ahead' (as in The Frog and the Ox) or 'up' (rolling his eye up at his horn). */
export function bull({ look = 'ahead' } = {}) {
  const b = ox();
  if (look === 'up') {
    b.fills = [dot(-70.6, -94.4, 2)];
    b.glints = [dot(-71.4, -95.2, 0.6)];
    // an eyebrow raised in surprise
    b.fine = [...b.fine, 'M-79 -100Q-73 -105 -66 -101'];
  }
  return b;
}
