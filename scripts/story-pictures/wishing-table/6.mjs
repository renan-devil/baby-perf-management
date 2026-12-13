import { PAL, hatch } from '../lib.mjs';
import { coin, compose, donkey, innkeeperHead, oval, place, sparkle } from './characters.mjs';

// 6: in the stable, the gold donkey stands by his little heap of coins, and the innkeeper peeks
// through a crack in the stable door, his eyes on the gold.
const floor = 'M0 268C90 265 200 270 300 267C340 266 370 268 400 267';
// the stable door on the left, open just a crack: planks, two braces and a crack of night
const door = 'M8 26L112 28L110 268L8 268ZM60 27L59 268M34 26L33 268M86 27L85 268M8 80L112 150M8 170L112 240';
const gap = 'M112 28L130 30L128 268L110 268';
const IKH = 'translate(146 130) scale(1.25)';
const fingers = [176, 184, 192, 200].map((y) => oval(130, y, 6, 3.4)).join('');

export default compose({
  title: 'The innkeeper peeks at the gold donkey',
  seed: 406,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M0 264C90 261 200 266 300 263C340 262 370 264 400 263L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.6, d: 'M8 26L112 28L110 268L8 268Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M8 26L112 28L110 268L8 268Z' },
    { c: PAL.slate, o: 0.75, d: 'M112 28L130 30L128 268L110 268Z' },
    { c: PAL.rose, o: 0.7, d: fingers },
    { c: PAL.ochre, o: 0.3, d: 'M178 264L250 260L262 276L184 280Z' },
  ],
  lines: [floor, door, gap],
  fine: [
    hatch(10, 284, 390, 286, 13, 8, 165, 4),
    hatch(280, 272, 390, 272, 6, 9, 200, 6),
    'M20 120q6 4 2 10M70 210q6 4 2 10M96 60q4 6 -2 9',
    sparkle(196, 236, 6),
    sparkle(248, 244, 5),
    'M178 264L250 260L262 276L184 280Z',
    // his fingers curled round the edge of the door
    fingers,
  ],
  parts: [
    place(donkey({ mood: 'happy', head: -4 }), 'translate(306 268) scale(-1.05 1.05)'),
    ...[[206, 268], [220, 268], [234, 267], [213, 261], [227, 260], [220, 253]].map(([x, y]) => place(coin(6), `translate(${x} ${y})`)),
    place(innkeeperHead({ mood: 'wow', look: 2 }), IKH),
  ],
});
