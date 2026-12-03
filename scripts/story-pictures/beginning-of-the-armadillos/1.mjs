import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, hedgehog, place, tortoise } from './characters.mjs';

// The Beginning of the Armadillos, cover: Stickly-Prickly the hedgehog and Slow-Solid the tortoise sit
// side by side, nose to nose, on the bank of the big brown slow river. A few reeds.
const farBank = 'M0 108C70 104 150 110 230 106C300 103 360 108 400 105';
const nearBank = 'M0 172C80 166 150 174 240 169C310 165 360 171 400 168';
const river = 'M0 108C70 104 150 110 230 106C300 103 360 108 400 105L400 170C360 173 310 167 240 171C150 176 80 168 0 174Z';
const ripples = 'M40 128c14 -3 28 3 42 0M150 146c16 -3 30 3 46 0M270 124c14 -3 26 3 40 0M316 152c12 -3 24 3 36 0M90 160c10 -2 20 2 30 0';
// reeds with brown cat-tail tops
const reeds = 'M34 174C32 140 30 110 24 80M44 176C44 146 46 120 52 92M54 174C56 156 60 144 68 134M374 170C372 142 370 120 364 96M384 172C386 150 390 130 396 116';
const tops = 'M21 82C19 70 25 62 28 72C30 80 26 86 21 82ZM50 94C50 82 57 76 58 86C58 94 54 98 50 94ZM361 98C359 86 365 78 368 88C370 96 366 100 361 98Z';

export default compose({
  title: 'The Beginning of the Armadillos',
  seed: 52,
  washes: [
    { c: PAL.terracotta, o: 0.22, d: river },
    { c: PAL.ochre, o: 0.3, d: river },
    { c: PAL.grey, o: 0.3, d: river },
    { c: PAL.green, o: 0.4, d: 'M0 108C70 104 150 110 230 106C300 103 360 108 400 105L400 96C340 90 300 98 240 94C170 90 90 98 0 94Z' },
    { c: PAL.green, o: 0.45, d: 'M0 170C80 164 150 172 240 167C310 163 360 169 400 166L400 300L0 300Z' },
    { c: PAL.green, o: 0.55, d: 'M34 174C32 140 30 110 24 80L30 82C36 110 38 140 40 174ZM44 176C44 146 46 120 52 92L56 94C50 120 50 146 50 176ZM374 170C372 142 370 120 364 96L369 98C374 120 378 142 380 170Z' },
    { c: PAL.terracotta, o: 0.75, d: tops },
  ],
  lines: [farBank, nearBank, reeds, tops],
  fine: [
    ripples,
    hatch(30, 270, 170, 272, 10, 6, 160, 6),
    hatch(240, 276, 390, 270, 10, 6, 160, 7),
    tufts([[30, 280], [218, 280], [394, 278], [12, 176], [300, 170]], 9, 9),
  ],
  parts: [
    place(hedgehog({ eye: 'open' }), 'translate(96 276) scale(2.05)'),
    place(tortoise({ face: 'smile' }), 'translate(312 264) scale(-1.45 1.45)'),
  ],
});
