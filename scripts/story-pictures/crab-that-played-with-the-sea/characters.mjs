import { PAL, transformPath } from "../lib.mjs";

// The Crab that Played with the Sea: the characters and props shared by the ten pictures, drawn once
// here and placed in each picture with a transform (place). The build only draws files named <n>.mjs,
// so this file is not a picture.
//  - crab(): Pau Amma, the same crab giant (scale about 1) or hand-sized (scale about 0.3).
//  - magician(), man(), girl(): the Eldest Magician, the Man and his Little Girl-Daughter, feet at y = 0.
//  - canoe(), paddle(), moon(), night(): the little canoe, the round Moon and the night-sea vignette.

export const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, pupil, glint) as path data; ry squashes it. */
export const dot = (x, y, r, ry = r) =>
  `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

/** An ellipse as path data without arcs, so any transform can squash it. */
export const oval = (x, y, rx, ry) =>
  `M${f(x - rx)} ${f(y)}C${f(x - rx)} ${f(y - ry * 0.55)} ${f(x - rx * 0.55)} ${f(y - ry)} ${f(x)} ${f(y - ry)}C${f(x + rx * 0.55)} ${f(y - ry)} ${f(x + rx)} ${f(y - ry * 0.55)} ${f(x + rx)} ${f(y)}C${f(x + rx)} ${f(y + ry * 0.55)} ${f(x + rx * 0.55)} ${f(y + ry)} ${f(x)} ${f(y + ry)}C${f(x - rx * 0.55)} ${f(y + ry)} ${f(x - rx)} ${f(y + ry * 0.55)} ${f(x - rx)} ${f(y)}Z`;

/** A smooth limb along a centreline of [x, y, width] points, open at the root, round at the end. */
export function limb(pts) {
  const n = pts.length;
  const side = (s) =>
    pts.map(([x, y, w], i) => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(n - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [
        x - (s * (b[1] - a[1]) * w) / 2 / l,
        y + (s * (b[0] - a[0]) * w) / 2 / l,
      ];
    });
  const curve = (P) =>
    P.slice(1)
      .map((p2, j) => {
        const p0 = P[Math.max(0, j - 1)];
        const p1 = P[j];
        const p3 = P[Math.min(P.length - 1, j + 2)];
        return `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
      })
      .join("");
  const L = side(1);
  const R = side(-1).reverse();
  const [ex, ey, ew] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const k = (ew * 0.66) / Math.hypot(ex - px, ey - py);
  const cap = `C${f(L[n - 1][0] + (ex - px) * k)} ${f(L[n - 1][1] + (ey - py) * k)} ${f(R[0][0] + (ex - px) * k)} ${f(R[0][1] + (ey - py) * k)} ${f(R[0][0])} ${f(R[0][1])}`;
  return `M${f(L[0][0])} ${f(L[0][1])}${curve(L)}${cap}${curve(R)}`;
}

// A part: { lines: [d], fine: [d], once: [d], washes: [{c, o, d, rule?}], whites: [d], fills: [d], glints: [d] }.
const KEYS = ["lines", "fine", "once", "washes", "whites", "fills", "glints"];
const tr = (d, t) => (t ? transformPath(d, t) : d);

/** Places a part with an SVG transform string (applied to the coordinates themselves). */
export function place(part, t) {
  const out = {};
  for (const k of KEYS)
    out[k] = (part[k] ?? []).map((v) =>
      k === "washes" ? { ...v, d: tr(v.d, t) } : tr(v, t),
    );
  return out;
}

/** Puts several parts together into one. */
export const merge = (...parts) => {
  const out = Object.fromEntries(KEYS.map((k) => [k, []]));
  for (const p of parts) for (const k of KEYS) out[k].push(...(p[k] ?? []));
  return out;
};

