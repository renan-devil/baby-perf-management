import { PAL } from "../lib.mjs";
import { compose, oval, owl, place, whisper } from "./characters.mjs";

// It's Quite True!, 2: in the moonlight, on a branch of the tree outside the henhouse, Mother Owl
// leans over and whispers into Father Owl's ear behind her raised wing, with a knowing half-shut look;
// Father Owl listens with wide eyes. A big full moon behind them.
const MOON = oval(218, 138, 96, 96);
const sky =
  "M40 70C50 24 130 10 210 12C300 14 368 40 374 110C380 170 356 236 300 250C220 266 120 264 62 242C28 222 30 120 40 70Z";
const branch =
  "M14 236C100 230 200 226 300 218C330 216 360 212 388 206L388 216C360 222 330 226 300 228C200 236 100 242 14 246Z";
const twig = "M318 220C330 206 340 198 352 194M340 214C350 214 360 220 366 228";
const leaves =
  "M352 194C356 184 368 182 372 188C366 194 358 196 352 194ZM366 228C376 226 382 234 378 240C372 238 366 234 366 228ZM40 236C34 226 38 216 46 216C48 224 46 232 40 236Z";
const MT = "translate(134 238) rotate(18) scale(1.55)";
const FT = "translate(298 224) rotate(-12) scale(1.85)";

export default compose({
  title: "Mother Owl whispers to Father Owl",
  seed: 2213,
  washes: [
    { c: PAL.slate, o: 0.55, d: sky + MOON, rule: "evenodd" },
    { c: PAL.sky, o: 0.25, d: sky + MOON, rule: "evenodd" },
    { c: PAL.ochre, o: 0.3, d: MOON },
    { c: PAL.terracotta, o: 0.7, d: branch },
    { c: PAL.slate, o: 0.35, d: branch },
    { c: PAL.green, o: 0.8, d: leaves },
  ],
  lines: [branch, twig, leaves],
  fine: [
    "M70 80l0 8M66 84l8 0M112 46l0 6M109 49l6 0M336 60l0 8M332 64l8 0M350 150l0 6M347 153l6 0M56 170l0 6M53 173l6 0",
  ],
  once: `<path d="${whisper(214, 138, 0.9)}"/>`,
  parts: [
    place(
      owl({ who: "mother", eyes: "sly", look: [1, 0.2], wings: "whisper" }),
      MT,
    ),
    place(owl({ who: "father", eyes: "wide", look: [-1.5, 0.2] }), FT),
  ],
});
