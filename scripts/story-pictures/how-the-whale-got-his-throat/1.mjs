import { PAL, transformPath } from '../lib.mjs';
import { FISH_SHAPE, compose, fish, place, whale, whisper } from './characters.mjs';

// How the Whale Got His Throat, cover: the enormous blue Whale, his mouth open wide and hungry, lies
// in the sea, and the small 'Stute Fish swims just behind his right ear, whispering into it.
const W = 'translate(186 148) scale(0.88)';
const FI = 'translate(-22 -4) scale(1.2)'; // in the whale's own coordinates, just behind his ear
const crest = 'M0 214C16 208 30 218 50 212C70 206 86 220 108 212C130 204 150 220 176 212C200 204 224 220 250 212C274 204 296 220 320 212C342 204 362 218 400 210';
const ripples = 'M20 244q12 -6 24 0M110 250q14 -7 28 0M230 252q14 -7 28 0M330 244q12 -6 24 0M170 276q12 -6 24 0M50 272q10 -5 20 0M300 276q12 -6 24 0';

export default compose({
  title: 'The Whale and the small ’Stute Fish',
  seed: 141,
  washes: [
    { c: PAL.sky, o: 0.55, d: `${crest}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.3, d: 'M0 256C80 250 160 260 240 254C300 250 360 258 400 254L400 300L0 300Z' },
  ],
  lines: [crest],
  fine: [ripples, transformPath(whisper(-42, -8, 1.3), W)],
  parts: [place(whale({ mouth: 'open', spout: true, cut: transformPath(FISH_SHAPE, FI) }), W), place(place(fish(), FI), W)],
});
