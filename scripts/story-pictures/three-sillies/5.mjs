import { PAL, hatch, tufts } from "../lib.mjs";
import { arm, compose, dot, f, limb, merge, oval, place } from "./1.mjs";

// The Three Sillies, 5: the third silly. At night, two villagers stand at the edge of the village
// pond with a rake and a broom, trying to fish out the moon's wobbly reflection, while the real
// full moon shines in the sky above them.

/** A four-pointed star twinkle. */
const star = (x, y, s) =>
  `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}`;

/** An arm from the shoulder (sx, sy) to the hand (hx, hy), its elbow pushed out by bend. */
function reach([sx, sy], [hx, hy], sleeve, bend = 6) {
  const [mx, my] = [(sx + hx) / 2, (sy + hy) / 2];
  const l = Math.hypot(hx - sx, hy - sy);
  const [nx, ny] = [-(hy - sy) / l, (hx - sx) / l];
  return arm(
    [
      [sx, sy, 7.5],
      [f(mx + nx * bend), f(my + ny * bend), 7],
      [hx, hy, 6.5],
    ],
    sleeve,
    0.75,
    4.4,
  );
}

/** A point of a figure placed at (x, y) with scale s, given in picture coordinates, in its own. */
const local = ([px, py], [x, y], s) => [f((px - x) / s), f((py - y) / s)];

// ---------------------------------------------------------------------------------------------
// THE VILLAGER WITH THE RAKE (feet at 0, 0), about 130 tall: an ochre flat cap, a terracotta coat,
// slate trousers and boots, peering down into the pond, his mouth a round "oh!".
function rakeMan(hands) {
  const face = oval(0, 0, 12.5, 13.5);
  const cap = "M-13 -3C-16 -17 12 -21 13 -7L25 -5C21 0 2 -1 -13 -3Z";
  const coat =
    "M-14 -96C-20 -80 -22 -58 -22 -34C-8 -30 8 -30 22 -34C22 -58 20 -80 14 -96C5 -99 -5 -99 -14 -96Z";
  const legs = [
    limb([
      [-8, -36, 10],
      [-9, -18, 9.5],
      [-10, -4, 8.5],
    ]),
    limb([
      [8, -36, 10],
      [9, -18, 9.5],
      [10, -4, 8.5],
    ]),
  ];
  const boots =
    "M-14 -5L-4 -5L-3 1L-18 1C-20 -2 -17 -5 -14 -5ZM4 -5L14 -5C19 -5 22 -2 20 1L3 1Z";
  const head = place(
    {
      lines: [face, cap],
      fine: [
        "M-12 1q-3 1 -1 5M12 1q3 1 1 5",
        "M1.5 2c1.8 1.3 1.8 2.8 -0.6 3",
        "M-8 -3l5 1M3 -2l5 -1",
      ],
      washes: [
        { c: PAL.rose, o: 0.4, d: face },
        { c: PAL.ochre, o: 0.9, d: cap },
        { c: PAL.rose, o: 0.7, d: dot(-8, 6, 2.4) + dot(9, 6, 2.4) },
      ],
      fills: [dot(-4, 2.5, 1.7), dot(6, 2.5, 1.7), oval(1, 9, 2.4, 2.8)],
      glints: [dot(-4.4, 1.9, 0.5), dot(5.6, 1.9, 0.5)],
    },
    "translate(0 -112) rotate(10)",
  );
  return merge(
    {
      lines: [...legs, boots, coat],
      fine: [
        "M0 -96L0 -34",
        dot(-4, -80, 1.1),
        dot(-4, -66, 1.1),
        dot(-4, -52, 1.1),
        "M-9 -96L0 -86L9 -96",
      ],
      washes: [
        { c: PAL.slate, o: 0.8, d: legs.map((d) => `${d}Z`).join("") },
        { c: PAL.slate, o: 0.9, d: boots },
        { c: PAL.terracotta, o: 0.78, d: coat },
      ],
    },
    head,
    reach([-13, -92], hands[0], PAL.terracotta, -8),
    reach([13, -92], hands[1], PAL.terracotta, 6),
  );
}