/** Turns a scene (its own shapes plus placed parts) into the drawing svg() expects. */
export function compose({
  title,
  seed,
  washes = [],
  after = [],
  whites = "",
  lines = [],
  fine = [],
  once = "",
  fills = "",
  glints = "",
  parts = [],
}) {
  const all = (k) => parts.flatMap((p) => p[k] ?? []);
  const tags = (list) =>
    list
      .filter(Boolean)
      .map((d) => `<path d="${d}"/>`)
      .join("");
  return {
    title,
    seed,
    washes: [...washes, ...all("washes"), ...after],
    whites: [whites, ...all("whites")].filter(Boolean).join(""),
    lines: tags([...lines, ...all("lines")]),
    fine: tags([...fine, ...all("fine")]),
    once: once + tags(all("once")),
    fills: fills + tags(all("fills")),
    glints: glints + tags(all("glints")),
  };
}

const SKIN = { c: PAL.rose, o: 0.5 };

// ---------------------------------------------------------------------------------------------
// Pau Amma the Crab, seen from the front, the middle of his shell at (0, 0): a wide red-orange shell
// with a paler belly, two big round eyes on stalks, two big claws and three legs on each side; about
// 200 wide and 150 tall at scale 1. Giant: place him at scale 1 or so; hand-sized: about 0.4.
// mood: 'cheeky' (lopsided grin), 'laugh' (mouth wide open, brows up), 'scared' (worried brows,
// wobbly mouth) or 'happy' (a big smile).
// look: where his pupils look, [dx, dy] (e.g. [-3, 0] for over his left shoulder).
// claws: [left, right], each 'up', 'high' or 'out'.
// scissors: a little pivot on each pincer, like the girl's scissors.
// rise: he comes up out of the sea, which hides everything below y = 12 (no legs, no belly).
// walk: the legs step, for scuttling sideways. small: lighter details for the hand-sized crab.
// body: false leaves out his shell, legs and face (hiding: only his eyes and claws show).
const SHELL_TOP = "M-52 6C-57 -14 -38 -31 0 -32C38 -31 57 -14 52 6";
const SHELL_LOW = "M52 6C48 20 26 28 0 28C-26 28 -48 20 -52 6";
const SHELL = `${SHELL_TOP}C48 20 26 28 0 28C-26 28 -48 20 -52 6Z`;
const SHELL_RISEN = `${SHELL_TOP}L52 12L-52 12Z`;
const BELLY = "M-46 14C-30 27 30 27 46 14C30 21 -30 21 -46 14Z";
const SPIKES = "M-52 -4l-7 -2M-48 -14l-6 -5M52 -4l7 -2M48 -14l6 -5";
const BUMPS = "M-26 -18q6 -5 12 0M14 -18q6 -5 12 0M-6 -24q6 -4 12 0";
// the pincer points up from its base at (0, 0): a fat palm and two fingers with a notch between
const PINCER =
  "M-14 4C-23 -8 -21 -27 -10 -39C-6 -31 -3 -25 1 -21C5 -29 11 -37 19 -39C25 -25 23 -6 14 4C8 10 -8 10 -14 4Z";
const CLAW = {
  up: {
    arm: [
      [40, -10, 12],
      [64, -20, 11],
      [80, -44, 10],
    ],
    at: "translate(83 -52) rotate(12) scale(1.12)",
  },
  high: {
    arm: [
      [40, -12, 12],
      [62, -36, 11],
      [70, -70, 10],
    ],
    at: "translate(71 -78) rotate(-6) scale(1.12)",
  },
  out: {
    arm: [
      [44, -4, 12],
      [70, -8, 11],
      [88, -20, 10],
    ],
    at: "translate(92 -26) rotate(52) scale(1.12)",
  },
};
const LEGS = {
  stand: [
    [
      [46, 6, 8],
      [74, 0, 7],
      [88, 40, 6],
    ],
    [
      [42, 15, 8],
      [66, 18, 7],
      [74, 48, 6],
    ],
    [
      [30, 22, 8],
      [48, 32, 7],
      [54, 54, 6],
    ],
  ],
  stepA: [
    [
      [46, 6, 8],
      [76, -4, 7],
      [96, 30, 6],
    ],
    [
      [42, 15, 8],
      [64, 24, 7],
      [66, 50, 6],
    ],
    [
      [30, 22, 8],
      [52, 28, 7],
      [62, 52, 6],
    ],
  ],
  stepB: [
    [
      [46, 6, 8],
      [70, 6, 7],
      [80, 44, 6],
    ],
    [
      [42, 15, 8],
      [70, 12, 7],
      [84, 42, 6],
    ],
    [
      [30, 22, 8],
      [44, 36, 7],
      [46, 56, 6],
    ],
  ],
};
const MIRROR = "scale(-1 1)";
const RED = PAL.terracotta;

