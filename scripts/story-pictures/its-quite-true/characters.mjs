import { PAL } from "../lib.mjs";
import {
  dot,
  f,
  limb,
  merge,
  oval,
  place,
} from "../peter-rabbit/characters.mjs";

// It's Quite True!: the little white hen (and her hen friends), Mother and Father Owl, the two doves,
// the rooster and the ducks, drawn once here and placed in the five pictures with a transform (place).
// The build only draws files named <n>.mjs, so this file is not a picture. Every character stands
// with its feet at 0,0; side-on birds face right (flip with scale(-1 1)).

export {
  compose,
  dot,
  merge,
  oval,
  place,
} from "../peter-rabbit/characters.mjs";

const close = (list) => list.map((d) => `${d}Z`).join("");

/** An eye at (x, y): 'open' (pupil nudged by look = [dx, dy]), 'wide' (big, small pupil, raised brow) or 'shut' (asleep). */
function eye(x, y, r, { mood = "open", look = [0.4, 0] } = {}) {
  if (mood === "shut")
    return {
      fine: [`M${f(x - r)} ${f(y - 0.3)}q${f(r)} ${f(r * 0.9)} ${f(2 * r)} 0`],
    };
  const R = mood === "wide" ? r * 1.2 : r;
  const p = mood === "wide" ? 0.42 : 0.56;
  const out = {
    whites: [dot(x, y, R)],
    fine: [dot(x, y, R)],
    fills: [dot(x + look[0] * R * 0.45, y + look[1] * R * 0.45, R * p)],
    glints: [
      dot(
        x + look[0] * R * 0.45 + R * 0.17,
        y + look[1] * R * 0.45 - R * 0.2,
        R * 0.16,
      ),
    ],
  };
  if (mood === "wide")
    out.fine.push(
      `M${f(x - R)} ${f(y - R - 3)}q${f(R)} ${f(-R * 0.8)} ${f(2 * R + 1)} ${f(R * 0.2)}`,
    );
  return out;
}

/** Little sound marks fanning out from (x, y) towards angle a (degrees), for talking, hooting, crowing. */
export function sound(x, y, a = 0, r1 = 5, r2 = 13, spread = 34, n = 3) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = ((a - spread + (2 * spread * i) / (n - 1)) * Math.PI) / 180;
    d += `M${f(x + Math.cos(t) * r1)} ${f(y + Math.sin(t) * r1)}L${f(x + Math.cos(t) * r2)} ${f(y + Math.sin(t) * r2)}`;
  }
  return d;
}

/** A soft curved whisper mark: two little arcs, opening towards angle a, centred at (x, y). */
export function whisper(x, y, s = 1) {
  return `M${f(x)} ${f(y - 5 * s)}q${f(4 * s)} ${f(5 * s)} 0 ${f(10 * s)}M${f(x + 5 * s)} ${f(y - 8 * s)}q${f(6 * s)} ${f(8 * s)} 0 ${f(16 * s)}`;
}

// ---------------------------------------------------------------------------------------------
// The hen, about 92 tall: a neat, plump little hen with her tail up, a small red comb and wattle and
// an ochre beak and legs. The little white hen is plain paper inside the ink; a friend can be
// coloured (color: { body, wing }). mood: 'sleepy' (eye shut, a gentle smile), 'calm' or 'shock'
// (eye wide, beak wide open, little shock marks over her head). legs: 'stand' or 'perch' (toes
// curled over a perch whose top is at y = -9; the body rests on it).
const hBody =
  "M29 -66C33 -76 30 -86 21 -86C12 -86 7 -79 9 -70C4 -63 -6 -59 -16 -59C-22 -65 -28 -75 -35 -80C-42 -68 -44 -52 -38 -37C-32 -23 -17 -13 2 -13C21 -13 34 -23 35 -38C36 -51 32 -58 29 -66Z";
