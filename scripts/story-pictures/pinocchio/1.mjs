import { PAL, hatch } from '../lib.mjs';
import { compose, geppetto, pinocchio, place } from './characters.mjs';

// Pinocchio, 1 (cover): in his little workshop, old Geppetto holds up the puppet he has just carved.
// Pinocchio is already wriggling, kicking his legs and waving; curly wood shavings lie on the
// workbench beside a mallet and a chisel.
const floor = 'M0 284C120 281 280 281 400 284';

// the workbench on the right: a thick top and four legs
const top = 'M228 214L392 210L392 224L228 228Z';
const benchLegs = 'M238 228L240 284M252 227L252 284M372 224L372 284M384 224L386 284M240 262L372 258';
const benchWash = 'M228 214L392 210L392 224L228 228ZM237 228L253 227L253 284L239 284ZM371 224L387 224L387 284L371 284Z';

/** A curly wood shaving at (x, y), size s. */
const curl = (x, y, s = 1) => `M${x} ${y}c${4 * s} ${-6 * s} ${12 * s} ${-4 * s} ${10 * s} ${2 * s}c${-1 * s} ${4 * s} ${-7 * s} ${4 * s} ${-6 * s} 0c${1 * s} ${-3 * s} ${5 * s} ${-2 * s} ${4 * s} 0`;
const shavings = [curl(240, 208, 1.4), curl(258, 205, 1.2), curl(276, 207, 1.5), curl(318, 206, 1.1), curl(212, 280, 1.1), curl(228, 282, 0.9), curl(300, 280, 1)];

// a mallet and a chisel lying on the bench
const mallet = 'M334 196L358 196L358 208L334 208ZM358 201L388 199L388 204L358 205Z';
const chisel = 'M290 203L308 202L308 206L290 207ZM308 203L322 204L308 205';

// a saw and a hammer hanging on the workshop wall
const saw = 'M36 62L44 56L52 62L52 84L36 84ZM52 66L120 70L120 80L52 84';
const teeth = 'M56 84l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3';
const hammer = 'M132 40L156 40L156 50L132 50ZM142 50L142 88L146 88L146 50';
const nails = 'M44 50l0 6M144 32l0 8';

// wriggle marks around the puppet
const wiggle = 'M186 168q-6 -3 -5 -10M180 152q-6 -2 -6 -8M246 150q7 -2 7 -9M242 164q7 0 10 -6M244 64q6 -4 5 -11M254 76q7 -2 8 -9';

const PT = 'translate(208 166)';

export default compose({
  title: 'Geppetto and his puppet',
  seed: 701,
  washes: [
    { c: PAL.ochre, o: 0.3, d: 'M0 282C120 279 280 279 400 282L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.55, d: benchWash },
    { c: PAL.ochre, o: 0.6, d: 'M36 62L44 56L52 62L52 84L36 84ZM142 50L142 88L146 88L146 50Z' },
    { c: PAL.grey, o: 0.7, d: 'M52 66L120 70L120 80L52 84ZM132 40L156 40L156 50L132 50Z' },
    { c: PAL.ochre, o: 0.85, d: shavings.map((s) => `${s}Z`).join('') },
    { c: PAL.slate, o: 0.7, d: mallet + 'M308 203L322 204L308 205Z' },
    { c: PAL.ochre, o: 0.7, d: 'M290 203L308 202L308 206L290 207Z' },
    { c: PAL.terracotta, o: 0.7, d: 'M334 196L358 196L358 208L334 208Z' },
  ],
  lines: [floor, top, benchLegs, saw, hammer],
  fine: [...shavings, mallet, chisel, wiggle, teeth, nails, 'M40 66C42 62 46 62 48 66C48 72 40 72 40 66Z', hatch(250, 214, 380, 212, 8, 5, 10, 4), hatch(20, 292, 150, 292, 8, 6, 170, 6)],
  parts: [
    place(
      geppetto({
        mood: 'laugh',
        look: 1,
        up: 1,
        tilt: 6,
        arms: [
          [[-17, -94, 9], [-25, -80, 8], [-28, -66, 7.5], [-27, -58, 7.5]],
          [[17, -94, 9], [30, -102, 8], [42, -116, 7.5], [48, -122, 7.5]],
        ],
      }),
      'translate(126 286) scale(1.35)',
    ),
    place(
      pinocchio({
        mood: 'laugh',
        look: -1,
        tilt: -8,
        arms: [
          [[-11, -63, 5.2], [-22, -58, 4.2], [-30, -64, 4.2]],
          [[11, -63, 5.2], [22, -68, 4.2], [26, -84, 4.2]],
        ],
        legs: [
          [[-6, -33, 5], [-15, -22, 4.4], [-13, -7, 4.4]],
          [[6, -33, 5], [15, -24, 4.4], [24, -20, 4.4]],
        ],
      }),
      PT,
    ),
  ],
});
