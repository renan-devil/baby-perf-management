import { PAL } from '../lib.mjs';
import { BADGER_ARMS, at, badger, compose, glow, lantern, merge, mole, oval, moleScarf, otter, place, rat, root } from './characters.mjs';

// Mr Badger, 7: Badger takes his lantern and leads the three friends home along his secret tunnel,
// seen cut through the dark earth. It goes down and up, and round and round, and on and on (pad,
// pad, pad): Badger goes first with the lantern, and behind him, in a line, come the Mole, the Rat
// and the Otter.
const OT = 'translate(74 245) scale(0.86)';
const RT = 'translate(146 262) scale(0.9)';
const MT = 'translate(232 270)';
const BT = 'translate(326 258)';
const [lx, ly] = at(30, -52, BT);

// the tunnel's floor and roof, going down and up through the earth
const floor = 'M-10 238C30 236 60 242 100 252C150 264 200 274 250 272C290 270 320 256 360 256C380 256 400 260 410 262';
const roof = 'M410 100C360 100 320 106 290 124C262 140 240 142 210 140C160 136 100 120 50 120C20 120 0 124 -10 126';
const tunnel = `${floor}L${roof.slice(1)}Z`;
const earth = `M-10 -10L410 -10L410 310L-10 310Z${tunnel}`;
// little stones in the earth, and pad-marks along the floor
const stones = [
  [120, 60, 8, 5],
  [180, 40, 6, 4],
  [330, 36, 9, 5],
  [90, 288, 7, 4],
  [360, 292, 8, 5],
  [250, 70, 5, 3],
]
  .map(([x, y, rx, ry]) => oval(x, y, rx, ry))
  .join('');

export default compose({
  title: 'The secret tunnel',
  seed: 9507,
  washes: [
    { c: PAL.terracotta, o: 0.6, d: earth, rule: 'evenodd' },
    { c: PAL.ink, o: 0.3, d: earth, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.35, d: tunnel },
    { c: PAL.terracotta, o: 0.15, d: tunnel },
    { c: PAL.grey, o: 0.8, d: stones },
    ...glow(lx, ly, 150, 0.4),
  ],
  lines: [floor, roof],
  fine: [stones],
  parts: [
    root(40, -8, 100, 3),
    root(200, -8, 120, 7),
    place(otter({ mood: 'happy', look: 1 }), OT),
    place(rat({ mood: 'happy', look: 1 }), RT),
    place(merge(mole({ mood: 'happy', look: 1 }), moleScarf()), MT),
    place(merge(badger({ mood: 'happy', look: -1, arms: BADGER_ARMS.candle }), place(lantern(), 'translate(30 -72) scale(1.1)')), BT),
  ],
});
