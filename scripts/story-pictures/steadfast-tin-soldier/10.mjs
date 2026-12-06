import { PAL, hatch } from '../lib.mjs';
import { compose, dancer, moon, place, soldier, star } from './characters.mjs';

// The Steadfast Tin Soldier, 10: the little tin soldier, on his one steady leg, and the paper dancer,
// on her tiptoe, stand together side by side on the windowsill in the moonlight, very happy.

// the big window: the night sky with the moon and stars, the frame, the curtains and the sill
const sky = 'M60 30L340 30L340 226L60 226Z';
const frame = 'M60 30L340 30L340 226L60 226Z';
const transom = 'M60 74L340 74';
const sill = 'M40 226L360 226L366 244L34 244Z';
const curtainL = 'M0 10C30 60 20 140 44 226L0 226Z';
const curtainR = 'M400 10C370 60 380 140 356 226L400 226Z';
const folds = 'M10 40C20 100 14 160 24 220M386 40C378 100 384 160 376 220';
const rail = 'M0 10L400 10';
const wall = 'M0 0L400 0L400 300L0 300Z';
const stars = star(96, 50, 4) + star(108, 118, 3) + star(120, 170, 3.4) + star(312, 150, 3) + star(196, 52, 2.6) + star(250, 46, 3.2);

export default compose({
  title: 'Side by side',
  seed: 9110,
  washes: [
    { c: PAL.slate, o: 0.2, d: wall },
    { c: PAL.sky, o: 0.6, d: sky },
    { c: PAL.slate, o: 0.42, d: sky },
    { c: PAL.ochre, o: 0.95, d: moon(292, 104, 22) },
    { c: PAL.ochre, o: 0.75, d: sill },
    { c: PAL.terracotta, o: 0.3, d: sill },
    { c: PAL.rose, o: 0.75, d: curtainL + curtainR },
  ],
  lines: [frame, transom, sill, curtainL, curtainR, rail],
  fine: [folds, hatch(60, 274, 340, 276, 8, 8, 175, 3)],
  glints: stars,
  parts: [place(soldier({ look: 1 }), 'translate(168 230) scale(0.96)'), place(dancer({ look: -1 }), 'translate(236 230) scale(1.02)')],
});
