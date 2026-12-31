import { PAL, transformPath } from "../lib.mjs";
import {
  at,
  compose,
  dot,
  f,
  limb,
  merge,
  place,
} from "../stone-soup/characters.mjs";
import { LION_T, lion as lionFull } from "../androcles-and-lion/characters.mjs";
import { F_ARMS, farmer as farmerBase } from "../puss-in-boots/characters.mjs";

// The Fox and the Horse: the old brown Horse, the little red Fox, the big golden Lion and the
// farmer, shared by the five pictures. Each is drawn once here and placed in each picture with a
// transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
//
// The Lion is the lion of Androcles and the Lion (../androcles-and-lion/characters.mjs), the farmer
// is the straw-hatted farmer of Puss in Boots (../puss-in-boots/characters.mjs), and the Fox is the red
// fox of The Fox and the Cat (same shapes, redrawn here so that he can lift a paw and turn his head).
// The Horse is new. Feet are at y = 0; the Horse and the Fox face right (flip with scale(-1 1)).

export { at, compose, dot, merge, place };

const Z = (d) => `${d}Z`;

// =============================================================================================
// THE HORSE: old and brown, with a dipped back, a dark shaggy mane, a long dark tail and a grey
// muzzle. Standing he is about 210 long (tail included) and 150 tall at the withers.
// =============================================================================================

const brown = (d, o = 1) => [
  { c: PAL.terracotta, o: 0.8 * o, d },
  { c: PAL.slate, o: 0.22 * o, d },
];
const dark = (d) => [
  { c: PAL.terracotta, o: 0.85, d },
  { c: PAL.ink, o: 0.4, d },
];

// The head, side on, nose to the right, its joint with the neck (the poll) at (0,0), about 60 long:
// a brown head and a grey muzzle that share the line at x ≈ 34.
const hHead =
  "M-4 -13C8 -18 24 -17 36 -13C48 -9 57 -3 57 5C57 13 49 17 39 15C26 13 8 13 -6 11C-13 6 -12 -7 -4 -13Z";
const hHeadBack =
  "M-4 -13C8 -18 24 -17 36 -13C31 -4 31 7 36 14.6C26 13 8 13 -6 11C-13 6 -12 -7 -4 -13Z";
const hMuzzle =
  "M36 -13C48 -9 57 -3 57 5C57 13 49 17 39 15L36 14.6C31 7 31 -4 36 -13Z";
const hEars = "M-2 -13L-10 -31L5 -16M5 -15L4 -33L13 -16";
const hInnerEars = "M-3 -16L-8 -27L2 -17ZM6 -17L5.5 -28L10.5 -17Z";
const hForelock = "M2 -15C0 -8 6 -4 10 -2C10 -8 8 -12 6 -15Z";
const hNostril = "M49 1q3 -3 5 1";
// grey hairs round his old eye, and a soft lower lip
const hWrinkles = "M4 -3q-2 3 0 6M14 -11q4 -2 8 0";
const H_EYE = [14, -4];

/** Eyes and mouth: mood 'sad' (lids half down, brow up, lip drooping), 'shut' (pretending: eyes tight
 * shut, keeping very still), 'proud' (eye open and bright, a smile), 'wink' (one eye open, smiling). */
function horseHead({ mood = "sad" } = {}) {
  const [ex, ey] = H_EYE;
  const out = {
    lines: [hHead, hEars],
    fine: [hNostril, hWrinkles, hForelock],
    washes: [
      ...brown(hHeadBack),
      { c: PAL.grey, o: 0.95, d: hMuzzle },
      ...brown(hEars + "Z"),
      { c: PAL.rose, o: 0.6, d: hInnerEars },
      ...dark(hForelock),
    ],
    whites: [],
    fills: [],
    glints: [],
  };
  if (mood === "sad") {
    out.fine.push(
      "M8 -6.5C11 -5 17 -5 20 -6.5",
      "M7 -12q5 -4 11 -3",
      "M40 13q4 4 10 2",
    );
    out.whites.push(`M8.6 -6C11 -5 17 -5 19.4 -6C19 0 9 0 8.6 -6Z`);
    out.fills.push(dot(ex, ey - 0.4, 2.3));
    out.fine.push("M8 -6C8 -1 20 -1 20 -6");
  } else if (mood === "shut") {
    out.fine.push(
      "M8 -4q6 3 12 0M9 -1l-2 2M13 0l0 2.5M17 -1l2 2",
      "M8 -10q6 -3 11 0",
      "M41 11q5 2 10 0",
    );
  } else {
    out.lines.push(dot(ex, ey, 4.3));
    out.whites.push(dot(ex, ey, 4.3));
    out.fills.push(dot(ex + 1.2, ey + 0.3, 2.4));
    out.glints.push(dot(ex + 0.4, ey - 0.6, 0.8));
    out.fine.push("M9 -12q5 -3 11 -1", "M40 10q6 4 12 0");
  }
  return out;
}

