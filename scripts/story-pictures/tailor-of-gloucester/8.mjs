import { PAL, hatch, rays } from '../lib.mjs';
import { bench, cherryCoat, compose, place, simpkin, tailor, waistcoat, windowPanes } from './characters.mjs';

// The Tailor of Gloucester, 8: on Christmas morning the tailor comes into his shop and throws up his
// arms for joy: on the table lie the finished cherry-coloured coat and a beautiful embroidered
// waistcoat. Simpkin sits at his feet.
const floor = 'M0 274C90 271 200 276 300 273C340 272 370 274 400 273';
const TOP = 274 - 76 * 1.15;
// sparkles over the top of the new clothes only (angles from a1 to a2 degrees, 0 = right, clockwise)
const sparkle = (cx, cy, r1, r2, n, a1, a2) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = ((a1 + ((a2 - a1) * (i + 0.5)) / n) * Math.PI) / 180;
    const k = i % 2 ? 0.85 : 1;
    d += `M${(cx + Math.cos(a) * r1).toFixed(1)} ${(cy + Math.sin(a) * r1).toFixed(1)}L${(cx + Math.cos(a) * r2 * k).toFixed(1)} ${(cy + Math.sin(a) * r2 * k).toFixed(1)}`;
  }
  return d;
};

export default compose({
  title: 'Christmas morning',
  seed: 79,
  washes: [
    { c: PAL.ochre, o: 0.3, d: 'M0 272C100 269 200 274 300 271C340 270 370 272 400 271L400 296C300 298 100 297 0 296Z' },
    // morning sun at the window
    { c: PAL.ochre, o: 0.85, d: 'M256 50C256 40 264 34 272 34C280 34 288 40 288 50Z' },
    { c: PAL.ochre, o: 0.16, d: 'M150 30C220 6 360 10 380 60C392 110 360 150 280 154C190 156 140 120 150 30Z' },
  ],
  lines: [floor],
  fine: [hatch(14, 286, 384, 288, 12, 8, 172, 4), rays(272, 50, 22, 32, 7, 11, 190), sparkle(284, TOP - 30, 76, 92, 11, 190, 350)],
  parts: [
    windowPanes(236, 16, 72, 50, { night: false }),
    place(bench({ w: 190, h: 76 }), 'translate(276 274) scale(1.15)'),
    place(cherryCoat({}), `translate(240 ${TOP - 52}) scale(0.88)`),
    place(waistcoat({}), `translate(330 ${TOP - 40}) scale(0.78)`),
    place(
      tailor({
        mood: 'wow',
        tilt: 6,
        arms: [
          [[-20, -104, 10], [-34, -110, 9], [-40, -124, 9], [-42, -138, 9]],
          [[20, -104, 10], [34, -110, 9], [40, -124, 9], [42, -138, 9]],
        ],
      }),
      'translate(78 276) scale(1.12)',
    ),
    place(simpkin({ pose: 'sit', mood: 'up' }), 'translate(150 278) scale(0.95)'),
  ],
});
