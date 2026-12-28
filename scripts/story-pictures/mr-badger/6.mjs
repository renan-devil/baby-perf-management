import { PAL, hatch } from '../lib.mjs';
import { moleWow } from '../river-bank/characters.mjs';
import { BADGER_ARMS, arch, at, badger, candle, compose, glow, merge, mole, moleScarf, pillar, place, root } from './characters.mjs';

// Mr Badger, 6: deep under the ground, a great wide hall. The Mole gasps (oh!) and looks up at the
// huge old stone pillars and tall stone arches, very old, with tree roots growing down between the
// stones, while Badger holds up his candle: "People come, and people go, but badgers stay."
const MT = 'translate(150 284) scale(1.55)';
const BT = 'translate(244 280) scale(1.12)';
const [cx, cy] = at(31, -92, BT);

const floor = 'M0 270L46 270M94 270L118 270M298 270L306 270M354 270L400 270';
const back = 'M-10 -10L410 -10L410 270L-10 270Z';

export default compose({
  title: 'The old stone city',
  seed: 9506,
  washes: [
    { c: PAL.slate, o: 0.42, d: back },
    { c: PAL.ink, o: 0.12, d: back },
    { c: PAL.terracotta, o: 0.35, d: 'M0 270C100 268 300 272 400 270L410 310L-10 310Z' },
    { c: PAL.slate, o: 0.3, d: 'M0 270C100 268 300 272 400 270L410 310L-10 310Z' },
    ...glow(cx, cy, 150, 0.4),
  ],
  lines: [floor],
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 56)],
  parts: [
    arch(92, 308, 124, 22),
    arch(-130, 48, 124, 22),
    arch(352, 530, 124, 22),
    place(pillar({ w: 44, h: 150, seed: 3 }), 'translate(70 272)'),
    place(pillar({ w: 44, h: 150, seed: 5 }), 'translate(330 272)'),
    root(150, 30, 70, 3),
    root(232, 20, 56, 6),
    root(96, 126, 60, 8),
    root(376, 36, 50, 2),
    root(14, 40, 60, 4),
    place(merge(mole({ mood: 'happy', look: 0 }), moleScarf(), moleWow()), MT),
    place(merge(badger({ mood: 'happy', look: -1, arms: BADGER_ARMS.candle }), place(candle(), 'translate(30 -72) scale(1.2)')), BT),
  ],
});