// The body, side on: a long barrel with the dipped back of an old horse.
const hBody =
  "M64 -106C58 -122 46 -130 34 -129C18 -127 8 -114 -8 -114C-26 -114 -38 -127 -56 -127C-74 -127 -86 -113 -86 -96C-86 -84 -80 -76 -70 -72C-40 -70 10 -72 42 -74C60 -76 70 -90 64 -106Z";
const hRibs = "M-20 -98q6 6 4 14M-10 -100q6 6 4 14M-40 -112q10 -2 16 4";
const H_LEGS = {
  stand: [
    [
      [-46, -75, 20],
      [-40, -52, 13],
      [-48, -34, 9],
      [-47, -6, 8],
    ],
    [
      [30, -75, 18],
      [30, -50, 11],
      [32, -30, 9],
      [32, -6, 8],
    ],
    [
      [-64, -75, 24],
      [-58, -52, 14],
      [-66, -34, 10],
      [-64, -6, 9],
    ],
    [
      [46, -76, 20],
      [46, -50, 12],
      [48, -30, 10],
      [48, -6, 9],
    ],
  ],
  // trotting: the near front leg and the far hind leg up, the others on the ground
  trot: [
    [
      [-46, -75, 20],
      [-52, -54, 13],
      [-70, -40, 9],
      [-82, -28, 8],
    ],
    [
      [30, -75, 18],
      [22, -50, 11],
      [16, -30, 9],
      [10, -6, 8],
    ],
    [
      [-64, -75, 24],
      [-56, -52, 14],
      [-58, -34, 10],
      [-50, -6, 9],
    ],
    [
      [46, -76, 20],
      [66, -64, 12],
      [62, -46, 10],
      [72, -38, 9],
    ],
  ],
};
/** A dark hoof at the end of a leg. */
function hoof(pts) {
  const [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const l = Math.hypot(x - px, y - py);
  const [ux, uy] = [(x - px) / l, (y - py) / l];
  const [nx, ny] = [-uy, ux];
  const p = (a, b) => `${f(x + nx * a + ux * b)} ${f(y + ny * a + uy * b)}`;
  return `M${p(-5.5, -2)}L${p(5.5, -2)}L${p(7, 7)}L${p(-6.5, 7)}Z`;
}

// The neck: its top line (a cubic from the withers to the poll), its underside, and the closed
// shape for the wash. Both lines stop at the head, which is placed at the poll with `head`.
const NECKS = {
  // head hung low and sad
  low: {
    top: [
      [28, -128],
      [56, -134],
      [86, -112],
      [99, -87],
    ],
    under: "M62 -98C70 -90 74 -84 78 -76",
    head: "translate(90 -76) rotate(58)",
  },
  // head held high and proud
  up: {
    top: [
      [28, -128],
      [48, -136],
      [64, -152],
      [73, -172],
    ],
    under: "M64 -104C72 -120 70 -140 62 -152",
    head: "translate(72 -160) rotate(22)",
  },
  // lying flat
  lie: {
    top: [
      [26, -64],
      [50, -62],
      [74, -52],
      [89, -40],
    ],
    under: "M44 -18C60 -16 74 -15 85 -15",
    head: "translate(92 -26) rotate(4)",
  },
};
const bez = ([p0, p1, p2, p3], t) => {
  const u = 1 - t;
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map(
    (i) => k[0] * p0[i] + k[1] * p1[i] + k[2] * p2[i] + k[3] * p3[i],
  );
};
const neckTop = (top) =>
  `M${top[0].join(" ")}C${top
    .slice(1)
    .map((p) => p.join(" "))
    .join(" ")}`;
function neckOf(n) {
  const top = neckTop(n.top);
  const under = n.under;
  // the wash, drawn the same way round as the body so that the two never cancel: up the underside,
  // back along the top line, and in under the withers
  const [p0, p1, p2, p3] = n.top;
  const u = under.match(/-?\d+(\.\d+)?/g).map(Number);
  const wash = `${under}L${p3.join(" ")}C${p2.join(" ")} ${p1.join(" ")} ${p0.join(" ")}L${p0[0] + 12} ${u[1] + 4}Z`;
  return { top, under, wash };
}
/** The mane: dark locks hanging from the top line of the neck down over its near side. */
function maneFor(n) {
  const N = 9;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = 0.04 + (i / N) * 0.9;
    const [x, y] = bez(n.top, t);
    const [x2, y2] = bez(n.top, t + 0.01);
    const l = Math.hypot(x2 - x, y2 - y);
    // the normal pointing into the neck (downwards on the page)
    let [nx, ny] = [-(y2 - y) / l, (x2 - x) / l];
    if (ny < 0) [nx, ny] = [-nx, -ny];
    pts.push([x, y, nx, ny]);
  }
  let d = `M${f(pts[0][0] - pts[0][2] * 3)} ${f(pts[0][1] - pts[0][3] * 3)}`;
  for (const [x, y, nx, ny] of pts.slice(1))
    d += `L${f(x - nx * 4)} ${f(y - ny * 4)}`;
  // back along the ragged ends of the locks
  for (let i = N; i >= 0; i--) {
    const [x, y, nx, ny] = pts[i];
    const deep = i % 2 ? 15 : 9;
    d += `L${f(x + nx * deep - ny * 3)} ${f(y + ny * deep + nx * 3)}`;
  }
  return `${d}Z`;
}

