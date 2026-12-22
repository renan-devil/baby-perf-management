import {
  canoe,
  compose,
  crew,
  dot,
  moon,
  night,
  place,
  stars,
} from "./characters.mjs";

// The Crab that Played with the Sea, 6: all through the night, the Man paddles the little canoe across
// the dark sea under a big round Moon; the Little Girl-Daughter sits in the front and the Eldest
// Magician in the middle.
const C = "translate(196 214) scale(1.12)";
const M = [300, 66, 34]; // the Moon
export default compose({
  title: "Paddling across the sea by moonlight",
  seed: 606,
  washes: night({ horizon: 180, holes: dot(M[0], M[1], M[2]) }),
  lines: ["M36 178C60 177 80 178 104 178M314 178C330 177 345 178 362 177"],
  fine: [
    "M40 200q10 -5 20 0M340 220q10 -5 20 0M50 250q10 -5 20 0M320 262q10 -5 20 0M180 272q10 -5 20 0",
    // splish-splash by the paddle, and the canoe's wake
    "M190 262q-4 -8 -10 -10M200 260q2 -10 -2 -16M206 264q6 -6 12 -6",
    "M60 226q14 -4 26 2M70 236q12 -4 22 0",
    // the Moon's path on the water
    "M290 190l20 0M284 200l30 0",
  ],
  glints: stars([
    [60, 44],
    [110, 70],
    [170, 36],
    [230, 58],
    [360, 130],
    [80, 120, 2.4],
    [250, 110, 2.4],
    [40, 150, 2.4],
  ]),
  parts: [
    place(moon(M[2]), `translate(${M[0]} ${M[1]})`),
    place(canoe(), C),
    place(crew(), C),
  ],
});
