import { PAL, hatch, transformPath } from "../lib.mjs";
import { compose, crab, oval, place } from "./characters.mjs";

// The Crab that Played with the Sea, 9: now he can hide. The little crab has crept into a big shell
// on the sand; his eyes and his small scissor claws peep out of its opening.
const SH = "translate(206 240) scale(1.55)";

// a big spiral shell lying on the sand, its point to the left, its round opening towards us
const shell =
  "M70 -20C74 -56 50 -86 10 -86C-30 -84 -70 -60 -110 -30C-116 -24 -112 -16 -104 -14C-60 -4 -10 2 30 0C56 -2 68 -8 70 -20Z";
const whorls =
  "M-30 -78C-40 -60 -40 -30 -30 -4M-70 -56C-76 -44 -76 -28 -70 -10M-96 -38C-98 -32 -98 -24 -96 -16";
const stripes =
  "M-20 -80C0 -60 20 -54 40 -60M-54 -66C-40 -50 -30 -46 -20 -48M-86 -46C-76 -36 -70 -34 -62 -36";
const lip = oval(36, -40, 30, 36);
const hole = oval(38, -40, 22, 28);

export default compose({
  title: "The little crab hides in a shell",
  seed: 909,
  washes: [
    {
      c: PAL.ochre,
      o: 0.45,
      d: "M18 236C120 232 280 234 384 236C390 252 388 270 380 284L24 286C16 270 14 252 18 236Z",
    },
    { c: PAL.ochre, o: 0.65, d: transformPath(shell, SH) },
    {
      c: PAL.rose,
      o: 0.7,
      d: transformPath(`${lip}${hole}`, SH),
      rule: "evenodd",
    },
    { c: PAL.ink, o: 0.62, d: transformPath(hole, SH) },
  ],
  lines: ["M18 236C120 232 280 234 384 236"],
  fine: [
    hatch(40, 266, 360, 270, 9, 6, 160, 9),
    // a pebble and a little starfish
    "M34 256c4 -6 16 -6 18 0c-2 4 -14 4 -18 0",
    "M350 254l4 -10l4 10l10 0l-8 6l3 10l-9 -6l-9 6l3 -10l-8 -6Z",
  ],
  parts: [
    place({ lines: [shell, lip], fine: [whorls, stripes] }, SH),
    place(
      crab({
        look: [2, 2],
        claws: ["out", "out"],
        scissors: true,
        rise: true,
        body: false,
        small: true,
      }),
      `${SH} translate(38 -16) scale(0.46)`,
    ),
  ],
  after: [
    {
      c: PAL.rose,
      o: 0.75,
      d: "M350 254l4 -10l4 10l10 0l-8 6l3 10l-9 -6l-9 6l3 -10l-8 -6Z",
    },
  ],
});