const TAILS = {
  // hanging down to his hocks, swishing a little
  hang: [
    [-84, -104, 12],
    [-98, -92, 17],
    [-104, -62, 19],
    [-100, -30, 15],
    [-94, -10, 9],
  ],
};
function tailShape(pts) {
  const d = limb(pts);
  const strands = [];
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y, w] = pts[i];
    strands.push(`M${f(x - w * 0.25)} ${f(y - 6)}q${f(-2)} 10 ${f(1)} 18`);
  }
  return { d, strands: strands.join("") };
}

/**
 * The old Horse standing (hooves at y = 0, facing right). legs: 'stand' | 'trot'. neck: 'low' (head
 * hung, sad) | 'up' (proud). mood: as for horseHead. tail: a centreline of [x, y, width] points
 * (TAILS.hang by default), for example stretched out behind him to whatever he is pulling.
 */
export function horse({
  legs = "stand",
  neck = "low",
  mood = "sad",
  tail = TAILS.hang,
} = {}) {
  const L = H_LEGS[legs].map(limb);
  const hooves = H_LEGS[legs].map(hoof);
  const N = NECKS[neck];
  const nk = neckOf(N);
  const mane = maneFor(N);
  const T = tailShape(tail);
  const head = place(horseHead({ mood }), N.head);
  const body = {
    lines: [L[0], L[1], T.d, hBody, nk.top, nk.under, L[2], L[3], mane],
    fine: [hRibs, T.strands, "M-62 -40l6 3M-44 -40l6 3M46 -36l7 0M32 -36l7 0"],
    washes: [
      ...brown(Z(L[0]) + Z(L[1]), 1.1),
      ...dark(Z(T.d)),
      ...brown(hBody + nk.wash),
      ...brown(Z(L[2]) + Z(L[3])),
      { c: PAL.ink, o: 0.75, d: hooves.join("") },
      ...dark(mane),
      // a paler belly
      {
        c: PAL.ochre,
        o: 0.3,
        d: "M-70 -74C-40 -72 10 -74 42 -76C30 -82 -40 -84 -70 -74Z",
      },
    ],
    once: [],
    whites: [],
    fills: [],
    glints: [],
  };
  return merge(body, head);
}
export { TAILS };
/** Where the root of his tail is (the tail starts there). */
export const H_RUMP = [-84, -104];

// ---------------------------------------------------------------------------------------------
// The Horse lying flat on his side, pretending (about 220 long), seen a little from above: his back
// at the top, his four legs stretched stiffly out towards us, his head laid flat on the grass to the
// right, eyes shut. The ground under him is y = 0. His ear (for whispering into) is at H_LIE_EAR; his
// tail lies on the grass to the left, from H_LIE_TAIL.
const lieBody =
  "M50 -36C48 -58 22 -70 -18 -70C-56 -70 -92 -62 -96 -40C-98 -18 -72 -8 -30 -8C10 -8 52 -14 50 -36Z";