export function crab({
  mood = "cheeky",
  look = [0, 0],
  claws = ["up", "up"],
  scissors = false,
  rise = false,
  walk = false,
  small = false,
  body = true,
} = {}) {
  const lines = [];
  const fine = [];
  const washes = [];
  const whites = [];
  const fills = [];
  const glints = [];
  const clawWash = [];
  const legWash = [];
  // claws and legs, drawn for the right side and mirrored for the left
  ["left", "right"].forEach((side, i) => {
    const t = side === "left" ? MIRROR : "";
    const c = CLAW[claws[i]];
    const arm = tr(limb(c.arm), t);
    const pincer = tr(transformPath(PINCER, c.at), t);
    lines.push(arm, pincer);
    clawWash.push(arm, pincer);
    if (!small) fine.push(tr(transformPath("M-6 -2q6 4 12 0", c.at), t));
    if (scissors) fills.push(tr(transformPath(dot(1, -12, 2.6), c.at), t));
    if (!rise) {
      const legs = walk ? LEGS[i ? "stepB" : "stepA"] : LEGS.stand;
      for (const p of legs) {
        const leg = tr(limb(p), t);
        lines.push(leg);
        legWash.push(leg);
      }
    }
  });
  if (body) {
    washes.push({ c: RED, o: 0.82, d: legWash.join("") });
    washes.push({ c: RED, o: 0.85, d: rise ? SHELL_RISEN : SHELL });
    washes.push({ c: PAL.red, o: 0.15, d: rise ? SHELL_RISEN : SHELL });
    if (!rise) washes.push({ c: PAL.ochre, o: 0.6, d: BELLY });
    lines.push(
      rise ? SHELL_TOP : `${SHELL_TOP}${SHELL_LOW.replace("M52 6", "")}`,
    );
    if (!small) fine.push(SPIKES, BUMPS);
  }
  washes.push({ c: RED, o: 0.85, d: clawWash.join("Z") + "Z" });
  // eyes on stalks
  const stalks = "M-12 -30L-18 -50M12 -30L18 -50";
  lines.push(stalks);
  washes.push({
    c: RED,
    o: 0.85,
    d: `${limb([
      [-12, -26, 7],
      [-18, -52, 6],
    ])}Z${limb([
      [12, -26, 7],
      [18, -52, 6],
    ])}Z`,
  });
  const ER = 11;
  const eyes = [dot(-20, -60, ER), dot(20, -60, ER)];
  whites.push(...eyes);
  lines.push(...eyes);
  const pr = small ? 5.6 : 4.8;
  const [lx, ly] = look;
  for (const x of [-20, 20]) {
    fills.push(dot(x + lx, -60 + ly, mood === "scared" ? 3.4 : pr));
    glints.push(dot(x + lx + 1.2, -61.5 + ly, small ? 1.6 : 1.1));
  }
  // the face on the front of the shell
  if (body)
    washes.push({
      c: PAL.rose,
      o: 0.8,
      d: dot(-32, 2, 6.5, 4.5) + dot(32, 2, 6.5, 4.5),
    });
  if (!body) {
    // only his eyes and claws show (hiding): no face
  } else if (mood === "cheeky") {
    lines.push("M-20 -2Q-2 16 20 -6");
    fine.push("M-22 -6q1 3 3 5M19 -9q2 2 2 5", "M-34 -74l14 -2M34 -78l-14 6");
  } else if (mood === "happy") {
    lines.push("M-18 -2Q0 16 18 -2");
    fine.push("M-20 -5q1 3 3 4M20 -5q-1 3 -3 4");
  } else if (mood === "laugh") {
    const mouth = "M-20 -4Q0 2 20 -4Q16 20 0 20Q-16 20 -20 -4Z";
    washes.push(
      { c: PAL.ink, o: 0.6, d: mouth },
      { c: PAL.rose, o: 0.95, d: "M-10 15Q0 8 10 15Q6 19 0 19Q-6 19 -10 15Z" },
    );
    lines.push(mouth);
    fine.push("M-34 -78l14 -6M34 -78l-14 -6");
  } else {
    // scared
    lines.push("M-10 8q5 -5 10 0q5 5 10 0");
    fine.push("M-32 -74l14 -6M32 -74l-14 -6");
  }
  return { lines, fine, washes, whites, fills, glints };
}

