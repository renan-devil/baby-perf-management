import { PAL } from '../lib.mjs';
import { bee, buzz, compose, place, toad } from './characters.mjs';

// The Tale of Mrs. Tittlemouse, 4: "I smell honey!" Big Mr. Jackson squeezes along the narrow sandy
// passage towards us, squish, squash, his eyes shut and his nose up, sniffing, while a bee buzzes
// round and round his head.
const TOAD = 'translate(200 262) scale(1.5)';
const BEE = 'translate(276 76) scale(1.7) scale(-1 1)';

// The passage seen end-on: earth all round a narrow rounded tunnel that he fills from wall to wall,
// a darker hollow where it runs on behind him, and a sandy floor.
const bank = 'M0 0L400 0L400 300L0 300ZM64 300L64 150C64 76 122 36 200 36C278 36 336 76 336 150L336 300Z';
const rim = 'M64 300L64 150C64 76 122 36 200 36C278 36 336 76 336 150L336 300';
const floor = 'M64 262C140 252 260 252 336 262L336 300L64 300Z';
// squish, squash: little marks where his sides press against the walls, and sand trickling down
const squish = 'M58 226q-8 4 -14 0M56 240q-10 4 -16 2M342 226q8 4 14 0M344 240q10 4 16 2M70 196q6 4 4 10M330 196q-6 4 -4 10';
// the bee's loop round his head
const loop = 'M290 84C320 100 314 132 280 124C240 116 160 112 128 120C100 128 96 100 126 88C160 74 200 68 246 72';

export default compose({
  title: 'Mr. Jackson squeezes along the passage',
  seed: 241,
  washes: [
    { c: PAL.terracotta, o: 0.45, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.4, d: bank, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: floor },
  ],
  lines: [rim],
  fine: ['M64 262C74 260 84 259 92 258M308 258C318 259 326 260 336 262', 'M110 230L110 160C110 110 150 84 200 84C250 84 290 110 290 160L290 230', squish],
  once: `<path d="${loop}" stroke-dasharray="2 5"/>`,
  parts: [
    place(toad({ arms: 'squeeze', mood: 'sniff' }), TOAD),
    place(bee({ cross: true }), BEE),
    place(buzz(), 'translate(292 44) rotate(15) scale(1.3)'),
  ],
});
