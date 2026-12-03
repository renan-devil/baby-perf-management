import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, hedgehogBall, jaguar, place, prickles, tortoiseTucked } from './characters.mjs';

// The Beginning of the Armadillos, 3: OUCH! Painted Jaguar patted the prickly ball and shakes his
// paw, full of prickles; Slow-Solid's hard shell has rolled away down the bank and, Splash!, into
// the river.
const farBank = 'M0 44C70 40 150 46 230 42C300 39 360 44 400 41';
const nearBank = 'M0 120C80 114 150 122 240 117C310 113 360 119 400 116';
const river = 'M0 44C70 40 150 46 230 42C300 39 360 44 400 41L400 118C360 121 310 115 240 119C150 124 80 116 0 122Z';
const ripples = 'M30 66c14 -3 28 3 42 0M120 92c16 -3 30 3 46 0M200 62c14 -3 26 3 40 0M60 106c12 -3 24 3 36 0';
// rings spreading round the splash, and the splash itself
const rings = 'M280 106C292 98 352 98 364 106M268 110C280 120 364 120 378 110';
const splash =
  'M286 100C276 90 272 78 274 68M296 96C292 84 294 74 298 66M348 96C352 84 352 74 348 66M358 100C368 90 372 78 370 68';
const drops = 'M266 58C264 52 270 48 270 54C270 58 266 60 266 58ZM300 46C298 40 304 36 304 42C304 46 300 48 300 46ZM346 46C344 40 350 36 350 42C350 46 346 48 346 46ZM380 58C378 52 384 48 384 54C384 58 380 60 380 58Z';
// the shell's roll, dotted, from the jaguar down the bank to the water
const roll = 'M240 254C268 236 290 190 302 160C308 146 312 132 316 120';
// shaking lines round the jaguar's paw
const shake = 'M156 150C150 140 150 130 156 122M214 160C222 150 224 138 220 128';

export default compose({
  title: 'Ouch!',
  seed: 61,
  washes: [
    { c: PAL.terracotta, o: 0.22, d: river },
    { c: PAL.ochre, o: 0.3, d: river },
    { c: PAL.grey, o: 0.3, d: river },
    { c: PAL.green, o: 0.45, d: 'M0 118C80 112 150 120 240 115C310 111 360 117 400 114L400 300L0 300Z' },
    { c: PAL.sky, o: 0.55, d: drops },
  ],
  lines: [farBank, nearBank, splash, drops],
  fine: [ripples, rings, shake, hatch(260, 290, 390, 288, 9, 6, 160, 7), tufts([[20, 290], [250, 288], [380, 128], [40, 126]], 9, 9)],
  once: `<path d="${roll}" stroke-dasharray="2 7"/>`,
  parts: [
    place(tortoiseTucked(), 'translate(322 112) rotate(150 0 -24) scale(0.85)'),
    place(jaguar({ face: 'ouch', arm: 'up', tilt: -8 }), 'translate(116 288) scale(1.32)'),
    place(hedgehogBall(), 'translate(216 286) scale(1.25)'),
    prickles(116 + 48 * 1.32, 288 - 88 * 1.32),
  ],
});
