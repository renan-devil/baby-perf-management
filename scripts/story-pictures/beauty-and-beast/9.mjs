import { PAL, tufts } from '../lib.mjs';
import { BT_ARMS, beast, beauty, compose, oval, place, rose, tear } from './characters.mjs';

// Beauty and the Beast, 9: "Please don't die, dear Beast." In the rose garden the Beast lies very
// still on the grass, his eyes shut. Beauty kneels beside him and holds his big paw, her other hand on
// her heart, and a tear falls from her cheek. Roses bloom all round.
const ground = 'M0 282C120 278 280 278 400 282';
// a rose arch over them: a leafy band with roses along it
const arc = (rx, ry) => `M${200 - rx} 282C${200 - rx} ${282 - ry * 1.33} ${200 + rx} ${282 - ry * 1.33} ${200 + rx} 282`;
const outer = arc(184, 246);
const inner = arc(172, 232);
const band = `${outer}L372 282C372 ${282 - 232 * 1.33} 28 ${282 - 232 * 1.33} 28 282Z`;
const archRoses = [0.1, 0.22, 0.36, 0.5, 0.64, 0.78, 0.9].map((t, i) => {
  // points on the middle of the band (the same curve, halfway between outer and inner)
  const [r, k] = [178, 239 * 1.33];
  const u = 1 - t;
  const x = u * u * u * (200 - r) + 3 * u * u * t * (200 - r) + 3 * u * t * t * (200 + r) + t * t * t * (200 + r);
  const y = 282 - 3 * u * t * k;
  return [x, y, i % 3 === 1 ? PAL.rose : PAL.red];
});
const leaves = archRoses.map(([x, y]) => `M${(x - 9).toFixed(1)} ${(y + 8).toFixed(1)}q4 -6 10 -4`).join('');
const tearD = tear(268, 214, 1.5) + tear(262, 230, 1.2);

export default compose({
  title: 'Please Come Back',
  seed: 1309,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 280C120 274 280 274 400 280L400 298C280 300 120 300 0 298Z' },
    { c: PAL.sky, o: 1, d: tearD },
    { c: PAL.green, o: 0.6, d: `${band}${archRoses.map(([x, y]) => oval(x, y, 9, 9)).join('')}`, rule: 'evenodd' },
  ],
  lines: [ground],
  fine: [outer, inner, leaves, tearD, tufts([[150, 282], [236, 280], [386, 284], [6, 282]], 8, 6)],
  parts: [
    ...archRoses.map(([x, y, c]) => place(rose({ stem: 0, c }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.1)`)),
    place(rose({ stem: 0 }), 'translate(392 270)'),
    place(rose({ stem: 0, c: PAL.rose }), 'translate(10 268)'),
    place(
      beast({
        mood: 'sleep',
        tilt: -72,
        arms: [[[-32, -122, 15], [-50, -140, 14], [-55, -164, 13], [-55, -178, 13]], BT_ARMS.down[1]],
      }),
      'translate(96 238) rotate(90) scale(0.8)',
    ),
    place(
      beauty({
        mood: 'sad',
        look: -1,
        up: -1,
        tilt: -12,
        kneel: true,
        arms: [
          [[-12, -80, 7], [-26, -80, 6.5], [-38, -90, 6.5], [-48, -91, 6.5]],
          [[12, -80, 7], [18, -66, 6.5], [6, -62, 6.5], [0, -66, 6.5]],
        ],
      }),
      'translate(312 280) scale(1.5)',
    ),
    place(rose({ stem: 20 }), 'translate(200 274) rotate(80) scale(0.9)'),
  ],
});
