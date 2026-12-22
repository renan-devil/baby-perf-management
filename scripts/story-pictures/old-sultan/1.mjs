import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, dot, place, sultan, wolf } from './characters.mjs';

// Old Sultan, 1 (cover): at night under a big tree in the forest, old Sultan sits with a tear on his
// grey nose, while his friend the wolf leans over and whispers a plan into his ear, paw by his mouth.
const SULTAN = 'translate(250 262) scale(1.3)';
const WOLF = 'translate(120 262) scale(1.25)';

const ground = 'M0 262C80 259 170 263 260 261C320 259 370 262 400 260';
// a big old tree at the left edge
const trunk = 'M8 262C14 220 10 150 18 96M50 262C44 220 50 150 46 96M0 264C16 256 38 256 58 264';
const bark = 'M24 228c3 6 3 12 0 18M36 168c-3 6 -3 12 0 16M28 118c2 4 2 8 0 12';
const crown = 'M-4 100C8 108 26 104 34 96C44 106 62 102 70 90C84 88 90 74 84 62C94 50 88 32 74 32C74 16 58 6 44 12C36 -2 16 -2 6 10C0 6 -4 8 -4 8';
const moon = dot(340, 56, 20);
const star = (x, y, s) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`;
// psst, psst: little puffs of whisper between his mouth and Sultan's ear
const psst = 'M216 146q4 5 0 10M224 141q6 8 0 20M232 136q8 11 0 30';

export default compose({
  title: 'The wolf whispers a plan',
  seed: 4101,
  washes: [
    { c: PAL.green, o: 0.36, d: 'M0 258C80 255 170 259 260 257C320 255 370 258 400 256L400 300L0 300Z' },
    { c: PAL.slate, o: 0.18, d: 'M90 70C120 30 220 14 300 22C360 28 396 56 396 100C380 128 330 140 280 132C220 124 150 128 110 112C90 102 84 86 90 70Z' },
    { c: PAL.green, o: 0.55, d: `${crown}L-4 100Z` },
    { c: PAL.slate, o: 0.25, d: 'M4 60C16 48 40 44 58 52C68 60 62 72 50 74C34 76 12 72 4 60Z' },
    { c: PAL.ochre, o: 0.5, d: 'M10 262C16 220 12 150 20 98L44 98C48 150 42 220 48 262Z' },
    { c: PAL.ochre, o: 0.6, d: moon },
    { c: PAL.slate, o: 0.3, d: 'M60 266C60 258 140 254 220 255C290 256 340 259 336 266C330 272 260 274 200 274C130 274 60 272 60 266Z' },
  ],
  lines: [ground, trunk, crown],
  fine: [
    bark,
    moon,
    'M330 48q4 -2 7 1M346 64q3 2 5 -1',
    star(250, 40, 4),
    star(380, 110, 3),
    star(150, 50, 3),
    psst,
    hatch(80, 286, 380, 288, 10, 6, 160, 6),
    tufts([[70, 262], [200, 263], [330, 261], [390, 260]], 9, 8),
  ],
  parts: [place(wolf({ pose: 'whisper', mood: 'sly' }), WOLF), place(sultan({ pose: 'sit', mood: 'sad' }), SULTAN)],
});
