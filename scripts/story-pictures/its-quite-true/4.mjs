import { PAL, hatch, rays, tufts } from "../lib.mjs";
import {
  ROOSTER_BEAK,
  compose,
  dot,
  place,
  rooster,
  sound,
} from "./characters.mjs";

// It's Quite True!, 4: in the morning sun, the rooster has jumped up onto the wooden fence. Chest
// puffed out, head thrown back and beak wide open, he crows the news to the whole farm
// (big sound marks from his beak).
const RAIL = 188; // top of the upper rail, where he stands
const S = 1.42;
const RT = `translate(190 ${RAIL}) scale(${S})`;
const [bx, by] = [190 + ROOSTER_BEAK[0] * S, RAIL + ROOSTER_BEAK[1] * S];

const sky =
  "M30 120C40 50 120 20 220 20C320 20 380 60 378 140C376 200 350 250 300 262L80 262C40 240 24 180 30 120Z";
const ground =
  "M10 258C100 252 200 256 290 252C340 250 370 253 392 252L392 282C300 290 100 290 10 284Z";
const rails = `M14 ${RAIL}L388 ${RAIL - 4}L388 ${RAIL + 8}L14 ${RAIL + 12}ZM14 ${RAIL + 36}L388 ${RAIL + 32}L388 ${RAIL + 44}L14 ${RAIL + 48}Z`;
const postXs = [36, 120, 284, 366];
const posts = postXs
  .map(
    (x) =>
      `M${x - 7} ${RAIL - 10}L${x + 7} ${RAIL - 11}L${x + 7} 262L${x - 7} 262Z`,
  )
  .join("");
const SUN = [338, 150];

export default compose({
  title: "The rooster crows on the fence",
  seed: 4417,
  washes: [
    { c: PAL.sky, o: 0.3, d: sky },
    {
      c: PAL.ochre,
      o: 0.32,
      d: "M250 160C270 110 340 90 376 120C380 190 360 240 320 262L230 262C226 220 234 190 250 160Z",
    },
    { c: PAL.ochre, o: 0.9, d: dot(SUN[0], SUN[1], 24) },
    { c: PAL.green, o: 0.55, d: ground },
    { c: PAL.ochre, o: 0.7, d: rails + posts },
    { c: PAL.terracotta, o: 0.45, d: rails + posts },
  ],
  lines: [rails, posts, dot(SUN[0], SUN[1], 24)],
  fine: [
    rays(SUN[0], SUN[1], 31, 46, 9, 5, -170),
    "M60 196l14 -1M150 194l16 0M320 192l14 0M70 232l12 0M300 228l16 0",
    hatch(20, 274, 380, 274, 10, 6, 160, 7),
    tufts(
      [
        [20, 258],
        [150, 258],
        [246, 256],
        [342, 254],
        [386, 254],
      ],
      9,
      8,
    ),
  ],
  once: `<path d="${sound(bx + 2, by - 2, -34, 12, 40, 36, 4)}"/><path d="${sound(bx + 2, by - 2, -34, 50, 66, 28)}"/>`,
  parts: [place(rooster(), RT)],
});
