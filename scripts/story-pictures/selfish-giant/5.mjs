import { PAL, rng } from '../lib.mjs';
import { compose, giant, place, snowflake } from './characters.mjs';

// The Selfish Giant, 5: the Giant sits shivering at his window, wrapped up in a big red blanket,
// looking out at his white garden. Icicles hang from the window, snow lies thick on the sill, and
// still it snows.
const frame = 'M118 22L352 22L352 252L118 252Z';
const inner = 'M132 36L338 36L338 238L132 238Z';
const shutters = 'M82 30L118 26L118 246L82 242ZM352 26L388 30L388 242L352 246Z';
const slats = 'M86 70L114 68M86 110L114 108M86 150L114 148M86 190L114 188M356 68L384 70M356 108L384 110M356 148L384 150M356 188L384 190';
const sill = 'M104 252C106 240 120 236 136 238C180 234 300 234 336 238C350 236 366 240 368 252Z';
const icicles = 'M150 36L154 54L158 36M190 36L193 48L196 36M280 36L284 58L288 36M318 36L321 48L324 36';
const ground = 'M0 270C80 262 160 272 240 266C310 262 360 270 400 266';
const shiver = 'M150 104q-4 5 0 10q4 5 0 10M142 112q-4 5 0 10M322 104q4 5 0 10q4 5 0 10M330 112q4 5 0 10';
const r = rng(31);
const flakes = [];
for (let i = 0; i < 16; i++) {
  const x = i < 8 ? 8 + r() * 66 : 8 + r() * 384;
  const y = i < 8 ? 20 + r() * 230 : 256 + r() * 36;
  if (i >= 8 && i % 2) continue;
  flakes.push(place(snowflake(3.8), `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(r() * 60)})`));
}
for (const [x, y] of [[398, 60], [394, 130], [396, 210]]) flakes.push(place(snowflake(3.4), `translate(${x - 4} ${y})`));

export default compose({
  title: 'The Giant shivers',
  seed: 505,
  washes: [
    { c: PAL.sky, o: 0.3, d: inner },
    { c: PAL.slate, o: 0.12, d: inner },
    { c: PAL.terracotta, o: 0.75, d: `${frame}${inner}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.7, d: shutters },
    
    { c: PAL.sky, o: 0.3, d: `${ground}L400 300L0 300Z` },
  ],
  whites: sill,
  lines: [frame, inner, shutters, sill],
  fine: [slats, icicles, ground, shiver],
  parts: [place(giant({ mood: 'sad', blanket: true, tilt: -4 }), 'translate(236 284) scale(0.85)'), ...flakes],
});
