import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { compose, dot, kid, mother, place, sack, wolf } from './characters.mjs';

// The Wolf and the Seven Little Kids, 5: SPLASH! As the wolf leans over the river to drink, the
// heavy sack of stones pulls him in head first, legs kicking in the air. Mother Goat and a little
// kid peep out from behind a bush.
// one arm flung out as he topples, the other still clutching the sack
const TUMBLE = [
  [[-8, -94, 12], [-28, -104, 11], [-48, -116, 10], [-62, -124, 9]],
  [[10, -96, 12], [26, -100, 11], [42, -100, 10], [54, -96, 9]],
];
const bank = 'M0 236C50 234 110 234 156 238C166 250 168 270 164 300';
const surface = 'M160 240C220 236 320 238 400 236';
const waves = 'M196 262c8 -5 16 -5 24 0M300 258c8 -5 16 -5 24 0M352 280c8 -5 16 -5 24 0M220 286c8 -5 16 -5 24 0';
const bush = 'M8 236C-4 222 4 200 22 200C24 182 46 176 58 186C68 172 94 176 98 192C114 192 124 210 116 222C124 230 120 236 112 236Z';
const splash = 'M194 240C186 226 182 210 190 198C194 214 202 228 212 238ZM270 238C276 222 286 210 298 206C292 220 286 232 280 240ZM214 236C212 222 214 210 220 202C222 214 224 226 226 236Z';
const drops = [[180, 190, 3.6], [198, 178, 3.4], [214, 190, 2.8], [300, 192, 3.4], [310, 210, 2.8], [174, 214, 2.8], [290, 176, 2.6]];
const dropD = drops.map(([x, y, r]) => dot(x, y, r)).join('');

export default compose({
  title: 'Splash! Into the river',
  seed: 105,
  washes: [
    { c: PAL.green, o: 0.45, d: `${bank}L0 300Z` },
    { c: PAL.sky, o: 0.6, d: `${surface}L400 300L164 300C168 270 166 250 160 240Z` },
    { c: PAL.sky, o: 0.7, d: dropD + splash },
  ],
  after: [{ c: PAL.green, o: 0.75, d: bush }, { c: PAL.sky, o: 0.45, d: 'M192 236C200 228 220 224 240 226C262 222 290 226 304 236Z' }],
  lines: [bank, surface, bush],
  fine: [
    waves,
    splash,
    dropD,
    rays(250, 222, 46, 60, 9, 8, 190).replace(/M(\S+) (\S+)L(\S+) (\S+)/g, (m, a, b, c, d) => (Number(d) < 226 ? m : '')),
    'M30 214c3 -5 8 -5 10 0M74 196c3 -5 8 -5 10 0M94 216c3 -5 8 -5 10 0',
    tufts([[130, 236], [140, 237]], 9, 5),
    hatch(10, 262, 140, 262, 6, 6, 160, 4),
    'M160 92l-8 -6M156 106l-10 0M168 80l-4 -9M330 96l8 -6M334 110l10 0',
  ],
  parts: [
    place(mother({ body: false, look: 1.6 }), 'translate(50 290) scale(0.88)'),
    place(kid({ body: false, look: 1.6 }), 'translate(98 240) scale(1.05)'),
    place(wolf({ arms: TUMBLE, eyes: 'wide', mouth: 'oops' }), 'translate(203 116) rotate(160) scale(1.15)'),
    place(sack({ kind: 'stones' }), 'translate(366 266) rotate(-53) scale(0.9)'),
  ],
});
