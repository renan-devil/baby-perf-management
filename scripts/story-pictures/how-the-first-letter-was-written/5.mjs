import { PAL, transformPath } from '../lib.mjs';
import { compose, oval, place } from './characters.mjs';

// How the First Letter Was Written, 5: Taffy's picture on the birch bark, close up, scratched with a
// shark's tooth in wobbly lines: Daddy in the river holding his broken spear, a great big spear with a
// black handle, Taffy waving her arms, and the Stranger walking to the cave where Mummy stands at the door.

// The piece of bark, with curled ends and dark birch marks.
const barkD = 'M34 64C110 54 260 58 368 52C374 110 372 190 370 246C260 252 120 246 30 252C28 190 26 120 34 64Z';
const curlL = 'M34 64C22 70 20 92 30 100M30 252C18 246 16 224 28 216';
const curlR = 'M368 52C380 58 382 80 372 88M370 246C382 240 384 220 372 212';
const marks = 'M50 78l14 -1M300 70l18 0M330 232l20 -1M60 236l12 0M200 66l10 0M352 150l10 0M44 170l8 0M150 70l8 0M250 238l14 0M356 110l8 0';
// two steps of the Stranger's walk, and a little arrow of footprints to the cave
const TILT = 'rotate(-3 200 150)';
const stepsTo = 'M252 204l8 0M266 204l8 0';

// Daddy, in the river (wavy lines), his broken spear in his hands, a shaggy beard
const dad =
  oval(80, 104, 11, 12) +
  'M80 116C81 130 79 146 80 162M80 128L64 146M80 128L98 140M80 162L68 186M80 162L92 186' +
  'M70 112c1 12 6 18 10 20c4 -2 9 -8 10 -20M76 122l1 6M84 122l-1 6';
const dadSpear = 'M54 160L112 118M58 164l-6 -2M108 116l6 2';
const river = 'M44 196c10 -6 18 6 28 0c10 -6 18 6 28 0c10 -6 18 6 28 0M48 212c10 -6 18 6 28 0c10 -6 18 6 28 0';

// The great big spear with a black handle
const bigSpear = 'M128 96L260 92M260 82L290 92L260 104Z';
const handle = 'M128 90L196 88L196 98L128 100Z';

// Taffy, waving her arms, wild hair
const girl =
  oval(160, 150, 9, 9) +
  'M160 159L160 186M160 168L144 152M160 168L176 152M160 186L152 204M160 186L168 204' +
  'M152 142l-5 -6M158 140l-1 -8M165 141l4 -7M169 146l7 -3M144 152l-5 -4M176 152l5 -4';

// The Stranger walking to the cave (feathers in his hair), and Mummy at the door (long hair)
const man =
  oval(232, 150, 9, 10) +
  'M232 160L232 188M232 170L220 182M232 170L246 178M232 188L218 208M232 188L248 206M230 140l-4 -12M234 140l2 -12';
const cave = 'M282 222C280 150 300 118 326 116C352 118 362 150 360 222M296 222C296 180 306 160 322 160C338 160 346 180 346 222';
const mum = oval(322, 176, 7, 8) + 'M322 184L322 204M322 190L312 198M322 190L332 198M322 204L316 218M322 204L328 218M316 172c-4 8 -4 16 -2 22M328 172c4 8 4 16 2 22';

const sheet = {
  washes: [
    { c: PAL.grey, o: 0.2, d: barkD },
    { c: PAL.ochre, o: 0.12, d: barkD },
    { c: PAL.grey, o: 0.55, d: 'M34 64C22 70 20 92 30 100ZM30 252C18 246 16 224 28 216ZM368 52C380 58 382 80 372 88ZM370 246C382 240 384 220 372 212Z' },
    { c: PAL.slate, o: 0.22, d: 'M30 252C120 246 260 252 370 246L372 258C260 262 120 258 32 262Z' },
  ],
  lines: [barkD, curlL, curlR],
  fine: [dad, dadSpear, bigSpear, girl, man, cave, mum],
  once: [river + stepsTo],
  fills: [handle, 'M261 83L289 92L261 103Z'],
};

const transformPathMarks = transformPath(marks, TILT);

export default compose({
  title: 'Taffy’s picture on the birch bark',
  seed: 715,
  once: `<path d="${transformPathMarks}" stroke-width="2.8" opacity="0.6"/>`,
  parts: [place(sheet, TILT)],
});
