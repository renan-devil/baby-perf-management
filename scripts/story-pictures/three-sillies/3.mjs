import { PAL, hatch, tufts } from "../lib.mjs";
import { arm, at, compose, dot, limb, merge, oval, place } from "./1.mjs";

// The Three Sillies, 3: the first silly. An old woman pushes her cow up a ladder towards the grass
// growing on her thatched roof; the cow, half way up with her hooves on the rungs, looks round at us,
// puzzled: "Moo?"

// ---------------------------------------------------------------------------------------------
// THE COW (back hooves at 0, 0, standing, facing right; her head is drawn on its own so that it can
// stay upright when she climbs): a white cow with slate patches, a rose udder and a tufted tail.
const cBody =
  "M-50 -58C-54 -78 -34 -88 -4 -86C28 -88 48 -82 52 -64C54 -46 42 -38 24 -38L-28 -38C-44 -38 -48 -44 -50 -58Z";
const cLegs = [
  limb([
    [-40, -42, 11],
    [-40, -20, 9],
    [-40, -4, 8],
  ]),
  limb([
    [-26, -40, 10],
    [-24, -20, 8.5],
    [-24, -4, 8],
  ]),
  limb([
    [30, -42, 11],
    [34, -22, 9],
    [38, -6, 8],
  ]),
  limb([
    [42, -44, 11],
    [48, -26, 9],
    [52, -10, 8],
  ]),
];
const cHooves =
  "M-45 -4L-35 -4L-35 1L-45 1ZM-29 -4L-19 -4L-19 1L-29 1ZM33 -7L43 -5L42 0L32 -2ZM47 -11L57 -9L56 -4L46 -6Z";
const cTail = "M-50 -66C-58 -58 -56 -44 -50 -30";
const cTuft = "M-50 -30C-54 -26 -52 -18 -48 -16C-46 -20 -45 -26 -50 -30Z";
const cUdder = "M-22 -38C-22 -28 -8 -28 -8 -38Z";
const cPatches =
  "M-30 -84C-36 -74 -30 -62 -18 -64C-8 -66 -6 -78 -12 -86ZM14 -86C10 -76 18 -66 30 -68C40 -70 44 -80 40 -86Z";

function cowBody() {
  return {
    lines: [cBody, ...cLegs, cTail],
    fine: [
      cHooves,
      cTuft,
      cUdder,
      "M-20 -38l0 3M-14 -38l0 4M-10 -38l0 3",
      "M-6 -60q10 4 20 0",
    ],
    washes: [
      { c: PAL.slate, o: 0.75, d: cPatches },
      { c: PAL.grey, o: 0.18, d: cBody },
      { c: PAL.slate, o: 0.85, d: cHooves + cTuft },
      { c: PAL.rose, o: 0.8, d: cUdder },
    ],
  };
}

// The cow's head (centre 0, 0), turned to look at us: pink muzzle, ochre horns, floppy ears, big eyes
// glancing back down at the old woman, one eyebrow up, her mouth a little "o": "Moo?"
const chHead =
  "M-13 -14C-14 -26 14 -26 13 -14C14 -2 12 6 10 10L-10 10C-12 6 -14 -2 -13 -14Z";
const chMuzzle = oval(0, 12, 14, 9);
const chEars =
  "M-13 -16C-22 -20 -30 -18 -32 -12C-26 -9 -18 -10 -12 -12ZM13 -16C22 -20 30 -18 32 -12C26 -9 18 -10 12 -12Z";
const chHorns =
  "M-9 -22C-12 -28 -14 -34 -10 -38C-9 -33 -6 -28 -4 -23ZM9 -22C12 -28 14 -34 10 -38C9 -33 6 -28 4 -23Z";
const chPatch = "M3 -22C12 -22 14 -12 12 -2C8 0 3 -4 2 -10Z";