const hTail =
  "M-35 -80C-31 -72 -27 -66 -22 -62M-40 -68C-36 -62 -32 -58 -27 -55M-42 -54C-38 -50 -34 -48 -29 -47";
const hComb =
  "M13 -84C10 -91 15 -95 18 -89C18 -96 25 -97 25 -90C28 -95 34 -91 30 -85C25 -86 18 -86 13 -84Z";
const hWattle = "M31 -71C29 -65 31 -61 34 -63C36 -65 35 -69 33 -72Z";
const hBeak = "M32 -80L42 -76L32 -72Z";
const hBeakOpen = "M32 -81L44 -85L33 -76ZM33 -73L43 -67L31 -70Z";
const hMouth = "M34 -75.5L40.5 -80L39.5 -70.5L34 -73Z";
const hWing =
  "M-22 -44C-12 -54 8 -52 15 -40C9 -29 -8 -27 -20 -33C-24 -37 -24 -41 -22 -44Z";
const hWingMarks = "M-16 -33q2 3 4 1q2 3 4 1q2 3 4 1M-4 -46C2 -44 6 -42 9 -38";
const hBreast =
  "M22 -52q2 2 4 0M16 -44q2 2 4 0M27 -42q2 2 4 0M14 -24q2 2 4 0M-28 -38q2 2 4 0M-22 -26q2 2 4 0";
const hLegs = [
  limb([
    [-5, -15, 4.6],
    [-6, -1, 3.4],
  ]),
  limb([
    [8, -15, 4.6],
    [9, -1, 3.4],
  ]),
];
const hToes = "M-6 -1l-8 1M-6 -1l-1 3M-6 -1l7 1M9 -1l-6 1M9 -1l1 3M9 -1l8 1";
const hPerchToes = "M-3 -14C-5 -10 -4 -7 -1 -6M10 -14C8 -10 9 -7 12 -6";
export const HEN_HEAD = [22, -90];
export const HEN_BEAK = [43, -76];

export function hen({
  mood = "calm",
  legs = "stand",
  color = null,
  look = [0.4, 0],
} = {}) {
  const shock = mood === "shock";
  const beak = shock ? hBeakOpen : hBeak;
  const part = {
    lines: [hBody, hComb, hWattle, beak, ...(legs === "stand" ? hLegs : [])],
    fine: [
      hTail,
      hWing,
      hWingMarks,
      hBreast,
      legs === "stand" ? hToes : hPerchToes,
    ],
    washes: [
      { c: PAL.red, o: 0.88, d: hComb + hWattle },
      { c: PAL.ochre, o: 0.95, d: beak },
      ...(legs === "stand" ? [{ c: PAL.ochre, o: 0.9, d: close(hLegs) }] : []),
      { c: PAL.rose, o: 0.65, d: dot(25, -67, 3) },
    ],
    whites: [],
    fills: shock ? [hMouth] : [],
  };
  if (color) {
    part.washes.unshift(
      { c: color.body, o: 0.78, d: hBody },
      { c: color.wing, o: 0.7, d: hWing },
      {
        c: color.wing,
        o: 0.55,
        d: "M-35 -80C-42 -68 -44 -52 -38 -40C-32 -50 -28 -60 -22 -65Z",
      },
    );
  } else {
    part.whites.push(hBody);
    part.washes.unshift({ c: PAL.grey, o: 0.45, d: hBody });
    // a soft grey shadow under the belly, painted outside the paper-white body
    part.fine.push("M-30 -28c6 6 14 10 22 11M4 -16c8 0 16 -3 22 -9");
  }
  if (shock) part.fine.push("M14 -96l-3 -8M22 -98l0 -9M30 -96l3 -8");
  return merge(
    part,
    eye(24, -77, 3.4, {
      mood: shock ? "wide" : mood === "sleepy" ? "shut" : "open",
      look,
    }),
  );
}