// ---------------------------------------------------------------------------------------------
// People, facing us, feet at y = 0. Their waist is at y = -62 (Man, Magician) or y = -36 (Girl):
// `upper: true` draws only what is above the waist, for sitting or standing in the canoe.

// inCanoe: standing up in the canoe, his robe hidden below y = -32 (put that on the rim).
// The Eldest Magician, about 150 tall: a long slate-blue robe with an ochre sash, a bald head with
// white tufts, bushy brows, a long white beard down to his sash.
// arms: 'point' (right arm pointing down and out to the right), 'raise' (both arms up high),
// 'lap' (hands together at his waist) or 'beard' (right hand stroking his beard).
const MG_HEAD = oval(0, -128, 12, 14);
const MG_TUFTS = "M-11 -130c-7 -3 -10 3 -6 8M11 -130c7 -3 10 3 6 8";
const MG_ROBE_TOP =
  "M-14 -114C-26 -108 -28 -90 -26 -62L26 -62C28 -90 26 -108 14 -114C6 -117 -6 -117 -14 -114Z";
const MG_ROBE_TOP_LINE =
  "M-26 -62C-28 -90 -26 -108 -14 -114M14 -114C26 -108 28 -90 26 -62";
const MG_SKIRT = "M-26 -62C-30 -40 -34 -18 -36 0L36 0C34 -18 30 -40 26 -62Z";
const MG_SKIRT_LINE =
  "M-26 -62C-30 -40 -34 -18 -36 0L36 0C34 -18 30 -40 26 -62";
const MG_SASH = "M-27 -68L27 -68L27 -60L-27 -60Z";
const MG_BEARD =
  "M-11 -122C-15 -106 -12 -86 -5 -70L0 -62L5 -70C12 -86 15 -106 11 -122C6 -115 -6 -115 -11 -122Z";
const MG_FACE =
  "M-9 -136q4 -4 8 -1M1 -137q4 -3 8 1M0 -128q3 4 0 6M-7 -118q3.5 -3 7 0q3.5 -3 7 0M-4 -108l1 22M4 -108l-1 22M0 -112l0 26";
const MG_ARMS = {
  point: [
    [
      [-18, -106, 12],
      [-26, -86, 11],
      [-28, -68, 10],
    ],
    [
      [18, -106, 12],
      [36, -90, 11],
      [54, -78, 10],
    ],
  ],
  raise: [
    [
      [-18, -108, 12],
      [-34, -126, 11],
      [-42, -152, 10],
    ],
    [
      [18, -108, 12],
      [34, -126, 11],
      [42, -152, 10],
    ],
  ],
  lap: [
    [
      [-18, -106, 12],
      [-26, -86, 11],
      [-14, -72, 10],
    ],
    [
      [18, -106, 12],
      [26, -86, 11],
      [14, -72, 10],
    ],
  ],
  beard: [
    [
      [-18, -106, 12],
      [-26, -86, 11],
      [-28, -68, 10],
    ],
    [
      [18, -106, 12],
      [30, -92, 11],
      [12, -92, 10],
    ],
  ],
};
const handAt = (pts, r) => {
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  return dot(x + ((x - px) / l) * r, y + ((y - py) / l) * r, r);
};

