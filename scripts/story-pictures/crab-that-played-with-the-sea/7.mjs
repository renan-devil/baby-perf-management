import {
  canoe,
  compose,
  crab,
  crew,
  dot,
  moon,
  night,
  place,
  stars,
  waves,
} from "./characters.mjs";

// The Crab that Played with the Sea, 7: SPLOSH! Up comes Pau Amma out of the Heart of the Sea,
// laughing and waving his enormous claws, and the Eldest Magician stands up tall in the rocking canoe.
const M = [148, 50, 20];
const P = "translate(272 168) scale(1.02)";
const C = "translate(104 236) rotate(-7) scale(0.68)";
const swell = waves(196, 356, 182, 32, 7);

export default compose({
  title: "Pau Amma rises out of the Heart of the Sea",
  seed: 707,
  washes: night({ horizon: 178, holes: dot(M[0], M[1], M[2]) }),
  lines: [
    "M22 178C40 177 46 178 52 178M360 178C370 177 376 178 382 177",
    swell,
  ],
  fine: [
    // SPLOSH: drops flying off him
    "M206 160q-8 -14 -2 -28M196 170q-14 -4 -20 -18M344 160q8 -14 2 -28M352 170q14 -4 20 -18",
    "M186 128c0 -3 3 -3 3 0M366 126c0 -3 3 -3 3 0M178 146c0 -3 3 -3 3 0",
    // big waves rocking the canoe
    "M24 262q16 -10 32 0q16 10 32 0M160 268q16 -10 32 0q16 10 32 0M250 230q14 -8 28 0M300 258q14 -8 28 0",
  ],
  glints: stars([
    [60, 40],
    [100, 84],
    [210, 34],
    [366, 40],
    [40, 110, 2.4],
  ]),
  parts: [
    place(moon(M[2], false), `translate(${M[0]} ${M[1]})`),
    place(
      crab({
        mood: "laugh",
        look: [-3, 0],
        claws: ["high", "high"],
        rise: true,
      }),
      P,
    ),
    place(canoe(), C),
    place(crew({ magician: "stand" }), C),
  ],
});
