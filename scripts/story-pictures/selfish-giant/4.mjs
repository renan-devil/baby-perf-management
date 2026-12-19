import { PAL, rng } from '../lib.mjs';
import { compose, dot, northWind, peachTree, place, snowflake } from './characters.mjs';

// The Selfish Giant, 4: Spring has forgotten the garden. Snow covers the grass with her white
// cloak, the trees stand bare and frosty, and the North Wind, wrapped in grey furs, puffs out his
// cheeks and roars round them all day: whoooo! Hail rattles down.
// the edge of the snow, broken where the trunks stand in front of it
const snow = 'M0 244C24 241 50 239 75 240M92 243C126 244 156 242 180 240C210 237 236 235 256 235M291 237C330 240 364 239 400 236';
const drifts = 'M30 270q30 -8 60 0M150 286q40 -8 80 0M300 276q30 -6 60 0';
const shade = 'M0 244C60 236 120 246 180 240C250 232 320 242 400 236L400 252C320 258 250 248 180 256C120 262 60 252 0 260Z';
// his breath: long swirling gusts blowing to the right, round the trees
const gusts = 'M150 84C190 66 236 66 264 82C290 96 302 120 290 136C282 146 264 140 268 128M150 98C200 96 236 106 248 132M148 110C176 120 192 140 188 164C186 176 174 178 172 168M320 56C350 50 378 58 392 72';
const r = rng(23);
const hail = [];
const flakes = [];
for (let i = 0; i < 26; i++) {
  const x = 120 + r() * 270;
  const y = 20 + r() * 210;
  if (i % 3 === 0) flakes.push(place(snowflake(3.6), `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.round(r() * 60)})`));
  else hail.push(dot(x, y, 1.8));
}

export default compose({
  title: 'The North Wind',
  seed: 504,
  washes: [
    { c: PAL.sky, o: 0.22, d: 'M0 0L400 0L400 240C320 242 250 232 180 240C120 246 60 236 0 244Z' },
    { c: PAL.sky, o: 0.35, d: shade },
    { c: PAL.slate, o: 0.6, d: hail.join('') },
  ],
  lines: [snow],
  fine: [drifts, gusts, hail.join('')],
  parts: [
    place(peachTree({ bloom: 'bare' }), 'translate(272 266) scale(0.92)'),
    place(peachTree({ bloom: 'bare' }), 'translate(84 272) scale(-0.55 0.55)'),
    place(northWind(), 'translate(84 86) scale(1.05)'),
    ...flakes,
  ],
});
