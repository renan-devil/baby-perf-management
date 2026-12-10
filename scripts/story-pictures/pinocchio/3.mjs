import { PAL, hatch, rays } from '../lib.mjs';
import { coin, compose, dot, limb, oval, pinocchio, place } from './characters.mjs';

// Pinocchio, 3: ATCHOO! Fire-Eater, the huge puppet-master with a black beard that sweeps the floor,
// sneezes (which is how he shows he is touched) and holds out five gold coins on his big hand.
// Little Pinocchio reaches up for them, amazed.
const ground = 'M0 284C120 280 280 280 400 284';

// ---- Fire-Eater, drawn here with his feet at (0,0), about 215 tall ----
const face = oval(0, -178, 20, 22);
const hair = 'M-21 -184C-27 -189 -27 -197 -21 -201C-20 -209 -10 -214 -3 -210C3 -216 15 -213 18 -205C26 -201 27 -191 21 -184C16 -192 8 -196 0 -195C-8 -196 -16 -192 -21 -184Z';
const brows = 'M-16 -191L-4 -187L-4 -183.6L-16 -187ZM16 -191L4 -187L4 -183.6L16 -187Z';
const eyes = 'M-15 -181l7 2.4l-7 2.4M15 -181l-7 2.4l7 2.4'; // squeezed shut: > <
const nose = oval(0, -171, 5.4, 4.8);
const ears = 'M-20 -182C-26 -184 -27 -174 -20 -172M20 -182C26 -184 27 -174 20 -172';
const mouth = 'M-8 -157C-8 -164 8 -164 8 -157C8 -149 -8 -149 -8 -157Z';
const tache = 'M-2 -165C-10 -171 -22 -170 -29 -161C-22 -165 -12 -163 -2 -162ZM2 -165C10 -171 22 -170 29 -161C22 -165 12 -163 2 -162Z';
const beard = 'M-19 -170C-30 -150 -34 -110 -40 -70C-44 -40 -52 -16 -60 0L60 0C52 -16 44 -40 40 -70C34 -110 30 -150 19 -170C14 -160 8 -154 0 -154C-8 -154 -14 -160 -19 -170Z';
const strands =
  'M-12 -146C-16 -110 -18 -70 -28 -10M0 -150C-2 -110 2 -60 -6 -8M12 -146C16 -110 18 -70 28 -10M-24 -120C-28 -90 -32 -50 -44 -6M24 -120C28 -90 32 -50 44 -6M-6 -120C-8 -90 -10 -60 -16 -20M6 -120C8 -90 10 -60 16 -20';
// the parts of the coat the beard does not hide
const coatSides = 'M-24 -158C-42 -156 -52 -146 -54 -128C-56 -100 -56 -70 -52 -36L-45 -36C-42 -50 -41 -60 -40 -70C-34 -110 -30 -150 -19 -170ZM24 -158C42 -156 52 -146 54 -128C56 -100 56 -70 52 -36L45 -36C42 -50 41 -60 40 -70C34 -110 30 -150 19 -170Z';
const buttons = [-130, -110, -90].map((y) => oval(-48, y, 2.2, 2.2) + oval(48, y, 2.2, 2.2)).join('');
const boots = 'M-50 -8C-60 -9 -72 -5 -72 0L-52 0ZM50 -8C60 -9 72 -5 72 0L52 0Z';
const armR = limb([[44, -148, 17], [68, -126, 15], [86, -104, 14], [92, -98, 14]]);
const palm = 'M86 -108C94 -114 108 -112 112 -104C110 -96 98 -92 88 -94Z';
const thumb = 'M96 -110C98 -118 104 -120 106 -114';
const armL = limb([[-44, -148, 17], [-62, -160, 15], [-70, -180, 14], [-72, -188, 14]]);
const fist = dot(-73, -194, 9);
const fireEater = {
  lines: [coatSides, beard, hair, face, armR, armL, palm, fist, boots],
  fine: [brows, eyes, nose, ears, mouth, tache, strands, buttons, thumb, 'M-69 -200l4 4M-77 -199l4 5'],
  washes: [
    { c: PAL.red, o: 0.8, d: `${coatSides}${armR}Z${armL}Z` },
    { c: PAL.ochre, o: 1, d: buttons },
    { c: PAL.rose, o: 0.55, d: `${face}${palm}${fist}` },
    { c: PAL.rose, o: 0.7, d: dot(-13, -170, 4) + dot(13, -170, 4) },
    { c: PAL.red, o: 0.85, d: nose },
    { c: PAL.slate, o: 0.95, d: `${beard}${mouth}${hair}${tache}${brows}`, rule: 'evenodd' },
    { c: PAL.ink, o: 0.45, d: `${beard}${mouth}${hair}${tache}`, rule: 'evenodd' },
    { c: PAL.red, o: 0.75, d: mouth },
    { c: PAL.slate, o: 0.9, d: boots },
  ],
};
const FE = 'translate(138 286)';

// the sneeze: a burst of lines and droplets round his head
const burst = rays(138, 108, 34, 52, 11, 5, 196);
const drops = [[86, 86], [96, 66], [190, 70], [180, 52], [72, 112]];

// five gold coins in a little heap on his palm
const coins = [[228, 176], [237, 175], [246, 177], [232, 169], [241, 168]];

export default compose({
  title: 'Atchoo! Fire-Eater gives five gold coins',
  seed: 703,
  washes: [
    { c: PAL.ochre, o: 0.28, d: 'M0 282C120 278 280 278 400 282L400 300L0 300Z' },
    { c: PAL.sky, o: 0.6, d: drops.map(([x, y]) => dot(x, y, 2.6)).join('') },
  ],
  lines: [ground],
  fine: [burst, drops.map(([x, y]) => dot(x, y, 2.6)).join(''), hatch(220, 292, 380, 292, 8, 6, 170, 3), 'M256 156l6 -8M262 164l9 -4M250 150l1 -9'],
  parts: [
    place(fireEater, FE),
    ...coins.map(([x, y]) => place(coin(4.4), `translate(${x} ${y})`)),
    place(
      pinocchio({
        mood: 'wow',
        look: -1,
        up: 1,
        arms: [
          [[-11, -63, 5.2], [-20, -72, 4.2], [-27, -80, 4.2]],
          [[11, -63, 5.2], [20, -70, 4.2], [24, -82, 4.2]],
        ],
      }),
      'translate(272 284) scale(1.05)',
    ),
  ],
});