// ---------------------------------------------------------------------------------------------
// THE VILLAGER WITH THE BROOM (feet at 0, 0), about 128 tall: a green headscarf knotted under her
// chin, an ochre fringe, a long sky-blue dress and a white apron, looking down at the water.
function broomWoman(hands) {
  const face = "M-10 -6C-12.5 6 -7 13 0 13C7 13 12.5 6 10 -6";
  const faceFill = `${face}C8 -10 -8 -10 -10 -6Z`;
  const scarf =
    "M-13 12C-21 2 -21 -14 -12 -20C-6 -24 6 -24 12 -20C21 -14 21 2 13 12C10 6 11 -2 10 -6C8 -10 -8 -10 -10 -6C-11 -2 -10 6 -13 12Z";
  const dress =
    "M-12 -97C-20 -93 -22 -84 -22 -74C-23 -50 -26 -26 -28 -6C-10 -2 10 -2 28 -6C26 -26 23 -50 22 -74C22 -84 20 -93 12 -97C4 -100 -4 -100 -12 -97Z";
  const apron =
    "M-13 -66L13 -66C15 -46 17 -26 18 -10C6 -8 -6 -8 -18 -10C-17 -26 -15 -46 -13 -66Z";
  const shoes =
    "M-12 -4C-18 -4 -19 1 -14 1L-4 1L-4 -4ZM12 -4C18 -4 19 1 14 1L4 1L4 -4Z";
  const head = place(
    {
      lines: [face, scarf],
      fine: [
        "M-8 -7q4 -3 8 -1q4 -2 8 1",
        "M-2 13L-6 20L-1 19M2 13L6 20L1 19",
        "M0.5 3c1.6 1.2 1.6 2.6 -0.5 3",
        "M-3 8q3 2 6 0",
      ],
      washes: [
        { c: PAL.rose, o: 0.35, d: faceFill },
        { c: PAL.green, o: 0.85, d: scarf },
        {
          c: PAL.ochre,
          o: 0.85,
          d: "M-10 -6C-8 -10 8 -10 10 -6C6 -4 -6 -4 -10 -6Z",
        },
        { c: PAL.rose, o: 0.7, d: dot(-7, 6, 2.3) + dot(7, 6, 2.3) },
      ],
      fills: [dot(-5, 1.5, 1.6), dot(4, 1.5, 1.6)],
      glints: [dot(-5.4, 0.9, 0.5), dot(3.6, 0.9, 0.5)],
    },
    "translate(0 -112) rotate(-10)",
  );
  return merge(
    {
      lines: [dress, shoes],
      fine: [apron, "M-22 -30q-1 10 -2 18M22 -30q1 10 2 18"],
      washes: [
        { c: PAL.sky, o: 0.75, d: dress },
        { c: PAL.slate, o: 0.9, d: shoes },
      ],
      whites: [apron],
    },
    head,
    reach([-13, -92], hands[0], PAL.sky, -6),
    reach([13, -92], hands[1], PAL.sky, 8),
  );
}

// ---------------------------------------------------------------------------------------------
// The scene.
const MOON = [306, 58, 27];
const moon = oval(...MOON, MOON[2]);
const REFL = [206, 224];
// the moon's reflection, wobbly, broken into ripples
const refl = `M${REFL[0] - 31} ${REFL[1]}C${REFL[0] - 29} ${REFL[1] - 10} ${REFL[0] - 10} ${REFL[1] - 13} ${REFL[0] + 3} ${REFL[1] - 12}C${REFL[0] + 18} ${REFL[1] - 13} ${REFL[0] + 34} ${REFL[1] - 8} ${REFL[0] + 31} ${REFL[1]}C${REFL[0] + 35} ${REFL[1] + 8} ${REFL[0] + 16} ${REFL[1] + 13} ${REFL[0]} ${REFL[1] + 12}C${REFL[0] - 16} ${REFL[1] + 13} ${REFL[0] - 35} ${REFL[1] + 8} ${REFL[0] - 31} ${REFL[1]}Z`;
const ripples = `M${REFL[0] - 40} ${REFL[1] - 2}q6 -3 12 0M${REFL[0] + 30} ${REFL[1] + 3}q6 -3 12 0M${REFL[0] - 34} ${REFL[1] + 10}q8 -3 16 0M${REFL[0] + 22} ${REFL[1] - 10}q6 -3 12 0M${REFL[0] - 10} ${REFL[1] + 16}q8 -3 16 0`;
const horizon = "M0 130C60 126 120 132 200 129C280 126 340 131 400 128";
const sky = `M0 0L400 0L400 128C340 131 280 126 200 129C120 132 60 126 0 130Z${moon}`;
const pond =
  "M86 224C84 192 140 176 206 176C278 176 330 192 328 224C328 254 274 270 206 270C136 270 88 254 86 224Z";
const bank =
  "M0 130C60 126 120 132 200 129C280 126 340 131 400 128L400 300L0 300Z";