function cowHead() {
  const eyes = oval(-5.5, -7, 3.6, 4.2) + oval(5.5, -7, 3.6, 4.2);
  return {
    lines: [chHead, chMuzzle, chEars, chHorns],
    fine: [
      eyes,
      "M-24 -14l6 1M24 -14l-6 1",
      "M-10 -15l8 -2M2 -18q4 -4 9 -1",
      dot(-5, 10, 1.6),
      dot(5, 10, 1.6),
      "M-2 -24q2 -4 5 0",
    ],
    washes: [
      { c: PAL.slate, o: 0.75, d: chPatch },
      { c: PAL.rose, o: 0.85, d: chMuzzle },
      {
        c: PAL.rose,
        o: 0.6,
        d: "M-13 -15C-20 -17 -26 -16 -28 -13C-24 -12 -18 -12 -13 -13ZM13 -15C20 -17 26 -16 28 -13C24 -12 18 -12 13 -13Z",
      },
      { c: PAL.ochre, o: 0.9, d: chHorns },
    ],
    whites: [eyes],
    fills: [dot(-6.8, -5.4, 2), dot(4.2, -5.4, 2), oval(0, 16, 2.6, 2.2)],
    glints: [dot(-7.3, -6.1, 0.6), dot(3.7, -6.1, 0.6)],
  };
}

/** A question mark as ink, its dot at (x, y + 16). */
const query = (x, y, s = 1) =>
  `M${x - 6 * s} ${y - 8 * s}C${x - 6 * s} ${y - 16 * s} ${x + 7 * s} ${y - 17 * s} ${x + 7 * s} ${y - 8 * s}C${x + 7 * s} ${y - 2 * s} ${x} ${y - 1 * s} ${x} ${y + 6 * s}`;

// ---------------------------------------------------------------------------------------------
// THE OLD WOMAN (feet on the ground at y = 0), about 130 tall: a white frilled cap, grey wisps and
// little round spectacles, a terracotta dress, a green shawl and a white apron. She leans into the
// cow (lean degrees, about her hem), straining, her feet braced: the back one far behind her.
const owFace = "M-11.5 -4C-12.4 7 -6 13 0 13C6 13 12.4 7 11.5 -4";
const owFaceFill = `${owFace}C9 -10 -9 -10 -11.5 -4Z`;
const owCap =
  "M-15 -2C-20 -8 -18 -22 -6 -25C4 -28 18 -22 17 -8C17 -4 15 -1 13 -2C12 -8 6 -11 0 -10C-6 -11 -12 -8 -13 -2C-14 0 -15 -1 -15 -2Z";
const owFrill =
  "M-15 -2c-2 -3 0 -6 -1 -8c-2 -3 0 -7 -1 -9M15 -2c2 -3 1 -6 2 -8";

function oldWomanHead() {
  const specs = dot(-4.5, 0, 3.6) + dot(5.5, 0, 3.6);
  // straining: eyes squeezed shut behind her spectacles, teeth gritted
  const mouth = "M-4 7L5 7L4.5 10.5L-3.5 10.5Z";
  return {
    lines: [owFace, owCap],
    fine: [
      owFrill,
      specs,
      "M-0.9 -0.5q1 -1 2 0",
      "M-7 -1l3 1l-3 1M8 -1l-3 1l3 1",
      mouth,
      "M-1 7l0 3.5M2 7l0 3.5",
      "M1.6 2c1.6 1.4 1.6 2.8 -0.6 3",
      "M-9 -8q-2 3 0 6M10 -8q2 3 0 6",
    ],
    washes: [
      { c: PAL.rose, o: 0.4, d: owFaceFill },
      {
        c: PAL.grey,
        o: 0.6,
        d: "M-11 -4C-10 -8 -6 -10 0 -9C6 -10 10 -8 11 -4C8 -6 -8 -6 -11 -4Z",
      },
      { c: PAL.rose, o: 0.8, d: dot(-8.5, 6, 2.6) + dot(9.5, 6, 2.6) },
    ],
    whites: [owCap, mouth],
  };
}

