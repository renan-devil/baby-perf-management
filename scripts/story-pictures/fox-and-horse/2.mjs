import { PAL, tufts } from "../lib.mjs";
import {
  H_LIE_EAR,
  at,
  compose,
  fox,
  horseLying,
  place,
  tree,
} from "./characters.mjs";

// The Fox and the Horse, 2: the Fox's plan. The old Horse lies flat in the soft grass, his legs
// stretched out stiff and his eyes tight shut, as still as a stone, pretending; behind his head the
// little Fox leans down and whispers in his ear: "Don't move. Not one whisker!"
const HORSE = "translate(186 238) scale(0.96)";
const [ex, ey] = at(H_LIE_EAR[0], H_LIE_EAR[1], HORSE);
const NOD = 46;
const FOX = `translate(${ex + 50} ${ey + 24}) scale(-0.56 0.56)`;
// the tip of his nose, close to the Horse's ear
const [nx, ny] = at(70, -108, `${FOX} rotate(${NOD} 33 -92)`);

const grass =
  "M0 122C90 116 200 118 300 120C340 121 380 119 400 118L400 300L0 300Z";

export default compose({
  title: "The Horse pretends, and the Fox whispers",
  seed: 5202,
  washes: [{ c: PAL.green, o: 0.32, d: grass }],
  lines: ["M0 122C90 116 200 118 300 120C340 121 380 119 400 118"],
  fine: [
    tufts(
      [
        [22, 214],
        [36, 290],
        [150, 292],
        [240, 288],
        [340, 280],
        [380, 236],
        [330, 150],
        [120, 146],
        [220, 136],
      ],
      11,
      6,
    ),
    // psst, psst: little whisper marks from his mouth to the Horse's ear
    `M${nx - 5} ${ny + 3}q4 5 10 4M${nx - 9} ${ny + 8}q6 6 14 5`,
  ],
  parts: [
    place(tree({ h: 110, r: 40 }), "translate(46 122)"),
    place(tree({ h: 96, r: 34 }), "translate(352 120)"),
    place(horseLying(), HORSE),
    place(fox({ mood: "whisper", nod: NOD, legs: false }), FOX),
  ],
});
