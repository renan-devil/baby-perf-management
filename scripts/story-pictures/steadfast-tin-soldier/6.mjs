import { PAL, hatch } from '../lib.mjs';
import { compose, place, rat, soldierInBoat } from './characters.mjs';

// The Steadfast Tin Soldier, 6: in the long dark tunnel under a plank, a big water rat pops up on a
// ledge, holds up his paw and squeaks, "Stop! Show me your passport!" The tin soldier says nothing and
// sails on in his paper boat.

// the plank overhead, the dark tunnel, the ledge the rat stands on and the dark water
const plank = 'M0 10L400 10L400 44L0 44Z';
const plankGrain = 'M20 22C80 18 140 26 200 22C260 18 320 26 380 22M40 34C100 30 160 38 220 34C280 30 330 36 370 34';
const knot = 'M300 28c4 -4 10 -4 12 0c-2 4 -8 4 -12 0Z';
const tunnel = 'M0 44L400 44L400 300L0 300Z';
const ledge = 'M0 214C40 210 120 210 176 214L176 230C120 234 40 234 0 230Z';
const water = 'M0 236C100 232 300 232 400 236L400 300L0 300Z';
const ripples = 'M190 250c14 -4 24 4 38 0M40 260c14 -4 24 4 38 0M110 280c14 -4 24 4 38 0M340 276c12 -4 20 4 32 0M220 286c12 -4 20 4 30 0';
// a little light far away at the end of the tunnel, behind the boat
const glow = 'M376 150C388 150 396 160 396 178L396 234L356 234L356 178C356 160 364 150 376 150Z';

export default compose({
  title: 'The water rat',
  seed: 9106,
  washes: [
    { c: PAL.slate, o: 0.75, d: tunnel },
    { c: PAL.ink, o: 0.25, d: tunnel },
    { c: PAL.ochre, o: 0.75, d: plank },
    { c: PAL.terracotta, o: 0.4, d: plank },
    { c: PAL.grey, o: 0.6, d: ledge },
    { c: PAL.slate, o: 0.6, d: water },
    { c: PAL.sky, o: 0.35, d: water },
  ],
  whites: glow,
  lines: [plank, ledge, 'M0 236C100 232 300 232 400 236'],
  fine: [plankGrain, knot, ripples, hatch(10, 222, 170, 222, 7, 5, 100, 3)],
  parts: [
    place(rat({ mood: 'cross' }), 'translate(84 212) scale(-1.2 1.2)'),
    place(soldierInBoat({ look: -1 }), 'translate(268 250) scale(1)'),
  ],
});