const OW_HEAD = [0, -112];
function oldWoman({ lean = 22, reach }) {
  // her upper part, drawn upright, then leant over about the hem point (0, -18)
  const L = `rotate(${lean} 0 -18)`;
  const dress =
    "M-12 -98C-20 -94 -22 -84 -22 -74C-23 -52 -26 -32 -28 -16C-10 -13 10 -13 28 -16C26 -32 23 -52 22 -74C22 -84 20 -94 12 -98C4 -101 -4 -101 -12 -98Z";
  const shawl =
    "M-13 -100C-22 -96 -25 -88 -24 -78C-12 -76 -4 -70 0 -62C4 -70 12 -76 24 -78C25 -88 22 -96 13 -100C7 -96 -7 -96 -13 -100Z";
  const apron =
    "M-13 -66L13 -66C15 -48 17 -32 18 -18C6 -16 -6 -16 -18 -18C-17 -32 -15 -48 -13 -66Z";
  const upper = place(
    {
      lines: [dress, shawl],
      fine: [
        apron,
        "M-24 -82l-1 5M-17 -78l-1 5M-10 -74l0 5M10 -74l0 5M17 -78l1 5M24 -82l1 5",
      ],
      washes: [
        { c: PAL.terracotta, o: 0.7, d: dress },
        { c: PAL.green, o: 0.85, d: shawl },
      ],
      whites: [apron],
    },
    L,
  );
  // both arms stretched out to `reach` (in her own coordinates, before leaning)
  const [rx, ry] = reach;
  const arms = [
    arm(
      [
        [-12, -94, 7.5],
        [(rx - 12) / 2 - 4, (ry - 94) / 2 - 6, 7],
        [rx - 4, ry + 4, 6.5],
      ],
      PAL.terracotta,
      0.7,
      4.6,
    ),
    arm(
      [
        [13, -94, 7.5],
        [(rx + 13) / 2 + 2, (ry - 94) / 2 + 4, 7],
        [rx + 2, ry - 4, 6.5],
      ],
      PAL.terracotta,
      0.7,
      4.6,
    ),
  ].map((a) => place(a, L));
  const head = place(
    oldWomanHead(),
    `${L} translate(${OW_HEAD[0]} ${OW_HEAD[1]}) rotate(8)`,
  );
  // legs from under her hem to the ground, not leant: the front one straight, the back one braced
  const [fx, fy] = at(8, -18, L);
  const [bx, by] = at(-8, -18, L);
  const legs = [
    limb([
      [fx, fy, 6],
      [fx + 2, -4, 5.5],
    ]),
    limb([
      [bx, by, 6],
      [bx - 22, -4, 5.5],
    ]),
  ];
  const shoes = `M${fx - 3} -5L${fx + 8} -5C${fx + 14} -4 ${fx + 14} 1 ${fx + 8} 1L${fx - 3} 1ZM${bx - 18} -5L${bx - 29} -5C${bx - 34} -4 ${bx - 34} 1 ${bx - 29} 1L${bx - 18} 1Z`;
  return merge(
    {
      lines: [...legs, shoes],
      washes: [
        { c: PAL.rose, o: 0.4, d: legs.map((d) => `${d}Z`).join("") },
        { c: PAL.slate, o: 0.85, d: shoes },
      ],
    },
    upper,
    ...arms,
    head,
  );
}

// ---------------------------------------------------------------------------------------------
// The scene: the cottage on the right, its thatched roof sloping up out of the picture with grass
// growing all over it; the ladder leaning against the edge of the roof; the cow half way up it and
// the old woman pushing from below.
const LA = [
  [150, 286],
  [306, 138],
]; // the near rail, bottom to top
const LB = [
  [172, 290],
  [326, 146],
]; // the far rail
const lerp = ([a, b], t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];
const rungs = [0.1, 0.24, 0.38, 0.52, 0.66, 0.8, 0.93].map((t) => {
  const [x1, y1] = lerp(LA, t);
  const [x2, y2] = lerp(LB, t);
  return `M${x1} ${y1}L${x2} ${y2}`;
});
const rails = `M${LA[0][0]} ${LA[0][1]}L${LA[1][0]} ${LA[1][1]}M${LB[0][0]} ${LB[0][1]}L${LB[1][0]} ${LB[1][1]}`;
const ladderAngle =
  (Math.atan2(LA[1][1] - LA[0][1], LA[1][0] - LA[0][0]) * 180) / Math.PI;

