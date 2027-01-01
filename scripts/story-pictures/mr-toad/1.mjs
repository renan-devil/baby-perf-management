import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { HORN, at, compose, drivingCar, dust, place, poop } from './characters.mjs';

// Mr Toad, 1 (cover): Mr Toad, in his big goggles and his driving cap, grips the wheel of the shiny
// red motor car and roars along the road, grinning from ear to ear. Poop-poop!
const KT = 'translate(196 274) scale(1.72)';
const [hx, hy] = at(...HORN, KT);

// the road, a grassy verge beyond it, speed lines and the dust behind the car
const farEdge = 'M0 222C12 221 24 221 34 221M322 218C350 216 380 218 400 216';
const sun = 'M44 54a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z';
const speed = 'M338 150L380 150M344 166L394 166M336 182L374 182';

export default compose({
  title: 'Poop-poop! Here comes Toad!',
  seed: 9601,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 222C120 220 280 220 400 216L400 200C280 204 120 204 0 206Z' },
    { c: PAL.ochre, o: 0.38, d: 'M0 222C120 220 280 220 400 216L400 300L0 300Z' },
  ],
  after: [{ c: PAL.ochre, o: 0.75, d: sun }],
  lines: [farEdge, sun],
  fine: [rays(62, 54, 26, 38, 11, 4), ...poop(hx, hy, 3, 9), speed, tufts([[22, 220], [384, 216]], 8, 4), hatch(30, 292, 370, 290, 7, 6, 170, 6)],
  parts: [
    place(
      dust([
        [330, 246, 16],
        [356, 232, 20],
        [388, 244, 22],
        [408, 224, 18],
        [346, 266, 12],
        [380, 272, 14],
      ]),
      '',
    ),
    place(drivingCar({ s: 0.8 }), KT),
  ],
});
