import { PAL, tufts } from '../lib.mjs';
import { BRO_ARMS, HANS_ARMS, at, brotherOnHorse, clog, compose, dot, handOf, hansOnGoat, place } from './characters.mjs';

// Clumsy Hans, 3: on the road, Hans proudly holds up an old wooden shoe with a hole in it and shows
// off his breast pocket, stuffed with squishy mud from the ditch (two flies buzz round it). His brother, on his white horse, pinches
// his nose: pooh!
const G = 'translate(120 280) scale(1.25)';
const { goat, hans, t: HT } = hansOnGoat(G, { mood: 'grin', arms: HANS_ARMS.show, mud: true });
const [cx, cy] = at(...handOf(HANS_ARMS.show, 0), HT);
const [px, py] = at(14, -76, HT);
const B = brotherOnHorse('translate(300 282) scale(-0.98 0.98)', { who: 'tie', mood: 'yuck', arms: BRO_ARMS.nose, tilt: 10 });

const ground = 'M0 276C100 272 200 278 300 280C340 281 370 279 400 278';

export default compose({
  title: 'Hans shows off an old wooden shoe and a pocket full of mud; his brother holds his nose',
  seed: 4403,
  washes: [
    { c: PAL.green, o: 0.35, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.3, d: 'M0 286C120 282 260 290 400 288L400 298C260 300 120 296 0 298Z' },
  ],
  fine: [
    tufts([[20, 278], [386, 280], [230, 294]], 9, 11),
    // two flies buzzing round the muddy pocket
    `M${px + 30} ${py - 14}q-4 -6 -6 0q4 4 6 0q2 -6 6 -2q-2 4 -6 2M${px - 6} ${py + 24}q-4 -6 -6 0q4 4 6 0q2 -6 6 -2q-2 4 -6 2`,
    `M${px + 38} ${py - 10}l6 -1M${px + 37} ${py - 6}l5 2M${px - 14} ${py + 28}l-6 0M${px - 14} ${py + 32}l-5 2`,
  ],
  fills: `<path d="${dot(px + 30, py - 14, 1.6)}${dot(px - 6, py + 24, 1.6)}"/>`,
  parts: [B.horse, B.rider, goat, hans, place(clog(), `translate(${cx + 4} ${cy - 4}) rotate(-12) scale(1.15)`)],
});
