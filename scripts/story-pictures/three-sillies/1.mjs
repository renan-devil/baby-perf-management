import { PAL, hatch } from "../lib.mjs";
import {
  at,
  compose,
  dot,
  f,
  limb,
  merge,
  oval,
  place,
} from "../stone-soup/characters.mjs";

// The Three Sillies, 1 (cover): down in the cellar, the farmer's daughter sits on her stool crying
// big tears, looking up at the wooden mallet stuck in the ceiling beam, while the apple juice runs
// from the barrel tap, over the top of the jug and all over the floor.
// The daughter, her stool, the beam and mallet, the barrel and the jug are drawn here once and
// exported, so picture 2 places the same shapes with transforms. Seated characters have their feet
// at y = 0 and look at us.

export { at, compose, dot, f, limb, merge, oval, place };

/** A tear: a drop with its point up, centred on (x, y), about 2s wide. */
export const drop = (x, y, s) =>
  `M${f(x)} ${f(y - s * 1.7)}C${f(x + s * 0.4)} ${f(y - s * 0.7)} ${f(x + s)} ${f(y - s * 0.3)} ${f(x + s)} ${f(y + s * 0.3)}C${f(x + s)} ${f(y + s * 0.9)} ${f(x + s * 0.5)} ${f(y + s)} ${f(x)} ${f(y + s)}C${f(x - s * 0.5)} ${f(y + s)} ${f(x - s)} ${f(y + s * 0.9)} ${f(x - s)} ${f(y + s * 0.3)}C${f(x - s)} ${f(y - s * 0.3)} ${f(x - s * 0.4)} ${f(y - s * 0.7)} ${f(x)} ${f(y - s * 1.7)}Z`;

/** Tears as a character: sky-blue drops with a thin ink rim. */
export function tears(list) {
  const d = list.map(([x, y, s]) => drop(x, y, s)).join("");
  return { fine: [d], washes: [{ c: PAL.sky, o: 0.95, d }] };
}

/**
 * A crying face: eyes at (±ex, ey), mouth at my, w half its width. look: 'up' (eyes open, looking up
 * and to our right, worried) or 'shut' (eyes squeezed shut, bawling). Tears stream out of both eyes.
 */
export function cryFace({
  look = "up",
  ex = 5,
  ey = 0,
  my = 8,
  w = 4.5,
  tearSize = 4.2,
  spread = 0,
} = {}) {
  const fine = [];
  const fills = [];
  const glints = [];
  const whites = [];
  // worried eyebrows, their inner ends up
  fine.push(
    `M${-ex - 4} ${ey - 4.5}L${-ex + 3} ${ey - 7.5}M${ex + 4} ${ey - 4.5}L${ex - 3} ${ey - 7.5}`,
  );
  if (look === "up") {
    const eyes = oval(-ex, ey, 3, 3.6) + oval(ex, ey, 3, 3.6);
    fine.push(eyes);
    whites.push(eyes);
    fills.push(dot(-ex + 0.9, ey - 1.6, 1.8), dot(ex + 0.9, ey - 1.6, 1.8));
    glints.push(dot(-ex + 0.4, ey - 2.2, 0.55), dot(ex + 0.4, ey - 2.2, 0.55));
  } else {
    fine.push(
      `M${-ex - 3.2} ${ey + 1}q3.2 -3.4 6.4 0M${ex - 3.2} ${ey + 1}q3.2 -3.4 6.4 0`,
    );
  }
  // the mouth wide open in a wail
  const mouth = `M${-w} ${my + 3}C${-w + 1} ${my - 2} ${w - 1} ${my - 2} ${w} ${my + 3}C${w - 0.5} ${my + 9} ${-w + 0.5} ${my + 9} ${-w} ${my + 3}Z`;
  fine.push(mouth);
  const s = tearSize;
  const t = tears([
    [-ex - 9 - spread, ey - 1, s * 0.8],
    [-ex - 18 - spread, ey + 4, s],
    [-ex - 25 - spread, ey + 14, s * 1.15],
    [ex + 9 + spread, ey - 1, s * 0.8],
    [ex + 18 + spread, ey + 4, s],
    [ex + 25 + spread, ey + 14, s * 1.15],
  ]);
  // tear tracks down the cheeks
  const tracks = `M${-ex - 1} ${ey + 3}C${-ex - 2} ${ey + 7} ${-ex - 1} ${ey + 10} ${-ex - 2} ${ey + 13}M${ex + 1} ${ey + 3}C${ex + 2} ${ey + 7} ${ex + 1} ${ey + 10} ${ex + 2} ${ey + 13}`;
  return {
    fine: [...fine, ...t.fine],
    fills,
    glints,
    whites,
    washes: [
      { c: PAL.red, o: 0.75, d: mouth },
      { c: PAL.sky, o: 0.9, d: `${tracks}` },
      ...t.washes,
    ],
    once: [tracks],
  };
}

