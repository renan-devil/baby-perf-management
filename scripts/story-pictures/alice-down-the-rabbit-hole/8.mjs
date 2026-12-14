import { PAL } from '../lib.mjs';
import { A_HEAD, alice, at, compose, fan, glove, place, tear, whiteRabbit } from './characters.mjs';

// Alice, 8: the giant Alice sits on the floor of the hall and cries, and her tears, as big as
// buckets, splash down into a pool that grows all round her. Pattering back comes the White Rabbit;
// when she speaks to him he jumps in fright and drops his white gloves and his fan.
const FLOOR = 272;
const ALICE = `translate(122 ${FLOOR + 2}) scale(2.7)`;
// her eyes (head at A_HEAD, 30 lower when sitting)
const [elx, ely] = at(A_HEAD[0] - 4.5, A_HEAD[1] + 30 + 3, ALICE);
const [erx, ery] = at(A_HEAD[0] + 4.5, A_HEAD[1] + 30 + 3, ALICE);
// tears: running down her cheeks, and big drops flying off to either side and falling to the pool
const drops = [
  [elx - 2, ely + 6, 2.2],
  [erx + 2, ery + 6, 2.2],
  [elx - 34, ely + 4, 2.4],
  [elx - 50, ely + 46, 2.8],
  [elx - 58, ely + 98, 2.6],
  [erx + 36, ery + 2, 2.4],
  [erx + 54, ery + 44, 2.8],
  [erx + 64, ery + 96, 2.6],
];
const tears = drops.map(([x, y, s]) => tear(x, y, s)).join('');
const flight = `M${elx - 10} ${ely}q-14 -6 -22 2M${erx + 10} ${ery}q14 -6 22 2M${elx - 40} ${ely + 20}q-6 10 -8 20M${erx + 44} ${ery + 18}q6 10 8 20`;
// the pool spreading over the floor, with splashes where the drops land
const pool = 'M-10 254C40 238 150 234 236 242C282 246 306 254 302 266C296 280 246 290 160 292C80 294 10 292 -10 290Z';
const ripples = 'M20 262q10 -4 20 0M240 270q10 -4 20 0M60 286q12 -4 24 0M200 286q10 -3 20 0';
const splash = (x, y) => `M${x - 8} ${y}q-2 -8 -6 -10M${x} ${y - 2}l0 -10M${x + 8} ${y}q2 -8 6 -10`;
const splashes = splash(28, 252) + splash(258, 252);
const RABBIT = `translate(334 ${FLOOR - 28}) scale(1.35)`;

export default compose({
  title: 'The pool of tears',
  seed: 9808,
  washes: [{ c: PAL.sky, o: 0.6, d: pool }],
  after: [{ c: PAL.sky, o: 0.9, d: tears }],
  // the edge of the pool, hidden behind her skirt
  lines: ['M-10 254C2 250 14 247 24 245', 'M222 241C276 245 306 254 302 266C296 280 246 290 160 292C80 294 10 292 -10 290'],
  fine: [ripples, splashes, flight, tears, 'M300 280C330 276 370 278 400 276'],
  parts: [
    place(alice({ pose: 'sit', mood: 'sad' }), ALICE),
    place(whiteRabbit({ pose: 'fright' }), RABBIT),
    // his white gloves and his fan, tumbling to the floor
    place(glove(), `translate(294 ${FLOOR - 46}) rotate(-140) scale(1.4)`),
    place(glove(), `translate(312 ${FLOOR - 2}) rotate(70) scale(1.4)`),
    place(fan(), `translate(380 ${FLOOR - 10}) rotate(30) scale(1.3)`),
    { fine: ['M284 192q-4 -8 0 -14M300 254l-6 -4M380 212q6 -6 4 -12'], lines: [], washes: [] },
  ],
});
