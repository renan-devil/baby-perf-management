import { PAL, transformPath, tufts } from '../lib.mjs';
import { bearHead, compose, place, wren } from './characters.mjs';

// The Wren and the Bear, 3: the tiny Wren flies to the Bear's cave and stands in the doorway, very
// small and very fierce, pointing her wing at him. The big Bear peeps out, surprised.
const ground = 'M0 254C90 250 180 256 270 252C330 250 370 253 400 251';
// the rocky hill with the cave's round doorway in it
const rock = 'M150 254C146 150 196 62 286 52C346 46 400 76 400 116';
const rockFill = `${rock}L400 254Z`;
const door = 'M200 254C200 160 236 104 290 104C344 104 380 160 380 254';
const cracks = 'M176 140l14 8M330 74l12 -6M386 170l-8 10M168 210l10 -4M250 80l6 10';
const HEAD = 'translate(372 232) scale(1.15)';
// the bear's head, snout and ears as one rough shape, kept out of the cave's dark wash
const headShape = transformPath(
  'M-138 -40C-138 -48 -126 -54 -112 -56C-112 -68 -108 -79 -100 -79C-94 -79 -90 -75 -88 -70C-84 -82 -66 -83 -63 -72C-58 -66 -56 -54 -56 -42C-57 -26 -70 -16 -84 -16C-96 -16 -104 -19 -110 -23C-124 -22 -138 -30 -138 -40Z',
  HEAD,
);
const dark = `${door}Z${headShape}`;
// his big round back, in the shadow behind his head
const back = transformPath('M-62 -66C-48 -82 -22 -84 -4 -72C6 -60 2 -30 -2 19', HEAD);
const backFill = transformPath('M-62 -66C-48 -82 -22 -84 -4 -72C6 -60 2 -30 -2 19L-60 19C-56 -10 -54 -40 -62 -66Z', HEAD);
const WREN = 'translate(118 252) rotate(-16) scale(1.8)';
// her fierce little words: short lines from her open beak
const words = 'M176 186l8 -6M180 198l10 -2M168 176l4 -8';

export default compose({
  title: 'The tiny wren stands in the doorway of the bear’s cave, with her wing pointing at him, and the big bear peeps out, surprised',
  seed: 7103,
  washes: [
    { c: PAL.green, o: 0.36, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.6, d: rockFill },
    { c: PAL.slate, o: 0.2, d: rockFill },
    { c: PAL.terracotta, o: 0.65, d: backFill },
    { c: PAL.slate, o: 0.75, d: dark, rule: 'evenodd' },
    { c: PAL.ink, o: 0.4, d: dark, rule: 'evenodd' },
  ],
  lines: [rock, door, ground, back],
  fine: [cracks, words, tufts([[30, 260], [130, 262], [190, 258], [60, 286], [300, 288], [390, 258]], 10, 8)],
  parts: [place(bearHead({ mood: 'surprised', neck: false }), HEAD), place(wren({ beak: 'open', wing: 'point', mood: 'fierce' }), WREN)],
});
