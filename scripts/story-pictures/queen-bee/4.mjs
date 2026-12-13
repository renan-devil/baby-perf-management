import { PAL } from "../lib.mjs";
import {
  B_ARMS,
  ant,
  compose,
  merge,
  pearl,
  place,
  prince,
} from "./characters.mjs";

// The Queen Bee, 4: in the green moss of the forest, a long line of ants carries the white pearls to
// the little prince and piles them up beside him; the King of the Ants, with his crown, leads them.
// The prince throws up his arms with delight.
const mossEdge =
  "M0 212C20 202 40 208 60 202C80 196 100 206 120 202C150 196 180 206 210 200C240 194 270 196 300 184C330 172 360 168 400 158";
const moss = `${mossEdge}L400 300L0 300Z`;
const curls =
  "M30 236q4 -6 8 0M70 276q4 -6 8 0M150 284q4 -6 8 0M260 284q4 -6 8 0M340 262q4 -6 8 0M372 290q4 -6 8 0M24 286q4 -6 8 0M206 292q4 -6 8 0M300 214q4 -6 8 0M380 222q4 -6 8 0";

// the heap of pearls: rows from the bottom
const heap = [];
const rows = [6, 5, 4, 3, 2, 1];
rows.forEach((n, j) => {
  for (let i = 0; i < n; i++)
    heap.push(
      place(
        pearl(6.4),
        `translate(${230 + (i - (n - 1) / 2) * 12.8} ${250 - j * 11})`,
      ),
    );
});

// the marching line of ants, facing left, each with a pearl on its back
const line = [
  [298, 252, -12],
  [336, 232, -28],
  [370, 208, -34],
];

export default compose({
  title: "The thousand pearls",
  seed: 53,
  washes: [{ c: PAL.green, o: 0.6, d: moss }],
  lines: [mossEdge],
  fine: [curls],
  parts: [
    place(
      prince({
        who: "youngest",
        mood: "smile",
        legs: "sit",
        arms: B_ARMS.cheer,
      }),
      "translate(104 248) scale(1.75)",
    ),
    merge(...heap),
    ...line.map(([x, y, r]) =>
      place(
        ant({ pearl: true }),
        `translate(${x} ${y}) rotate(${r}) scale(-2.1 2.1)`,
      ),
    ),
    place(ant({ pearl: true }), "translate(270 222) rotate(-60) scale(-2 2)"),
    place(ant({ crown: true }), "translate(178 262) scale(2.3)"),
    place(ant(), "translate(330 278) scale(-2 2)"),
    place(pearl(6.4), "translate(352 274)"),
  ],
});
