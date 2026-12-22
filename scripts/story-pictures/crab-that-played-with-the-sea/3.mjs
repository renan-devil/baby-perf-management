import { PAL, hatch, transformPath, tufts } from "../lib.mjs";
import { compose, dot, limb, oval, place } from "./characters.mjs";

// The Crab that Played with the Sea, 3: each animal plays as the Eldest Magician told it. The Beaver
// builds a dam of sticks across the water (that makes the lakes), the Cow munches the grass in her
// meadow (the green meadows), and the Turtle scratches in the sand with her flippers (the beaches).
// the Cow stands in her meadow at the back; the Beaver and the Turtle play in front
const GROUND = 270;
const BV = `translate(142 ${GROUND}) scale(1.5)`;
const CW = "translate(192 176) scale(1.22)";
const TT = `translate(306 ${GROUND - 2}) scale(1.0)`;
const T = (d, t) => transformPath(d, t);

// All-the-Beaver-there-was, sitting up, facing left, a stick in his paws, his flat tail behind him.
const bvBody =
  "M-14 0C-22 -10 -22 -34 -10 -46C-2 -52 10 -50 14 -40C20 -26 18 -8 12 0Z";
const bvHead =
  "M-4 -64C6 -66 12 -58 10 -50C8 -42 0 -40 -8 -42C-16 -42 -22 -46 -22 -52C-22 -58 -14 -62 -4 -64Z";
const bvTail = "M12 -4C24 -4 38 0 46 6C42 14 26 12 12 6Z";
const bvArm = limb([
  [-6, -36, 7],
  [-16, -30, 6],
  [-22, -32, 5],
]);
const beaver = {
  lines: [bvBody, bvHead, bvTail, bvArm, "M-50 -14L-4 -34", dot(4, -62, 3.2)],
  fine: [
    "M-21 -45l0 6l6 0l0 -6M-18 -45l0 6",
    "M18 2l20 4M16 6l24 0M24 -2l4 12M32 0l4 10",
    "M-12 0q4 -4 8 0",
  ],
  washes: [
    {
      c: PAL.terracotta,
      o: 0.7,
      d: `${bvBody}${bvHead}${bvArm}Z${dot(4, -62, 3.2)}`,
    },
    { c: PAL.ink, o: 0.2, d: `${bvBody}${bvHead}${bvArm}Z` },
    { c: PAL.terracotta, o: 0.6, d: bvTail },
    { c: PAL.ink, o: 0.45, d: bvTail },
  ],
  whites: ["M-21 -45l0 6l6 0l0 -6Z"],
  fills: [dot(-10, -55, 1.9), dot(-21, -51, 2.2)],
};

// All-the-Cow-there-was, facing right, her head down munching the grass.
const cwBody =
  "M-50 -72C-56 -52 -52 -36 -44 -30L40 -30C50 -40 52 -60 44 -72C28 -80 -32 -80 -50 -72Z";
const cwLegs = [
  "M-42 -32L-42 0M-34 -30L-34 0",
  "M-20 -30L-20 -2M-12 -30L-12 -2",
  "M22 -30L22 -2M30 -30L30 -2",
  "M34 -32L36 0M42 -34L44 0",
];
const cwHead = T(oval(0, 0, 11, 21), "translate(58 -34) rotate(-28)");
const cwMuzzle = oval(66, -14, 11, 8);
const cwHorn = "M50 -54c-4 -6 -2 -12 4 -14M58 -54c4 -6 10 -6 12 -2";
const cwEar = "M46 -46C38 -50 34 -46 36 -42C40 -40 44 -42 46 -44";
const cwPatches =
  "M-30 -72C-20 -66 -18 -52 -28 -46C-38 -44 -42 -56 -40 -66ZM10 -64C20 -60 22 -48 12 -42C2 -40 -2 -54 10 -64Z";
const cow = {
  lines: [
    cwBody,
    ...cwLegs,
    cwHead,
    cwMuzzle,
    cwHorn,
    cwEar,
    "M-50 -66C-60 -60 -62 -48 -60 -36M-60 -36l-3 6M-60 -36l2 6",
  ],
  fine: [
    "M62 -14l0 2M70 -14l0 2",
    "M-44 0l-3 0M-36 0l-3 0M24 -2l-3 0M38 0l-3 0",
  ],
  washes: [
    { c: PAL.ink, o: 0.55, d: cwPatches },
    { c: PAL.grey, o: 0.35, d: `${cwBody}${cwHead}` },
    { c: PAL.rose, o: 0.85, d: cwMuzzle },
    {
      c: PAL.ochre,
      o: 0.7,
      d: "M50 -54c-4 -6 -2 -12 4 -14l1 3c-4 2 -5 6 -2 10ZM58 -54c4 -6 10 -6 12 -2l-3 1c-2 -2 -6 -2 -7 2Z",
    },
  ],
  fills: [dot(52, -36, 1.9)],
  glints: [dot(52.6, -36.6, 0.6)],
};

