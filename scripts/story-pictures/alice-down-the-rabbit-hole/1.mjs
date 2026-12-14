import { PAL, hatch, tufts } from '../lib.mjs';
import { alice, compose, place, sister, tree, whiteRabbit } from './characters.mjs';

// Alice, 1 (cover): a warm summer afternoon by the river. Alice's big sister sits reading under a
// leafy tree, Alice sits on the grass beside her and her book, and a white rabbit in a red waistcoat
// runs past, looking at his pocket watch. Alice turns to stare at him.
const GROUND = 272;
// the river runs behind, above everyone's heads
const river = 'M110 92C160 89 240 94 310 90C350 88 380 91 400 90L400 110C330 113 250 108 170 111C130 112 110 110 100 111Z';
const banks = ['M110 92C160 89 240 94 310 90C350 88 380 91 400 90', 'M110 111C130 112 170 111 250 108C330 113 370 110 400 110'];
const waves = 'M150 101q8 -4 16 0M230 99q8 -4 16 0M330 102q8 -4 16 0';
const grass = 'M0 111C100 110 170 111 250 108C330 113 370 110 400 110L400 300L0 300Z';

export default compose({
  title: 'Alice and the White Rabbit',
  seed: 9101,
  washes: [
    { c: PAL.sky, o: 0.6, d: river },
    { c: PAL.green, o: 0.32, d: grass },
  ],
  lines: banks,
  fine: [
    waves,
    hatch(20, 288, 380, 292, 10, 5, 160, 3),
    tufts([[150, 140], [260, 130], [380, 150], [14, 284], [384, 284]], 9, 4),
    // speed lines behind the running rabbit
    'M292 206l-14 0M294 222l-18 0M290 238l-12 0',
  ],
  parts: [
    place(tree({ h: 118, r: 54 }), 'translate(58 262)'),
    place(sister({ mood: 'smile' }), `translate(134 ${GROUND}) scale(1.28)`),
    place(alice({ pose: 'sit', look: 1, mood: 'wow' }), `translate(240 ${GROUND + 4}) scale(1.35)`),
    place(whiteRabbit({ pose: 'run' }), `translate(342 ${GROUND + 6}) scale(1.4)`),
  ],
});
