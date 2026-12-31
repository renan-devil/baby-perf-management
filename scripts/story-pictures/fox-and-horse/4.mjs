import { PAL, tufts } from "../lib.mjs";
import {
  H_LIE_TAIL,
  at,
  compose,
  fox,
  foxPaw,
  horseLying,
  lion,
  place,
  tree,
} from "./characters.mjs";

// The Fox and the Horse, 4: "Let me tie his tail to your legs." The Lion lies down beside the Horse
// (who is still pretending, eyes tight shut), and dozes, eyes half closed, dreaming of his dinner.
// Quick as a wink, the busy little Fox winds the Horse's long tail round and round the Lion's front
// legs and pulls the knot tight: tug, tug, tug!
const GROUND = 198;
const HS = 0.7;
const HX = 288;
// the Horse lies to the right, his head to the right and his long tail stretched out to the left
const HORSE = `translate(${HX} ${GROUND}) scale(${HS})`;
const toHorse = ([x, y]) => [(x - HX) / HS, (y - GROUND) / HS];
const LION = `translate(158 ${GROUND}) scale(1.12)`;
// the Lion's two front paws (in lion units 165, 212 across, 244 high), now on the page
const lionPaw = (x, y) => at((x - 197) * 0.55, (y - 255) * 0.55, LION);
const [p1x, p1y] = lionPaw(165, 240);
const [p2x] = lionPaw(212, 240);
const [lx, rx] = [Math.min(p1x, p2x) - 14, Math.max(p1x, p2x) + 14];
const y0 = p1y;
// the tail: from the Horse's rump, along the grass, to the Lion's paws
const [rumpX, rumpY] = at(H_LIE_TAIL[0], H_LIE_TAIL[1], HORSE);
const tailPts = [
  [rumpX, rumpY, 12],
  [rumpX - 16, rumpY + 6, 15],
  [rumpX - 30, rumpY + 18, 14],
  [rx + 10, y0 + 2, 10],
  [rx + 1, y0 - 2, 8],
].map(([x, y, w]) => [...toHorse([x, y]), w / HS]);
// round and round: three turns of tail wound slantwise over both paws, and the knot with its two
// loose ends
const band = (ya, yb) =>
  `M${lx} ${ya}C${lx + 18} ${ya + (yb - ya) * 0.2} ${rx - 18} ${yb - (yb - ya) * 0.2} ${rx} ${yb}L${rx} ${yb + 6}C${rx - 18} ${yb + 6 - (yb - ya) * 0.2} ${lx + 18} ${ya + 6 + (yb - ya) * 0.2} ${lx} ${ya + 6}Z`;
const bands = band(y0 - 12, y0 + 2) + band(y0 + 1, y0 - 13);
const kx = lx - 4;
const knot = `M${kx - 6} ${y0}C${kx - 6} ${y0 - 7} ${kx + 6} ${y0 - 7} ${kx + 6} ${y0}C${kx + 6} ${y0 + 7} ${kx - 6} ${y0 + 7} ${kx - 6} ${y0}Z`;
// the two loose ends: one flicks up, the other runs down to the Fox's paw
const FOX = `translate(${kx - 52} ${GROUND + 86}) scale(0.66)`;
const [fpx, fpy] = at(...foxPaw("pull"), FOX);
const ends = `M${kx - 4} ${y0 - 3}C${kx - 12} ${y0 - 10} ${kx - 18} ${y0 - 12} ${kx - 26} ${y0 - 10}L${kx - 25} ${y0 - 6}C${kx - 18} ${y0 - 8} ${kx - 12} ${y0 - 6} ${kx - 5} ${y0 + 1}ZM${kx - 3} ${y0 + 4}C${kx - 6} ${y0 + 14} ${fpx + 8} ${fpy - 8} ${fpx + 2} ${fpy - 3}L${fpx - 1} ${fpy + 2}C${fpx + 4} ${fpy - 4} ${kx - 10} ${y0 + 14} ${kx - 7} ${y0 + 5}Z`;
const tug = `M${fpx + 4} ${fpy + 8}l5 6l3 -5l5 6M${fpx + 10} ${fpy - 2}l7 2l-2 -6l7 2`;

const grass = `M0 ${GROUND - 44}C60 ${GROUND - 60} 140 ${GROUND - 50} 220 ${GROUND - 56}C300 ${GROUND - 62} 360 ${GROUND - 54} 400 ${GROUND - 58}L400 300L0 300Z`;

export default compose({
  title: "The Fox ties the Lion’s legs with the Horse’s tail",
  seed: 5204,
  washes: [{ c: PAL.green, o: 0.3, d: grass }],
  after: [
    { c: PAL.terracotta, o: 0.95, d: bands + knot + ends },
    { c: PAL.ink, o: 0.45, d: bands + knot + ends },
  ],
  lines: [bands, knot, ends],
  fine: [
    tufts(
      [
        [20, 200],
        [170, 290],
        [250, 282],
        [380, 270],
        [240, 150],
        [330, 252],
        [110, 168],
      ],
      10,
      8,
    ),
    tug,
    // whoosh: he is busy, winding round and round
    `M${lx - 4} ${y0 - 18}q${(rx - lx) / 2 + 4} -12 ${rx - lx + 8} 0`,
  ],
  parts: [
    place(tree({ h: 110, r: 40 }), `translate(356 ${GROUND - 54})`),
    place(horseLying({ tail: tailPts }), HORSE),
    place(lion({ pose: "lie", mood: "doze" }), LION),
    place(fox({ mood: "sly", paw: "pull", nod: -6 }), FOX),
  ],
});