/** A little white feather (about 26 long, centre 0,0, pointing right). */
const fthr = "M-13 1C-6 -6 6 -7 13 -2C6 4 -6 5 -13 1Z";
export function feather() {
  return {
    lines: [fthr],
    fine: ["M-16 2C-6 0 4 -2 13 -2M-4 -3l3 2M3 -4l3 2M-4 3l3 -2M3 2l3 -2"],
    washes: [{ c: PAL.grey, o: 0.3, d: fthr }],
    whites: [fthr],
  };
}

// ---------------------------------------------------------------------------------------------
// An owl, seen from the front (feet at 0,0), about 76 tall: an egg-shaped body with two ear tufts, a
// heart-shaped pale face, big round eyes, a little hooked beak and feather marks on the chest.
// Mother Owl is warm ochre; Father Owl grey and slate (and drawn bigger). eyes: 'open', 'wide' or
// 'sly' (half shut). look: where the pupils point. beak: 'shut' or 'hoot' (open). wings: 'fold',
// 'whisper' (her right wing raised beside her beak, cupped) or 'spread' (flying).
const oBody =
  "M-19 -62L-23 -77L-11 -67C-4 -69 4 -69 11 -67L23 -77L19 -62C24 -54 26 -46 25 -36C24 -17 14 -5 0 -5C-14 -5 -24 -17 -25 -36C-26 -46 -24 -54 -19 -62Z";
const oDisc =
  "M0 -43C-6 -39 -20 -40 -21 -51C-22 -61 -10 -64 0 -58C10 -64 22 -61 21 -51C20 -40 6 -39 0 -43Z";
const oBeak = "M-3.5 -49L3.5 -49L0 -40Z";
const oBeakHoot = "M-4 -50L4 -50L0 -44ZM-3 -41.5L3 -41.5L0 -37Z";
const oWingFold = "M-23 -44C-28 -30 -25 -15 -13 -7C-16 -20 -16 -33 -23 -44Z";
const oWingWhisper =
  "M20 -28C31 -36 36 -50 32 -63C30 -68 24 -67 23 -62C22 -54 19 -45 12 -38Z";
const oWingWhisperMarks =
  "M27 -60C27 -52 24 -44 19 -37M31 -50C30 -44 27 -38 23 -33";
const oWingSpread =
  "M-21 -48C-34 -64 -54 -72 -72 -66C-66 -62 -68 -56 -62 -53C-67 -48 -62 -43 -55 -45C-57 -39 -51 -35 -45 -38C-44 -32 -37 -31 -33 -35C-30 -31 -25 -32 -22 -35Z";
const oWingSpreadMarks =
  "M-58 -60C-48 -58 -38 -52 -30 -44M-60 -50C-50 -48 -42 -44 -34 -40";
const oChest =
  "M-7 -31l2.5 2.5l2.5 -2.5M3 -31l2.5 2.5l2.5 -2.5M-12 -22l2.5 2.5l2.5 -2.5M-2 -22l2.5 2.5l2.5 -2.5M8 -22l2.5 2.5l2.5 -2.5M-7 -14l2.5 2.5l2.5 -2.5M3 -14l2.5 2.5l2.5 -2.5";
const oFeet = "M-9 -6l-3 6M-7 -6l0 7M-5 -6l3 6M5 -6l-3 6M7 -6l0 7M9 -6l3 6";
export const OWL_EAR = [24, -54];

