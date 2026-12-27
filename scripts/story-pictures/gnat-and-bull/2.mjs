import { PAL, tufts } from '../lib.mjs';
import { bull, compose, gnat, place } from './characters.mjs';

// The Gnat and the Bull, 2: close up, the tiny Gnat sits on the very tip of the Bull's horn, puffs
// herself up and shouts ("Excuse me, Mister Bull!"), and the Bull rolls his big eye up to see who is
// talking, one eyebrow raised. The sun is low in the evening sky.
const BULL = 'translate(250 288) scale(1.55)';
// the gnat on the horn tip, facing the bull's eye (left and down), her legs round the horn
const GNAT = 'translate(158 73) scale(-1.6 1.6)';
const meadow = 'M0 210C90 204 180 208 260 204C320 202 370 205 400 203L400 300L0 300Z';
const sunset = 'M318 52C318 40 328 32 340 32C352 32 362 40 362 52C362 64 352 72 340 72C328 72 318 64 318 52Z';
// shout marks fanning out from her mouth, and the bull's little "?" made of two strokes
const shout = 'M126 74l-12 -5M124 83l-13 1M127 92l-10 7';
const query = 'M64 120C64 110 78 108 78 116C78 122 71 122 71 128M71 135l0 1';

export default compose({
  title: 'The gnat on the bull’s horn',
  seed: 5022,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 0L400 0L400 210L0 210Z' },
    { c: PAL.rose, o: 0.28, d: 'M0 120C120 110 280 116 400 108L400 210L0 210Z' },
    { c: PAL.terracotta, o: 0.6, d: sunset },
    { c: PAL.green, o: 0.45, d: meadow },
  ],
  lines: [sunset, 'M0 210C90 204 180 208 260 204M396 203L400 203'],
  fine: [shout, query, tufts([[20, 230], [70, 280], [380, 236], [350, 290]], 12, 6)],
  parts: [place(bull({ look: 'up' }), BULL), place(gnat({ mood: 'cheeky' }), GNAT)],
});