// All-the-Turtle-there-was, facing right, scratching the sand with her flippers.
const ttShell = "M-40 -4C-38 -34 -18 -46 2 -46C24 -46 40 -32 42 -4Z";
const ttRim = "M-44 -3C-20 4 20 4 46 -3";
const ttPlates =
  "M-12 -36L10 -36L18 -22L8 -8L-10 -8L-18 -22ZM-12 -36L-18 -44M10 -36L16 -44M18 -22L38 -22M-18 -22L-38 -22";
const ttHead =
  "M42 -16C46 -30 66 -32 72 -22C76 -14 68 -6 58 -6C50 -6 44 -10 42 -16Z";
const ttFront = "M28 -2C40 2 50 10 56 20C46 22 32 14 24 4Z";
const ttBack = "M-32 -2C-44 0 -56 -4 -64 -12C-60 -2 -46 6 -30 4Z";
const turtle = {
  lines: [ttShell, ttHead, ttFront, ttBack],
  fine: [
    ttRim,
    ttPlates,
    "M54 -14q6 4 12 -2",
    "M-70 -24c0 -3 3 -3 3 0M-80 -12c0 -3 3 -3 3 0M-68 -38c0 -3 3 -3 3 0M-84 -28c0 -3 3 -3 3 0M-58 -18l-8 -6M-62 -6l-8 -2",
  ],
  washes: [
    { c: PAL.green, o: 0.75, d: ttShell },
    {
      c: PAL.ochre,
      o: 0.55,
      d: `${ttPlates.split("M-12 -36L-18")[0]}${ttHead}${ttFront}${ttBack}`,
    },
  ],
  fills: [dot(60, -22, 2.3)],
  glints: [dot(60.7, -22.8, 0.7)],
};

// the scene: the meadow behind, a pond held back by the dam on the left, the sand on the right
const ground = `M14 ${GROUND}C100 ${GROUND - 2} 200 ${GROUND + 1} 386 ${GROUND - 1}`;
const meadow = "M88 196C120 168 170 160 210 162C260 164 300 172 330 196";
const pond =
  "M16 232C26 230 40 230 52 232L56 284C42 288 28 288 18 284C14 266 14 248 16 232Z";
const dam = "M40 270C44 240 62 226 84 228C98 232 106 250 108 270Z";
const sticks =
  "M44 262L106 256M46 250L104 244M52 240L100 238M62 232L92 230M58 270L64 236M84 270L80 232M96 268L98 244";

export default compose({
  title: "The Beaver, the Cow and the Turtle play",
  seed: 323,
  washes: [
    {
      c: PAL.green,
      o: 0.45,
      d: `${meadow}C340 210 300 230 240 236C180 240 110 230 88 196Z`,
    },
    { c: PAL.sky, o: 0.65, d: pond },
    {
      c: PAL.green,
      o: 0.35,
      d: `M52 ${GROUND - 2}C110 ${GROUND - 3} 180 ${GROUND - 2} 226 ${GROUND - 1}C228 276 226 282 222 288L56 288C56 280 54 274 52 ${GROUND - 2}Z`,
    },
    {
      c: PAL.ochre,
      o: 0.5,
      d: `M226 ${GROUND - 1}L386 ${GROUND - 1}C390 276 388 282 382 288L222 288C226 282 228 276 226 ${GROUND - 1}Z`,
    },
    { c: PAL.ochre, o: 0.75, d: dam },
  ],
  lines: [ground, meadow, dam, "M16 232C26 230 40 230 52 232"],
  fine: [
    sticks,
    "M20 244q8 -4 16 0M24 262q8 -4 16 0",
    tufts(
      [
        [110, 192],
        [150, 172],
        [290, 178],
        [318, 192],
        [240, 168],
      ],
      9,
      6,
    ),
    tufts(
      [
        [200, GROUND],
        [236, GROUND],
      ],
      8,
      7,
    ),
    // munch-munch
    "M300 164q4 -4 8 0M304 154q5 -5 10 0",
    hatch(250, 282, 380, 284, 6, 5, 160, 3),
  ],
  parts: [place(beaver, BV), place(cow, CW), place(turtle, TT)],
});
