import { PAL, hatch, transformPath } from "../lib.mjs";
import { blocks, compose, greyMan, place, prince } from "./characters.mjs";

// The Queen Bee, 3: in the castle where everything has turned to stone, under a grey stone archway
// with a stone bird on top, the little grey man with the long beard holds up the stone tablet of
// tasks; the three brothers look up at it.
const ground = "M0 272C90 268 190 274 290 270C340 268 370 271 400 269";
// the archway: an outer outline and the opening
const outer = "M232 271L232 116C232 68 268 44 316 44C364 44 400 68 400 116";
const opening =
  "M262 271L262 128C262 96 286 78 316 78C346 78 370 96 370 128L370 271";
const wall = `${outer}L400 271Z`;
const hole = `${opening}Z`;
// a stone bird perched on top of the arch
const B = "translate(318 47) scale(1.55) translate(-298 -28)";
const bird0 =
  "M292 18C290 10 296 2 304 2C310 2 314 6 314 10L322 12L314 14C316 20 314 24 310 26C302 30 290 30 282 26L272 22L282 20C286 20 290 20 292 18Z";
const bird = transformPath(bird0, B);
const birdWing = transformPath(
  "M288 20C294 14 302 16 306 22M310 26L308 30M300 28L300 31",
  B,
);
const birdEye = transformPath("M307 7l0.6 0.4", B);

export default compose({
  title: "The castle of stone",
  seed: 47,
  washes: [
    { c: PAL.grey, o: 0.7, d: `${wall}${hole}`, rule: "evenodd" },
    { c: PAL.slate, o: 0.25, d: hole },
    { c: PAL.grey, o: 0.95, d: bird },
    { c: PAL.slate, o: 0.35, d: bird },
    {
      c: PAL.grey,
      o: 0.4,
      d: "M0 268C90 264 190 270 290 266C340 264 370 267 400 265L400 296C300 300 100 298 0 296Z",
    },
  ],
  lines: [ground, outer, opening, bird],
  fine: [
    blocks(232, 116, 262, 271, 24, 30),
    blocks(370, 116, 400, 271, 24, 30),
    "M262 128L232 116M370 128L400 116M290 82L274 54M342 82L358 54",
    birdWing,
    birdEye,
    hatch(14, 284, 386, 286, 12, 8, 172, 4),
  ],
  fills: "",
  parts: [
    place(greyMan(), "translate(104 272) scale(1.45)"),
    place(
      prince({ who: "eldest", mood: "wow", look: -1 }),
      "translate(296 272) scale(1.42)",
    ),
    place(
      prince({ who: "middle", mood: "wow", look: -1 }),
      "translate(352 274) scale(1.38)",
    ),
    place(
      prince({ who: "youngest", mood: "happy", look: -1 }),
      "translate(222 276) scale(1.12)",
    ),
  ],
});
