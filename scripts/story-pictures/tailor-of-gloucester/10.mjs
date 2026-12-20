import { PAL, hatch } from '../lib.mjs';
import { compose, dot, mayor, place, tailor, tinyMouse } from './characters.mjs';

// The Tailor of Gloucester, 10: on Christmas Day the Mayor of Gloucester marries in his splendid
// cherry-coloured coat and embroidered waistcoat, as proud as can be; the old tailor bows, and from
// the corner the little mice peep out to see their work.
const ground = 'M0 274C90 271 200 276 300 273C340 272 370 274 400 273';
// the church door behind, a tall stone arch
const arch = 'M56 274L56 120C56 24 264 24 264 120L264 274';
const archIn = 'M76 274L76 124C76 50 244 50 244 124L244 274';
// rose petals and confetti in the air
const petals = [[40, 40], [110, 14], [290, 30], [310, 80], [350, 40], [376, 100], [24, 100], [286, 130], [220, 12], [30, 160], [380, 170], [340, 130]];

export default compose({
  title: 'The Mayor in his cherry coat',
  seed: 97,
  washes: [
    { c: PAL.grey, o: 0.4, d: `${arch}Z${archIn}Z`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.12, d: `${archIn}Z` },
    { c: PAL.sky, o: 0.2, d: 'M0 272C100 269 200 274 300 271C340 270 370 272 400 271L400 296C300 298 100 297 0 296Z' },
    { c: PAL.rose, o: 0.9, d: petals.filter((_, i) => i % 2 === 0).map(([x, y]) => dot(x, y, 3.2)).join('') },
    { c: PAL.ochre, o: 0.9, d: petals.filter((_, i) => i % 2 === 1).map(([x, y]) => dot(x, y, 2.6)).join('') },
  ],
  lines: [ground, arch],
  fine: [archIn, hatch(20, 286, 380, 288, 10, 8, 172, 6), 'M56 140L76 140M244 140L264 140M56 200L76 200M244 200L264 200M92 52L102 66M228 52L218 66M160 28L160 48'],
  parts: [
    place(mayor(), 'translate(160 276) scale(1.15)'),
    place(
      tailor({
        mood: 'shut',
        tilt: -24,
        arms: [
          [[-20, -104, 10], [-30, -92, 9], [-22, -80, 9], [-8, -80, 9]],
          [[20, -104, 10], [34, -96, 9], [46, -86, 9], [56, -80, 9]],
        ],
      }),
      'translate(318 276) rotate(-10) scale(1.05)',
    ),
    place(tinyMouse({ who: 'tom', arms: 'carve', mood: 'happy' }), 'translate(36 276) scale(0.56)'),
    place(tinyMouse({ who: 'hunca', arms: 'down', mood: 'happy', tail: false }), 'translate(72 276) scale(0.56)'),
  ],
});