// the cow stands on the ladder: back hooves on the second rung
const [ox, oy] = lerp(LA, 0.36);
const CT = `translate(${ox + 4} ${oy - 2}) rotate(${ladderAngle}) scale(1.05) translate(32 0)`;
const neck = at(56, -74, CT);
const HT = `translate(${neck[0] + 6} ${neck[1] - 11}) scale(1.15)`;
const rump = at(-51, -52, CT);

// the old woman, leaning in, her hands on the cow's rump
const WP = [50, 286];
const WS = 1.05;
const LEAN = 32;
const reach = (() => {
  // the rump in her own (upright, unscaled) coordinates
  const [x, y] = [(rump[0] - WP[0]) / WS, (rump[1] - WP[1]) / WS];
  const a = (-LEAN * Math.PI) / 180;
  const [dx, dy] = [x, y + 18];
  return [
    Math.round(dx * Math.cos(a) - dy * Math.sin(a)) - 2,
    Math.round(dx * Math.sin(a) + dy * Math.cos(a) - 18) + 2,
  ];
})();
const WT = `translate(${WP[0]} ${WP[1]}) scale(${WS})`;

const roof = "M276 184C296 150 328 100 356 52L400 34L400 184Z";
const roofEdge = "M276 184C296 150 328 100 356 52";
const eaves = "M276 184C310 188 360 186 400 188";
const wall = "M292 188L292 286M292 286L400 286";
const windowF =
  "M336 216L372 216L372 250L336 250ZM354 216L354 250M336 233L372 233";
const ground = "M0 286C80 283 160 288 240 285C300 283 350 287 400 285";
const grass = tufts(
  [
    [290, 172],
    [306, 146],
    [322, 120],
    [338, 94],
    [352, 68],
    [340, 140],
    [366, 112],
    [380, 80],
    [372, 160],
    [394, 130],
    [392, 60],
  ],
  13,
  21,
);

export default compose({
  title: "The cow and the ladder",
  seed: 9103,
  washes: [
    { c: PAL.green, o: 0.38, d: `${ground}L400 300L0 300Z` },
    { c: PAL.ochre, o: 0.85, d: roof },
    { c: PAL.terracotta, o: 0.25, d: roof },
    {
      c: PAL.green,
      o: 0.6,
      d: "M286 170C300 140 330 96 352 60L372 50C380 70 396 90 400 100L400 176C370 178 330 180 300 178Z",
    },
    { c: PAL.ochre, o: 0.2, d: "M292 188L400 188L400 286L292 286Z" },
    { c: PAL.slate, o: 0.5, d: "M336 216L372 216L372 250L336 250Z" },
  ],
  lines: [roofEdge, eaves, wall, rails, ground],
  fine: [
    windowF,
    ...rungs,
    "M300 168l-6 10M318 140l-6 12M334 112l-6 12M350 86l-6 12M366 64l-5 10",
    grass,
    // the cow's "Moo?"
    query(at(0, -40, HT)[0] + 26, at(0, -40, HT)[1], 1.1),
    tufts(
      [
        [30, 286],
        [90, 285],
        [228, 286],
        [262, 285],
      ],
      9,
      6,
    ),
    hatch(20, 296, 380, 297, 9, 6, 160, 3),
    // effort marks by the old woman
    "M30 166c-6 2 -10 6 -10 12M24 154c-8 2 -14 8 -14 16",
  ],
  once: `<path d="M${at(0, -40, HT)[0] + 26} ${at(0, -40, HT)[1] + 12}l0.1 0.1"/>`,
  parts: [
    place(cowBody(), CT),
    place(cowHead(), HT),
    place(oldWoman({ lean: LEAN, reach }), WT),
  ],
});
