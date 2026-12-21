import { PAL, hatch } from "../lib.mjs";
import { compose, feather, hen, place } from "./characters.mjs";

// It's Quite True!, 1 (cover): at dusk, in the henhouse, the neat little white hen sits on her perch,
// eyes shut and smiling after tidying her feathers, while one small white feather floats down to the
// straw (a dotted drift line from under her wing). Through the little window, a dusky sky and the moon.
const PERCH = 172; // top of the perch
const HT = `translate(206 ${PERCH + 1 + 13 * 1.55}) scale(1.55)`;

const wall =
  "M44 44C120 30 270 28 356 40C376 100 372 200 366 258C270 270 130 266 36 262C26 190 30 100 44 44Z";
const window = "M52 58L128 56L130 124L54 126Z";
const windowBars = "M91 57L92 125M53 91L129 90";
const moon =
  "M108 66C98 70 96 84 106 88C100 90 92 84 93 76C94 68 101 64 108 66Z";
const perch = `M18 ${PERCH}C120 ${PERCH - 2} 280 ${PERCH + 1} 382 ${PERCH - 1}L382 ${PERCH + 10}C280 ${PERCH + 12} 120 ${PERCH + 9} 18 ${PERCH + 11}Z`;
const posts = `M40 ${PERCH + 11}L42 264M54 ${PERCH + 10}L55 264M346 ${PERCH + 10}L345 264M360 ${PERCH + 10}L359 264`;
const floor = "M30 258C130 254 270 258 370 255";
// the feather's drift: from under her wing, swaying down towards the straw
const drift = "M180 188C166 192 178 200 166 206C158 210 162 214 156 216";

export default compose({
  title: "The little white hen on her perch at dusk",
  seed: 707,
  washes: [
    { c: PAL.ochre, o: 0.32, d: wall },
    { c: PAL.slate, o: 0.36, d: wall },
    { c: PAL.slate, o: 0.6, d: window },
    { c: PAL.rose, o: 0.7, d: "M54 100L130 98L130 124L54 126Z" },
    { c: PAL.ochre, o: 0.5, d: "M54 112L130 110L130 124L54 126Z" },
    { c: PAL.terracotta, o: 0.7, d: perch },
    {
      c: PAL.terracotta,
      o: 0.6,
      d: `M40 ${PERCH + 10}L56 ${PERCH + 10}L56 264L40 264ZM344 ${PERCH + 10}L360 ${PERCH + 10}L360 264L344 264Z`,
    },
    {
      c: PAL.ochre,
      o: 0.75,
      d: "M34 250C120 244 280 248 368 246L370 266C270 270 130 268 30 268Z",
    },
  ],
  whites: `${moon}`,
  lines: [window, perch, posts, floor],
  fine: [
    windowBars,
    moon,
    // planks of the henhouse wall, left clear of the hen
    "M138 40L138 92M190 40L190 60M230 40L230 60M270 42L270 96M310 40L311 160M340 40L341 160M150 200L150 248M270 196L270 246M310 190L311 246M100 140L100 162M100 196L101 246M70 140L70 160M70 196L71 246",
    hatch(40, 258, 360, 258, 22, 8, -150, 4),
    hatch(60, 252, 340, 250, 14, 6, -30, 9),
  ],
  once: `<path d="${drift}" stroke-dasharray="2 5"/><path d="M76 76l0 6M73 79l6 0"/>`,
  parts: [
    place(hen({ mood: "sleepy", legs: "perch" }), HT),
    place(feather(), "translate(146 226) rotate(-18) scale(1.7)"),
  ],
});