/** Paper left unpainted round a standing villager (centred on x, head top at y), so the night wash does not muddy them. */
const halo = (x, y) =>
  `M${x - 18} ${y + 20}C${x - 18} ${y - 6} ${x + 18} ${y - 6} ${x + 18} ${y + 20}L${x + 30} ${y + 52}L${x + 34} ${y + 142}L${x - 34} ${y + 142}L${x - 30} ${y + 52}Z`;
// a few village roofs far away on the other side
const roofs =
  "M110 131L110 115L126 103L142 115L142 131M150 130L150 119L162 109L174 119L174 130M250 127L250 111L268 97L286 111L286 128";
const roofFill =
  "M110 131L110 115L126 103L142 115L142 131ZM150 130L150 119L162 109L174 119L174 130ZM250 127L250 111L268 97L286 111L286 128Z";
const stars = [
  star(40, 30, 5),
  star(110, 60, 4),
  star(170, 22, 5),
  star(222, 70, 3.5),
  star(372, 96, 4),
  star(56, 100, 3.5),
  star(380, 24, 4),
];

// the villagers on the near bank, one on each side, their tools reaching into the reflection
const MP = [52, 288];
const MS = 1.08;
const WP = [356, 288];
const WS = 1.06;
// the rake: its handle from behind the man to the reflection, its head across the water
const RK = [
  [12, 196],
  [REFL[0] - 36, REFL[1] + 4],
];
const BR = [
  [398, 190],
  [REFL[0] + 56, REFL[1] + 2],
];
const along = ([a, b], t) => [
  f(a[0] + (b[0] - a[0]) * t),
  f(a[1] + (b[1] - a[1]) * t),
];
const handle = ([a, b]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
const [rx, ry] = RK[1];
const rakeHead = `M${rx - 4} ${ry - 12}L${rx + 4} ${ry + 12}`;
const tines = [-10, -5, 0, 5, 10]
  .map((k) => `M${f(rx + k * 0.33)} ${f(ry + k)}l6 -2`)
  .join("");
const [bx, by] = BR[1];
const bristles = `M${bx + 2} ${by - 8}C${bx - 8} ${by - 10} ${bx - 18} ${by - 6} ${bx - 22} ${by + 2}C${bx - 16} ${by + 6} ${bx - 6} ${by + 8} ${bx + 2} ${by + 6}Z`;
const bristleMarks = `M${bx - 2} ${by - 6}l-14 2M${bx - 2} ${by}l-16 2M${bx - 2} ${by + 4}l-12 2`;

const halos = halo(MP[0], 146) + halo(WP[0], 148);

const manHands = [along(RK, 0.22), along(RK, 0.4)].map((p) => local(p, MP, MS));
const womanHands = [along(BR, 0.42), along(BR, 0.22)].map((p) =>
  local(p, WP, WS),
);

export default compose({
  title: "Fishing for the moon",
  seed: 9105,
  washes: [
    { c: PAL.slate, o: 0.55, d: sky, rule: "evenodd" },
    { c: PAL.sky, o: 0.45, d: sky, rule: "evenodd" },
    { c: PAL.ochre, o: 0.35, d: moon },
    { c: PAL.slate, o: 0.6, d: roofFill },
    { c: PAL.green, o: 0.4, d: bank + halos, rule: "evenodd" },
    { c: PAL.slate, o: 0.25, d: bank + halos, rule: "evenodd" },
    { c: PAL.slate, o: 0.55, d: pond + refl, rule: "evenodd" },
    { c: PAL.sky, o: 0.6, d: pond + refl, rule: "evenodd" },
    { c: PAL.ochre, o: 0.5, d: refl },
    { c: PAL.ochre, o: 0.85, d: bristles },
  ],
  lines: [moon, horizon, pond, handle(RK), handle(BR), rakeHead, bristles],
  fine: [
    roofs,
    ...stars,
    refl,
    ripples,
    tines,
    bristleMarks,
    dot(296, 50, 4) + dot(318, 68, 3) + dot(310, 44, 2),
    tufts(
      [
        [16, 290],
        [112, 282],
        [300, 284],
        [392, 290],
      ],
      9,
      4,
    ),
    hatch(110, 292, 300, 294, 6, 6, 160, 5),
  ],
  parts: [
    place(rakeMan(manHands), `translate(${MP[0]} ${MP[1]}) scale(${MS})`),
    place(broomWoman(womanHands), `translate(${WP[0]} ${WP[1]}) scale(${WS})`),
  ],
});
