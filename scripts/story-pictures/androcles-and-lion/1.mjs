import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { ARMS, androcles, compose, dot, lion, place, right, rock } from './characters.mjs';

// Androcles and the Lion, 1 (cover): friends at last. Androcles and the big Lion sit side by side at
// the mouth of the Lion's cave and look across at the sun going down behind the far hills; Androcles
// rests his hand on the Lion's mane.
const GROUND = 262;
const groundLine = `M0 ${GROUND}C90 ${GROUND - 2} 190 ${GROUND + 2} 280 ${GROUND}C330 ${GROUND - 1} 370 ${GROUND + 1} 400 ${GROUND - 1}`;
// the rocky hill with the cave, on the left
const hill = 'M-10 262C-10 140 14 64 62 56C104 50 124 110 126 170C127 210 122 240 120 262';
const mouth = 'M10 262C8 196 22 140 54 134C84 130 98 186 98 262';
const cracks = 'M20 96l10 8l-2 10M90 80l10 6M110 140l8 8M-2 200l10 -4';
// the far hills, with the sun half gone behind them
const far = 'M300 222C330 214 360 220 400 212';
// pink streaks of cloud in the evening sky
const streaks = 'M326 158C330 150 372 148 384 154C388 160 344 164 326 158ZM300 132C304 126 334 124 344 128C346 134 314 138 300 132ZM352 120C356 116 380 115 390 118C390 123 362 125 352 120Z';
const sun = 'M326 220C326 198 342 184 358 184C374 184 390 198 390 216';

export default compose({
  title: 'Androcles and the Lion',
  seed: 3101,
  washes: [
    { c: PAL.rose, o: 0.6, d: streaks },
    { c: PAL.ochre, o: 0.3, d: 'M318 222C318 200 340 170 372 168C390 168 400 176 400 184L400 212C370 220 340 214 318 222Z' },
    
    { c: PAL.ochre, o: 0.8, d: `${sun}Z` },
    { c: PAL.terracotta, o: 0.3, d: `${sun}Z` },
    { c: PAL.green, o: 0.4, d: `${far}L400 ${GROUND}L300 ${GROUND}Z` },
    { c: PAL.grey, o: 0.6, d: `${hill}Z` },
    { c: PAL.ochre, o: 0.2, d: `${hill}Z` },
    { c: PAL.slate, o: 0.75, d: `${mouth}Z` },
    { c: PAL.ink, o: 0.35, d: `${mouth}Z` },
    { c: PAL.ochre, o: 0.4, d: `${groundLine}L400 300L0 300Z` },
  ],
  lines: [hill, mouth, groundLine],
  fine: [far, sun, 'M330 157C350 154 370 154 382 155M304 131C320 129 334 128 342 129', cracks, rays(358, 218, 42, 54, 9, 7, 186).replace(/M[^M]*/g, (s) => (Number(s.split(/[ L]/)[1]) < 212 ? s : '')), hatch(20, 272, 380, 276, 12, 6, 160, 5), tufts([[132, GROUND], [336, GROUND], [390, GROUND]], 9, 4)],
  parts: [
    place(rock(78, 30), `translate(282 ${GROUND})`),
    place(lion({ pose: 'sit', look: [3.5, -0.5] }), `translate(186 ${GROUND}) scale(1.3)`),
    place(androcles({ legs: 'sit', look: 1.8, arms: [ARMS.out, right(ARMS.knee)] }), `translate(286 ${GROUND}) scale(1.25)`),
  ],
});
