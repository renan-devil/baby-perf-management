import { PAL, tufts } from '../lib.mjs';
import { bird, child, compose, dot, giant, place, peachTree, starFlower } from './characters.mjs';

// The Selfish Giant, 9: many years later the Giant is old. He sits in a huge armchair in his
// garden, his hair and beard gone white, and smiles as the children play all around him.
const C = 'translate(212 286) scale(0.8)';
// the armchair (in the Giant's coordinates): a tall rounded back and two fat arms
const back = 'M-100 -40L-100 -210C-100 -268 100 -268 100 -210L100 -40';
// the Giant hides the middle of the back: leave his silhouette out of its wash
const hole = 'M-66 -40L-66 -100C-64 -124 -56 -134 -42 -142C-44 -150 -46 -158 -48 -164C-58 -166 -62 -182 -56 -196C-54 -206 -46 -212 -36 -210C-32 -224 -16 -230 0 -230C16 -230 32 -224 36 -210C46 -212 54 -206 56 -196C62 -182 58 -166 48 -164C46 -158 44 -150 42 -142C56 -134 64 -124 66 -100L66 -40Z';
const armL = 'M-122 0L-122 -96C-122 -112 -82 -112 -82 -96L-82 0';
const armR = 'M122 0L122 -96C122 -112 82 -112 82 -96L82 0';
const chair = {
  lines: [back, armL, armR],
  fine: ['M-112 -80l0 60M112 -80l0 60'],
  washes: [
    { c: PAL.terracotta, o: 0.6, rule: 'evenodd', d: `${back}Z${hole}` },
    { c: PAL.terracotta, o: 0.6, d: `${armL}Z${armR}Z` },
    { c: PAL.ochre, o: 0.4, rule: 'evenodd', d: `${back}Z${hole}${armL}Z${armR}Z` },
  ],
};
const grass = 'M0 262C100 256 300 256 400 262L400 300L0 300Z';
const ball = dot(352, 150, 10);

export default compose({
  title: 'The old Giant',
  seed: 509,
  washes: [{ c: PAL.green, o: 0.5, d: grass }, { c: PAL.red, o: 0.8, d: ball }],
  whites: 'M346 144q4 -3 8 -1',
  lines: [ball],
  fine: ['M342 150q10 4 20 0', 'M336 170l-4 6M368 170l4 6', tufts([[24, 266], [380, 264], [130, 294]], 8, 25)],
  parts: [
    place(peachTree({ bloom: 'pink' }), 'translate(-16 304) scale(0.95)'),
    place(chair, C),
    place(
      giant({
        mood: 'beam',
        old: true,
        seated: true,
        tilt: 4,
        arms: [
          [[-52, -170, 24], [-82, -150, 22], [-100, -128, 21]],
          [[52, -170, 24], [82, -150, 22], [100, -128, 21]],
        ],
      }),
      C,
    ),
    place(child({ kind: 'girl', mood: 'laugh', tilt: -8, arms: [[[-10, -52, 6.5], [-22, -58, 6], [-30, -66, 6]], [[10, -52, 6.5], [22, -62, 6], [26, -76, 6]]], legs: [[[-7, -20, 6], [-8, -4, 5.5]], [[7, -20, 6], [16, -14, 5.5], [20, -4, 5.5]]] }), 'translate(70 292) scale(0.9)'),
    place(child({ kind: 'boy', mood: 'happy', tilt: 8, arms: [[[-10, -52, 6.5], [-16, -66, 6], [-12, -80, 6]], [[10, -52, 6.5], [18, -66, 6], [16, -80, 6]]] }), 'translate(352 290) scale(0.9)'),
    place(bird({ c: PAL.sky, flying: true }), 'translate(330 50) scale(-1.1 1.1)'),
    ...[[160, 292, 6], [300, 294, 6.5], [390, 284, 6], [24, 290, 5]].map(([x, y, r]) => place(starFlower(r), `translate(${x} ${y})`)),
  ],
});
