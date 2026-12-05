import { PAL, rays, tufts } from '../lib.mjs';
import { R_ARMS, compose, flower, place, prince, rapunzel } from './characters.mjs';

// Rapunzel, 10: in a flowery meadow by her little hut, Rapunzel (her hair short now) hugs the Prince
// and cries for joy; two of her tears fly into his eyes, and he can see again: his eyes are wide open
// and sparkling.
const S = 1.4;
const RT = `translate(166 280) scale(${S})`;
const PT = `translate(232 280) scale(${S})`;

const sun = 'M318 64C318 52 328 44 340 44C352 44 362 52 362 64C362 76 352 84 340 84C328 84 318 76 318 64Z';
const hut = 'M48 216L48 188L80 188L80 216M42 190L64 168L86 190Z';
const tear = (x, y, a = 0, k = 1.6) => {
  const r = (a * Math.PI) / 180;
  const p = (dx, dy) => `${(x + dx * Math.cos(r) - dy * Math.sin(r)).toFixed(1)} ${(y + dx * Math.sin(r) + dy * Math.cos(r)).toFixed(1)}`;
  return `M${p(0, -5 * k)}C${p(3 * k, -k)} ${p(4 * k, 2 * k)} ${p(0, 4 * k)}C${p(-4 * k, 2 * k)} ${p(-3 * k, -k)} ${p(0, -5 * k)}Z`;
};
const tears = tear(194, 140, 65) + tear(212, 134, 75) + tear(178, 160, 0, 1.1);
const tearTrail = 'M180 148q4 -5 8 -6M198 134q4 -3 8 -3';
const sparkle = 'M238 116l3 -7M248 120l6 -4M252 130l7 0M216 118l-3 -6';

const flowers = [[40, 262, PAL.rose], [76, 274, PAL.red], [112, 258, PAL.ochre], [60, 288, PAL.sky], [290, 262, PAL.rose], [300, 286, PAL.ochre], [336, 266, PAL.red], [360, 284, PAL.rose], [272, 290, PAL.sky], [118, 288, PAL.rose], [96, 244, PAL.sky], [320, 246, PAL.ochre]];

export default compose({
  title: 'Rapunzel and the Prince together again',
  seed: 8110,
  washes: [
    { c: PAL.sky, o: 0.35, d: 'M30 150C40 80 120 30 200 30C290 30 370 80 374 160C376 190 370 210 366 236L34 236C30 200 28 176 30 150Z' },
    { c: PAL.ochre, o: 0.85, d: sun },
    { c: PAL.green, o: 0.5, d: 'M12 232C110 222 290 222 390 232C394 262 388 284 370 294C260 302 130 302 30 294C14 280 10 260 12 232Z' },
    { c: PAL.grey, o: 0.5, d: 'M48 216L48 188L80 188L80 216Z' },
    { c: PAL.terracotta, o: 0.7, d: 'M42 190L64 168L86 190Z' },
    { c: PAL.sky, o: 0.95, d: tears },
  ],
  lines: ['M16 234C60 231 100 230 118 230M280 230C320 230 350 231 384 234', sun],
  fine: [hut, 'M60 216L60 202L68 202L68 216', rays(340, 64, 26, 38, 12, 3), sparkle, tears, tearTrail, 'M110 80q5 -5 10 0q5 -5 10 0M136 66q4 -4 8 0q4 -4 8 0', tufts([[30, 246], [150, 290], [256, 282], [372, 250]], 9, 8)],
  parts: [
    ...flowers.map(([x, y, c]) => flower(x, y, 3.6, c)),
    place(
      prince({
        mood: 'joy',
        tilt: -12,
        arms: [
          [[-13, -83, 7.5], [-26, -72, 7], [-34, -60, 6.5]],
          [[13, -83, 7.5], [28, -96, 7], [36, -114, 6.5]],
        ],
      }),
      PT,
    ),
    place(
      rapunzel({
        mood: 'kind',
        hair: 'short',
        tilt: 12,
        arms: [R_ARMS.down[0], [[11, -76, 7], [24, -84, 6.5], [35, -86, 6]]],
      }),
      RT,
    ),
  ],
});