export function magician({
  arms = "point",
  upper = false,
  inCanoe = false,
} = {}) {
  const A = MG_ARMS[arms];
  const armPaths = A.map(limb);
  const hands = A.map((p) => handAt(p, 4.5));
  const out = {
    lines: [MG_HEAD, MG_ROBE_TOP_LINE, ...armPaths, ...hands, MG_BEARD],
    fine: [MG_TUFTS, MG_FACE, "M-27 -68L27 -68M-27 -60L27 -60"],
    washes: [
      { c: PAL.slate, o: 0.7, d: `${MG_ROBE_TOP}${armPaths.join("Z")}Z` },
      { c: PAL.ochre, o: 0.85, d: MG_SASH },
      { ...SKIN, d: `${MG_HEAD}${hands.join("")}` },
    ],
    whites: [
      MG_BEARD,
      "M-12 -133c-5 -1 -6 4 -4 9l3 -1ZM12 -133c5 -1 6 4 4 9l-3 -1Z",
    ],
    fills: [dot(-5, -129, 1.7), dot(5, -129, 1.7)],
    glints: [],
  };
  if (inCanoe) {
    // standing up in the canoe: the robe goes down behind its rim at y = -32
    out.lines.push(
      "M-26 -62C-28 -50 -30 -40 -31 -32M26 -62C28 -50 30 -40 31 -32",
    );
    out.washes.push({
      c: PAL.slate,
      o: 0.7,
      d: "M-26 -62C-28 -50 -30 -40 -31 -32L31 -32C30 -40 28 -50 26 -62Z",
    });
  } else if (!upper) {
    out.lines.push(MG_SKIRT_LINE);
    out.fine.push(
      "M-34 -10C-10 -6 10 -6 34 -10",
      "M-16 0c0 -5 10 -5 10 0M6 0c0 -5 10 -5 10 0",
    );
    out.washes.push(
      { c: PAL.slate, o: 0.7, d: MG_SKIRT },
      { c: PAL.ochre, o: 0.7, d: "M-35 -10C-10 -6 10 -6 35 -10L36 0L-36 0Z" },
    );
  }
  if (arms === "raise")
    out.fine.push("M-54 -166l-6 -6M-48 -172l-2 -8M54 -166l6 -6M48 -172l2 -8");
  return out;
}

// The Man, about 136 tall: short dark hair, bare chest, a terracotta wrap with a zigzag hem.
// arms: 'point' (right arm pointing up and out to the right) or 'paddle' (holding the paddle).
const MN_HEAD = oval(0, -122, 11, 13);
const MN_HAIR =
  "M-11 -124C-13 -138 -4 -140 2 -139C10 -138 13 -132 11 -124C8 -131 -8 -131 -11 -124Z";
const MN_TORSO =
  "M-16 -106C-21 -92 -18 -76 -15 -62L15 -62C18 -76 21 -92 16 -106C8 -110 -8 -110 -16 -106Z";
const MN_TORSO_LINE =
  "M-15 -62C-18 -76 -21 -92 -16 -106C-8 -110 8 -110 16 -106C21 -92 18 -76 15 -62";
const MN_WRAP = "M-16 -66L16 -66L20 -34L-20 -34Z";
const MN_LEGS = [
  limb([
    [-9, -36, 11],
    [-10, -18, 10],
    [-11, -4, 9],
  ]),
  limb([
    [9, -36, 11],
    [10, -18, 10],
    [11, -4, 9],
  ]),
];
const MN_FACE =
  "M-6 -120q2 -1 3 0M3 -120q2 -1 3 0M0 -119q2 3 0 5M-4 -112q4 3 8 0";
const MN_ARMS = {
  point: [
    [
      [-15, -102, 9],
      [-21, -84, 8],
      [-22, -66, 7],
    ],
    [
      [15, -102, 9],
      [32, -110, 8],
      [52, -122, 7],
    ],
  ],
  paddle: [
    [
      [-15, -102, 9],
      [-24, -90, 8],
      [-12, -92, 7],
    ],
    [
      [15, -102, 9],
      [22, -82, 8],
      [10, -68, 7],
    ],
  ],
};