const LIE_LEGS = [
  [
    [-64, -18, 20],
    [-50, 0, 12],
    [-38, 14, 9],
    [-24, 30, 8],
  ],
  [
    [-80, -20, 20],
    [-68, 2, 12],
    [-58, 18, 9],
    [-46, 34, 8],
  ],
  [
    [16, -18, 18],
    [30, 0, 11],
    [42, 14, 9],
    [56, 30, 8],
  ],
  [
    [30, -16, 18],
    [44, 2, 11],
    [56, 18, 9],
    [70, 34, 8],
  ],
];
const LIE_HEAD = NECKS.lie.head;
export const H_LIE_EAR = at(-2, -24, LIE_HEAD);
export const H_LIE_TAIL = [-94, -44];
export function horseLying({
  tail = [
    [-92, -46, 12],
    [-112, -56, 16],
    [-136, -60, 17],
    [-158, -58, 13],
    [-174, -50, 8],
  ],
} = {}) {
  const L = LIE_LEGS.map(limb);
  const hooves = LIE_LEGS.map(hoof);
  const nk = neckOf(NECKS.lie);
  const mane = maneFor(NECKS.lie);
  const T = tailShape(tail);
  const head = place(horseHead({ mood: "shut" }), LIE_HEAD);
  return merge(
    {
      lines: [L[1], L[0], T.d, lieBody, nk.top, nk.under, mane, L[2], L[3]],
      fine: ["M-40 -50q10 -2 18 4M-10 -54q10 -2 18 4", T.strands],
      washes: [
        ...brown(Z(L[1]) + Z(L[0]), 1.1),
        ...dark(Z(T.d)),
        ...brown(lieBody + nk.wash),
        ...brown(Z(L[2]) + Z(L[3])),
        { c: PAL.ink, o: 0.75, d: hooves.join("") },
        ...dark(mane),
        {
          c: PAL.ochre,
          o: 0.3,
          d: "M-80 -16C-50 -10 10 -10 44 -16C20 -22 -50 -24 -80 -16Z",
        },
      ],
    },
    head,
  );
}

// =============================================================================================
// THE FOX: the red fox of The Fox and the Cat (same shapes), with black stockings, a white bib and
// a big white-tipped bushy tail. Feet at y = 0, facing right, about 165 long and 135 tall: the
// pictures place him at about 0.55 of that.
// =============================================================================================
const fBack = "M31 -93C22 -78 -6 -70 -36 -66C-50 -63 -56 -50 -50 -38";
const fBelly = "M-28 -35C-14 -29 4 -30 18 -37";
const fChest = "M38 -88C62 -82 64 -50 42 -38";
const fHeadShape =
  "M30 -93C28 -106 38 -115 50 -113L77 -119C78 -113 72 -106 63 -101C56 -91 45 -85 37 -87C33 -88 30 -90 30 -93Z";
const fEars = "M33 -105L26 -128L42 -111M42 -112L48 -135L55 -114";
const fInnerEars = "M32 -109L29 -121L37 -112ZM45 -114L48 -126L51 -115Z";
const fCheek =
  "M37 -89C47 -85 58 -94 66 -104C58 -98 50 -96 44 -96C39 -96 37 -93 37 -89Z";
const fBib = "M38 -88C58 -81 60 -54 43 -41C33 -52 30 -70 38 -88Z";
const fTail = limb([
  [-44, -58, 16],
  [-62, -64, 22],
  [-78, -78, 24],
  [-84, -96, 18],
  [-80, -112, 9],
]);
const fTailTip =
  "M-87 -100C-88 -108 -85 -116 -80 -118C-76 -114 -74 -108 -75 -102C-79 -100 -83 -99 -87 -100Z";
const fFur =
  "M-10 -60l6 3M4 -64l6 3M-60 -70l7 -2M-72 -84l7 -1M44 -64l4 3M44 -54l4 3";
