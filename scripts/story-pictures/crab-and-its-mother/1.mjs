import { PAL, hatch } from '../lib.mjs';
import { ARMS, compose, crab, oval, place } from './characters.mjs';

// The Crab and Its Mother, 1 (cover): on the wet sand at the sea's edge, Mother Crab points a claw
// at Little Crab, who scuttles off sideways, leaving a trail of little footprints.
const MOTHER = 'translate(126 248) scale(1.15)';
const LITTLE = 'translate(334 246) rotate(5) scale(0.62)';

// the sea at the top, a frilly wave edge, and the wet sand below it
const sea = 'M0 52C60 46 120 54 200 50C280 46 340 54 400 50L400 70L0 70Z';
const horizon = 'M0 50C60 44 120 52 200 48C280 44 340 52 400 48';
const wave = 'M0 96C20 88 36 100 54 92C72 84 88 100 108 92C128 84 144 100 166 92C188 84 204 100 226 92C248 84 266 100 288 92C310 84 328 100 350 92C368 86 384 98 400 92';
const seaWash = 'M0 50C60 44 120 52 200 48C280 44 340 52 400 48L400 92C384 98 368 86 350 92C328 100 310 84 288 92C266 100 248 84 226 92C204 100 188 84 166 92C144 100 128 84 108 92C88 100 72 84 54 92C36 100 20 88 0 96Z';
const wetSand = 'M0 96C20 88 36 100 54 92C72 84 88 100 108 92C128 84 144 100 166 92C188 84 204 100 226 92C248 84 266 100 288 92C310 84 328 100 350 92C368 86 384 98 400 92L400 262C340 270 300 258 240 268C170 278 100 266 0 274Z';
const sand = 'M0 136C80 142 160 132 260 138C330 142 370 136 400 136L400 300L0 300Z';
const ripples = 'M20 118c14 -4 28 -4 40 0M300 120c14 -4 26 -4 38 0M150 112c10 -3 20 -3 30 0';
const foam = 'M30 104c4 2 8 2 10 0M130 102c4 2 8 2 10 0M250 104c4 2 8 2 10 0M360 102c4 2 8 2 10 0';
// Little Crab's footprints in the sand, and his scuttle lines
const prints = [[262, 250], [250, 256], [240, 248], [226, 254], [214, 260], [204, 250], [254, 266], [232, 264]]
  .map(([x, y]) => oval(x, y, 2.2, 1.4))
  .join('');
const scuttle = 'M270 222l-24 0M272 234l-28 0M266 210l-14 0';
// the wet sand shines: the sky shows in it under the crabs
const shine = 'M40 252C80 244 170 244 220 252C170 262 80 262 40 252ZM262 250C290 244 340 244 380 250C340 258 290 258 262 250Z';
const shellBit = 'M40 272c4 -6 12 -6 14 0Z';
const pebbles = 'M226 276c3 -2 6 -2 7 0M196 260c3 -2 5 -2 6 0M30 236c3 -2 5 -2 6 0';

export default compose({
  title: 'The Crab and Its Mother',
  seed: 61,
  washes: [
    { c: PAL.sky, o: 0.6, d: seaWash },
    { c: PAL.slate, o: 0.25, d: sea },
    { c: PAL.grey, o: 0.3, d: wetSand },
    { c: PAL.sky, o: 0.35, d: shine },
    { c: PAL.ochre, o: 0.32, d: sand },
    { c: PAL.rose, o: 0.6, d: shellBit },
  ],
  lines: [wave, horizon],
  fine: [
    ripples,
    foam,
    scuttle,
    pebbles,
    shellBit,
    'M44 270l3 -4M50 270l-1 -5',
    hatch(150, 286, 260, 286, 8, 6, 160, 4),
    hatch(10, 296, 100, 296, 6, 6, 160, 5),
    hatch(240, 70, 360, 70, 6, 8, 170, 8),
    hatch(30, 72, 130, 72, 5, 8, 170, 9),
  ],
  once: prints.replace(/M/g, ' M').trim().split(' M').filter(Boolean).map((d) => `<path d="M${d.replace(/^M/, '')}"/>`).join(''),
  parts: [
    place(crab({ mother: true, mood: 'cross', look: [2.5, 0], legPose: 'stand', arms: [ARMS.hip, ARMS.point] }), MOTHER),
    place(crab({ mood: 'happy', look: [3, 0], legPose: 'walk', arms: [ARMS.wave, ARMS.up] }), LITTLE),
  ],
});