export function man({ arms = "point", upper = false } = {}) {
  const A = MN_ARMS[arms];
  const armPaths = A.map(limb);
  const hands = A.map((p) => handAt(p, 4));
  const out = {
    lines: [MN_HEAD, MN_HAIR, MN_TORSO_LINE, ...armPaths, ...hands],
    fine: [MN_FACE, "M-4 -96q4 2 8 0"],
    washes: [
      {
        ...SKIN,
        d: `${MN_HEAD}${MN_TORSO}${armPaths.join("Z")}Z${hands.join("")}`,
      },
      { c: PAL.ink, o: 0.7, d: MN_HAIR },
      { c: PAL.rose, o: 0.7, d: dot(-7, -115, 2.6) + dot(7, -115, 2.6) },
    ],
    whites: [],
    fills: [dot(-4.5, -120, 1.5), dot(4.5, -120, 1.5)],
    glints: [],
  };
  if (!upper) {
    out.lines.push(
      MN_WRAP,
      ...MN_LEGS,
      "M-18 0c0 -5 9 -6 10 -1M8 -1c1 -5 10 -4 10 1",
    );
    out.fine.push("M-19 -38l5 4l5 -4l5 4l5 -4l5 4l5 -4l5 4");
    out.washes.push(
      { ...SKIN, d: MN_LEGS.join("Z") + "Z" },
      { c: PAL.terracotta, o: 0.8, d: MN_WRAP },
    );
  } else {
    out.washes.push({
      c: PAL.terracotta,
      o: 0.8,
      d: "M-16 -66L16 -66L16 -62L-16 -62Z",
    });
    out.fine.push("M-16 -66L16 -66");
  }
  if (arms === "point") out.fine.push("M56 -124l9 -5");
  return out;
}

// The Little Girl-Daughter, about 90 tall: dark hair in two short plaits tied with red, a red dress.
// arms: 'point' (right arm pointing up and out to the right), 'hold' (hands on the canoe's sides) or
// 'none' (the picture draws her hands itself).
const GL_HEAD = oval(0, -70, 11, 12);
const GL_HAIR = "M-12 -70C-14 -86 14 -86 12 -70C8 -79 -8 -79 -12 -70Z";
const GL_PLAITS = [
  limb([
    [-10, -74, 6],
    [-14, -62, 5],
    [-15, -52, 4.5],
  ]),
  limb([
    [10, -74, 6],
    [14, -62, 5],
    [15, -52, 4.5],
  ]),
];
const GL_BUNCHES = GL_PLAITS.join("Z") + "Z";
const GL_TIES = dot(-15, -51, 3) + dot(15, -51, 3);
const GL_TOP =
  "M-8 -58C-12 -50 -14 -42 -15 -36L15 -36C14 -42 12 -50 8 -58C4 -60 -4 -60 -8 -58Z";
const GL_TOP_LINE =
  "M-15 -36C-14 -42 -12 -50 -8 -58C-4 -60 4 -60 8 -58C12 -50 14 -42 15 -36";
const GL_SKIRT = "M-15 -36L-20 -20L20 -20L15 -36Z";
const GL_LEGS = [
  limb([
    [-6, -22, 7],
    [-7, -10, 6.5],
    [-7, -3, 6],
  ]),
  limb([
    [6, -22, 7],
    [7, -10, 6.5],
    [7, -3, 6],
  ]),
];
const GL_FACE = "M0 -68q1.5 2 0 3M-3 -63q3 2.5 6 0";
const GL_ARMS = {
  point: [
    [
      [-7, -54, 6],
      [-12, -44, 5.5],
      [-13, -36, 5],
    ],
    [
      [7, -54, 6],
      [20, -60, 5.5],
      [32, -68, 5],
    ],
  ],
  hold: [
    [
      [-7, -54, 6],
      [-14, -46, 5.5],
      [-16, -38, 5],
    ],
    [
      [7, -54, 6],
      [14, -46, 5.5],
      [16, -38, 5],
    ],
  ],
};

