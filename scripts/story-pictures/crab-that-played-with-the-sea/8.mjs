import { PAL, transformPath } from "../lib.mjs";
import { compose, crab, dot, girl, limb, moon, place } from "./characters.mjs";

// The Crab that Played with the Sea, 8: shrunk by the Magic, Pau Amma is now no bigger than a hand.
// The Little Girl-Daughter holds him gently on her palm and gives him her tiny pair of scissors.
const GL = "translate(118 300) scale(2.5)";
const T = (d, t) => transformPath(d, t);

// her two arms, in the picture's coordinates: one holds the crab on her open palm, the other offers
// the scissors
const armPalm = limb([
  [138, 168, 16],
  [184, 204, 14],
  [228, 206, 13],
]);
const palm =
  "M226 198C236 196 270 194 290 198C296 200 296 206 290 210C272 220 244 220 228 214C220 210 220 202 226 198Z";
const fingers = "M270 197c6 -6 14 -6 20 1M276 204l12 -1M274 210l12 -2";
const armOffer = limb([
  [100, 168, 16],
  [118, 236, 14],
  [196, 246, 13],
]);
const fist =
  "M194 236C202 230 214 232 216 240C218 248 210 254 200 254C192 254 188 244 194 236Z";
// her little scissors, pivot at (0, 0), blades pointing along +x
const SC = "translate(214 234) rotate(-36) scale(1.7)";
const blades = "M0 0L30 -5C30 -2 26 0 0 3ZM0 0L30 5C30 2 26 0 0 -3Z";
const rings = `${dot(-11, -5, 5)}${dot(-11, 6, 5)}`;

export default compose({
  title: "The Little Girl-Daughter gives Pau Amma her scissors",
  seed: 818,
  washes: [
    // the canoe's rim (the calm sea far behind is just a line and a few ripples)
    {
      c: PAL.ochre,
      o: 0.7,
      d: "M20 268C120 262 280 262 384 268C388 276 386 284 380 288L24 288C18 280 16 274 20 268Z",
    },
    {
      c: PAL.red,
      o: 0.75,
      d: "M83 208C70 240 66 266 66 288L172 288C170 266 164 240 153 208Z",
    },
    { c: PAL.rose, o: 0.5, d: `${armPalm}Z${palm}${armOffer}Z${fist}` },
    { c: PAL.grey, o: 0.8, d: T(blades, SC) },
    { c: PAL.red, o: 0.8, d: T(rings, SC) },
  ],
  lines: [
    "M196 118C260 116 330 118 384 118",
    "M20 268C120 262 280 262 384 268",
    "M83 208C70 240 66 266 66 268M153 208C164 240 168 262 170 268",
    armPalm,
    palm,
    armOffer,
    fist,
    T(blades, SC),
    T(rings, SC),
  ],
  fine: [
    fingers,
    "M200 238l10 2M200 246l10 1",
    "M340 180q10 -5 20 0M330 240q10 -5 20 0M200 170q10 -5 20 0",
    T(dot(0, 0, 1.6), SC),
    "M302 160q-4 6 0 8q4 -2 0 -8",
  ],
  parts: [
    place(moon(16, false), "translate(346 58)"),
    place(girl({ arms: "none", upper: true }), GL),
    place(
      crab({ mood: "scared", look: [-3, 3], claws: ["up", "up"], small: true }),
      "translate(260 172) scale(0.42)",
    ),
  ],
});