/** An arm (limb along pts) with a round hand at its end. */
export function arm(pts, sleeve, o = 0.7, hand = 4.2) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, hand);
  return {
    lines: [d],
    fine: [h],
    washes: [
      { c: sleeve, o, d: `${d}Z` },
      { c: PAL.rose, o: 0.6, d: h },
    ],
  };
}

// =============================================================================================
// THE STOOL (feet at 0, 0): a little three-legged stool. Only what shows beside and below a seated
// person is drawn: the ends of the seat and the legs under the skirt.
// =============================================================================================
export function stool() {
  const seatEnds =
    "M-24 -44C-31 -44 -33 -38 -26 -36M24 -44C31 -44 33 -38 26 -36";
  const legsList = [
    limb([
      [-24, -18, 5],
      [-28, -1, 5],
    ]),
    limb([
      [24, -18, 5],
      [28, -1, 5],
    ]),
  ];
  return {
    lines: [...legsList],
    fine: [seatEnds],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: `${legsList.join("Z")}Z` },
      {
        c: PAL.terracotta,
        o: 0.6,
        d: "M-24 -44C-31 -44 -33 -38 -26 -36ZM24 -44C31 -44 33 -38 26 -36Z",
      },
    ],
  };
}

// =============================================================================================
// A SEATED WOMAN'S BODY (feet at 0, 0, sitting on a stool, facing us): a long dress whose skirt
// falls over her knees to just above her ankles, a white apron and dark shoes. Shoulders at
// (±13, -86); the head goes at (0, -106).
// =============================================================================================
const sDress =
  "M-12 -89C-15 -80 -14 -70 -11 -64C-16 -57 -23 -51 -25 -43C-26 -32 -26 -24 -27 -15C-10 -12 10 -12 27 -15C26 -24 26 -32 25 -43C23 -51 16 -57 11 -64C14 -70 15 -80 12 -89C4 -92 -4 -92 -12 -89Z";
const sApron =
  "M-10 -63L10 -63C13 -48 16 -32 17 -17C6 -15 -6 -15 -17 -17C-16 -32 -13 -48 -10 -63Z";
const sLegs = [
  limb([
    [-9, -15, 5.5],
    [-9, -4, 5],
  ]),
  limb([
    [9, -15, 5.5],
    [9, -4, 5],
  ]),
];
const sShoes =
  "M-6 -5C-14 -6 -16 0 -11 1L-4 1L-4 -5ZM6 -5C14 -6 16 0 11 1L4 1L4 -5Z";
export const S_HEAD = [0, -106];

export function seatedWoman({ dress, apron = true, arms = [] }) {
  const body = {
    lines: [sDress, ...sLegs, sShoes],
    fine: [
      "M-25 -42q11 -4 23 0M2 -42q11 -4 23 0",
      "M-20 -30l1 10M20 -30l-1 10",
      ...(apron ? [sApron] : []),
    ],
    washes: [
      { c: dress, o: 0.72, d: sDress },
      { c: PAL.rose, o: 0.35, d: sLegs.map((d) => `${d}Z`).join("") },
      { c: PAL.slate, o: 0.85, d: sShoes },
    ],
    whites: apron ? [sApron] : [],
  };
  return merge(body, ...arms);
}

// =============================================================================================
// THE DAUGHTER (feet at 0, 0, sitting on her stool), about 125 tall: auburn (terracotta) hair
// parted in the middle with two long plaits tied with blue ribbons, rosy cheeks, a green dress and
// a white apron, her hands clasped together under her chin.
// =============================================================================================
const dFace = "M-12.6 -3C-13.4 8 -7 14 0 14C7 14 13.4 8 12.6 -3";
const dFaceFill = `${dFace}C10 -10 -10 -10 -12.6 -3Z`;
const dHair =
  "M-13.4 -1C-16 -13 -9 -20 0 -20C9 -20 16 -13 13.4 -1C11 -8 5 -11 0 -9C-5 -11 -11 -8 -13.4 -1Z";
