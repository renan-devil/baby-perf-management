import { PAL, hatch, transformPath, tufts } from "../lib.mjs";
import { compose, dot, limb, magician, oval, place } from "./characters.mjs";

// The Crab that Played with the Sea, 2: "Play at being an Elephant," says the Eldest Magician,
// pointing at the ground, and All-the-Elephant-there-was pushes the earth up with his tusks, heave-ho,
// into a mountain.
const MG = "translate(58 252) scale(1.1)";
const EL = "translate(312 252) scale(0.84)";

// All-the-Elephant-there-was, facing left, feet at y = 0: head down, tusks in the earth.
const elBody =
  "M-30 -40C-40 -70 -20 -104 20 -106C56 -108 80 -88 78 -60C77 -44 72 -32 64 -26L-24 -26C-28 -30 -30 -34 -30 -40Z";
const elLegs = [
  "M-22 -30L-23 0L-5 0L-5 -28",
  "M-4 -28L-2 -2L12 -2L12 -26",
  "M42 -28L42 -2L56 -2L57 -28",
  "M58 -32L60 0L76 0L74 -40",
];
const elLegWash =
  "M-22 -30L-23 0L-5 0L-5 -28ZM-4 -28L-2 -2L12 -2L12 -26ZM42 -28L42 -2L56 -2L57 -28ZM58 -32L60 0L76 0L74 -40Z";
const elHead = oval(-54, -72, 27, 29);
const elEar = "M-40 -94C-14 -102 -4 -78 -8 -58C-12 -42 -28 -40 -38 -48";
const elTrunk = limb([
  [-74, -58, 15],
  [-86, -36, 12],
  [-86, -14, 10],
  [-80, -2, 9],
]);
const elTusk = "M-72 -52C-86 -48 -100 -52 -112 -64C-102 -52 -86 -44 -70 -44Z";
const elFace =
  "M-70 -88q6 -4 12 0M-78 -46q4 4 8 2M-30 -2q2 -4 5 0M-14 -2q2 -4 5 0M64 -2q2 -4 5 0";
const elTail = "M78 -70c8 4 10 12 8 22M86 -48l-3 6M86 -48l2 6";

// the new mountain, pushed up between them
const mound =
  "M132 252C144 206 160 140 182 118C200 126 212 170 222 206C226 224 230 240 232 252Z";
const rocks =
  "M162 200c4 -4 10 -2 10 2M190 170c4 -4 10 -2 10 2M150 236c4 -4 10 -2 10 2M204 230c4 -4 10 -2 10 2";
// heave-ho: the earth going up
const up =
  "M182 104l0 -26M172 88l10 -10l10 10M150 136l-6 -18M140 126l4 -10l10 4M216 136l6 -18M214 122l8 -6l6 10";

export default compose({
  title: "All-the-Elephant-there-was pushes up a mountain",
  seed: 212,
  washes: [
    {
      c: PAL.green,
      o: 0.38,
      d: "M14 250C120 248 260 252 388 249C392 262 388 276 380 284L22 286C14 274 12 262 14 250Z",
    },
    { c: PAL.ochre, o: 0.6, d: mound },
    {
      c: PAL.terracotta,
      o: 0.35,
      d: "M182 118C200 126 212 170 222 206C226 224 230 240 232 252L196 252C202 210 196 160 182 118Z",
    },
    {
      c: PAL.grey,
      o: 0.95,
      d: transformPath(
        `${elBody}${elLegWash}${elHead}${elEar}Z${elTrunk}Z`,
        EL,
      ),
    },
    {
      c: PAL.slate,
      o: 0.25,
      d: transformPath(
        `${elEar}Z${elLegWash.split("Z")[1]}Z${elLegWash.split("Z")[2]}Z`,
        EL,
      ),
    },
    { c: PAL.rose, o: 0.6, d: transformPath(dot(-44, -62, 4.5), EL) },
  ],
  lines: ["M14 251C120 249 260 253 388 250", mound],
  fine: [
    rocks,
    up,
    hatch(40, 272, 360, 274, 10, 6, 160, 5),
    tufts(
      [
        [30, 250],
        [270, 251],
        [380, 250],
      ],
      8,
      4,
    ),
  ],
  parts: [
    place(magician({ arms: "point" }), MG),
    place(
      {
        lines: [elBody, ...elLegs, elHead, elEar, elTrunk, elTusk, elTail],
        fine: [elFace],
        whites: [elTusk],
        fills: [dot(-60, -78, 2.6)],
        glints: [dot(-59.2, -78.8, 0.8)],
      },
      EL,
    ),
  ],
});
