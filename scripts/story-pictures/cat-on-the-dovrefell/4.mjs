import { PAL, rays } from '../lib.mjs';
import { at, bearAsleep, compose, littleTroll, NOSE_ASLEEP, EYE_ASLEEP, place, sausageFork, stove, TROLL_POSES } from './characters.mjs';

// The Cat on the Dovrefell, 4: the smallest troll pokes the sleeping bear right on the nose with a hot
// sausage on a fork ("Here, pussy, pussy!"), and the bear opens one eye.
const FLOOR = 272;
const BEAR = `translate(264 ${FLOOR}) scale(1.05)`;
const TS = 0.8;
const TROLL = `translate(42 ${FLOOR - 44 * TS}) scale(${TS})`;
const hands = at(TROLL, 54, -31);
const nose = at(BEAR, ...NOSE_ASLEEP);
const eye = at(BEAR, ...EYE_ASLEEP);
const angle = (Math.atan2(nose[1] - hands[1], nose[0] - hands[0]) * 180) / Math.PI;
const reach = Math.hypot(nose[0] - hands[0], nose[1] - hands[1]) / TS - 34;

export default compose({
  title: 'Here, pussy, pussy!',
  seed: 1226,
  washes: [{ c: PAL.ochre, o: 0.25, d: 'M0 262C100 260 300 260 400 262L400 300L0 300Z' }],
  fine: [
    'M12 290L90 290M150 294L240 294M300 290L380 290',
    rays(nose[0] - 6, nose[1] - 4, 9, 17, 7, 4, 200),
    `M${eye[0] - 4} ${eye[1] - 16}l-3 -7M${eye[0] + 4} ${eye[1] - 17}l1 -8M${eye[0] + 11} ${eye[1] - 13}l5 -6`,
  ],
  parts: [
    place(stove({ pipeTop: -420, legH: 124, leftTo: -82 }), `translate(292 ${FLOOR}) scale(0.88)`),
    place(bearAsleep({ eye: 'open' }), BEAR),
    place(littleTroll({ skin: PAL.green, coat: PAL.ochre, hair: PAL.terracotta, arms: TROLL_POSES.poke, mood: 'oops', look: [2, 1] }), TROLL),
    place(sausageFork(reach), `translate(${hands[0]} ${hands[1]}) rotate(${angle}) scale(${TS})`),
  ],
});