const dPlaitL = limb([
  [-12, -2, 6.5],
  [-16, 8, 6],
  [-19, 18, 5.5],
  [-20, 25, 5],
]);
const dPlaitR = limb([
  [12, -2, 6.5],
  [16, 8, 6],
  [19, 18, 5.5],
  [20, 25, 5],
]);
const dPlaitMarks =
  "M-18 4l5 3M-21 12l5 3M-22 19l5 2M18 4l-5 3M21 12l-5 3M22 19l-5 2";
const dBows =
  "M-20 27l-5 -3l0 6ZM-20 27l5 -3l0 6ZM20 27l-5 -3l0 6ZM20 27l5 -3l0 6Z";

export function daughterHead({ look = "up" } = {}) {
  const m = cryFace({ look, ex: 5, ey: 1, my: 7, w: 4.2 });
  return {
    lines: [dFace, dHair, dPlaitL, dPlaitR],
    fine: [
      "M0 -20q-1 5 0 11",
      "M-6 -17q2 3 2 6M6 -17q-2 3 -2 6",
      dPlaitMarks,
      dBows,
      "M0.5 3c1.6 1.2 1.6 2.6 -0.5 3",
      ...m.fine,
    ],
    once: m.once,
    washes: [
      { c: PAL.rose, o: 0.3, d: dFaceFill },
      { c: PAL.terracotta, o: 0.9, d: `${dHair}${dPlaitL}Z${dPlaitR}Z` },
      { c: PAL.sky, o: 0.95, d: dBows },
      { c: PAL.rose, o: 0.7, d: dot(-8.5, 6.5, 2.4) + dot(8.5, 6.5, 2.4) },
      ...m.washes,
    ],
    whites: m.whites,
    fills: m.fills,
    glints: m.glints,
  };
}

const D_ARMS = [
  [
    [-13, -86, 7],
    [-17, -71, 6.5],
    [-8, -57, 6],
  ],
  [
    [13, -86, 7],
    [17, -71, 6.5],
    [8, -57, 6],
  ],
];

export function daughter({ look = "up", tilt = -6 } = {}) {
  const body = seatedWoman({
    dress: PAL.green,
    arms: D_ARMS.map((a) => arm(a, PAL.green, 0.75, 4.2)),
  });
  const collar =
    "M-8 -90C-6 -84 -1 -84 0 -88C1 -84 6 -84 8 -90C4 -91 -4 -91 -8 -90Z";
  const head = place(
    daughterHead({ look }),
    `translate(${S_HEAD[0]} ${S_HEAD[1]}) rotate(${tilt})`,
  );
  return merge(stool(), body, { fine: [collar], whites: [collar] }, head);
}

// =============================================================================================
// THE BEAM AND THE MALLET. The beam runs across the top of the cellar; the mallet (head centred on
// MALLET_AT, turned by MALLET_TURN) is stuck in its underside, its handle hanging down.
// =============================================================================================
export const BEAM_Y = [18, 46];
export const MALLET_AT = [232, 38];
export const MALLET_TURN = 30;
const mHead =
  "M-22 -13L22 -13C26 -13 28 -6 28 0C28 6 26 13 22 13L-22 13C-26 13 -28 6 -28 0C-28 -6 -26 -13 -22 -13Z";
const mEnd = "M22 -13C18 -13 16 -6 16 0C16 6 18 13 22 13";
const mHandle = limb([
  [0, 12, 8],
  [0, 50, 7.5],
  [0, 82, 7],
]);
const mGrain =
  "M-14 -6c6 -2 14 -2 22 0M-12 5c6 2 12 2 18 0M-1 30l0 16M2 58l0 14";

export function mallet() {
  return {
    lines: [mHead, mEnd, mHandle],
    fine: [mGrain],
    washes: [
      { c: PAL.ochre, o: 0.75, d: `${mHead}${mHandle}Z` },
      { c: PAL.terracotta, o: 0.45, d: mHead },
      { c: PAL.terracotta, o: 0.3, d: `${mHandle}Z` },
    ],
  };
}

