import { PAL, hatch, transformPath, zed } from '../lib.mjs';
import { compose, dot, merge, mole, moleScarf, oval, place, ratSit } from './characters.mjs';

// The Wild Wood, 2: one cold afternoon the Rat dozes in his big green armchair by the fire, a book
// on his knees (zzz, zzz), and the Mole, in his scarf, tiptoes to the door (tiptoe, tiptoe), a paw
// to his snout (shh!), looking back at his sleeping friend. Through the open door: the frosty fields.
const CH = 'translate(-22 0)'; // the armchair from The River Bank's parlour, moved a little left
const RT = 'translate(154 238) scale(1.3)';
const MT = 'translate(300 262) rotate(4) scale(1.5)';

// the Rat, asleep, his paws holding the open book on his knees
const ratArms = [
  [
    [-14, -55, 6.5],
    [-19, -40, 6],
    [-10, -29, 5.5],
  ],
  [
    [14, -55, 6.5],
    [19, -40, 6],
    [10, -29, 5.5],
  ],
];
const book = 'M-20 -30L0 -26L20 -30L20 -18L0 -14L-20 -18Z';
const bookLines = 'M0 -26L0 -14M-16 -27l12 2M-16 -23.5l12 2M4 -25l12 -2M4 -21.5l12 -2';
const sleeper = merge(ratSit({ mood: 'smile', arms: ratArms }), {
  fine: [book, bookLines],
  washes: [{ c: PAL.red, o: 0.55, d: 'M-21 -31L0 -27L21 -31L21 -29L0 -25L-21 -29Z' }],
  whites: [book],
});

// the Mole: "shh!", one paw up to his snout; the other one down
const moleArms = [
  [
    [-14, -40, 6],
    [-18, -30, 5.5],
    [-9, -43, 5],
  ],
  [
    [14, -40, 6],
    [19, -31, 5.5],
    [21, -24, 5],
  ],
];

// the big armchair
const back = transformPath('M124 204C120 156 122 120 136 108C154 94 198 94 216 108C230 120 232 156 228 204', CH);
const armL = transformPath('M104 256L104 176C104 162 132 162 132 176L132 256Z', CH);
const armR = transformPath('M220 256L220 176C220 162 248 162 248 176L248 256Z', CH);
const seat = transformPath('M130 216L222 216L222 256L130 256Z', CH);
const chairFeet = transformPath('M108 256L110 264M244 256L242 264', CH);
// the chair's green is left out where the Rat sits
const ratShape = transformPath('M-14 -80C-15 -92 -7 -98 0 -98C7 -98 15 -92 14 -80C13 -72 8 -66 9 -62C21 -57 24 -38 20 -18C12 -14 -12 -14 -20 -18C-24 -38 -21 -57 -9 -62C-8 -66 -13 -72 -14 -80Z', RT);

// the fireplace on the left, with its fire
const surround = 'M-10 120L70 120L70 264';
const mantel = 'M-10 108L80 108L80 120L-10 120Z';
const opening = 'M-10 264L-10 190C10 170 40 170 50 190L50 264Z';
const flames = 'M2 258C-2 240 6 226 14 220C14 232 20 234 22 226C24 214 30 204 36 198C36 212 44 220 44 232C46 244 44 252 40 258Z';

// the open door on the right, the frosty fields outside
const doorway = 'M344 264L344 118C344 104 396 104 396 118L396 264Z';
const leaf = 'M344 264L344 118L330 126L330 270Z';
const fields = 'M344 214C360 210 380 214 396 210L396 264L344 264Z';
const floor = 'M0 264C100 262 300 266 400 264';
const rug = oval(200, 282, 120, 11);

export default compose({
  title: 'The Mole tiptoes out',
  seed: 9402,
  washes: [
    { c: PAL.ochre, o: 0.2, d: 'M-10 -10L410 -10L410 264L-10 264Z' },
    { c: PAL.terracotta, o: 0.35, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.red, o: 0.4, d: rug },
    { c: PAL.sky, o: 0.7, d: doorway },
    { c: PAL.slate, o: 0.3, d: doorway },
    { c: PAL.terracotta, o: 0.6, d: leaf },
    { c: PAL.grey, o: 0.6, d: `${surround}L-10 264ZM-10 120${mantel}` },
    { c: PAL.ink, o: 0.75, d: opening + flames, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.9, d: flames },
    { c: PAL.red, o: 0.55, d: flames },
    { c: PAL.ochre, o: 0.28, d: oval(30, 230, 80, 60) },
    ...[
      { c: PAL.green, o: 0.7 },
      { c: PAL.slate, o: 0.2 },
    ].flatMap((w) => [
      { ...w, d: `${back}Z${ratShape}`, rule: 'evenodd' },
      { ...w, d: seat },
      { ...w, d: armL + armR },
    ]),
  ],
  whites: fields,
  lines: [floor, back, armL, armR, surround, mantel, opening, doorway, leaf],
  fine: [
    seat,
    chairFeet,
    flames,
    'M344 214C360 210 380 214 396 210',
    'M354 230l6 -1M372 240l8 0M360 252l6 1',
    dot(336, 196, 2),
    zed(196, 96, 10),
    zed(212, 72, 13),
    zed(234, 44, 16),
    // tiptoe marks by the Mole's feet
    'M268 262l-6 2M270 254l-7 0M330 262l6 2M330 254l7 0',
    hatch(30, 290, 380, 292, 6, 6, 168, 92),
  ],
  parts: [place(sleeper, RT), place(merge(mole({ mood: 'happy', look: -1, arms: moleArms }), moleScarf()), MT)],
});
