import { PAL, hatch } from '../lib.mjs';
import { MORE_TOAD_ARMS, at, brrm, chair, compose, merge, place, plateWheel, poop, toad } from './characters.mjs';

// Mr Toad, 5: locked in his bedroom, Toad has pulled all the chairs into a line like a motor car. He
// sits on the front one, leans forward with a plate for a steering wheel and goes brrm, brrm!
// Poop-poop!
const FY = 272;
const S = 1.24;
const CX = 118;
// the chairs in a row behind him, all facing left, like the seats of a car
const chairs = [CX + 74, CX + 142, CX + 210].map((x) => place(chair(), `translate(${x} ${FY}) scale(${S})`));
// Toad sits on the front chair, his coat's hem on its seat, leaning forward
const TT = `translate(${CX} ${FY - 40 * S}) rotate(-8) scale(${S}) translate(0 20)`;
const [mx, my] = at(-24, -76, TT);

const floor = `M0 ${FY}C100 ${FY - 2} 300 ${FY + 2} 400 ${FY}`;
const win = 'M226 28L306 28L306 104L226 104Z';
const bars = 'M266 28L266 104M226 66L306 66';
const sill = 'M212 104L320 104L320 112L212 112Z';

export default compose({
  title: 'Brrm, brrm! Poop-poop!',
  seed: 9605,
  washes: [
    { c: PAL.rose, o: 0.22, d: `M-10 -10L410 -10L410 ${FY}L-10 ${FY}Z${win}`, rule: 'evenodd' },
    { c: PAL.sky, o: 0.4, d: win },
    { c: PAL.terracotta, o: 0.42, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.green, o: 0.35, d: sill },
  ],
  lines: [floor, win, sill],
  fine: [bars, ...poop(mx - 8, my, 3, 8), brrm(mx - 24, my + 34, 40), brrm(mx - 30, my + 48, 34), hatch(20, 292, 380, 292, 7, 6, 168, 3)],
  parts: [
    ...chairs,
    place(chair({ occupied: true }), `translate(${CX} ${FY}) scale(${S})`),
    place(merge(toad({ mood: 'dreamy', look: -1, sit: true, arms: MORE_TOAD_ARMS.wheel }), place(plateWheel(), 'translate(-4 -48)')), TT),
  ],
});