export function owl({
  who = "mother",
  eyes = "open",
  look = [0, 0],
  beak = "shut",
  wings = "fold",
} = {}) {
  const [body, wing, disc] =
    who === "mother"
      ? [PAL.ochre, PAL.terracotta, PAL.ochre]
      : [PAL.grey, PAL.slate, PAL.grey];
  const b = beak === "hoot" ? oBeakHoot : oBeak;
  const mirror = (d) => place({ lines: [d] }, "scale(-1 1)").lines[0];
  const spread = place(
    { lines: [oWingSpread, oWingSpreadMarks] },
    "rotate(28 -21 -46)",
  ).lines;
  const wingL = wings === "spread" ? spread[0] : oWingFold;
  const wingR =
    wings === "spread"
      ? mirror(spread[0])
      : wings === "whisper"
        ? oWingWhisper
        : mirror(oWingFold);
  const part = {
    lines: [oBody, b, wingL, wingR],
    fine: [
      oDisc,
      oChest,
      oFeet,
      ...(wings === "spread"
        ? [spread[1], mirror(spread[1])]
        : wings === "whisper"
          ? [oWingWhisperMarks]
          : []),
    ],
    washes: [
      // the face is paler: the body wash leaves the disc out
      { c: body, o: 0.72, d: oBody + oDisc, rule: "evenodd" },
      { c: disc, o: 0.22, d: oDisc },
      { c: wing, o: 0.6, d: wingL + wingR },
      { c: PAL.ochre, o: 0.95, d: b },
      { c: PAL.ochre, o: 0.8, d: "M-12 0L-7 -6L-4 0ZM4 0L7 -6L12 0Z" },
    ],
    fills: beak === "hoot" ? ["M-2.5 -44L2.5 -44L2 -41.5L-2 -41.5Z"] : [],
  };
  const eyeParts = [-9.5, 9.5].map((x) => {
    const e = eye(x, -51, eyes === "wide" ? 6.2 : 5.6, { look });
    // half-shut: a heavy lid line across the top of the eye, the pupil peeping from under it
    if (eyes === "sly")
      e.fine.push(
        `M${x - 6} -52.5C${x - 3} -55 ${x + 3} -55 ${x + 6} -52.5`,
        `M${x - 5} -55l10 0M${x - 4} -57l8 0`,
      );
    return e;
  });
  return merge(
    part,
    ...eyeParts,
    eyes === "wide" ? { fine: ["M-16 -61q6 -4 12 -1M4 -62q6 -3 12 1"] } : {},
  );
}

// ---------------------------------------------------------------------------------------------
// A dove (feet at 0,0, facing right), about 42 tall: round and soft grey, with a slate wing, a little
// green-and-rose sheen on her neck, a small dark beak and rosy feet. mood: 'calm' or 'shock' (eye
// wide, feathers fluffed up: little fluff marks on her back).
const dvBody =
  "M-21 -16C-24 -26 -13 -32 -1 -31C1 -37 7 -42 14 -41C20 -40 24 -35 22 -30C27 -23 25 -10 11 -7C-2 -5 -15 -7 -19 -12L-31 -10L-29 -16L-31 -21Z";
const dvWing =
  "M9 -24C3 -30 -9 -29 -18 -22C-22 -19 -26 -17 -30 -15C-22 -12 -10 -13 -2 -15C4 -17 8 -20 9 -24Z";
const dvBars = "M-6 -25l2 5M0 -26l2 5";
const dvBeak = "M22 -36L28 -34.5L22 -33Z";
const dvFeet = "M3 -7l-1 7M-2 0l5 0M9 -7l1 7M7 0l5 0";

export function dove({ mood = "calm", look = [0.4, 0] } = {}) {
  const shock = mood === "shock";
  return merge(
    {
      lines: [dvBody, dvBeak],
      fine: [
        dvWing,
        dvBars,
        dvFeet,
        ...(shock ? ["M-14 -34l-2 -5M-6 -35l0 -6M2 -36l2 -5"] : []),
      ],
      washes: [
        { c: PAL.grey, o: 0.62, d: dvBody },
        { c: PAL.slate, o: 0.65, d: dvWing },
        { c: PAL.green, o: 0.45, d: oval(16, -27, 5, 3.5) },
        { c: PAL.rose, o: 0.4, d: oval(13, -24, 5, 3) },
        { c: PAL.slate, o: 0.9, d: dvBeak },
        { c: PAL.rose, o: 0.85, d: "M1 -7L5 -7L4 0L1 0ZM8 -7L12 -7L11 0L8 0Z" },
      ],
    },
    eye(15, -35, 2.7, { mood: shock ? "wide" : "open", look }),
  );
}

