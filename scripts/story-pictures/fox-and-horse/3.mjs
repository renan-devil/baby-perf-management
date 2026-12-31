import { PAL, hatch, transformPath, tufts } from "../lib.mjs";
import { LION_T, compose, fox, lion, place, tree } from "./characters.mjs";

// The Fox and the Horse, 3: the Fox runs through the trees to a rocky cave, where the big golden
// Lion lies at the door. "Good morning, Your Majesty! Just over there, in the clearing, there is a
// great big horse lying in the grass. Come with me!" He points back towards the forest with his
// paw, looking round at the Lion with bright eyes, and the Lion listens.
const GROUND = 262;
const LION = `translate(306 ${GROUND}) scale(1.25)`;
const FOX = `translate(100 ${GROUND + 2}) scale(-0.68 0.68)`;
// the cave shares the lion's own units (his mane centred on 196, 150, the ground at 255)
const C = (d) => transformPath(d, `${LION} ${LION_T}`);

const mound = "M-90 255C-90 80 40 -14 196 -16C352 -14 480 80 480 255";
const arch = "M-30 255C-30 120 50 40 196 36C330 40 410 120 410 255";
// the dark of the cave, stopping at the Lion's outline (his mane, back and tail) so he stays golden
const dark =
  "M-30 255C-30 120 50 40 196 36C330 40 410 120 410 255L236 255L244 222L262 200L270 186A78 78 0 1 0 122 186L134 192C112 182 86 184 66 198C52 208 46 218 44 228C30 226 18 214 20 200C18 186 30 180 40 188L38 194C30 186 24 196 28 206C34 218 44 222 48 232C42 240 44 250 46 255Z";
const cracks =
  "M-60 160l16 8l-4 16M-40 80l14 6M60 10l12 12l16 -2M300 4l-6 16M380 60l12 10M440 160l-10 10l4 14M-76 226l14 -4";

const ground = `M0 ${GROUND}C80 ${GROUND - 2} 160 ${GROUND + 2} 240 ${GROUND}C300 ${GROUND - 2} 350 ${GROUND + 1} 400 ${GROUND - 1}`;

export default compose({
  title: "The Fox talks to the Lion at his cave",
  seed: 5203,
  washes: [
    { c: PAL.grey, o: 0.6, d: C(mound + "Z" + arch + "Z"), rule: "evenodd" },
    { c: PAL.ochre, o: 0.22, d: C(mound + "Z" + arch + "Z"), rule: "evenodd" },
    { c: PAL.ink, o: 0.5, d: C(dark) },
    { c: PAL.slate, o: 0.55, d: C(dark) },
    { c: PAL.ochre, o: 0.4, d: `${ground}L400 300L0 300Z` },
    {
      c: PAL.green,
      o: 0.4,
      d: `M0 ${GROUND}C60 ${GROUND - 2} 120 ${GROUND + 1} 170 ${GROUND}L150 300L0 300Z`,
    },
  ],
  lines: [C(mound), C(arch), ground],
  fine: [
    C(cracks),
    hatch(200, 282, 390, 286, 10, 6, 160, 5),
    tufts(
      [
        [16, GROUND],
        [70, 286],
        [150, GROUND],
        [120, 292],
      ],
      10,
      4,
    ),
  ],
  parts: [
    place(tree({ h: 200, r: 50 }), `translate(26 ${GROUND})`),
    place(lion({ pose: "lie", mood: "calm", look: [-3, 0] }), LION),
    place(fox({ mood: "bright", paw: "point", back: true }), FOX),
  ],
});
