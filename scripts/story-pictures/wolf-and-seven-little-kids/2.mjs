import { PAL, hatch } from '../lib.mjs';
import { K_ARMS, compose, kid, place, wolfArm, wolfHead } from './characters.mjs';

// The Wolf and the Seven Little Kids, 2: inside the cottage. The wolf, with a sweet chalky smile,
// puts his big black paw on the windowsill, and two little kids throw up their arms: "No!"
const floor = 'M0 262L400 262';
const win = 'M64 196L64 76C64 66 218 66 218 76L218 196';
const sill = 'M52 196L230 196L230 206L52 206Z';
// the wolf's shoulders, filling the bottom of the window
const shoulders = 'M92 196C92 176 104 160 122 156M166 160C180 168 186 182 188 196';
const shout = 'M262 152l-8 -6M258 166l-10 -1M278 140l-3 -9M372 152l8 -6M376 166l10 -1M356 140l3 -9';

export default compose({
  title: 'A big black paw on the windowsill',
  seed: 102,
  washes: [
    { c: PAL.ochre, o: 0.22, d: 'M0 0L400 0L400 262L0 262Z' },
    { c: PAL.terracotta, o: 0.4, d: 'M0 262L400 262L400 300L0 300Z' },
    { c: PAL.sky, o: 0.5, d: 'M64 196L64 76C64 66 218 66 218 76L218 196Z' },
    { c: PAL.slate, o: 0.5, d: 'M92 196C92 176 104 160 122 156L166 160C180 168 186 182 188 196Z' },
    { c: PAL.ochre, o: 0.55, d: sill },
  ],
  lines: [floor, win, sill, shoulders],
  fine: [
    'M72 66C72 58 210 58 210 66',
    hatch(20, 280, 380, 280, 12, 8, 175, 3),
    'M120 262L114 300M250 262L248 300M330 262L336 300',
    shout,
  ],
  parts: [
    place(wolfHead({ eyes: 'open', mouth: 'grin' }), 'translate(128 128) scale(1.25)'),
    wolfArm([[140, 198, 17], [154, 188, 16], [172, 182, 15], [180, 181, 15]], { size: 1.7 }),
    place(kid({ arms: K_ARMS.up, mouth: 'open', look: -1.4 }), 'translate(296 262) scale(1.35)'),
    place(kid({ arms: K_ARMS.up, mouth: 'open', look: -1.4 }), 'translate(346 264) scale(-1.2 1.2)'),
  ],
});
