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

// The Crab that Played with the Sea, cover: at night, under the Moon, Pau Amma, the enormous crab,
// rises out of the sea, and the Man and his Little Girl-Daughter watch him from their little canoe.
const M = [76, 62, 30];
const P = "translate(258 176) scale(1.14)"; // Pau Amma; the sea hides him below his y = 12
const C = "translate(96 242) scale(0.52)";
const swell = waves(170, 350, 190, 30, 6);

export default compose({
  title: "The Crab that Played with the Sea",
  seed: 1102,
  washes: night({ horizon: 186, holes: dot(M[0], M[1], M[2]) }),
  lines: [
    "M24 186C60 185 120 187 172 186M346 186C360 185 372 186 380 185",
    swell,
  ],
  fine: [
    // water pouring off him, and splashes
    "M190 178q-6 -10 -2 -20M184 186q-10 -4 -14 -12M328 178q6 -10 2 -20M334 186q10 -4 14 -12",
    "M150 206q10 -5 20 0M300 216q12 -6 24 0M210 230q12 -6 24 0M330 250q10 -5 20 0M40 214q10 -5 20 0M230 262q10 -5 20 0",
    "M62 252q12 -5 22 0M118 254q10 -4 20 0",
  ],
  glints: stars([
    [140, 40],
    [200, 64],
    [330, 36],
    [360, 96],
    [120, 90, 2.4],
    [40, 120, 2.4],
  ]),
  parts: [
    place(moon(M[2]), `translate(${M[0]} ${M[1]})`),
    place(
      crab({
        mood: "cheeky",
        look: [-3, 1],
        claws: ["up", "high"],
        rise: true,
      }),
      P,
    ),
    place(canoe(), C),
    place(crew({ magician: false, manArms: "point" }), C),
  ],
});
