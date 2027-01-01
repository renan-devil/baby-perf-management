import { PAL, hatch, tufts } from '../lib.mjs';
import { HORN, at, compose, drivingCar, dust, feather, hen, place, poop } from './characters.mjs';

// Mr Toad, 8: Toad the Terror of the Highway! He zooms down a country road in the motor car that is
// not his, goggles on, grinning, with dust flying behind him and the hens running out of his way in
// a flurry of feathers (the hens are all quite safe, just very cross).
const KT = 'translate(236 250) scale(1.16) rotate(-3)';
const [hx, hy] = at(...HORN, KT);

// the far edge of the road (it goes behind Toad, so it is drawn only either side of him)
const edge = 'M0 176C120 170 280 176 400 168';
const farEdge = 'M0 176C70 172 150 172 214 173M318 172C350 171 380 170 400 168';
const speed = 'M334 134L376 134M340 150L392 150M330 166L370 166';

export default compose({
  title: 'Toad the Terror of the Highway',
  seed: 9608,
  washes: [
    { c: PAL.green, o: 0.4, d: 'M0 176C120 170 280 176 400 168L400 150C280 156 120 150 0 156Z' },
    { c: PAL.ochre, o: 0.36, d: `${edge}L400 300L0 300Z` },
  ],
  lines: [farEdge],
  fine: [...poop(hx, hy, 3, 8), speed, tufts([[20, 174], [120, 172], [388, 168]], 8, 2), hatch(20, 294, 300, 292, 6, 6, 170, 4)],
  parts: [
    place(
      dust([
        [320, 236, 15],
        [348, 222, 20],
        [380, 234, 22],
        [404, 212, 18],
        [340, 254, 12],
        [376, 262, 14],
      ]),
      '',
    ),
    place(drivingCar(), KT),
    // the hens: one running ahead down the road, one flapping up out of the way, one dashing off
    place(hen(), 'translate(104 280) scale(-1.1 1.1)'),
    place(hen(), 'translate(118 156) rotate(-14) scale(-0.95 0.95)'),
    place(hen({ flap: false }), 'translate(44 230) scale(-0.9 0.9)'),
    feather(150, 120, 20),
    feather(92, 180, -30),
    feather(150, 236, 60),
  ],
});