/** The beam from x0 to x1 with the mallet stuck in it, both in picture coordinates. */
export function beamAndMallet({
  x0 = 0,
  x1 = 400,
  at: [mx, my] = MALLET_AT,
  turn = MALLET_TURN,
  scale = 1,
} = {}) {
  const [t, b] = BEAM_Y;
  const T = `translate(${mx} ${my}) rotate(${turn}) scale(${scale})`;
  // the beam's lower edge stops where the mallet's head is buried in it
  const gapL = mx - 30 * scale;
  const gapR = mx + 30 * scale;
  const beamFill = `M${x0} ${t}C${x0 + 100} ${t - 2} ${x1 - 100} ${t + 2} ${x1} ${t}L${x1} ${b}L${x0} ${b}Z`;
  return merge(
    {
      lines: [
        `M${x0} ${t}C${x0 + 100} ${t - 2} ${x1 - 100} ${t + 2} ${x1} ${t}`,
        `M${x0} ${b}L${gapL} ${b + 0.5}`,
        `M${gapR} ${b - 0.5}L${x1} ${b}`,
      ],
      fine: [
        `M${x0 + 20} ${t + 9}c30 -2 60 2 90 0M${x0 + 140} ${t + 18}c20 -1 30 1 40 0M${gapR + 30} ${t + 8}c30 -2 60 1 100 -1M${x1 - 90} ${t + 19}c20 1 40 -1 60 0`,
        // little cracks where the mallet went in
        `M${gapL - 2} ${b - 2}l-6 -6M${gapL + 6} ${b - 6}l-2 -8M${gapR - 4} ${b - 6}l3 -8M${gapR + 2} ${b - 2}l7 -5`,
      ],
      washes: [
        { c: PAL.terracotta, o: 0.55, d: beamFill },
        { c: PAL.ochre, o: 0.5, d: beamFill },
      ],
    },
    place(mallet(), T),
  );
}

// =============================================================================================
// THE BARREL (bottom centre at 0, 0, standing upright on its stand), about 120 tall, with a little
// tap low on its left side; the juice comes out of the tap's spout at BARREL_SPOUT.
// =============================================================================================
export const BARREL_SPOUT = [-62, -12];
const bSides = "M-38 -120C-50 -90 -50 -30 -38 0M38 -120C50 -90 50 -30 38 0";
const bTop = "M-38 -120C-38 -128 38 -128 38 -120C38 -112 -38 -112 -38 -120Z";
const bBottom = "M-38 0C-26 5 26 5 38 0";
const bFill =
  "M-38 -120C-38 -128 38 -128 38 -120C50 -90 50 -30 38 0C26 5 -26 5 -38 0C-50 -30 -50 -90 -38 -120Z";
const bHoops =
  "M-43 -104C-20 -97 20 -97 43 -104M-44 -97C-20 -90 20 -90 44 -97M-44 -24C-20 -17 20 -17 44 -24M-43 -17C-20 -10 20 -10 43 -17";
const bHoopFill =
  "M-43 -104C-20 -97 20 -97 43 -104L44 -97C20 -90 -20 -90 -44 -97ZM-44 -24C-20 -17 20 -17 44 -24L43 -17C20 -10 -20 -10 -43 -17Z";
const bStaves =
  "M-22 -116C-27 -80 -27 -40 -22 -4M0 -115L0 -3M22 -116C27 -80 27 -40 22 -4";
const bTap = "M-45 -26L-62 -26L-62 -12L-56 -12L-56 -20L-44 -20";
const bTapKey = "M-55 -26L-55 -33M-60 -33L-50 -33";

export function barrel() {
  return {
    lines: [bSides, bTop, bBottom, bTap],
    fine: [bHoops, bStaves, bTapKey],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: bFill },
      { c: PAL.ochre, o: 0.45, d: bFill },
      { c: PAL.slate, o: 0.6, d: bHoopFill },
      { c: PAL.slate, o: 0.75, d: `${bTap}Z` },
    ],
  };
}

/** The barrel's low stand (top centre at 0, 0), h tall. */
export function stand(h = 26) {
  const d = `M-36 0L36 0L36 7L-36 7ZM-30 7L-30 ${h}M-22 7L-22 ${h}M22 7L22 ${h}M30 7L30 ${h}`;
  return {
    lines: [d],
    washes: [
      {
        c: PAL.terracotta,
        o: 0.5,
        d: `M-36 0L36 0L36 7L-36 7ZM-30 7L-22 7L-22 ${h}L-30 ${h}ZM22 7L30 7L30 ${h}L22 ${h}Z`,
      },
    ],
  };
}

// =============================================================================================
// THE JUG (base centre at 0, 0), about 32 tall, its mouth at JUG_MOUTH. full: juice brimming over.
// =============================================================================================
export const JUG_MOUTH = [0, -30];
const jBody = "M-11 -29C-18 -20 -18 -6 -12 0L12 0C18 -6 18 -20 11 -29";
const jRim =
  "M-13 -30C-13 -34 13 -34 13 -30C13 -27 -13 -27 -13 -30ZM-13 -30L-18 -33";
