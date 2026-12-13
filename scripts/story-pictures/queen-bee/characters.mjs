import { PAL } from "../lib.mjs";
import {
  compose,
  dot,
  f,
  limb,
  merge,
  oval,
  place,
} from "../stone-soup/characters.mjs";
import { arm, faceMarks, right } from "../sleeping-beauty/characters.mjs";

// The Queen Bee: the characters shared by the five pictures, drawn once here and placed in each
// picture with a transform (place). The build only draws files named <n>.mjs, so this file is not a
// picture. Standing characters have their feet at y = 0 and face us; animals face right.

export { compose, dot, merge, oval, place, right };

const Z = (d) => `${d}Z`;
const W = (c, o, d) => ({ c, o, d });
const nose = "M0.5 2.4c1.5 1.1 1.5 2.3 -0.5 2.6";

// =============================================================================================
// THE THREE PRINCES share one body, about 125 tall, with a little ochre crown. Each has his own
// colours (WHO). The youngest is placed smaller than his big brothers in every picture.
//  youngest: ochre hair, green tunic; eldest: terracotta hair, red tunic; middle: slate hair, sky tunic.
// Head at B_HEAD; shoulders at (±14, -80).
// legs: 'stand', 'kneel' (on his right knee, the front knee to the left, body lower by 26) or
// 'sit' (sitting cross-legged on the ground, body lower by 34).
// =============================================================================================
const WHO = {
  youngest: { hair: PAL.ochre, tunic: PAL.green },
  eldest: { hair: PAL.terracotta, tunic: PAL.red },
  middle: { hair: PAL.slate, tunic: PAL.sky },
};
export const B_HEAD = [0, -98];
export const B_ARMS = {
  down: [
    [
      [-14, -80, 7],
      [-19, -66, 6.5],
      [-22, -54, 6.5],
      [-22, -48, 6.5],
    ],
    right([
      [-14, -80, 7],
      [-19, -66, 6.5],
      [-22, -54, 6.5],
      [-22, -48, 6.5],
    ]),
  ],
  wide: [
    [
      [-14, -80, 7],
      [-30, -84, 6.5],
      [-46, -90, 6.5],
      [-56, -96, 6.5],
    ],
    right([
      [-14, -80, 7],
      [-30, -84, 6.5],
      [-46, -90, 6.5],
      [-56, -96, 6.5],
    ]),
  ],
  cheer: [
    [
      [-14, -80, 7],
      [-26, -92, 6.5],
      [-32, -108, 6.5],
      [-34, -118, 6.5],
    ],
    right([
      [-14, -80, 7],
      [-26, -92, 6.5],
      [-32, -108, 6.5],
      [-34, -118, 6.5],
    ]),
  ],
  // the left hand held up in front of his face, one finger out (for the bee)
  finger: [
    [
      [-14, -80, 7],
      [-26, -76, 6.5],
      [-36, -86, 6.5],
      [-40, -98, 6.5],
    ],
    [
      [14, -80, 7],
      [17, -68, 6.5],
      [10, -58, 6.5],
      [4, -54, 6.5],
    ],
  ],
  // hands on hips (the bold big brothers)
  hips: [
    [
      [-14, -80, 7],
      [-26, -70, 6.5],
      [-24, -58, 6.5],
      [-17, -54, 6.5],
    ],
    right([
      [-14, -80, 7],
      [-26, -70, 6.5],
      [-24, -58, 6.5],
      [-17, -54, 6.5],
    ]),
  ],
};
export function princeHead({
  who = "youngest",
  mood = "happy",
  look = 0,
} = {}) {
  const c = WHO[who];
  const face = "M-12 -2C-12.4 9 -6.5 14 0 14C6.5 14 12.4 9 12 -2";
  const faceFill = `${face}C10 -6 6 -9 0 -7C-5 -9 -10 -6 -12 -2Z`;
  const hair =
    "M-13 2C-15 -12 -8 -19 0 -19C8 -19 15 -12 13 2C12 -3 10 -6 7 -6C4 -4 -2 -4 -5 -7C-8 -6 -11 -3 -13 2Z";
  const crown =
    "M-9 -16L-10.5 -27L-5 -21.5L0 -29L5 -21.5L10.5 -27L9 -16C3 -18 -3 -18 -9 -16Z";
  const m = faceMarks({ mood, look });
  return {
    lines: [face, hair],
    fine: [crown, "M-9 -2l-2 6M9 -2l2 6", nose, ...m.fine],
    washes: [
      W(PAL.rose, 0.3, faceFill),
      W(c.hair, 0.85, hair),
      W(PAL.ochre, 1, crown),
      W(PAL.red, 0.9, dot(0, -21, 1.4)),
      W(PAL.rose, 0.6, dot(-8, 5, 2.2) + dot(8, 5, 2.2)),
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}
export function prince({
  who = "youngest",
  mood = "happy",
  look = 0,
  arms = B_ARMS.down,
  legs = "stand",
} = {}) {
  const c = WHO[who];
  const parts = [];
  const dy = legs === "kneel" ? 26 : legs === "sit" ? 34 : 0;
  const T = `translate(0 ${dy})`;
  const L = {
    stand: [
      [
        [-7, -34, 8.5],
        [-8, -18, 7.5],
        [-8, -6, 7],
      ],
      [
        [7, -34, 8.5],
        [8, -18, 7.5],
        [8, -6, 7],
      ],
    ],
    kneel: [
      [
        [-6, -14, 8.5],
        [-18, -18, 8],
        [-28, -20, 7.5],
        [-28, -10, 7],
        [-28, -6, 7],
      ],
      [
        [6, -14, 8.5],
        [10, -6, 8],
        [12, -2, 7.5],
        [26, -2, 7],
      ],
    ],
    sit: [
      [
        [-6, -4, 8.5],
        [-20, -2, 8],
        [-30, 2, 7.5],
        [-22, 6, 7],
      ],
      [
        [6, -4, 8.5],
        [20, -2, 8],
        [30, 2, 7.5],
        [22, 6, 7],
      ],
    ],
  }[legs];
  const boots = {
    stand: [
      "M-13 -9L-3 -9L-3 0L-17 0C-18 -3 -16 -6 -13 -6Z",
      "M3 -9L13 -9L13 -6C16 -6 18 -3 17 0L3 0Z",
    ],
    kneel: [
      "M-34 -9C-34 -13 -22 -13 -22 -9L-22 0L-38 0C-40 -2 -38 -5 -34 -6Z",
      "M22 -6L34 -6C36 -6 36 2 34 2L22 2Z",
    ],
    sit: [
      "M-24 2L-14 2C-12 6 -14 10 -18 10L-26 10C-28 8 -27 4 -24 2Z",
      "M24 2L14 2C12 6 14 10 18 10L26 10C28 8 27 4 24 2Z",
    ],
  }[legs];
  const legLines = L.map((p) => limb(p));
  const legParts = {
    lines: legLines,
    washes: legLines.map((d) => W(PAL.slate, 0.7, Z(d))),
  };
  const bootParts = {
    lines: boots,
    washes: boots.map((d) => W(PAL.terracotta, 0.85, d)),
  };
  parts.push(legParts, bootParts);
  const tunic =
    "M-8 -84C-14 -83 -16 -78 -16 -70L-17 -52C-19 -46 -21 -40 -22 -32C-8 -29 8 -29 22 -32C21 -40 19 -46 17 -52L16 -70C16 -78 14 -83 8 -84";
  const belt = "M-16.5 -56C-6 -53 6 -53 16.5 -56L17 -50C6 -47 -6 -47 -17 -50Z";
  const collar = "M-8 -84C-4 -78 4 -78 8 -84";
  parts.push(
    place(
      {
        lines: [tunic],
        fine: [belt, collar, "M-6 -46l-3 13M6 -46l3 13", dot(0, -53, 1.6)],
        washes: [W(c.tunic, 0.85, Z(tunic)), W(PAL.ochre, 0.95, belt)],
      },
      T,
    ),
  );
  for (const a of arms) parts.push(place(arm(a, [W(c.tunic, 0.75)], 4.2), T));
  parts.push(
    place(
      princeHead({ who, mood, look }),
      `translate(${B_HEAD[0]} ${B_HEAD[1] + dy})`,
    ),
  );
  return merge(...parts);
}

// =============================================================================================
// THE LITTLE GREY MAN: about 92 tall, bald with grey tufts over his ears, bushy grey eyebrows, a big
// nose and a long grey beard down to his knees, a long slate robe. Head at G_HEAD; shoulders ±12, -62.
// tablet: holds the stone tablet up over his head with both hands (TABLET is its centre).
// =============================================================================================
export const G_HEAD = [0, -74];
export const TABLET = [0, -128];
export function greyMan({ tablet = true } = {}) {
  const head = "M-11 -2C-13 -14 -7 -20 0 -20C7 -20 13 -14 11 -2";
  const face = `${head}C11 6 6 11 0 11C-6 11 -11 6 -11 -2Z`;
  const tufts =
    "M-11 -6C-16 -8 -17 -2 -14 1C-17 3 -15 7 -11 6M11 -6C16 -8 17 -2 14 1C17 3 15 7 11 6";
  const brows = "M-8 -7C-6 -10 -3 -9 -2 -7M8 -7C6 -10 3 -9 2 -7";
  const noseD = "M-1 -4C-3 -1 -3 3 0 3C3 3 3 0 1 -4";
  const tache = "M-1 5C-4 3 -8 4 -9 7M1 5C4 3 8 4 9 7";
  const beard =
    "M-10 3C-12 14 -10 28 -6 40C-4 48 -2 56 0 62C2 56 4 48 6 40C10 28 12 14 10 3C6 8 -6 8 -10 3Z";
  const robe =
    "M-10 -64C-18 -62 -20 -54 -20 -44C-21 -28 -24 -14 -26 -2C-10 2 10 2 26 -2C24 -14 21 -28 20 -44C20 -54 18 -62 10 -64";
  const feet =
    "M-14 -1C-20 -1 -21 3 -16 3L-5 3L-5 -1ZM14 -1C20 -1 21 3 16 3L5 3L5 -1Z";
  const tab = tabletShape();
  const H = `translate(${G_HEAD[0]} ${G_HEAD[1]})`;
  const arms = tablet
    ? [
        [
          [-12, -62, 7],
          [-22, -74, 6.5],
          [-24, -94, 6.5],
          [-20, -114, 6],
        ],
        right([
          [-12, -62, 7],
          [-22, -74, 6.5],
          [-24, -94, 6.5],
          [-20, -114, 6],
        ]),
      ]
    : [
        [
          [-12, -62, 7],
          [-18, -50, 6.5],
          [-20, -38, 6.5],
          [-20, -34, 6],
        ],
        right([
          [-12, -62, 7],
          [-18, -50, 6.5],
          [-20, -38, 6.5],
          [-20, -34, 6],
        ]),
      ];
  const parts = [
    {
      lines: [robe, feet],
      fine: ["M-8 -40q-2 18 -4 36M9 -36q1 16 3 32"],
      washes: [W(PAL.slate, 0.7, Z(robe)), W(PAL.terracotta, 0.8, feet)],
    },
    ...arms.map((a) => arm(a, [W(PAL.slate, 0.7)], 4)),
    place(
      {
        lines: [head, beard],
        fine: [
          tufts,
          brows,
          noseD,
          tache,
          "M-3 -1.5l0 0.1M3 -1.5l0 0.1",
          "M-5 14q2 14 3 30M4 14q-1 14 -2 30M0 10l0 40",
        ],
        washes: [
          W(PAL.rose, 0.32, face),
          W(PAL.rose, 0.5, noseD + "Z"),
          W(PAL.grey, 0.8, tufts + "Z"),
          W(PAL.grey, 0.75, beard),
        ],
        whites: [beard],
        fills: [dot(-4.5, -3, 1.4), dot(4.5, -3, 1.4)],
      },
      H,
    ),
  ];
  if (tablet) parts.push(place(tab, `translate(${TABLET[0]} ${TABLET[1]})`));
  return merge(...parts);
}

/** The stone tablet (centre 0,0), about 46 wide and 34 tall, with three rows of scratched marks. */
export function tabletShape() {
  const t =
    "M-23 -15C-23 -18 -21 -19 -18 -19L18 -19C21 -19 23 -18 23 -15L23 15C23 18 21 19 18 19L-18 19C-21 19 -23 18 -23 15Z";
  const marks =
    "M-16 -10l3 -3l2 3l3 -3l2 3M-4 -11l8 0M8 -12l3 3l3 -3l2 3" +
    "M-16 0l9 0M-4 -2l3 3l3 -3l2 3M8 0l8 0" +
    "M-16 9l3 -3l2 3l3 -3M-5 9l9 0M8 7l3 3l3 -3";
  return {
    lines: [t],
    fine: [marks, "M-23 12q6 3 10 0"],
    washes: [W(PAL.grey, 0.95, t), W(PAL.slate, 0.3, t)],
  };
}

// =============================================================================================
// ANIMALS
// =============================================================================================

/**
 * A duck facing right, its waterline / feet at y = 0, about 64 long: a pale grey body, a green
 * head, an ochre beak, a slate wing. swim: no legs (on the water), otherwise orange feet.
 */
export function duck({ swim = false, mood = "happy" } = {}) {
  const body =
    "M-30 -22C-24 -16 -18 -26 -4 -26C8 -26 18 -22 22 -14C26 -4 18 2 2 2C-12 2 -24 -2 -28 -10C-30 -14 -31 -18 -30 -22Z";
  const head =
    "M9 -23C10 -30 7 -36 9 -42C12 -50 26 -50 28 -41C29 -36 25 -30 24 -20";
  const headFill = `${head}C20 -16 12 -18 9 -23Z`;
  const beak = "M27 -44C33 -45 38 -43 40 -40C37 -37 31 -37 27 -38";
  const wing = "M-18 -14C-10 -22 4 -21 12 -12C2 -6 -10 -6 -18 -14";
  const ring = "M10 -24C14 -21 20 -21 24 -23";
  const parts = [
    {
      lines: [body, head, beak],
      fine: [wing, ring, "M-12 -12l7 1M-6 -14l7 1M-30 -22l-4 -5M-29 -19l-6 -1"],
      washes: [
        W(PAL.grey, 0.55, body),
        W(PAL.green, 0.85, headFill),
        W(PAL.ochre, 0.95, Z(beak)),
        W(PAL.slate, 0.6, Z(wing)),
      ],
      whites: [ring],
      fills: mood === "asleep" ? [] : [dot(19, -41, 1.9)],
      glints: mood === "asleep" ? [] : [dot(18.5, -41.6, 0.6)],
    },
  ];
  if (!swim) {
    const legs = "M-4 1L-6 12M6 1L6 12";
    const feet = "M-12 13L-6 10L-1 13ZM1 13L6 10L12 13Z";
    parts.push({
      fine: [legs, feet],
      washes: [W(PAL.terracotta, 0.85, feet), W(PAL.ochre, 0.8, feet)],
    });
  }
  return merge(...parts);
}

/** Little ripples under a swimming duck (y = 0), about 70 wide. */
export const ripples = (w = 70) => ({
  fine: [`M${-w / 2} 3q6 -3 12 0q6 3 12 0M${w / 2 - 24} 4q6 -3 12 0q6 3 12 0`],
});

/**
 * An ant facing right (centre of its middle at 0,0), about 18 long: three dark round parts, six
 * legs, two feelers. pearl: carries a white pearl on its back. crown: the King of the Ants.
 */
export function ant({ pearl = false, crown = false } = {}) {
  const body = `${oval(-6, 0, 4.6, 3.4)}${dot(0, -0.5, 2.4)}${dot(5, -1.5, 2.8)}`;
  const legs = "M-1 0l-4 4.5M0 0l0 5M1 0l4 4.5";
  const feelers = "M6.5 -3.5l3 -4M5 -4l0 -4.5";
  const parts = [{ once: [legs, feelers], fills: [body] }];
  if (pearl) {
    const p = dot(-2, -8.5, 4.6);
    parts.push({
      fine: [p],
      whites: [p],
      washes: [W(PAL.sky, 0.25, dot(-0.5, -7.5, 3))],
    });
  }
  if (crown) {
    const c = "M3 -4L2 -10L4.5 -7.5L6 -11L7.5 -7.5L10 -10L9 -4Z";
    parts.push({ fine: [c], washes: [W(PAL.ochre, 1, c)] });
  }
  return merge(...parts);
}

/** A pearl (centre 0,0) of radius r. */
export function pearl(r = 4.6) {
  const p = dot(0, 0, r);
  return {
    fine: [p],
    whites: [p],
    washes: [W(PAL.sky, 0.2, dot(r * 0.3, r * 0.3, r * 0.6))],
  };
}

/**
 * A bee facing right (centre of its body at 0,0), about 24 long: a round ochre body with ink
 * stripes, a dark head, two pale wings up. queen: a little ochre crown and a longer body.
 */
export function bee({ queen = true } = {}) {
  const L = queen ? 10 : 8;
  const body = oval(0, 0, L, 6.5);
  const stripes = `M-3 -6.2C-5 -2 -5 2 -3 6.2M2 -6.4C0 -2 0 2 2 6.4${queen ? "M-7.5 -4C-9 -1 -9 1 -7.5 4" : ""}`;
  const headC = [L + 3, -1];
  const wings = `${oval(-2, -12, 5, 7.5)}${oval(5, -11, 4, 6.5)}`;
  const sting = `M${-L} 0l-4 0.5`;
  const parts = [
    { fine: [wings], whites: [wings], washes: [W(PAL.sky, 0.35, wings)] },
    {
      lines: [body],
      fine: [
        stripes,
        sting,
        `M${headC[0] + 1} ${headC[1] - 4}l2 -5M${headC[0] - 1} ${headC[1] - 4}l-1 -5`,
      ],
      washes: [W(PAL.ochre, 1, body)],
      fills: [dot(headC[0], headC[1], 4.2)],
      glints: [dot(headC[0] + 1.5, headC[1] - 1, 0.9)],
    },
  ];
  // the stripes drawn thick, as ink bands
  parts.push({ lines: [stripes] });
  if (queen) {
    const c = `M${headC[0] - 4} -5L${headC[0] - 5} -12L${headC[0] - 2} -8.5L${headC[0]} -13L${headC[0] + 2} -8.5L${headC[0] + 5} -12L${headC[0] + 4} -5Z`;
    parts.push({
      fine: [c],
      washes: [W(PAL.ochre, 1, c), W(PAL.terracotta, 0.4, c)],
    });
  }
  return merge(...parts);
}

/** A curly dotted flight path with little buzz marks; pts: [[x, y], ...] in picture units. */
export function flight(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += `Q${f((x0 + x1) / 2)} ${f(Math.min(y0, y1) - 26)} ${x1} ${y1}`;
  }
  return d;
}

/** The anthill (bottom centre 0,0), about 70 wide, with a hole at the top and crumbs. */
export function anthill() {
  const m =
    "M-36 0C-30 -10 -20 -26 -8 -32C-4 -34 4 -34 8 -32C20 -26 30 -10 36 0Z";
  const hole = oval(0, -30, 4.5, 2.4);
  return {
    lines: [m],
    fine: ["M-20 -12l3 1M12 -18l3 -1M-6 -20l2 2M22 -8l3 1M-28 -4l2 -1"],
    washes: [W(PAL.ochre, 0.7, m), W(PAL.terracotta, 0.4, m)],
    fills: [hole],
  };
}

// =============================================================================================
// THE THREE SLEEPING PRINCESSES look exactly alike: a round sleeping face, long ochre hair spread
// on the pillow, a little ochre crown. Head (centre 0,0) seen from above the pillow.
// =============================================================================================
export function sleeperHead() {
  const face = "M-12 -2C-12.4 9 -6.5 14 0 14C6.5 14 12.4 9 12 -2";
  const faceFill = `${face}C10 -8 6 -10 0 -8C-5 -10 -10 -8 -12 -2Z`;
  const top =
    "M-13 1C-15 -13 -8 -20 0 -20C8 -20 15 -13 13 1C11 -6 6 -9 0 -7C-5 -9 -11 -6 -13 1Z";
  const spread =
    "M-13 -1C-20 2 -24 10 -24 18C-19 16 -15 14 -11 8ZM13 -1C20 2 24 10 24 18C19 16 15 14 11 8Z";
  const crown =
    "M-8 -18L-9.5 -28L-4.5 -22.5L0 -30L4.5 -22.5L9.5 -28L8 -18C3 -20 -3 -20 -8 -18Z";
  const m = faceMarks({ mood: "asleep" });
  return {
    lines: [face, top, spread],
    fine: [
      crown,
      "M-4 -14q2 3 1 6M3 -15q1 3 0 6M-17 6q-3 4 -3 9M17 6q3 4 3 9",
      nose,
      ...m.fine,
    ],
    washes: [
      W(PAL.rose, 0.3, faceFill),
      W(PAL.ochre, 0.9, `${top}${spread}`),
      W(PAL.ochre, 1, crown),
      W(PAL.red, 0.9, dot(0, -21.5, 1.4)),
      W(PAL.rose, 0.6, dot(-8, 5, 2.4) + dot(8, 5, 2.4)),
    ],
  };
}

/** A big stone (grey) block wall course: rows of blocks between x0..x1, y0..y1. */
export function blocks(x0, y0, x1, y1, h = 22, w = 34) {
  let d = "";
  let row = 0;
  for (let y = y0 + h; y < y1; y += h, row++) d += `M${x0} ${y}L${x1} ${y}`;
  row = 0;
  for (let y = y0; y < y1; y += h, row++) {
    for (let x = x0 + (row % 2 ? w / 2 : w); x < x1; x += w)
      d += `M${f(x)} ${f(y + 2)}L${f(x)} ${f(Math.min(y + h, y1) - 2)}`;
  }
  return d;
}