export function girl({ arms = "point", upper = false } = {}) {
  const A = GL_ARMS[arms] ?? [];
  const armPaths = A.map(limb);
  const hands = A.map((p) => handAt(p, 3));
  const out = {
    lines: [GL_HEAD, GL_HAIR, ...GL_PLAITS, GL_TOP_LINE, ...armPaths, ...hands],
    fine: [GL_FACE, GL_TIES],
    washes: [
      {
        ...SKIN,
        d: `${GL_HEAD}${armPaths.join("Z")}${armPaths.length ? "Z" : ""}${hands.join("")}`,
      },
      { c: PAL.ink, o: 0.7, d: GL_HAIR + GL_BUNCHES },
      { c: PAL.red, o: 0.75, d: GL_TOP },
      { c: PAL.red, o: 0.9, d: GL_TIES },
      { c: PAL.rose, o: 0.75, d: dot(-6.5, -64, 2.4) + dot(6.5, -64, 2.4) },
    ],
    whites: [],
    fills: [dot(-4, -69, 1.5), dot(4, -69, 1.5)],
    glints: [],
  };
  if (!upper) {
    out.lines.push(
      "M-15 -36L-20 -20L20 -20L15 -36",
      ...GL_LEGS,
      "M-12 0c0 -4 7 -5 8 -1M4 -1c1 -4 8 -4 8 1",
    );
    out.washes.push(
      { c: PAL.red, o: 0.75, d: GL_SKIRT },
      { ...SKIN, d: GL_LEGS.join("Z") + "Z" },
    );
  }
  if (arms === "point") out.fine.push("M35 -70l7 -4");
  return out;
}

// ---------------------------------------------------------------------------------------------
// The little canoe, a dugout seen from the side, the middle of its rim at (0, 0), about 210 long;
// its ends curl up a little. People sit with their waist on the rim.
const CN_HULL =
  "M-106 -16C-96 -2 -84 10 -60 14L60 14C84 10 96 -2 106 -16C80 -4 40 0 0 0C-40 0 -80 -4 -106 -16Z";
export function canoe() {
  return {
    lines: [CN_HULL],
    fine: ["M-94 -6C-60 4 60 4 94 -6", "M-50 8q10 2 20 0M10 9q12 2 24 0"],
    washes: [
      { c: PAL.ochre, o: 0.8, d: CN_HULL },
      {
        c: PAL.terracotta,
        o: 0.45,
        d: "M-94 -6C-60 4 60 4 94 -6C90 2 80 10 60 14L-60 14C-80 10 -90 2 -94 -6Z",
      },
    ],
  };
}

/** The paddle, held from (x1, y1) at the top to the middle of its blade at (x2, y2). */
export function paddle(x1, y1, x2, y2) {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const blade = transformPath(
    "M-16 0C-10 -7 10 -7 18 0C10 7 -10 7 -16 0Z",
    `translate(${x2} ${y2}) rotate(${f(a)})`,
  );
  const l = Math.hypot(x2 - x1, y2 - y1);
  const bx = x2 - ((x2 - x1) / l) * 16;
  const by = y2 - ((y2 - y1) / l) * 16;
  return {
    lines: [`M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}`, blade],
    washes: [{ c: PAL.ochre, o: 0.85, d: blade }],
  };
}

// ---------------------------------------------------------------------------------------------
// The Moon, round and kind, with a sleepy smiling face; centre (0, 0), radius r. It is a hole in the
// night sky (see night()), washed pale ochre.
export function moon(r = 34, face = true) {
  const k = r / 34;
  const t = `scale(${k})`;
  const out = {
    lines: [dot(0, 0, r)],
    fine: face
      ? [tr("M-16 -6q6 5 11 0M5 -6q6 5 11 0M-10 10q10 8 20 0", t)]
      : [],
    washes: [{ c: PAL.ochre, o: 0.35, d: dot(0, 0, r) }],
  };
  if (face)
    out.washes.push({
      c: PAL.rose,
      o: 0.6,
      d: tr(dot(-17, 6, 4.5) + dot(17, 6, 4.5), t),
    });
  return out;
}

/**
 * The night sea as a vignette with cream paper all round: a slate sky down to the horizon and a
 * darker sea below it, both with soft wobbly edges. holes: path data left unpainted in the sky (the
 * Moon). Returns washes.
 */
