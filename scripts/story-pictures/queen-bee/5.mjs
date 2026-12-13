import { PAL, zed } from "../lib.mjs";
import { bee, compose, flight, place, sleeperHead } from "./characters.mjs";

// The Queen Bee, 5: the three sleeping princesses, who look exactly alike, lie side by side in one
// big bed; the Queen of the Bees has flown in through the window, tasted the lips of each and
// landed on the lips of the youngest (the one who ate honey).
const headboard =
  "M44 170L44 92C44 60 120 44 200 44C280 44 356 60 356 92L356 170";
const pillows = [100, 200, 300].map(
  (x) =>
    `M${x - 42} 138C${x - 46} 122 ${x - 38} 112 ${x - 26} 114C${x - 10} 116 ${x + 10} 116 ${x + 26} 114C${x + 38} 112 ${x + 46} 122 ${x + 42} 138C${x + 44} 152 ${x + 38} 160 ${x + 26} 158C${x + 10} 156 ${x - 10} 156 ${x - 26} 158C${x - 38} 160 ${x - 44} 152 ${x - 42} 138Z`,
);
const blanket =
  "M30 170C80 160 130 166 200 162C270 166 320 160 370 170L376 262C300 270 100 270 24 262Z";
const fold = "M32 182C90 174 140 180 200 176C260 180 310 174 368 182";
const legs = "M38 262L38 286M362 262L362 286";
const window = "M352 18L392 18L392 64L352 64Z";
// the dotted flight: in through the window, dipping to the first two mouths, landing on the third
const path = flight([
  [352, 44],
  [100, 98],
  [200, 98],
  [334, 158],
]);

export default compose({
  title: "Which one ate the honey?",
  seed: 59,
  washes: [
    {
      c: PAL.terracotta,
      o: 0.55,
      d: `${headboard}Z${pillows.join("")}`,
      rule: "evenodd",
    },
    {
      c: PAL.ochre,
      o: 0.4,
      d: `${headboard}Z${pillows.join("")}`,
      rule: "evenodd",
    },
    { c: PAL.sky, o: 0.15, d: pillows.join("") },
    { c: PAL.sky, o: 0.55, d: window },
    { c: PAL.rose, o: 0.75, d: blanket },
    {
      c: PAL.red,
      o: 0.2,
      d: `${fold}L368 190C310 182 260 188 200 184C140 188 90 182 32 190Z`,
    },
  ],
  lines: [headboard, ...pillows, blanket, legs, window],
  fine: [
    fold,
    "M372 18L372 64M352 41L392 41",
    "M110 200q4 30 0 56M200 196q2 30 0 60M290 200q-4 30 0 56",
    zed(52, 96, 8),
    zed(64, 84, 6),
  ],
  once: `<path d="${path}" stroke-dasharray="2 6"/>`,
  parts: [
    place(sleeperHead(), "translate(100 142) scale(1.35)"),
    place(sleeperHead(), "translate(200 142) scale(1.35)"),
    place(sleeperHead(), "translate(300 142) scale(1.35)"),
    place(bee(), "translate(320 154) rotate(12) scale(-1.5 1.5)"),
  ],
});
