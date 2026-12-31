import { PAL, hatch, tufts } from "../lib.mjs";
import {
  H_RUMP,
  TIE,
  at,
  compose,
  farmer,
  horse,
  lion,
  pitchfork,
  place,
  tiedPaws,
} from "./characters.mjs";

// The Fox and the Horse, 5: clippety-clop! The old Horse trots proudly into the farmyard, head
// high, pulling the big Lion behind him by his tied-up front paws ("Stop! Stop! ROAR!"). The farmer,
// just coming out of the barn, flings up his arms in surprise and drops his pitchfork: clang!
const GROUND = 250;
const HS = 0.8;
const HX = 214;
const HORSE = `translate(${HX} ${GROUND}) scale(${HS})`;
const toHorse = ([x, y]) => [(x - HX) / HS, (y - GROUND) / HS];
// the Lion slides along on his tummy, tipped back a little as he is dragged
const LION = `translate(96 ${GROUND - 2}) rotate(-6) scale(0.92)`;
const [tx, ty] = at(TIE[0], TIE[1], LION);
const [rx, ry] = at(H_RUMP[0], H_RUMP[1], HORSE);
// the long tail, pulled tight from his rump down to the knot round the Lion's paws
const tail = [
  [rx, ry, 12],
  [rx - 12, ry + 14, 12],
  [(rx + tx) / 2, (ry + ty) / 2 + 6, 10],
  [tx + 8, ty, 9],
  [tx - 1, ty, 8],
].map(([x, y, w]) => [...toHorse([x, y]), w / HS]);
const FARMER = `translate(362 ${GROUND + 6}) scale(0.78)`;

const yard = `M0 ${GROUND - 50}C100 ${GROUND - 56} 260 ${GROUND - 48} 400 ${GROUND - 54}L400 300L0 300Z`;
// the farm: a little barn far off behind the fence
const barn = "M-6 196L-6 150L22 128L50 150L50 196Z";
const door = "M12 196L12 168L32 168L32 196Z";

export default compose({
  title: "The old Horse pulls the Lion home to the farm",
  seed: 5205,
  washes: [
    { c: PAL.ochre, o: 0.4, d: yard },
    { c: PAL.terracotta, o: 0.55, d: barn },
    { c: PAL.ink, o: 0.45, d: door },
  ],
  lines: [barn, door, "M-6 196L56 196"],
  fine: [
    "M4 150l10 -8M34 140l10 8",
    tufts(
      [
        [30, 280],
        [180, 290],
        [300, 284],
      ],
      9,
      6,
    ),
    hatch(20, 270, 380, 276, 10, 6, 160, 7),
    // dust and speed lines as he slides along behind
    "M4 230q10 -8 20 0M0 244q12 -8 24 0M10 258q8 -6 16 0",
    // clippety-clop: hoof beats under the Horse
    "M246 262l6 6M256 262l-2 7M150 262l6 6M160 262l-2 7",
    // "Stop! Stop!": the Lion's angry roar marks
    "M118 150l10 -10M126 164l14 -4M100 142l2 -14",
    // clang! the pitchfork hits the ground
    "M300 254l-8 -8M310 248l-2 -12M322 252l8 -10",
  ],
  parts: [
    place(lion({ pose: "lie", mood: "cross" }), LION),
    place(tiedPaws(), LION),
    place(horse({ legs: "trot", neck: "up", mood: "proud", tail }), HORSE),
    place(pitchfork(), `translate(318 ${GROUND + 4}) rotate(-76) scale(0.7)`),
    place(farmer(), FARMER),
  ],
});
