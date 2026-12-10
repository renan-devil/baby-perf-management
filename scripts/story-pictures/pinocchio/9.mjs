import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, f, geppetto, oval, pinocchio, place, tear } from './characters.mjs';

// Pinocchio, 9: to buy milk for poor tired Geppetto, Pinocchio works hard every day turning the
// big wheel of a farmer's well, pulling up bucket after bucket of water. Geppetto rests in his
// chair under a blanket, watching him proudly.
const ground = 'M0 272C120 268 280 268 400 272';

// the well: a round stone wall, two posts, the roller with its rope and a full bucket
const wall = 'M24 222C24 212 136 212 136 222L136 270C136 278 24 278 24 270Z';
const rim = oval(80, 222, 56, 9);
const stones = 'M24 238C60 244 100 244 136 238M24 254C60 260 100 260 136 254M48 230l0 10M80 232l0 10M112 230l0 10M36 246l0 10M66 248l0 10M98 248l0 10M126 246l0 9M52 262l0 9M88 264l0 9M118 262l0 9';
const posts = 'M34 216L34 150M38 216L38 150M124 216L124 150M128 216L128 150';
const roof = 'M20 154L80 120L142 154Z';
const roller = 'M36 160L150 160';
const rope = 'M80 162L80 186';
const bucket = 'M68 186L92 186L90 206L70 206Z';
const water = 'M70 186C74 182 86 182 90 186';
const drips = [tear(72, 210, 0.7), tear(88, 214, 0.6)].join('');

// the big wheel that turns the roller, with a handle Pinocchio pushes
const C = [150, 160];
const R = 38;
const wheel = oval(C[0], C[1], R, R) + oval(C[0], C[1], R - 5, R - 5);
const spokes = [0, 45, 90, 135].map((a) => {
  const r = (a * Math.PI) / 180;
  return `M${f(C[0] + Math.cos(r) * (R - 5))} ${f(C[1] + Math.sin(r) * (R - 5))}L${f(C[0] - Math.cos(r) * (R - 5))} ${f(C[1] - Math.sin(r) * (R - 5))}`;
}).join('');
const hub = oval(C[0], C[1], 5, 5);
const turn = 'M108 118C118 104 136 98 152 100M146 96l6 4l-6 5';

// sweat drops flying from Pinocchio's brow
const sweat = [tear(226, 150, 0.8), tear(234, 162, 0.7)].join('');

// Geppetto's chair and his warm blanket, in his own coordinates
const chair = 'M-24 -38L-28 -102M-20 -34L-22 0M30 -34L32 0';
const seat = 'M-24 -40L34 -40L34 -34L-24 -34Z';
const blanket = 'M-22 -50C-6 -54 22 -54 40 -48L40 -6C20 -2 0 -2 -18 -6Z';
const plaid = 'M-10 -52L-8 -4M6 -53L6 -3M22 -52L22 -3M-20 -36C0 -38 20 -38 40 -34M-19 -20C0 -22 20 -22 40 -18';
const GT = 'translate(318 272) scale(0.95)';

export default compose({
  title: 'Pinocchio works at the well',
  seed: 709,
  washes: [
    { c: PAL.green, o: 0.35, d: 'M0 270C120 266 280 266 400 270L400 300L0 300Z' },
    { c: PAL.grey, o: 0.7, d: wall },
    { c: PAL.terracotta, o: 0.75, d: roof },
    { c: PAL.ochre, o: 0.6, d: 'M33 216L39 216L39 150L33 150ZM123 216L129 216L129 150L123 150ZM36 158L150 158L150 162L36 162Z' },
    { c: PAL.ochre, o: 0.6, d: `${oval(C[0], C[1], R, R)}${oval(C[0], C[1], R - 5, R - 5)}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.7, d: bucket },
    { c: PAL.sky, o: 0.85, d: `${water}Z${drips}${sweat}` },
    { c: PAL.ink, o: 0.4, d: rim },
  ],
  lines: [ground, wall, rim, posts, roof, roller, rope, bucket, wheel],
  fine: [stones, spokes, hub, water, drips, sweat, turn, tufts([[170, 272], [270, 270], [390, 272]], 9, 7), hatch(150, 284, 260, 284, 6, 6, 170, 4)],
  parts: [
    place({ lines: [chair], washes: [{ c: PAL.terracotta, o: 0.6, d: seat }] }, GT),
    place(
      geppetto({
        mood: 'smile',
        look: -1,
        sit: true,
        tilt: -6,
        arms: [
          [[-17, -94, 9], [-22, -80, 8], [-16, -64, 7.5], [-10, -58, 7.5]],
          [[17, -94, 9], [24, -80, 8], [22, -64, 7.5], [16, -58, 7.5]],
        ],
      }),
      GT,
    ),
    place({ lines: [blanket], fine: [plaid], washes: [{ c: PAL.green, o: 0.7, d: blanket }, { c: PAL.red, o: 0.35, d: blanket }] }, GT),
    place(
      pinocchio({
        mood: 'worried',
        look: -1,
        arms: [
          [[-11, -63, 5.2], [-24, -66, 4.2], [-36, -70, 4.2]],
          [[11, -63, 5.2], [-4, -70, 4.2], [-30, -74, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-12, -20, 4.4], [-13, -4, 4.4]],
          [[6, -33, 5], [14, -18, 4.4], [24, -4, 4.4]],
        ],
      }),
      'translate(220 272) rotate(-10) scale(1.2)',
    ),
  ],
});
