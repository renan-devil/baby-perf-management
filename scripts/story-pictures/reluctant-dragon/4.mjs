import { PAL, hatch, tufts } from '../lib.mjs';
import { B_ARMS, at, burst, compose, dragon, dragonHeadAt, oval, person, place } from './characters.mjs';

// The Reluctant Dragon, 4: at sunset the dragon sits up very proudly, one paw raised, eyes closed,
// reciting his long, slow poem about the clouds and the sheep, while the Boy claps.
const G = 262;
const DS = 0.9;
const DX = 140;
const DT = `translate(${DX} ${G}) scale(${DS})`;
const BT = `translate(346 ${G + 2}) scale(1.08)`;
const ground = `M0 ${G - 2}C90 ${G - 6} 180 ${G + 2} 270 ${G - 1}C330 ${G - 3} 370 ${G + 1} 400 ${G - 1}`;
// the setting sun, sinking behind a far hill
const far = `M186 ${G - 1}C204 214 236 194 280 190C330 186 370 188 400 192`;
// (its ink stops either side of the Boy, so the line does not cross him)
const farInk = `M186 ${G - 1}C204 214 236 194 280 190C298 188 312 188 322 188M372 189C384 190 392 191 400 192`;
const sunD = 'M250 190C250 174 262 162 277 162C292 162 304 174 304 189Z';
const glow = oval(276, 182, 74, 48);
// his poem: little curly marks floating out of his mouth
const [mx, my] = dragonHeadAt(52, 10, 'sit').map((v, i) => (i ? G + v * DS : DX + v * DS));
const poem = `M${mx + 6} ${my - 4}c6 -6 12 2 18 -4M${mx + 10} ${my + 6}c6 -5 12 3 18 -3c4 -4 8 -2 10 0M${mx + 4} ${my - 14}c5 -5 10 1 14 -3`;
// clap marks at the Boy's hands
const [hx, hy] = at(5, -51, BT);
const clap = burst(hx, hy, 10, 17, -150, -30, 4);

export default compose({
  title: 'At sunset, the dragon sits up proudly reciting a poem, while the Boy claps',
  seed: 5104,
  washes: [
    { c: PAL.rose, o: 0.32, d: glow },
    { c: PAL.ochre, o: 0.22, d: glow },
    { c: PAL.terracotta, o: 0.85, d: sunD },
    { c: PAL.ochre, o: 0.5, d: sunD },
    { c: PAL.green, o: 0.35, d: `${far}L400 ${G}Z` },
    { c: PAL.slate, o: 0.15, d: `${far}L400 ${G}Z` },
    { c: PAL.green, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.12, d: `${ground}L400 300L0 300Z` },
  ],
  lines: [ground, farInk, sunD],
  fine: [poem, clap, tufts([[22, G - 2], [262, G - 1], [396, G - 1]], 9, 5), hatch(10, 288, 390, 286, 12, 6, 165, 9)],
  parts: [
    place(dragon({ pose: 'sit', mood: 'sing', paws: 'poem', blush: true }), DT),
    place(person({ mood: 'shut', arms: B_ARMS.clap, tilt: -5 }), BT),
  ],
});
