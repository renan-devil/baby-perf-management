import { PAL, hatch, tufts } from '../lib.mjs';
import { G_ARMS, burst, compose, dragon, dragonHeadAt, horse, oval, place, puff } from './characters.mjs';

// The Reluctant Dragon, 8: the pretend fight! Saint George gallops towards the dragon, who rears up
// on his hind legs, roaring (a very friendly roar) and puffing great clouds of smoke. Clip-clop! ROAR!
const G = 272;
const HT = `translate(98 ${G}) scale(0.7)`;
const DS = 0.72;
const DX = 300;
const DT = `translate(${DX} ${G}) scale(${-DS} ${DS})`;
const ground = `M0 ${G - 2}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
// where his nostrils and mouth are (the dragon is flipped: he faces left)
const place2 = ([x, y]) => [DX - x * DS, G + y * DS];
const [nx, ny] = place2(dragonHeadAt(48, -8, 'rear'));
const [mx, my] = place2(dragonHeadAt(40, 26, 'rear'));
// roar marks from his open mouth, speed marks behind the horse, dust at its hooves
const roar = burst(mx, my, 16, 28, 150, 210, 3);
const speed = 'M14 176l-12 0M18 196l-14 0M12 216l-10 0';
const dust = oval(24, 262, 14, 7) + oval(50, 268, 10, 5);

export default compose({
  title: 'The pretend fight: Saint George gallops towards the dragon, who rears up roaring and puffing great clouds of smoke',
  seed: 5108,
  washes: [
    { c: PAL.green, o: 0.42, d: `${ground}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.4, d: dust },
  ],
  lines: [ground],
  fine: [roar, speed, dust, tufts([[160, G - 1], [262, G - 1], [396, G - 1]], 9, 13), hatch(10, 290, 390, 288, 12, 6, 165, 13)],
  parts: [
    place(horse({ pose: 'gallop', head: 'gallop', rider: true, riderArms: G_ARMS.ride, mood: 'shut', spearA: -52, spearUp: 110 }), HT),
    place(dragon({ pose: 'rear', mood: 'roar', look: [2, 0.4] }), DT),
    puff(nx - 6, ny - 10, 10, 8, 4, 0.5),
    puff(nx - 16, ny - 32, 15, 12, 9, 0.48),
    puff(nx + 8, ny - 52, 20, 15, 6, 0.45),
  ],
});
