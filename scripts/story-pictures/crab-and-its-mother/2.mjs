import { PAL, hatch } from '../lib.mjs';
import { ARMS, compose, crab, oval, place } from './characters.mjs';

// The Crab and Its Mother, 2: Mother Crab tries to walk straight ahead, but her legs get all in a
// tangle and she sits down in a puddle, splosh! Little Crab giggles beside her.
const MOTHER = 'translate(160 254) rotate(-8) scale(1.15)';
const LITTLE = 'translate(326 250) rotate(-4) scale(0.62)';

// the same sea's edge as on the cover, further off
const horizon = 'M0 50C60 44 120 52 200 48C280 44 340 52 400 48';
const wave = 'M0 92C20 84 36 96 54 88C72 80 88 96 108 88C128 80 144 96 166 88C188 80 204 96 226 88C248 80 266 96 288 88C310 80 328 96 350 88C368 82 384 94 400 88';
const seaWash = 'M0 50C60 44 120 52 200 48C280 44 340 52 400 48L400 88C384 94 368 82 350 88C328 96 310 80 288 88C266 96 248 80 226 88C204 96 188 80 166 88C144 96 128 80 108 88C88 96 72 80 54 88C36 96 20 84 0 92Z';
const sand = 'M0 88C40 92 120 84 200 90C280 96 340 86 400 90L400 300L0 300Z';
const wetSand = 'M0 92C40 88 120 92 200 90C280 88 340 92 400 88L400 140C300 146 200 136 100 144C60 146 30 142 0 140Z';

// the puddle she sits in, and the splash flying up round her
const puddle = 'M36 258C40 240 90 232 150 234C210 236 262 242 266 258C262 274 210 282 150 282C90 282 32 276 36 258Z';
const puddleRim = 'M36 258C40 240 90 232 150 234C210 236 262 242 266 258C262 274 210 282 150 282C90 282 32 276 36 258';
const drop = (x, y, s, a) => {
  const r = (a * Math.PI) / 180;
  const c = Math.cos(r);
  const n = Math.sin(r);
  const p = (u, v) => `${Math.round((x + (u * c - v * n) * s) * 10) / 10} ${Math.round((y + (u * n + v * c) * s) * 10) / 10}`;
  return `M${p(0, -6)}C${p(3, -1)} ${p(4, 3)} ${p(0, 4)}C${p(-4, 3)} ${p(-3, -1)} ${p(0, -6)}Z`;
};
const drops = [
  drop(34, 212, 1.7, -40),
  drop(58, 186, 1.4, -25),
  drop(262, 200, 1.6, 35),
  drop(282, 230, 1.5, 55),
  drop(24, 244, 1.3, -60),
  drop(92, 172, 1.2, -12),
  drop(240, 172, 1.2, 18),
].join('');
const splash = 'M46 240C34 230 30 216 34 202M64 236C58 222 60 208 68 198M74 236C74 226 78 218 84 212M258 240C268 230 272 216 268 202M240 236C246 222 246 210 240 200M228 236C228 228 226 220 220 214';
const ripples = 'M60 266c20 6 50 8 76 8M180 272c24 0 50 -4 66 -10M110 244c14 -3 30 -4 44 -4';

// Little Crab's giggles: little bouncing curls by his head
const giggles = 'M302 168q4 -5 8 0q4 5 8 0q4 -5 8 0M322 150q4 -5 8 0q4 5 8 0M344 170q4 -5 8 0q4 5 8 0';

const pebbles = 'M300 282c3 -2 6 -2 7 0M370 272c3 -2 5 -2 6 0';

export default compose({
  title: 'Splosh!',
  seed: 62,
  washes: [
    { c: PAL.sky, o: 0.6, d: seaWash },
    { c: PAL.grey, o: 0.3, d: wetSand },
    { c: PAL.ochre, o: 0.3, d: sand },
    { c: PAL.sky, o: 0.6, d: puddle },
    { c: PAL.sky, o: 0.7, d: drops },
  ],
  lines: [horizon, wave, puddleRim],
  fine: [
    drops,
    splash,
    ripples,
    giggles,
    pebbles,
    hatch(290, 296, 390, 296, 6, 6, 160, 4),
    hatch(240, 70, 360, 70, 6, 8, 170, 8),
    hatch(30, 72, 130, 72, 5, 8, 170, 9),
  ],
  parts: [
    place(crab({ mother: true, mood: 'oops', look: [0, -1], legPose: 'tangle', arms: [ARMS.flail, ARMS.flail] }), MOTHER),
    place(crab({ mood: 'giggle', legPose: 'stand', arms: [ARMS.up, ARMS.wave] }), LITTLE),
  ],
});
