import { PAL, hatch } from '../lib.mjs';
import { compose, jeremy, newt, oval, place, tortoise } from './characters.mjs';

// The Tale of Mr. Jeremy Fisher, 5: home safe and dry, Mr. Jeremy has his friends to dinner round a
// little table in his cosy house: Mr. Alderman Ptolemy Tortoise with his salad on the left, Sir Isaac
// Newton in his black-and-gold waistcoat on the right, while the rain goes plip, plop at the window.

// The round table, its top seen a little from above, with a rosy cloth hanging down to a wavy hem.
const TOP = 'M52 214C52 202 130 194 206 194C282 194 360 202 360 214C360 226 282 234 206 234C130 234 52 226 52 214Z';
const BACK_Y = 198; // where the characters' bodies meet the back of the table
const cloth = 'M52 214L58 258C72 266 86 258 100 264C114 270 130 262 146 268C162 274 178 266 194 270C210 274 226 266 242 268C258 272 274 262 290 264C306 268 324 260 354 258L360 214';
const clothFill = `${cloth}C360 226 282 234 206 234C130 234 52 226 52 214Z`;
const legs = 'M100 266L98 286M310 264L312 286';
const floor = 'M40 288C120 286 280 286 360 288';
const folds = 'M100 238q2 14 0 24M146 240q2 16 0 26M250 240q-2 16 0 26M300 238q-2 14 0 24';

// On the table: a salad bowl for the Alderman, a pie, plates and a little candle.
const bowl = 'M106 212C106 222 140 222 140 212Z';
const leaves = 'M108 212C108 202 116 200 120 206C122 198 132 198 132 206C138 204 140 210 136 212Z';
const pie = 'M176 216C176 206 224 206 224 216C224 222 176 222 176 216Z';
const pieTop = 'M180 212C188 202 212 202 220 212M190 209l4 -3M206 208l4 -3';
const plates = `${oval(160, 224, 13, 3.8)}${oval(262, 224, 13, 3.8)}`;
const candle = 'M290 222L290 204L296 204L296 222';
const flame = 'M293 200C290 196 292 190 293 188C295 191 297 196 293 200Z';

// The round window behind, with the rain running down outside
const WIN = oval(72, 62, 32, 32);
const bars = 'M40 62L104 62M72 30L72 94';
const rain = hatch(50, 42, 96, 48, 6, 9, 100, 5) + hatch(48, 78, 98, 82, 5, 8, 100, 8);

// Mr. Jeremy in the middle, raising his cup; the tortoise on the left; the newt on the right
const S = 2.0;
const J = `translate(206 ${BACK_Y + 14 * S}) scale(${S})`;
const cup = 'M13 -53L25 -53L24 -45C23 -43 15 -43 14 -45Z';
const cheers = 'M27 -60l3 -4M10 -60l-3 -4';
const jer = jeremy({
  mood: 'happy',
  upper: true,
  arms: [
    [[-12, -33, 7], [-15, -24, 6.5], [-8, -17, 6]],
    [[12, -33, 7], [21, -36, 6.5], [19, -46, 6]],
  ],
});
jer.lines.push(cup);
jer.fine.push(cheers);
jer.washes.push({ c: PAL.paper, o: 0.9, d: cup }, { c: PAL.sky, o: 0.7, d: cup });
const TS = 1.5;
const NS = 1.8;

export default compose({
  title: 'Dinner with friends in Mr. Jeremy’s house',
  seed: 547,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M0 0L400 0L400 170C280 166 120 166 0 170Z' },
    { c: PAL.sky, o: 0.55, d: WIN },
    { c: PAL.rose, o: 0.6, d: clothFill },
    { c: PAL.paper, o: 0.95, d: TOP },
    { c: PAL.rose, o: 0.25, d: TOP },
    { c: PAL.green, o: 0.85, d: leaves },
    { c: PAL.terracotta, o: 0.75, d: bowl },
    { c: PAL.ochre, o: 0.85, d: `${pie}${pieTop.split('M').slice(0, 2).join('M')}Z` },
    { c: PAL.sky, o: 0.35, d: plates },
    { c: PAL.paper, o: 0.9, d: `${candle}Z` },
    { c: PAL.ochre, o: 0.9, d: flame },
    { c: PAL.grey, o: 0.35, d: 'M40 288C120 286 280 286 360 288L360 296L40 296Z' },
  ],
  lines: [TOP, cloth, legs, WIN, bowl, pie],
  fine: [folds, floor, bars, rain, leaves, pieTop, plates, candle, flame],
  parts: [
    place(tortoise(), `translate(96 ${BACK_Y + 6 + 14 * TS}) scale(${TS})`),
    place(jer, J),
    place(newt(), `translate(334 ${BACK_Y + 6 + 14 * NS}) scale(${NS})`),
  ],
});
