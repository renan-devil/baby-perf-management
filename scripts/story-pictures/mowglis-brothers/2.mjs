import { PAL, hatch, tufts } from '../lib.mjs';
import { caveArch, compose, nightSky, place, tabaqui, wolf } from './characters.mjs';

// Mowgli's Brothers, 2: Tabaqui the jackal slinks in at the mouth of the cave and whines his news;
// Father Wolf growls at him, his hackles up.
const G = 262;
const ground = `M0 ${G}C90 ${G - 3} 200 ${G + 2} 290 ${G - 1}C340 ${G - 2} 380 ${G} 400 ${G - 1}`;
const sky = 'M296 -4L404 -4L404 150C392 110 370 76 336 50C320 36 304 26 296 -4Z';
// Father Wolf's hackles: the fur standing up along his neck and back
const hackles = 'M24 -86l3 -8l3 6l3 -8l3 7l3 -8l3 7l3 -8l3 6';

export default compose({
  title: 'Tabaqui at the mouth of the cave',
  seed: 42,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.25, d: `M40 ${G + 2}C140 ${G + 6} 260 ${G + 6} 360 ${G + 1}L360 ${G + 16}C260 ${G + 22} 140 ${G + 22} 40 ${G + 16}Z` },
  ],
  lines: [ground],
  fine: [tufts([[20, G], [214, G + 1], [384, G - 1]], 9, 6), hatch(20, 282, 380, 282, 12, 6, 160, 8)],
  parts: [
    caveArch(),
    nightSky(sky, [368, 38], 17, [[330, 14, 3], [388, 92, 3]]),
    place(wolf({ who: 'father', pose: 'stand', mood: 'growl', head: 'rotate(8)', tail: 'up' }), `translate(122 ${G}) scale(0.98)`),
    place({ fine: [hackles] }, `translate(122 ${G}) scale(0.98)`),
    place(tabaqui({ whine: true }), `translate(318 ${G}) scale(-1.15 1.15)`),
  ],
});
