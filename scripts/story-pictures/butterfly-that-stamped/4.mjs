import { PAL } from '../lib.mjs';
import { butterfly, compose, dot, leaf, limb, merge, oval, place } from './characters.mjs';

// The Butterfly That Stamped, 4: the Most Beautiful Balkis, in a long veil, bends down to the little
// Butterfly on his leaf and whispers her clever plan, her hand by her mouth.

// Balkis's head, centred on the face at (0,0): dark hair, a little gold crown, eyes looking right.
const face = 'M-13 -1C-14 10 -7 16 0 16C7 16 14 10 13 -1C13 -10 7 -14 0 -14C-7 -14 -13 -10 -13 -1Z';
const hair = 'M-15 4C-19 -12 -10 -21 0 -21C10 -21 19 -12 15 4C13 -5 8 -10 2 -11C-4 -8 -10 -4 -15 4Z';
const crown = 'M-10 -18L-9 -28L-4.5 -21.5L0 -30L4.5 -21.5L9 -28L10 -18C4 -20 -4 -20 -10 -18Z';
const balkisHead = {
  lines: [face, hair],
  fine: [crown, 'M-7 0l-2.5 -2.5M5 0l-1 -3M9 0l2.5 -2.5', 'M1 4C0 6 1 7 3 7', 'M-1 10q3 2.5 6 0'],
  washes: [
    { c: PAL.rose, o: 0.4, d: face },
    { c: PAL.slate, o: 0.85, d: hair },
    { c: PAL.ochre, o: 0.95, d: crown },
    { c: PAL.rose, o: 0.75, d: dot(-8, 6, 2.6) + dot(10, 6, 2.6) },
  ],
  fills: [dot(-4.3, 1, 1.8), dot(7.3, 1, 1.8)],
  glints: [dot(-4.8, 0.4, 0.55), dot(6.8, 0.4, 0.55)],
};

// Balkis, feet at (0,0), bending to the right; head at (44,-162).
const HEAD = 'translate(44 -162) rotate(26) scale(1.05)';
const veil =
  'M24 -186C-4 -192 -30 -172 -42 -134C-54 -94 -66 -42 -86 0L-46 0C-40 -46 -26 -96 -10 -132C0 -152 14 -170 36 -178Z';
const veilFold = 'M-28 -132C-40 -90 -52 -44 -66 -2M14 -176C-6 -168 -20 -152 -28 -132';
const dress = 'M-26 -98C-38 -62 -48 -26 -56 0L48 0C42 -30 32 -66 18 -98';
const bodice = 'M-26 -98C-28 -122 -12 -144 16 -154M18 -98C26 -112 38 -126 50 -138';
const belt = 'M-28 -100C-10 -94 6 -94 20 -100L22 -90C6 -84 -12 -84 -30 -90Z';
const hem = 'M-54 -8C-20 -2 16 -2 46 -8';
const arm = limb([
  [30, -146, 13],
  [40, -122, 12],
  [54, -124, 11],
  [62, -140, 10],
]);
const hand = oval(64, -146, 5.5, 7.5);
const balkis = merge(
  {
    lines: [veil, dress, bodice, arm, hand],
    fine: [veilFold, belt, hem, 'M-10 -60c-3 18 -4 36 -4 54M16 -60c3 18 6 36 8 54'],
    washes: [
      { c: PAL.sky, o: 0.35, d: veil },
      { c: PAL.red, o: 0.6, d: `${dress}Z` },
      { c: PAL.red, o: 0.6, d: 'M-26 -98C-28 -122 -12 -144 16 -154L50 -138C38 -126 26 -112 18 -98Z' },
      { c: PAL.ochre, o: 0.9, d: belt },
      { c: PAL.red, o: 0.6, d: `${arm}Z` },
      { c: PAL.rose, o: 0.65, d: hand },
    ],
  },
  place(balkisHead, HEAD),
);

const Q = 'translate(116 284) rotate(5) scale(1.2)';
const B = 'translate(296 214) scale(0.8)';

export default compose({
  title: 'Queen Balkis whispers to the Butterfly',
  seed: 414,
  washes: [{ c: PAL.green, o: 0.3, d: 'M12 280C90 274 300 274 392 282C380 292 30 292 12 284Z' }],
  lines: ['M12 284C100 278 300 278 392 284', 'M316 282C312 256 308 236 302 220'],
  fine: [
    // the whisper: little dotted ripples from her hand to the butterfly
    'M210 110c5 3 7 7 7 12M218 104c7 4 10 10 10 17M226 98c9 5 13 13 13 22',
    'M322 280c8-10 18-14 26-12M310 280c-8-12-18-16-28-14',
  ],
  parts: [
    place(balkis, Q),
    place(leaf(false), 'translate(300 220) scale(0.6 0.5)'),
    place(butterfly({ mood: 'listen', arms: 'down' }), B),
  ],
});
