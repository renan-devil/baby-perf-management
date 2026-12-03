import { PAL, transformPath, tufts } from '../lib.mjs';
import { compose, hedgehogSwim, place, tortoiseCurl } from './characters.mjs';

// The Beginning of the Armadillos, 4: practising by the big brown river. On the bank, Slow-Solid
// bends and bends, curling her shell round with her nose to her toes; in the water, Stickly-Prickly
// kicks and paddles, nose up. Splish, splosh!
const farBank = 'M0 44C30 42 56 43 74 44M176 44C240 42 300 39 360 44C376 44 390 42 400 41';
const nearBank = 'M0 150C80 144 150 152 240 147C310 143 360 149 400 146';
const river = 'M0 44C70 40 150 46 230 42C300 39 360 44 400 41L400 148C360 151 310 145 240 149C150 154 80 146 0 152Z';
const ripples = 'M30 66c14 -3 28 3 42 0M120 84c16 -3 30 3 46 0M40 112c12 -3 24 3 36 0M110 134c14 -3 26 3 40 0M340 128c12 -3 24 3 36 0';

// Stickly-Prickly swims, the water at y = 104
const HT = 'translate(120 104) scale(1.7)';
const swim = hedgehogSwim();
const hole = transformPath(swim.outline, HT);
const water = 'M48 104c10 -3 18 3 28 0M176 104c10 -3 18 3 28 0M214 106c8 -2 14 2 22 0M34 118c14 -3 26 3 40 0M158 120c14 -3 26 3 40 0';
// his kicking legs, wobbly under the water, and the splashes behind him
const kicks = 'M90 112C84 120 78 122 70 120M110 114C106 124 100 128 92 128';
const splash = 'M64 94C56 86 54 76 58 68M52 100C42 96 36 88 36 80M76 90C74 80 76 72 82 66';
const drops = 'M46 64C44 58 50 54 50 60C50 64 46 66 46 64ZM70 54C68 48 74 44 74 50C74 54 70 56 70 54ZM32 76C30 70 36 66 36 72C36 76 32 78 32 76Z';
// "bend, bend": curved arrows over the tortoise's arched back
const bend = 'M190 236C180 202 198 174 226 162M218 156l9 6l-7 8M350 236C360 204 344 176 316 162M324 156l-9 6l7 8';

export default compose({
  title: 'Swim and curl',
  seed: 66,
  washes: [
    { c: PAL.terracotta, o: 0.22, d: `${river}${hole}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.3, d: `${river}${hole}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.3, d: `${river}${hole}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.45, d: 'M0 148C80 142 150 150 240 145C310 141 360 147 400 144L400 300L0 300Z' },
    { c: PAL.sky, o: 0.55, d: drops },
    { c: PAL.ochre, o: 0.35, d: kicks },
  ],
  lines: [farBank, nearBank, splash, drops],
  fine: [ripples, water, kicks, bend, tufts([[20, 156], [240, 290], [380, 154], [300, 284], [370, 290]], 9, 9)],
  parts: [
    place(swim, HT),
    place(tortoiseCurl(), 'translate(270 266) scale(1.6)'),
  ],
});