const NECK = [33, -92];
export const FOX_LEGS = {
  stand: [
    [
      [-42, -44, 16],
      [-44, -22, 9],
      [-45, -2, 7],
    ],
    [
      [-26, -38, 10],
      [-25, -20, 7],
      [-26, -2, 7],
    ],
    [
      [22, -42, 10],
      [23, -20, 7],
      [23, -2, 7],
    ],
    [
      [36, -42, 10],
      [37, -20, 7],
      [39, -2, 7],
    ],
  ],
};
// the near front paw lifted: 'pull' (held out in front at chest height, pulling on something),
// 'point' (raised up in front, pointing the way)
export const FOX_PAW = {
  pull: [
    [38, -44, 10],
    [58, -50, 8],
    [80, -50, 7],
  ],
  point: [
    [38, -44, 10],
    [58, -62, 8],
    [78, -82, 7],
  ],
};
/** Where the near front paw ends. */
export const foxPaw = (pose) =>
  FOX_PAW[pose][FOX_PAW[pose].length - 1].slice(0, 2);

/**
 * The Fox. mood: 'sly' (eye shut in a clever smile, as in The Fox and the Cat), 'bright' (eye wide
 * open and shining, a grin), 'whisper' (eye open, mouth a little "o"). paw: null or a FOX_PAW key.
 * nod: turns his head about his neck (degrees; + is nose down). back: his head turned right round,
 * looking back over his shoulder. legs: false when they are hidden behind something.
 */
export function fox({
  mood = "sly",
  paw = null,
  nod = 0,
  back = false,
  legs: withLegs = true,
} = {}) {
  const legs = withLegs
    ? FOX_LEGS.stand
        .map((p, i) => (i === 3 && paw ? FOX_PAW[paw] : p))
        .map(limb)
    : [];
  const socks = !withLegs
    ? ""
    : [
        "M-49 -18L-41 -18L-41 0L-49 0Z",
        "M-30 -16L-22 -16L-22 0L-30 0Z",
        "M19 -16L27 -16L27 0L19 0Z",
        paw ? "" : "M35 -16L43 -16L43 0L35 0Z",
      ].join("");
  // a black-stockinged paw at the end of a lifted leg
  const pawEnd = paw ? dot(...foxPaw(paw), 5) : "";
  const t = [
    back ? `translate(${2 * NECK[0] - 6} 0) scale(-1 1)` : "",
    nod ? `rotate(${nod} ${NECK[0]} ${NECK[1]})` : "",
  ]
    .join(" ")
    .trim();
  const turn = (d) => (t ? transformPath(d, t) : d);
  const head = { fine: [], whites: [], fills: [], washes: [] };
  if (mood === "sly")
    head.fine.push(
      "M71 -108Q64 -100 55 -100",
      "M45 -105q4 -3 8 0",
      "M44 -111q5 -3 10 -1",
    );
  else if (mood === "bright") {
    head.fine.push(
      dot(49, -104, 3.6),
      "M43 -112q6 -4 12 -1",
      "M72 -108Q64 -98 54 -101",
    );
    head.whites.push(dot(49, -104, 3.6));
    head.fills.push(dot(50.2, -104, 2));
  } else {
    head.fine.push(dot(49, -104, 3.6), "M43 -111q6 -4 12 -2");
    head.whites.push(dot(49, -104, 3.6));
    head.fills.push(dot(50.4, -103.6, 2), dot(66, -104, 2.1));
  }
  return {
    lines: [
      fTail,
      ...legs,
      fBack,
      fBelly,
      fChest,
      turn(fHeadShape),
      turn(fEars),
    ],
    fine: [
      turn(fCheek),
      ...head.fine.map(turn),
      fFur,
      "M-75 -102C-80 -101 -84 -100 -87 -100",
      ...(paw ? [pawEnd] : []),
    ],
    once: [],
    washes: [
      {
        c: PAL.terracotta,
        o: 0.85,
        d: `${fBack}L-28 -35C-14 -29 4 -30 18 -37L42 -38C64 -50 62 -82 38 -88Z${turn(fHeadShape)}${turn(fEars)}Z${fTail}Z${legs.map(Z).join("")}`,
      },
      { c: PAL.red, o: 0.25, d: `${fTail}Z${legs[0] ?? ""}Z` },
      { c: PAL.ink, o: 0.6, d: `${turn(fInnerEars)}${socks}${pawEnd}` },
      { c: PAL.rose, o: 0.55, d: turn(dot(50, -95, 3.2)) },
    ],
    whites: [fBib, fTailTip, turn(fCheek), ...head.whites.map(turn)],
    fills: [turn(dot(76.5, -117.5, 2.8)), ...head.fills.map(turn)],
    glints: [],
  };
}

