import { PAL, hatch, tufts } from '../lib.mjs';
import { SW_LEGS, compose, cottage, oval, place, snowWhite, trunk } from './characters.mjs';

// Snow White, 1 (cover): at dusk, Snow White comes out between the tall trees of the forest and finds
// a tiny cottage with warm lit windows.
const ground = 'M0 238C80 234 160 240 240 236C300 233 360 238 400 236';
const groundL = 'M0 238C30 237 60 236 84 237';
const groundR = 'M158 238C190 239 215 238 240 236C300 233 360 238 400 236';
const path = 'M70 300C110 280 160 262 230 250C260 245 280 242 290 240L304 240C290 250 250 262 210 276C170 290 150 300 150 300Z';
const canopy =
  'M0 0L400 0L400 30C384 44 362 36 350 46C336 58 310 46 296 54C280 62 256 48 240 52C222 56 200 44 184 50C166 56 150 44 132 50C114 56 96 42 78 50C60 58 40 44 24 52C14 56 6 52 0 50Z';
const moon = 'M262 70C254 76 254 90 264 96C252 98 244 88 246 80C248 72 256 68 262 70Z';
const SW = 'translate(118 280) scale(1.6)';

export default compose({
  title: 'Snow White finds the little cottage in the forest',
  seed: 7301,
  washes: [
    { c: PAL.rose, o: 0.2, d: 'M0 50L400 50L400 236L0 236Z' },
    { c: PAL.ochre, o: 0.35, d: 'M0 236L0 170C60 160 120 176 200 164C280 152 340 170 400 160L400 236Z' },
    { c: PAL.ochre, o: 0.95, d: moon },
    { c: PAL.green, o: 0.6, d: canopy },
    { c: PAL.slate, o: 0.25, d: canopy },
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.4, d: path },
  ],
  lines: [groundL, groundR],
  once: `<path d="${moon}"/>`,
  fine: [
    'M70 300C110 280 160 262 230 250C260 245 280 242 290 240M304 240C290 250 250 262 210 276C170 290 150 300 150 300',
    hatch(10, 280, 60, 290, 5, 7, 160, 3),
    hatch(250, 284, 390, 290, 7, 7, 160, 4),
    tufts([[16, 240], [180, 238], [372, 240], [214, 236], [246, 290]], 10, 7),
    'M320 76q4 -4 8 0q4 -4 8 0M342 94q3 -3 6 0q3 -3 6 0',
    'M150 80l0 6M147 83l6 0M300 66l0 5M297.5 68.5l5 0',
  ],
  parts: [
    trunk(30, -10, 242, 34, 1),
    trunk(196, -10, 238, 14, 2),
    trunk(378, -10, 240, 30, 4),
    place(cottage({ lit: true }), 'translate(292 238) scale(0.95)'),
    place(
      snowWhite({
        mood: 'peep',
        legs: SW_LEGS.walk,
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-19, -41, 6]],
          [[13, -60, 7], [22, -66, 6.5], [30, -74, 6]],
        ],
      }),
      SW,
    ),
  ],
});