// ---------------------------------------------------------------------------------------------
// The rooster (feet at 0,0, facing right), about 118 tall: a proud bird with his chest puffed out, a
// big red comb and wattle, an ochre neck ruff, a terracotta body and a tall, colourful tail of green,
// slate and sky-blue sickle feathers. He crows with his head thrown back, beak wide open, eye shut
// and his wing folded at his side.
const rBody =
  "M-28 -46C-32 -58 -22 -64 -10 -62C-2 -62 4 -68 6 -80C8 -92 13 -103 22 -103C30 -103 34 -97 32 -89C30 -83 27 -79 29 -71C39 -63 45 -48 39 -34C33 -21 18 -16 2 -16C-14 -16 -26 -28 -28 -46Z";
const rRuff =
  "M6 -80C8 -70 14 -64 30 -62C26 -66 26 -74 29 -79C22 -76 12 -76 6 -80Z";
const rComb =
  "M10 -100C6 -107 10 -113 15 -108C14 -117 22 -120 23 -111C25 -119 33 -118 31 -109C36 -113 41 -107 35 -101C27 -104 18 -104 10 -100Z";
const rWattle = "M31 -89C28 -81 31 -75 35 -78C38 -81 36 -86 33 -90Z";
const rBeak = "M31 -97L44 -105L34 -93ZM33 -91L46 -92L31 -88Z";
const rMouth = "M33.5 -94L42 -101.5L43 -92.5L33 -90Z";
const rTail = [
  "M-26 -50C-30 -82 -52 -104 -70 -94C-60 -92 -52 -82 -50 -68C-46 -60 -38 -52 -28 -42",
  "M-28 -44C-42 -74 -70 -82 -82 -66C-72 -68 -62 -60 -58 -50C-52 -42 -42 -38 -30 -36",
  "M-28 -38C-46 -58 -72 -54 -78 -38C-68 -42 -58 -38 -52 -32C-46 -28 -38 -28 -27 -30",
];
const rWing =
  "M-20 -52C-6 -62 16 -58 22 -42C14 -30 -4 -28 -16 -34C-20 -37 -26 -40 -30 -40C-26 -44 -24 -49 -20 -52Z";
const rWingMarks =
  "M-14 -35q2 3 4 1q2 3 4 1q2 3 4 1M-2 -48C6 -46 12 -42 16 -36";
const rLegs = [
  limb([
    [-4, -18, 5.5],
    [-5, -1, 4],
  ]),
  limb([
    [12, -18, 5.5],
    [13, -1, 4],
  ]),
];
const rToes =
  "M-5 -1l-9 1M-5 -1l-1 3M-5 -1l8 1M13 -1l-7 1M13 -1l1 3M13 -1l9 1M-6 -9l-4 -1M12 -9l-4 -1";
export const ROOSTER_BEAK = [46, -98];

export function rooster() {
  return merge(
    {
      lines: [...rTail, rBody, rWing, rComb, rWattle, rBeak, ...rLegs],
      fine: [
        rWingMarks,
        rToes,
        "M14 -62l3 3M20 -60l2 4M26 -60l2 3",
        "M20 -48q3 2 6 0M28 -40q3 2 6 0M18 -34q3 2 6 0",
      ],
      washes: [
        { c: PAL.green, o: 0.8, d: `${rTail[0]}Z` },
        { c: PAL.slate, o: 0.7, d: `${rTail[1]}Z` },
        { c: PAL.sky, o: 0.8, d: `${rTail[2]}Z` },
        { c: PAL.terracotta, o: 0.85, d: rBody },
        { c: PAL.red, o: 0.3, d: rBody },
        { c: PAL.ochre, o: 0.9, d: rRuff },
        { c: PAL.ochre, o: 0.6, d: rWing },
        { c: PAL.red, o: 0.3, d: rWing },
        { c: PAL.red, o: 0.92, d: rComb + rWattle },
        { c: PAL.ochre, o: 0.95, d: rBeak + close(rLegs) },
      ],
      fills: [rMouth],
    },
    eye(22, -94, 3.2, { mood: "shut" }),
  );
}

