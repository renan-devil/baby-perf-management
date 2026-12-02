import { PAL, hatch, tufts } from '../lib.mjs';
import { H_LEGS, G_LEGS, bird, compose, gretel, hansel, place, trunk } from './characters.mjs';

// Hansel and Gretel, 1 (cover): hand in hand, the two children follow a snow-white bird through the
// tall trees of the forest.
const ground = 'M0 250C80 246 160 252 240 248C300 245 360 250 400 248';
const path = 'M60 300C100 276 150 262 210 258C260 255 320 256 400 262L400 278C330 272 270 272 230 276C170 282 130 292 120 300Z';
const canopy =
  'M0 0L400 0L400 30C384 44 362 36 350 46C336 58 310 46 296 54C280 62 256 48 240 52C222 56 200 44 184 50C166 56 150 44 132 50C114 56 96 42 78 50C60 58 40 44 24 52C14 56 6 52 0 50Z';

export default compose({
  title: 'Hansel and Gretel follow the snow-white bird',
  seed: 5101,
  washes: [
    { c: PAL.green, o: 0.55, d: canopy },
    { c: PAL.green, o: 0.3, d: 'M0 0L400 0L400 16C380 24 350 18 330 26C300 34 260 22 230 28C190 34 150 22 110 28C70 34 30 22 0 26Z' },
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.45, d: path },
  ],
  lines: [ground],
  fine: [
    'M60 300C100 276 150 262 210 258C260 255 320 256 400 262',
    hatch(10, 280, 90, 290, 6, 7, 160, 3),
    hatch(250, 288, 390, 292, 7, 7, 160, 4),
    tufts([[16, 252], [96, 250], [300, 250], [372, 252], [244, 288]], 10, 7),
  ],
  parts: [
    trunk(36, -10, 252, 34, 1),
    trunk(104, -10, 248, 18, 2),
    trunk(316, -10, 248, 14, 3),
    trunk(374, -10, 252, 36, 4),
    place(
      hansel({
        mood: 'up',
        legs: H_LEGS.walk,
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-18, -40, 6]],
          [[13, -60, 7], [18, -51, 6.5], [21, -43, 6]],
        ],
      }),
      'translate(158 268) scale(1.35)',
    ),
    place(
      gretel({
        mood: 'up',
        legs: G_LEGS.walk,
        arms: [
          [[-13, -60, 7], [-17, -51, 6.5], [-20, -43, 6]],
          [[13, -60, 7], [22, -69, 6.5], [30, -80, 6]],
        ],
      }),
      'translate(216 268) scale(1.35)',
    ),
    place(bird({ pose: 'fly' }), 'translate(262 92) scale(2)'),
  ],
  once: '<path d="M226 118q6 -5 12 0M212 128q6 -5 12 0" stroke-dasharray="0.1 5" stroke-width="2"/>',
});