// =============================================================================================
// THE LION (from Androcles and the Lion): big and golden with a shaggy terracotta mane. lion(opts)
// as there (feet at y = 0, his face at x = 0 when lying). Here also mood 'doze': eyes half closed
// under heavy lids, a calm smile (he thinks he will soon have a horse for dinner), and 'cross':
// brows down, mouth open in a roar.
// =============================================================================================
const lionUnits = (ch) => place(ch, LION_T);
export function lion({ mood = "happy", ...opts } = {}) {
  if (mood !== "doze" && mood !== "cross") return lionFull({ mood, ...opts });
  const base = lionFull({ ...opts, mood: "none" });
  const extra =
    mood === "doze"
      ? {
          lines: [
            "M176 142C176 137 189 137 189 142C189 149 176 149 176 142ZM205 142C205 137 218 137 218 142C218 149 205 149 205 142Z",
          ],
          fine: [
            "M174 141L191 141M203 141L220 141",
            "M172 131Q180 127 188 129M206 129Q214 127 222 131",
            "M197 174L197 179M184 182Q197 192 210 182",
          ],
          washes: [],
          whites: [
            "M177 142L188 142C188 148 177 148 177 142ZM206 142L217 142C217 148 206 148 206 142Z",
          ],
          fills: [dot(182.5, 144.5, 2.4), dot(211.5, 144.5, 2.4)],
        }
      : {
          lines: [
            "M176 142C176 134 189 134 189 142C189 150 176 150 176 142ZM205 142C205 134 218 134 218 142C218 150 205 150 205 142Z",
          ],
          fine: ["M171 128L191 136M223 128L203 136", "M197 174L197 178"],
          washes: [
            {
              c: PAL.red,
              o: 0.85,
              d: "M182 180C186 176 208 176 212 180C212 192 204 198 197 198C190 198 182 192 182 180Z",
            },
          ],
          whites: [
            "M177 142C177 135 188 135 188 142C188 149 177 149 177 142ZM206 142C206 135 217 135 217 142C217 149 206 149 206 142Z",
            "M186 179L189 184L192 179ZM202 179L205 184L208 179Z",
          ],
          fills: [dot(184.5, 142.5, 2.8), dot(209.5, 142.5, 2.8)],
        };
  if (mood === "cross")
    extra.lines.push(
      "M182 180C186 176 208 176 212 180C212 192 204 198 197 198C190 198 182 192 182 180Z",
    );
  const [hx, hy] = { lie: [197, 150], sit: [197, 96] }[opts.pose ?? "lie"] ?? [
    276, 96,
  ];
  return merge(
    base,
    lionUnits(place(extra, `translate(${hx - 197} ${hy - 150})`)),
  );
}
export { LION_T };

// =============================================================================================
// THE FARMER (from Puss in Boots, the second farmer there): a straw hat, a sky-blue shirt with
// rolled-up sleeves, a red neckerchief and slate trousers. Here with both arms flung up in surprise,
// eyes wide and mouth an "o".
// =============================================================================================
export const FARMER_ARMS = {
  down: F_ARMS.down,
  up: [
    [
      [-20, -98, 9],
      [-34, -112, 8.5],
      [-40, -128, 8.5],
      [-42, -138, 8.5],
    ],
    [
      [20, -98, 9],
      [34, -112, 8.5],
      [40, -128, 8.5],
      [42, -138, 8.5],
    ],
  ],
};
export function farmer({ mood = "wow", arms = FARMER_ARMS.up, tilt = 0 } = {}) {
  return farmerBase({ kind: 2, mood, arms, tilt });
}

/** A plain wooden pitchfork, its middle at (0,0), the prongs up (about 120 long). */
export function pitchfork() {
  const h = limb([
    [0, 56, 4],
    [0, 0, 4],
    [0, -46, 4],
  ]);
  return {
    lines: [h, "M-9 -46L9 -46M-9 -46L-9 -66M0 -46L0 -68M9 -46L9 -66"],
    washes: [
      { c: PAL.ochre, o: 0.8, d: Z(h) },
      { c: PAL.terracotta, o: 0.3, d: Z(h) },
      { c: PAL.slate, o: 0.6, d: "M-10 -48L10 -48L10 -44L-10 -44Z" },
    ],
  };
}