// ---------------------------------------------------------------------------------------------
// A duck (feet at 0,0, facing right), about 58 tall. kind: 'drake' (green head, white collar,
// chestnut breast, grey body) or 'brown' (a speckled ochre duck). mood: 'calm' or 'gossip' (bill
// open, talking).
const dkBody =
  "M-34 -30C-40 -36 -38 -42 -31 -38C-22 -34 -10 -34 0 -34C5 -38 6 -46 6 -52C6 -60 12 -65 19 -65C26 -65 30 -60 30 -54C30 -49 27 -45 24 -41C22 -37 24 -34 28 -30C35 -21 31 -9 14 -7C-4 -5 -26 -12 -34 -30Z";
const dkHead =
  "M6 -52C6 -60 12 -65 19 -65C26 -65 30 -60 30 -54C30 -49 27 -45 24 -41C18 -40 10 -41 6 -44Z";
const dkBreast =
  "M24 -41C22 -37 24 -34 28 -30C35 -21 31 -9 14 -7C16 -16 14 -28 6 -36C10 -40 18 -41 24 -41Z";
const dkBill = "M29 -57C35 -59 42 -58 44 -55C44 -52 37 -51 30 -52Z";
const dkBillOpen =
  "M29 -58C35 -61 42 -63 45 -60C44 -57 37 -55 30 -55ZM30 -52C36 -51 41 -48 42 -45C37 -45 32 -46 29 -49Z";
const dkWing =
  "M-24 -32C-14 -38 2 -36 8 -27C0 -19 -14 -18 -24 -24C-27 -27 -27 -30 -24 -32Z";
const dkFeet = "M2 -6L2 0M-4 1L7 1M12 -7L12 0M8 1L18 1";

export function duck({ kind = "drake", mood = "calm", look = [0.4, 0] } = {}) {
  const talk = mood === "gossip";
  const bill = talk ? dkBillOpen : dkBill;
  const drake = kind === "drake";
  const washes = drake
    ? [
        { c: PAL.grey, o: 0.55, d: dkBody },
        { c: PAL.green, o: 0.9, d: dkHead },
        { c: PAL.terracotta, o: 0.75, d: dkBreast },
        { c: PAL.slate, o: 0.45, d: dkWing },
      ]
    : [
        { c: PAL.ochre, o: 0.7, d: dkBody },
        { c: PAL.terracotta, o: 0.45, d: dkWing },
        { c: PAL.terracotta, o: 0.3, d: dkHead },
      ];
  return merge(
    {
      lines: [dkBody, bill, dkFeet],
      fine: [
        dkWing,
        "M-18 -24q2 2 4 0q2 2 4 0q2 2 4 0",
        ...(drake
          ? ["M6 -44C12 -41 18 -40 24 -41"]
          : ["M-10 -14l1 2M0 -12l1 2M18 -20l1 2M24 -28l1 2M-22 -20l1 2"]),
        ...(talk ? [] : ["M29 -55l7 0"]),
      ],
      washes: [
        ...washes,
        { c: PAL.ochre, o: 0.95, d: bill },
        ...(drake ? [] : [{ c: PAL.terracotta, o: 0.35, d: bill }]),
        {
          c: PAL.terracotta,
          o: 0.8,
          d: "M-4 0L7 0L7 2.5L-4 2.5ZM8 0L18 0L18 2.5L8 2.5Z",
        },
      ],
      ...(drake
        ? {
            whites: [
              "M6 -44C12 -41 18 -40 24 -41L24.5 -38C18 -37 11 -38 6 -41Z",
            ],
          }
        : {}),
    },
    eye(19, -55, 2.9, { look }),
  );
}
