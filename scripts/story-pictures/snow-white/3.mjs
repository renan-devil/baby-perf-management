import { PAL, hatch, tufts } from '../lib.mjs';
import { SW_LEGS, compose, huntsman, place, snowWhite, trunk } from './characters.mjs';

// Snow White, 3: deep in the forest, the kind huntsman lets Snow White go and points the way; she
// runs off between the trees.
const ground = 'M0 252C80 248 160 254 240 250C300 247 360 252 400 250';
const canopy =
  'M0 0L400 0L400 30C384 44 362 36 350 46C336 58 310 46 296 54C280 62 256 48 240 52C222 56 200 44 184 50C166 56 150 44 132 50C114 56 96 42 78 50C60 58 40 44 24 52C14 56 6 52 0 50Z';
const groundL = 'M0 252C30 251 50 250 62 250';
const groundM = 'M140 252C170 253 200 252 238 250C250 249 258 249 266 249';
const groundR = 'M336 250C350 251 380 251 400 250';
const fern = (x, y, s = 1) =>
  `M${x} ${y}C${x - 4 * s} ${y - 14 * s} ${x - 14 * s} ${y - 22 * s} ${x - 24 * s} ${y - 24 * s}M${x} ${y}C${x + 2 * s} ${y - 16 * s} ${x + 10 * s} ${y - 26 * s} ${x + 20 * s} ${y - 30 * s}M${x} ${y}C${x} ${y - 12 * s} ${x - 2 * s} ${y - 22 * s} ${x - 4 * s} ${y - 32 * s}`;

export default compose({
  title: 'The kind huntsman points the way, and Snow White runs off through the forest',
  seed: 7303,
  washes: [
    { c: PAL.green, o: 0.55, d: canopy },
    { c: PAL.green, o: 0.3, d: 'M0 0L400 0L400 16C380 24 350 18 330 26C300 34 260 22 230 28C190 34 150 22 110 28C70 34 30 22 0 26Z' },
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
  ],
  lines: [groundL, groundM, groundR],
  fine: [
    fern(170, 252, 1.1),
    fern(386, 252, 0.9),
    hatch(10, 282, 390, 292, 12, 7, 160, 3),
    tufts([[20, 254], [176, 252], [222, 288], [350, 252]], 10, 7),
    'M256 164l-18 0M252 180l-24 0M258 196l-16 0',
  ],
  after: [{ c: PAL.green, o: 0.55, d: `${fern(170, 252, 1.1)}Z${fern(386, 252, 0.9)}Z` }],
  parts: [
    trunk(20, -10, 254, 26, 1),
    trunk(204, -10, 251, 14, 2),
    trunk(388, -10, 252, 24, 4),
    place(
      huntsman({
        mood: 'happy',
        tilt: 6,
        arms: [
          [[-20, -108, 10], [-25, -90, 9.5], [-27, -72, 9]],
          [[20, -108, 10], [40, -116, 9.5], [62, -126, 9]],
        ],
      }),
      'translate(100 272) scale(1.3)',
    ),
    place(
      snowWhite({
        mood: 'peepL',
        legs: SW_LEGS.run,
        arms: [
          [[-13, -60, 7], [-20, -50, 6.5], [-29, -46, 6]],
          [[13, -60, 7], [22, -58, 6.5], [31, -63, 6]],
        ],
      }),
      'translate(300 270) rotate(7) scale(1.35)',
    ),
  ],
});