// =============================================================================================
// THE FOREST: a leafy tree (trunk foot at 0,0), h tall with a crown r wide, and a low bush.
// =============================================================================================
/** A bumpy closed outline round (cx, cy), radii rx, ry, with n bumps. */
function bumpy(cx, cy, rx, ry, n, k = 1.18) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const [x, y] = [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    if (i === 0) d += `M${f(x)} ${f(y)}`;
    else {
      const am = a - Math.PI / n;
      d += `Q${f(cx + Math.cos(am) * rx * k)} ${f(cy + Math.sin(am) * ry * k)} ${f(x)} ${f(y)}`;
    }
  }
  return `${d}Z`;
}
export function tree({ h = 170, r = 60 } = {}) {
  const trunk = `M-9 0C-7 ${-h * 0.3} -7 ${-h * 0.5} -6 ${-h + r * 0.6}M9 0C7 ${-h * 0.3} 7 ${-h * 0.5} 6 ${-h + r * 0.6}`;
  const trunkWash = `M-9 0C-7 ${-h * 0.3} -7 ${-h * 0.5} -6 ${-h + r * 0.6}L6 ${-h + r * 0.6}C7 ${-h * 0.5} 7 ${-h * 0.3} 9 0Z`;
  const crown = bumpy(0, -h + r * 0.15, r, r * 0.8, 9);
  return {
    lines: [trunk, crown],
    fine: [
      `M-2 ${-h * 0.3}l0 10M3 ${-h * 0.5}l0 8`,
      `M${-r * 0.4} ${-h + r * 0.1}q6 -6 12 0M${r * 0.2} ${-h + r * 0.4}q6 -6 12 0M${-r * 0.1} ${-h - r * 0.3}q6 -6 12 0`,
    ],
    washes: [
      { c: PAL.terracotta, o: 0.5, d: trunkWash },
      { c: PAL.slate, o: 0.2, d: trunkWash },
      { c: PAL.green, o: 0.6, d: crown },
    ],
  };
}
export function bush(w = 50) {
  const d = `M${-w / 2} 0C${-w / 2 - 6} ${-w * 0.3} ${-w * 0.2} ${-w * 0.6} 0 ${-w * 0.45}C${w * 0.2} ${-w * 0.66} ${w / 2 + 6} ${-w * 0.35} ${w / 2} 0`;
  return { lines: [d], washes: [{ c: PAL.green, o: 0.55, d: `${d}Z` }] };
}

/**
 * The Horse's tail wound round the Lion's two front paws and tied in a knot, in the coordinates of
 * lion({ pose: 'lie' }) (his face at x = 0, the ground at y = 0). TIE is where the tail comes in.
 */
export const TIE = [24, -6];
export function tiedPaws() {
  const [lx, rx, y0] = [-30, 22, -7];
  const band = (ya, yb) =>
    `M${lx} ${ya}C${lx + 16} ${f(ya + (yb - ya) * 0.2)} ${rx - 16} ${f(yb - (yb - ya) * 0.2)} ${rx} ${yb}L${rx} ${yb + 5}C${rx - 16} ${f(yb + 5 - (yb - ya) * 0.2)} ${lx + 16} ${f(ya + 5 + (yb - ya) * 0.2)} ${lx} ${ya + 5}Z`;
  const bands = band(y0 - 6, y0 + 3) + band(y0 + 2, y0 - 8);
  const knot = `M${lx - 9} ${y0}C${lx - 9} ${y0 - 6} ${lx + 1} ${y0 - 6} ${lx + 1} ${y0}C${lx + 1} ${y0 + 6} ${lx - 9} ${y0 + 6} ${lx - 9} ${y0}Z`;
  const ends = `M${lx - 8} ${y0 - 3}C${lx - 14} ${y0 - 10} ${lx - 20} ${y0 - 12} ${lx - 26} ${y0 - 10}L${lx - 25} ${y0 - 6}C${lx - 19} ${y0 - 8} ${lx - 14} ${y0 - 6} ${lx - 9} ${y0 + 1}ZM${lx - 8} ${y0 + 3}C${lx - 14} ${y0 + 8} ${lx - 18} ${y0 + 12} ${lx - 24} ${y0 + 12}L${lx - 23} ${y0 + 8}C${lx - 18} ${y0 + 8} ${lx - 14} ${y0 + 4} ${lx - 9} ${y0 - 1}Z`;
  return { lines: [bands, knot, ends], washes: dark(bands + knot + ends) };
}
