import { PAL, rays } from '../lib.mjs';
import { G_ARMS, STAR_HAND, at, compose, dot, girl, key, place, star } from './characters.mjs';

// The Seven Ravens, 3: night at the end of the world. The little sister stands on tiptoe on a small
// hill, reaching up, and the kind Morning Star leans down out of the dark sky, smiling, and holds out
// a tiny golden key to her. Its soft light falls on her; far away sits a thin crescent moon.
const GT = 'translate(200 236) scale(1.15)';
const ST = 'translate(282 58) rotate(-30) scale(1.05)';
const [hx, hy] = at(STAR_HAND[0], STAR_HAND[1], ST);
const [sx, sy] = at(0, 0, ST);

const hill = 'M10 270C80 262 140 238 200 236C260 234 330 256 392 266';
const hillFill = `${hill}L392 296C260 302 130 302 10 296Z`;
// the crescent moon, far off
const moon = 'M62 40C50 46 46 62 54 74C62 84 76 86 86 80C74 80 64 72 62 60C61 52 63 45 62 40Z';
const twinkles = [[118, 40], [160, 96], [350, 170], [370, 120], [30, 130], [96, 150], [40, 210], [340, 220], [120, 200], [372, 40], [180, 30]]
  .map(([x, y]) => `M${x - 3} ${y}L${x + 3} ${y}M${x} ${y - 3}L${x} ${y + 3}`)
  .join('');
const sky = `${hill}L388 30C382 14 340 8 200 8C60 8 20 14 14 30Z`;
// the star's glow and the shaft of starlight falling down onto the girl, as one shape
const R = 48;
const pt = (deg) => [sx + R * Math.cos((deg * Math.PI) / 180), sy + R * Math.sin((deg * Math.PI) / 180)].map((v) => Math.round(v * 10) / 10);
const [p1, p2] = [pt(160), pt(60)];
const light = `M${p1[0]} ${p1[1]}L96 258L304 250L${p2[0]} ${p2[1]}A${R} ${R} 0 1 0 ${p1[0]} ${p1[1]}Z`;

export default compose({
  title: 'The Morning Star gives her a key',
  seed: 7703,
  washes: [
    { c: PAL.slate, o: 0.75, d: sky + light + moon, rule: 'evenodd' },
    { c: PAL.sky, o: 0.45, d: sky + moon, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.18, d: light },
    { c: PAL.ochre, o: 0.35, d: moon },
    { c: PAL.green, o: 0.55, d: hillFill },
    { c: PAL.slate, o: 0.45, d: hillFill },
  ],
  lines: [hill, moon],
  fine: [rays(sx, sy, 40, 50, 14, 7, 6)],
  once: twinkles,
  glints: [dot(132, 104, 1.4), dot(330, 150, 1.2), dot(60, 170, 1.2)],
  parts: [
    place(star(), ST),
    place(key(), `translate(${hx - 1} ${hy + 2}) rotate(128) scale(1.5)`),
    place(girl({ legs: 'tiptoe', mood: 'wow', tilt: 8, arms: G_ARMS.reach }), GT),
  ],
});
