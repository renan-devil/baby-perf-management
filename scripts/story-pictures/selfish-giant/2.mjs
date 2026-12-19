import { PAL, hatch, tufts } from '../lib.mjs';
import { CH_LEGS, child, compose, giant, place } from './characters.mjs';

// The Selfish Giant, 2: the huge Giant has come home. He stands at his garden gate, one fist in
// the air, and shouts in his gruffest voice "What are you doing here?" The children run away.
const ground = 'M0 266C100 262 260 262 400 266L400 300L0 300Z';
// a low hedge either side of the open gate, the gate swung open behind the Giant
const hedgeL = 'M0 274L0 214C10 206 22 210 30 206C40 202 50 210 56 214L56 274Z';
const hedgeR = 'M206 274L206 216C214 208 226 212 234 207C244 203 254 210 262 214L262 274Z';
const posts = 'M56 274L56 192L70 192L70 274M192 274L192 192L206 192L206 274';
const gate = 'M206 270L248 250L248 196L206 204Z';
const bars = 'M206 220L248 210M206 252L248 236M220 201L220 263M234 199L234 257';
// his voice: bold strokes out from his mouth
const shout = 'M92 82l-16 -6M90 96l-18 2M94 110l-14 10';

export default compose({
  title: 'What are you doing here?',
  seed: 502,
  washes: [
    { c: PAL.green, o: 0.4, d: ground },
    { c: PAL.green, o: 0.75, d: hedgeL + hedgeR },
    { c: PAL.terracotta, o: 0.7, d: `${posts}Z${gate}` },
  ],
  lines: [hedgeL, hedgeR, posts, gate],
  fine: [bars, shout, hatch(10, 290, 390, 290, 9, 7, 170, 3), tufts([[16, 276], [280, 270], [380, 272]], 8, 9)],
  parts: [
    place(
      giant({
        mood: 'shout',
        tilt: -4,
        arms: [
          [[-52, -170, 24], [-66, -140, 22], [-70, -108, 21]],
          [[52, -170, 24], [80, -196, 22], [92, -230, 21]],
        ],
      }),
      'translate(132 282) scale(0.98)',
    ),
    place(child({ kind: 'girl', mood: 'wow', tilt: -10, legs: CH_LEGS.run, arms: [[[-10, -52, 6.5], [-20, -48, 6], [-30, -54, 6]], [[10, -52, 6.5], [20, -46, 6], [28, -38, 6]]] }), 'translate(290 280)'),
    place(child({ kind: 'boy', mood: 'wow', tilt: -8, legs: CH_LEGS.run, arms: [[[-10, -52, 6.5], [-20, -58, 6], [-28, -68, 6]], [[10, -52, 6.5], [22, -50, 6], [30, -58, 6]]] }), 'translate(358 272) scale(0.9)'),
  ],
});