const jHandle = "M13 -24C24 -24 24 -8 14 -7";

export function jug({ full = true } = {}) {
  const juice = "M-12 -31C-12 -33 12 -33 12 -31C12 -29 -12 -29 -12 -31Z";
  // juice spilling over the rim and running down the sides
  const spill =
    "M-12 -30C-17 -24 -17 -16 -15 -10C-14 -8 -12 -9 -13 -13C-14 -18 -12 -24 -9 -29ZM10 -29C14 -24 15 -16 13 -12C12 -10 10 -12 11 -15C12 -20 10 -25 8 -29Z";
  return {
    lines: [jBody, jRim, jHandle],
    fine: [...(full ? [spill] : []), "M-8 -14q8 3 16 0"],
    washes: [
      { c: PAL.sky, o: 0.5, d: `${jBody}Z` },
      { c: PAL.slate, o: 0.3, d: `${jBody}Z` },
      ...(full ? [{ c: PAL.ochre, o: 0.95, d: juice + spill }] : []),
    ],
  };
}

// =============================================================================================
// The scene: the cellar, with the beam across the top, the daughter on her stool on the left, the
// barrel on its stand on the right, the juice running from the tap into the overflowing jug and out
// across the floor in a big puddle.
// =============================================================================================
const DT = "translate(122 288) scale(1.6)";
const BT = "translate(334 230)";
const ST = "translate(334 230)";
const [sx, sy] = at(...BARREL_SPOUT, BT);
const JT = `translate(${sx - 2} 280) scale(1.35)`;
const [jx, jy] = at(...JUG_MOUTH, JT);

// the foot of the wall, broken where the daughter sits in front of it
const floor =
  "M0 258C30 257 50 258 72 258M174 258C200 257 220 258 238 257M380 257L400 257";
const puddle =
  "M58 282C60 272 92 268 130 270C170 268 200 271 236 268C266 266 300 268 312 274C320 280 304 286 280 286C256 290 226 288 196 292C160 296 116 294 88 292C66 290 56 288 58 282Z";
const stream = `M${sx} ${sy}C${sx - 1} ${sy + 4} ${jx + 1} ${jy - 6} ${jx} ${jy - 1}`;
const streamFill = `M${sx - 2} ${sy}C${sx - 3} ${sy + 4} ${jx - 1} ${jy - 6} ${jx - 2} ${jy - 1}L${jx + 2} ${jy - 1}C${jx + 3} ${jy - 6} ${sx + 1} ${sy + 4} ${sx + 2} ${sy}Z`;
// the cellar's stone walls, just hinted at in the corners
const stones =
  "M0 70L30 72L32 100L0 98M32 100L70 101L68 128L4 127M0 156L40 157L38 186L0 185M352 66L400 64M360 66L362 96L400 95M330 96L362 96M330 96L332 124L396 125";
const stoneFill =
  "M0 64L70 64L70 130L0 130ZM0 152L42 152L42 188L0 188ZM326 60L400 60L400 128L326 128Z";
// splashes where the juice lands
const splashes = `M${jx - 18} 270c-3 -4 -3 -8 0 -11M${jx + 20} 270c3 -4 3 -8 0 -11M${jx - 26} 278c-5 -2 -8 -5 -8 -9`;

export default compose({
  title: "The Three Sillies",
  seed: 9101,
  washes: [
    { c: PAL.grey, o: 0.3, d: stoneFill },
    { c: PAL.slate, o: 0.18, d: "M0 258L400 257L400 300L0 300Z" },
    { c: PAL.grey, o: 0.25, d: "M0 258L400 257L400 300L0 300Z" },
    { c: PAL.ochre, o: 0.8, d: puddle },
    { c: PAL.ochre, o: 0.95, d: streamFill },
  ],
  lines: [floor, puddle],
  fine: [
    stones,
    stream,
    splashes,
    "M90 280c10 -2 20 -2 30 0M170 284c14 -2 26 -2 38 0M240 276c10 -2 18 -2 26 0",
    hatch(10, 296, 60, 296, 3, 6, 165, 4),
    hatch(330, 294, 392, 294, 4, 6, 165, 7),
  ],
  parts: [
    beamAndMallet(),
    place(stand(42), ST),
    place(barrel(), BT),
    place(jug(), JT),
    place(daughter({ look: "up" }), DT),
  ],
});
