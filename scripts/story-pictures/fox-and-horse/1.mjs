import { PAL, tufts } from "../lib.mjs";
import { compose, fox, horse, place, tree } from "./characters.mjs";

// The Fox and the Horse, 1 (cover): the poor old brown Horse, sent away by his farmer, stands in a
// forest clearing with his grey muzzle hung low, sighing "Hhhhh". Out from behind a tree, the little
// red Fox looks up at him with a clever smile: he already has an idea.
const GROUND = 256;
const HORSE = `translate(140 ${GROUND}) scale(1.04)`;
const FOX = `translate(338 ${GROUND + 6}) scale(-0.66 0.66)`;

const ground = `M0 ${GROUND - 6}C90 ${GROUND - 10} 200 ${GROUND - 4} 300 ${GROUND - 6}C340 ${GROUND - 7} 380 ${GROUND - 5} 400 ${GROUND - 6}L400 300L0 300Z`;

export default compose({
  title: "The old Horse and the little Fox in the forest",
  seed: 5201,
  washes: [{ c: PAL.green, o: 0.45, d: ground }],
  lines: [
    `M0 ${GROUND - 6}C90 ${GROUND - 10} 200 ${GROUND - 4} 300 ${GROUND - 6}C340 ${GROUND - 7} 380 ${GROUND - 5} 400 ${GROUND - 6}`,
  ],
  fine: [
    tufts(
      [
        [20, 284],
        [110, 292],
        [250, 288],
        [330, 294],
        [390, 280],
      ],
      10,
      5,
    ),
    // "Hhhhh": a big sad sigh puffing from his nose
    "M280 234q8 6 16 2M276 244q10 6 20 0",
  ],
  parts: [
    place(tree({ h: 215, r: 56 }), `translate(10 ${GROUND - 4})`),
    place(tree({ h: 210, r: 52 }), `translate(414 ${GROUND - 6})`),
    place(horse({ neck: "low", mood: "sad" }), HORSE),
    place(fox({ mood: "sly", nod: -14 }), FOX),
  ],
});
