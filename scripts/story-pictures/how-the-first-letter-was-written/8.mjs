import { PAL, hatch, tufts } from '../lib.mjs';
import { at, caveLady, compose, mummy, oval, place, stranger } from './characters.mjs';

// How the First Letter Was Written, 8: the cave-ladies catch the poor surprised Stranger, sit him
// down, bump! and pat big handfuls of sticky mud all over his hair, splodge! splodge! until he looks
// like a hedgehog made of mud.
const ground = 'M0 252C80 248 170 254 260 251C320 249 370 252 400 250';
const S = 1.3;

const man = stranger({ legs: 'sit', mud: true, bag: false, eyes: 'wide', mouth: 'oh', arms: [[[-4, -52], [-18, -44], [-30, -52]], [[4, -52], [20, -44], [32, -52]]] });
const M = `translate(196 252) scale(${S})`;

// Mummy leans in from the left and pats his head
const mum = mummy({ eyes: 'open', mouth: 'flat', lean: 22, arms: [null, [[4, -52], [24, -66], [44, -80, 7.5]]] });
const MU = `translate(112 252) scale(${S})`;
// Granny comes from the right with a big handful of mud
const granny = caveLady({ variant: 'granny', mouth: 'flat', lean: 10, arms: [[[-4, -52], [10, -48], [22, -44, 7]], [[-2, -52], [-20, -70], [-30, -96, 7]]] });
const GR = `translate(306 252) scale(${-S} ${S})`;
const [gx, gy] = at(GR, ...granny.hands[1]);
const ball = oval(gx + 2, gy - 9, 11, 9);

// mud flying off: blobs and splodge marks
const blobs = [oval(214, 70, 5, 4), oval(238, 92, 4.5, 3.5), oval(252, 120, 3.5, 3), oval(146, 112, 3.5, 3), oval(186, 72, 3, 2.5)].join('');
const splodge = 'M222 64l4 -8M246 84l6 -6M262 114l8 -2M136 108l-8 -2M190 64l2 -8';

export default compose({
  title: 'The cave-ladies pat sticky mud all over the Stranger’s hair',
  seed: 718,
  washes: [
    { c: PAL.green, o: 0.32, d: 'M0 248C80 244 170 250 260 247C320 245 370 248 400 246L400 300L0 300Z' },
    { c: PAL.terracotta, o: 0.75, d: ball + blobs },
    { c: PAL.slate, o: 0.6, d: ball + blobs },
  ],
  lines: [ground, ball],
  fine: [blobs, splodge, hatch(10, 270, 390, 274, 12, 7, 165, 8), tufts([[30, 252], [372, 250]], 9, 5)],
  parts: [place(mum, MU), place(granny, GR), place(man, M)],
});