export function night({
  top = 16,
  horizon = 150,
  bottom = 286,
  left = 14,
  right = 386,
  holes = "",
} = {}) {
  const [l, r, t, b, h] = [left, right, top, horizon, bottom];
  const m = t + Math.round((b - t) * 0.62); // where the darker top of the sky fades out
  // rounded, a little uneven, so the cream paper shows all round like a vignette
  const corners = `M${l + 30} ${t + 6}C${l + 120} ${t - 4} ${r - 140} ${t + 4} ${r - 30} ${t + 2}C${r - 4} ${t + 4} ${r + 2} ${t + 30} ${r - 2} ${t + 60}`;
  const sky = `${corners}C${r - 4} ${b - 60} ${r + 2} ${b - 20} ${r} ${b}L${l} ${b}C${l - 2} ${b - 40} ${l + 4} ${t + 80} ${l + 2} ${t + 40}C${l} ${t + 14} ${l + 12} ${t + 6} ${l + 30} ${t + 6}Z`;
  const top2 = `${corners}C${r - 2} ${m - 20} ${r} ${m - 4} ${r - 20} ${m}C${r - 90} ${m + 12} ${r - 160} ${m - 8} ${l + 160} ${m + 4}C${l + 100} ${m + 12} ${l + 40} ${m - 6} ${l + 4} ${m + 4}C${l} ${m - 30} ${l + 4} ${t + 20} ${l + 30} ${t + 6}Z`;
  const sea = `M${l} ${b}L${r} ${b}C${r + 4} ${b + 40} ${r - 2} ${h - 50} ${r - 6} ${h - 22}C${r - 10} ${h - 4} ${r - 40} ${h - 2} ${r - 80} ${h - 4}C${r - 160} ${h + 4} ${l + 120} ${h - 4} ${l + 40} ${h - 2}C${l + 10} ${h} ${l + 2} ${h - 16} ${l + 2} ${h - 40}C${l + 2} ${b + 40} ${l - 2} ${b + 20} ${l} ${b}Z`;
  const rule = holes ? "evenodd" : undefined;
  return [
    // only a light wash in the sky, darker at the top, so the characters stay bright against it
    { c: PAL.sky, o: 0.34, d: sky + holes, rule },
    { c: PAL.slate, o: 0.14, d: top2 + holes, rule },
    { c: PAL.slate, o: 0.6, d: sea },
    { c: PAL.sky, o: 0.45, d: sea },
  ];
}

/** Paper-coloured little stars (for glints): crosses at the given points. */
export const stars = (pts) =>
  pts
    .map(
      ([x, y, s = 3]) =>
        `M${x - s} ${y}L${x} ${y - 0.8}L${x + s} ${y}L${x} ${y + 0.8}ZM${x} ${y - s}L${x + 0.8} ${y}L${x} ${y + s}L${x - 0.8} ${y}Z`,
    )
    .join("");

/** A wavy sea line from x1 to x2 at height y (crests every `w`). */
export function waves(x1, x2, y, w = 30, h = 6) {
  let d = `M${x1} ${y}`;
  for (let x = x1; x < x2; x += w)
    d += `C${f(x + w * 0.3)} ${f(y - h)} ${f(x + w * 0.7)} ${f(y - h)} ${f(Math.min(x + w, x2))} ${y}`;
  return d;
}

/**
 * The three in the canoe, in the canoe's own coordinates (waists on its rim): the Man at the back
 * paddling, the Eldest Magician in the middle (seated, or standing up tall with his arms raised) and
 * the Little Girl-Daughter at the front. Leave out the Magician with magician: false.
 */
export function crew({ magician: mg = "sit", manArms = "paddle" } = {}) {
  const parts = [
    place(
      merge(
        man({ arms: manArms, upper: true }),
        manArms === "paddle" ? paddle(-28, -110, 52, -30) : {},
      ),
      "translate(-64 60)",
    ),
    place(girl({ arms: "hold", upper: true }), "translate(64 33)"),
  ];
  if (mg === "sit")
    parts.push(
      place(magician({ arms: "lap", upper: true }), "translate(-2 61)"),
    );
  if (mg === "stand")
    parts.push(
      place(magician({ arms: "raise", inCanoe: true }), "translate(-2 31)"),
    );
  return merge(...parts);
}
