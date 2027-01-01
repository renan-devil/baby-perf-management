import { PAL, transformPath, tufts } from '../lib.mjs';
import { MORE_TOAD_ARMS, TOWER, TOWER_SILL, at, badger, compose, glow, merge, mole, moon, nightSky, place, rat, stars, toadSorry, toadTears, tower, upper } from './characters.mjs';

// Mr Toad, 10: locked at the top of the tall stone tower, Toad sits alone in his little window under
// the moon, crying "I'm sorry now". Far away, down by the river, the Rat, the Mole and the Badger look
// up at the castle on the hill. They are still his friends.
const KT = 'translate(122 236) scale(1.02)';
const [sx, sy] = at(...TOWER_SILL, KT);
const TT = `translate(${sx} ${sy}) scale(0.66) translate(0 20)`;

// the hill with the castle, and the river far away at the bottom right
const hill = 'M-10 244C30 232 70 234 122 234C180 234 220 226 250 228C300 232 360 230 410 228';
const river = 'M248 238C300 234 360 236 410 234L410 246C360 248 300 246 250 250C238 248 236 240 248 238Z';

// the three friends, tiny and far away on the near bank, looking up at the tower (to our left)
const moonD = transformPath(moon(20), 'translate(334 50)');
const FT = (x) => `translate(${x} 296) scale(0.42)`;

export default compose({
  title: 'Toad in the tower',
  seed: 9610,
  washes: [
    ...nightSky(`M-10 -10L410 -10L410 228C360 230 300 232 250 228C220 226 180 234 122 234C70 234 30 232 -10 244Z${transformPath(TOWER, KT)}`).map((w) => ({ ...w, rule: 'evenodd' })),
    { c: PAL.green, o: 0.6, d: `${hill}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.62, d: `${hill}L410 310L-10 310Z` },
    { c: PAL.sky, o: 0.6, d: river },
    { c: PAL.ochre, o: 0.9, d: moonD },
    ...glow(sx, sy - 24, 50, 0.3),
  ],
  lines: [hill, river, moonD],
  fine: [tufts([[30, 240], [220, 230]], 8, 5), 'M268 242l14 0M320 240l18 0M372 240l14 0'],
  parts: [
    stars([
      [40, 30],
      [230, 24],
      [270, 80],
      [380, 110],
      [24, 120],
      [214, 130],
      [376, 24, 3],
    ]),
    place(tower(), KT),
    place(merge(upper(toadSorry({ look: 1, arms: MORE_TOAD_ARMS.clasp })), toadTears()), TT),
    place(badger({ look: -1 }), FT(284)),
    place(rat({ look: -1 }), FT(330)),
    place(mole({ look: -1 }), FT(366)),
  ],
});

