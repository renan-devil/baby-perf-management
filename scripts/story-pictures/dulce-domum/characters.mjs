import { PAL, rng } from "../lib.mjs";
import { mouse } from "../belling-the-cat/characters.mjs";
import { note } from "../bremen-town-musicians/characters.mjs";
import {
  MOLE_ARMS,
  RAT_ARMS,
  apples,
  armchair,
  at,
  compose,
  dot,
  drip,
  f,
  fireplace,
  flakeField,
  flame,
  footprints,
  glow,
  lantern,
  limb,
  merge,
  mole,
  moleScarf,
  moleSit,
  oval,
  place,
  rat,
  ratSit,
  rug,
  table,
  teacup,
} from "../mr-badger/characters.mjs";
import {
  bareTree,
  moleHead,
  moleWorry,
  twinkle,
} from "../wild-wood/characters.mjs";

// Dulce Domum: a few days before Christmas, the Mole finds his old home again. The Mole and the Rat
// are the very ones from The Wild Wood and Mr Badger (and, before them, The River Bank and Mr Toad and
// the Open Road): the Mole in his warm scarf, the Rat in his red waistcoat with his lantern. The
// field-mice are the mice of Belling the Cat, in red woolly scarves; the armchairs, the fireplace,
// the rug and the teacups come from Mr Badger. This file adds what this chapter needs: the smell of
// home drifting on the air, the Mole sniffing and the Mole crying, a tree stump, the lit cottage window
// with the sleeping bird in its cage, Mole End's little round door in the grassy bank, the Rat's
// duster, the sardine tin, the biscuit box and the cheese, plates of good things, and the Mole's own
// little bed. Standing characters have their feet at y = 0 and face us. The build only draws files
// named <n>.mjs, so this file is not a picture. Original designs, retold from Kenneth Grahame's
// The Wind in the Willows.

export {
  MOLE_ARMS,
  RAT_ARMS,
  apples,
  armchair,
  at,
  bareTree,
  compose,
  dot,
  drip,
  f,
  fireplace,
  flakeField,
  flame,
  footprints,
  glow,
  lantern,
  limb,
  merge,
  mole,
  moleHead,
  moleScarf,
  moleSit,
  note,
  oval,
  place,
  rat,
  ratSit,
  rug,
  table,
  teacup,
  twinkle,
};

const Z = (d) => `${d}Z`;

// ---------------------------------------------------------------------------------------------
// The evening sky: deep blue with a few stars. sky(y): the sky down to the line y (a scene draws the
// ground over it).
export const nightSky = (d) => [
  { c: PAL.slate, o: 0.62, d },
  { c: PAL.sky, o: 0.7, d },
];
/** A few twinkling stars (little crosses) at [x, y, s]. */
export const stars = (list) => ({
  fine: [list.map(([x, y, s = 4]) => twinkle(x, y, s)).join("")],
});

// ---------------------------------------------------------------------------------------------
// The smell of home: a faint ribbon drifting on the air along pts (a wavy ochre band with a few
// dotted ink wisps), which the Mole follows with his nose. w: how wide the ribbon is.
export function smell(pts, { w = 10, seed = 1 } = {}) {
  const r = rng(seed * 13 + 5);
  const band = limb(
    pts.map(([x, y], i) => [x, y, w * (0.4 + (0.6 * i) / (pts.length - 1))]),
  );
  let wisps = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    for (let k = 0; k < 2; k++) {
      const t = (k + 0.3 + r() * 0.4) / 2;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t + (r() - 0.5) * w;
      wisps += `M${f(x - 5)} ${f(y + 2)}c0 -6 9 -6 8 -1c-1 3 -5 2 -4 0`;
    }
  }
  return {
    fine: [wisps],
    washes: [
      { c: PAL.ochre, o: 0.42, d: Z(band) },
      { c: PAL.rose, o: 0.2, d: Z(band) },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Little marks on the Mole's face (in his own units, over mole / moleSit).
/** Sniff, sniff: little curved puffs either side of his pink snout. */
export const moleSniff = () => ({
  fine: [
    "M-9 -47q-3 -2 -2 -5M-12 -45q-4 -3 -3 -8M9 -47q3 -2 2 -5M12 -45q4 -3 3 -8",
  ],
});

/**
 * The Mole crying: takes a mole drawn with mood 'smile' (eyes shut) and turns the shut eyes and the
 * smile down, adds his worried brows and tears running down his cheeks.
 */
export function moleCry(ch) {
  const swap = (d) =>
    d
      .replace(
        "M-8 -55q2.5 -2.4 5 0M3 -55q2.5 -2.4 5 0",
        "M-8 -56q2.5 2.4 5 0M3 -56q2.5 2.4 5 0",
      )
      .replace("M-3 -39.4q3 2 6 0", "M-3.4 -38.4q3.4 -2.4 6.8 0");
  const tears =
    drip(-9, -53, 1.1) +
    drip(9, -53, 1.1) +
    drip(-12, -42, 0.9) +
    drip(12.5, -44, 0.9);
  return merge({ ...ch, fine: ch.fine.map(swap) }, moleWorry(), {
    fine: [tears],
    washes: [{ c: PAL.sky, o: 0.95, d: tears }],
  });
}

// ---------------------------------------------------------------------------------------------
// The field-mice: the mice of Belling the Cat (side on, facing right, feet at y = 0, about 92 tall),
// each in a red woolly scarf tied round the neck, its fringed end hanging down the back.
// Options as mouse(): coat, pose, arms ('down', 'up', 'hold', 'clap'), mood ('happy', 'wow' — singing
// with a round open mouth). lamp: holding the lantern out in front, up high (instead of arms).
const scarfBand = "M-15 -57C-5 -50 6 -49 15 -54L16 -46C6 -41 -6 -42 -17 -49Z";
const scarfEnd = "M-13 -48L-21 -29L-13 -27L-6 -45Z";
const scarfFringe =
  "M-21 -29l-1.6 3M-18.4 -28.4l-1 3.2M-15.6 -27.8l-0.6 3.2M-13 -27l0 3";
const MOUSE_COATS = {
  grey: [{ c: PAL.grey, o: 0.85 }],
  brown: [
    { c: PAL.terracotta, o: 0.55 },
    { c: PAL.grey, o: 0.45 },
  ],
  fawn: [
    { c: PAL.ochre, o: 0.6 },
    { c: PAL.terracotta, o: 0.3 },
  ],
};
// the arm reaching forward to hold up the lantern on a pole (mouse units); the lantern hangs from
// the pole's top at LAMP_TOP
const LAMP_ARM = [
  [6, -40, 7],
  [26, -30, 6],
  [40, -38, 5.5],
];
export const LAMP_TOP = [72, -124];
export function fieldMouse({
  coat = "brown",
  pose = "stand",
  arms = "down",
  mood = "happy",
  tail = true,
  lamp = false,
} = {}) {
  const parts = [
    mouse({ coat, pose, arms: lamp ? "down" : arms, mood, tail }),
    {
      fine: [
        scarfBand,
        scarfEnd,
        scarfFringe,
        "M-9 -52l-1 7M0 -50l0 7M8 -51l1 7M-15 -39l6 2",
      ],
      washes: [
        { c: PAL.red, o: 0.85, d: scarfBand + scarfEnd },
        { c: PAL.terracotta, o: 0.3, d: scarfBand + scarfEnd },
      ],
    },
  ];
  if (lamp) {
    const a = limb(LAMP_ARM);
    const paw = dot(40, -38, 4.4);
    const pole = limb([
      [36, -26, 2.6],
      [LAMP_TOP[0] + 2, LAMP_TOP[1] - 4, 2.2],
    ]);
    parts.push(
      { lines: [pole], washes: [{ c: PAL.terracotta, o: 0.8, d: Z(pole) }] },
      place(lantern(), `translate(${LAMP_TOP[0]} ${LAMP_TOP[1]}) scale(0.8)`),
      {
        lines: [a],
        fine: [paw],
        washes: [
          ...MOUSE_COATS[coat].map((w) => ({ ...w, d: Z(a) })),
          { c: PAL.rose, o: 0.85, d: paw },
        ],
      },
    );
  }
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
/** A tree stump (bottom centre at 0, 0), w wide and h tall, with rings on its top and a cap of snow. */
export function stump({ w = 70, h = 46, snow = true } = {}) {
  const hw = w / 2;
  const side = `M${-hw} ${-h}C${-hw + 2} ${-h * 0.5} ${-hw - 2} -8 ${-hw - 10} 0L${hw + 10} 0C${hw + 2} -8 ${hw - 2} ${-h * 0.5} ${hw} ${-h}`;
  const top = oval(0, -h, hw, 9);
  const rings = oval(0, -h, hw * 0.6, 5.4) + oval(0, -h, hw * 0.25, 2.4);
  const bark = `M${-hw * 0.5} -6l2 -18M${hw * 0.1} -4l-1 -16M${hw * 0.6} -8l2 -14`;
  return {
    lines: [side, top],
    fine: [rings, bark],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: Z(side) + top },
      { c: PAL.slate, o: 0.35, d: Z(side) },
      { c: PAL.ochre, o: 0.6, d: top },
    ],
    whites: snow
      ? [
          `M${-hw - 10} 0C${-hw} -6 ${-hw + 10} -4 ${-hw + 14} 0ZM${hw + 10} 0C${hw} -7 ${hw - 12} -4 ${hw - 16} 0Z`,
        ]
      : [],
  };
}

// ---------------------------------------------------------------------------------------------
// A cottage window glowing yellow in the dark (centre of the glass at 0, 0), w by h, with little
// panes, a stone sill with snow on it and, inside, a brass birdcage hanging from a hook, with a
// little yellow bird asleep on his perch, his head tucked under his wing.
export function birdcage() {
  const hook = "M0 -52L0 -44M0 -44C-3 -44 -3 -40 0 -40";
  const dome = "M-18 0L-18 -22C-18 -36 18 -36 18 -22L18 0";
  const bars = "M-9 0L-9 -31M0 0L0 -33M9 0L9 -31M-18 -22L18 -22";
  const base = "M-21 0L21 0L19 5L-19 5Z";
  const perch = "M-14 -6L14 -6";
  // the sleeping bird, a round fluffy ball with his head tucked in, his tail down behind the perch
  const body =
    "M-8 -10C-10 -18 -4 -24 2 -24C8 -24 11 -18 10 -12C9 -8 4 -6 0 -6C-4 -6 -7 -7 -8 -10Z";
  const wing = "M-4 -20C2 -22 8 -18 8 -12C4 -12 -2 -14 -4 -20Z";
  const tail = "M-6 -8L-12 2L-7 2L-3 -7Z";
  return {
    lines: [dome, base, body],
    fine: [
      hook,
      bars,
      perch,
      wing,
      tail,
      "M0 -6l-1 2M3 -6l1 2",
      dot(0, -40, 2.6),
    ],
    washes: [
      { c: PAL.ochre, o: 0.9, d: base },
      { c: PAL.terracotta, o: 0.45, d: base },
      { c: PAL.green, o: 0.95, d: body + tail },
      { c: PAL.sky, o: 0.8, d: wing + tail },
    ],
  };
}

export function cottageWindow({ w = 130, h = 104 } = {}) {
  const hw = w / 2;
  const hh = h / 2;
  const glass = `M${-hw} ${-hh}L${hw} ${-hh}L${hw} ${hh}L${-hw} ${hh}Z`;
  const frame = `M${-hw - 8} ${-hh - 8}L${hw + 8} ${-hh - 8}L${hw + 8} ${hh + 4}L${-hw - 8} ${hh + 4}Z`;
  const sill = `M${-hw - 16} ${hh + 4}L${hw + 16} ${hh + 4}L${hw + 12} ${hh + 14}L${-hw - 12} ${hh + 14}Z`;
  const curtains = `M${-hw} ${-hh}C${-hw + 18} ${-hh + 30} ${-hw + 14} ${hh - 30} ${-hw + 6} ${hh}L${-hw} ${hh}ZM${hw} ${-hh}C${hw - 18} ${-hh + 30} ${hw - 14} ${hh - 30} ${hw - 6} ${hh}L${hw} ${hh}Z`;
  return {
    lines: [frame, glass, sill],
    fine: [curtains],
    washes: [
      { c: PAL.ochre, o: 0.8, d: glass },
      { c: PAL.red, o: 0.6, d: curtains },
      { c: PAL.terracotta, o: 0.75, d: `${frame}${glass}`, rule: "evenodd" },
      { c: PAL.grey, o: 0.8, d: sill },
    ],
    whites: [
      `M${-hw - 16} ${hh + 4}C${-hw} ${hh - 4} ${hw} ${hh - 5} ${hw + 16} ${hh + 4}Z`,
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Mole End's front door: a little round door set in the bank (centre of the door at 0, -r, bottom at
// 0, 0), painted dark red with planks and a brass knob, in a ring of stones, with the bell-pull
// hanging beside it on the right and the lantern hanging from its nail above. open: the door swung
// in, the doorway glowing with warm light.
export const MOLE_DOOR_R = 34;
export function moleDoor({ open = false, lamp = true } = {}) {
  const r = MOLE_DOOR_R;
  const way = oval(0, -r, r, r);
  const ring = oval(0, -r, r + 9, r + 9);
  const stones = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `M${f(Math.cos(a) * r)} ${f(-r + Math.sin(a) * r)}L${f(Math.cos(a) * (r + 9))} ${f(-r + Math.sin(a) * (r + 9))}`;
  }).join("");
  const bell = `M${r + 20} -84L${r + 20} -46M${r + 20} -46C${r + 16} -44 ${r + 16} -38 ${r + 20} -36C${r + 24} -38 ${r + 24} -44 ${r + 20} -46`;
  const bellTop = `M${r + 15} -86L${r + 25} -86`;
  const bellHandle = `M${r + 20} -46C${r + 16} -44 ${r + 16} -38 ${r + 20} -36C${r + 24} -38 ${r + 24} -44 ${r + 20} -46Z`;
  const nail = `M-2 ${-2 * r - 16}L2 ${-2 * r - 16}`;
  const parts = [];
  if (!open) {
    parts.push({
      lines: [ring, way],
      fine: [
        stones,
        bell,
        bellTop,
        nail,
        `M-17 ${-r * 2 + 4.6}L-17 -4.6M0 ${-r * 2}L0 0M17 ${-r * 2 + 4.6}L17 -4.6`,
        dot(22, -r, 3),
        `M-24 ${-r - 8}L24 ${-r - 8}`,
      ],
      washes: [
        { c: PAL.red, o: 0.75, d: way },
        { c: PAL.terracotta, o: 0.4, d: way },
        { c: PAL.grey, o: 0.85, d: ring + way, rule: "evenodd" },
        { c: PAL.ochre, o: 0.95, d: dot(22, -r, 3) + bellHandle },
      ],
    });
  } else {
    const leaf = `M${-r} ${-r}C${-r} ${-r - 20} ${-r - 8} ${-2 * r + 4} ${-r - 22} ${-2 * r + 10}L${-r - 22} 4C${-r - 8} 2 ${-r} -6 ${-r} ${-r}Z`;
    parts.push({
      lines: [ring, way, leaf],
      fine: [stones, bell, bellTop, nail],
      washes: [
        { c: PAL.ochre, o: 0.85, d: way },
        { c: PAL.terracotta, o: 0.3, d: way },
        { c: PAL.red, o: 0.75, d: leaf },
        { c: PAL.slate, o: 0.3, d: leaf },
        { c: PAL.grey, o: 0.85, d: ring + way, rule: "evenodd" },
        { c: PAL.ochre, o: 0.95, d: bellHandle },
        ...glow(0, -r, 90, 0.3),
      ],
    });
  }
  if (lamp)
    parts.push(place(lantern(), `translate(0 ${-2 * r - 18}) scale(0.8)`), {
      washes: glow(0, -2 * r + 4, 46, 0.35),
    });
  return merge(...parts);
}

// ---------------------------------------------------------------------------------------------
// Inside Mole End: a snug little room dug out of the earth, with a curved ochre-earth ceiling, a
// red-brick floor (floor line at y = fy) and a little framed picture on the wall.
export function moleRoom({
  fy = 252,
  dark = 0,
  holes = "",
  pictures = [[200, 70]],
} = {}) {
  const wall = `M-10 -10L410 -10L410 ${fy}L-10 ${fy}Z`;
  const floorD = `M-10 ${fy}L410 ${fy}L410 310L-10 310Z`;
  const arch = "M-10 46C80 14 320 14 410 46";
  const pic = pictures
    .map(
      ([x, y]) =>
        `M${x - 20} ${y - 16}L${x + 20} ${y - 16}L${x + 20} ${y + 16}L${x - 20} ${y + 16}Z`,
    )
    .join("");
  const picFrame = pictures
    .map(
      ([x, y]) =>
        `M${x - 26} ${y - 22}L${x + 26} ${y - 22}L${x + 26} ${y + 22}L${x - 26} ${y + 22}Z`,
    )
    .join("");
  const picIn = pictures
    .map(
      ([x, y]) =>
        `M${x - 14} ${y + 10}C${x - 6} ${y - 4} ${x + 2} ${y + 2} ${x + 6} ${y - 4}C${x + 10} ${y - 8} ${x + 14} ${y + 4} ${x + 14} ${y + 10}Z`,
    )
    .join("");
  const bricks = `M40 ${fy + 16}l30 0M140 ${fy + 14}l30 0M250 ${fy + 18}l30 0M330 ${fy + 12}l30 0M90 ${fy + 34}l30 0M200 ${fy + 36}l30 0M300 ${fy + 38}l30 0`;
  return {
    lines: [arch, `M-10 ${fy}L410 ${fy}`, ...(pic ? [pic, picFrame] : [])],
    fine: [bricks, picIn],
    washes: [
      { c: PAL.ochre, o: 0.45, d: wall },
      { c: PAL.terracotta, o: 0.22, d: wall },
      {
        c: PAL.terracotta,
        o: 0.4,
        d: "M-10 -10L410 -10L410 46C320 14 80 14 -10 46Z",
      },
      { c: PAL.terracotta, o: 0.55, d: floorD },
      { c: PAL.red, o: 0.25, d: floorD },
      ...(pic
        ? [
            { c: PAL.sky, o: 0.55, d: pic },
            { c: PAL.green, o: 0.8, d: picIn },
            { c: PAL.terracotta, o: 0.75, d: picFrame + pic, rule: "evenodd" },
          ]
        : []),
      // night: the room in shadow, except for the shapes in holes (left light)
      ...(dark
        ? [
            {
              c: PAL.slate,
              o: dark,
              d: `M-10 -10L410 -10L410 310L-10 310Z${holes}`,
              rule: "evenodd",
            },
          ]
        : []),
    ],
  };
}

// ---------------------------------------------------------------------------------------------
/** The Rat's feather duster, held at (0, 0) by its handle, the feathers up at the top. */
export function duster() {
  const handle = limb([
    [0, 10, 3.4],
    [0, -26, 3],
  ]);
  const tuft =
    "M0 -24C-14 -28 -18 -44 -12 -54C-8 -48 -6 -52 -4 -58C0 -52 2 -56 6 -58C8 -50 10 -50 14 -54C18 -42 12 -28 0 -24Z";
  return {
    lines: [handle, tuft],
    fine: ["M0 -26L-8 -48M0 -26L0 -52M0 -26L8 -48"],
    washes: [
      { c: PAL.terracotta, o: 0.8, d: Z(handle) },
      { c: PAL.rose, o: 0.85, d: tuft },
      { c: PAL.red, o: 0.35, d: tuft },
    ],
  };
}
/** Little grey puffs of dust at [x, y, s]. */
export function dustPuffs(list) {
  const d = list
    .map(
      ([x, y, s = 1]) =>
        `M${f(x - 6 * s)} ${f(y)}C${f(x - 8 * s)} ${f(y - 6 * s)} ${f(x - 2 * s)} ${f(y - 9 * s)} ${f(x + 1 * s)} ${f(y - 6 * s)}C${f(x + 4 * s)} ${f(y - 10 * s)} ${f(x + 10 * s)} ${f(y - 6 * s)} ${f(x + 7 * s)} ${f(y)}C${f(x + 4 * s)} ${f(y + 3 * s)} ${f(x - 4 * s)} ${f(y + 3 * s)} ${f(x - 6 * s)} ${f(y)}Z`,
    )
    .join("");
  return { fine: [d], washes: [{ c: PAL.grey, o: 0.5, d }], whites: [d] };
}

// ---------------------------------------------------------------------------------------------
// Supper found at the back of the cupboard (each with its bottom centre at 0, 0).
/** An open tin of sardines, seen a little from above: its lid rolled back, three silvery fish in oil. */
export function sardineTin() {
  const side = "M-30 -10L-30 -2C-30 1 -28 2 -26 2L26 2C28 2 30 1 30 -2L30 -10";
  const top =
    "M-26 -26L26 -26C30 -26 32 -22 30 -18L30 -10C30 -7 28 -6 26 -6L-26 -6C-28 -6 -30 -7 -30 -10L-30 -22C-30 -25 -28 -26 -26 -26Z";
  const lid = "M-26 -26C-28 -34 -20 -38 -14 -34C-10 -31 -14 -27 -17 -29";
  const fish = (y) =>
    `M-22 ${y}C-14 ${y - 3.4} 8 ${y - 3.4} 16 ${y}C8 ${y + 3.4} -14 ${y + 3.4} -22 ${y}ZM16 ${y}L23 ${y - 3.4}L23 ${y + 3.4}Z`;
  const fishes = fish(-21.6) + fish(-16) + fish(-10.6);
  const eyes = [-21.6, -16, -10.6].map((y) => dot(-17, y - 0.6, 0.9)).join("");
  return {
    lines: [side, top, lid],
    fine: [fishes],
    washes: [
      { c: PAL.red, o: 0.7, d: `${side}Z` },
      { c: PAL.ochre, o: 0.5, d: top },
      { c: PAL.slate, o: 0.55, d: fishes },
      { c: PAL.sky, o: 0.6, d: fishes },
      {
        c: PAL.grey,
        o: 0.8,
        d: "M-26 -26C-28 -34 -20 -38 -14 -34C-10 -31 -14 -27 -17 -29Z",
      },
    ],
    fills: [eyes],
  };
}
/** A box of biscuits, its lid propped open, round biscuits standing up inside. */
export function biscuitBox() {
  const box = "M-24 0L-24 -22L24 -22L24 0Z";
  const lid = "M-24 -22L-20 -42L28 -42L24 -22";
  const biscuits = [-14, -4, 6, 16].map((x) => dot(x, -24, 6)).join("");
  return {
    lines: [box, lid],
    fine: [
      biscuits,
      [-14, -4, 6, 16]
        .map((x) => `M${x - 2} -26l0 0.1M${x + 2} -23l0 0.1`)
        .join(""),
      "M-24 -10L24 -10",
    ],
    washes: [
      { c: PAL.sky, o: 0.7, d: box },
      { c: PAL.slate, o: 0.25, d: Z(lid) },
      { c: PAL.sky, o: 0.5, d: Z(lid) },
      { c: PAL.ochre, o: 0.9, d: biscuits },
      { c: PAL.terracotta, o: 0.4, d: biscuits },
      { c: PAL.red, o: 0.6, d: "M-24 -13L24 -13L24 -8L-24 -8Z" },
    ],
  };
}
/** A wedge of cheese with holes. */
export function cheese() {
  const w = "M-14 0L-14 -10L14 -16L14 0Z";
  const holes = dot(-6, -5, 2) + dot(5, -8, 1.6) + dot(8, -3, 1.4);
  return {
    lines: [w],
    fine: ["M-14 -10L14 -10L14 -16", holes],
    washes: [
      { c: PAL.ochre, o: 0.95, d: w },
      { c: PAL.ochre, o: 0.4, d: "M-14 -10L14 -16L14 -10Z" },
      { c: PAL.terracotta, o: 0.5, d: holes },
    ],
  };
}
/** A plate (centre at 0, 0, rx wide). */
export function plate(rx = 24) {
  const p = oval(0, 0, rx, rx * 0.24);
  return {
    lines: [p],
    fine: [oval(0, 0, rx * 0.7, rx * 0.15)],
    washes: [{ c: PAL.sky, o: 0.45, d: p }],
  };
}
/** A plate of fat sausages. */
export function sausagePlate() {
  const s = (x, y, a) =>
    `M${x - 12} ${y - 3}C${x - 15} ${y - 3} ${x - 15} ${y + 3} ${x - 12} ${y + 3}L${x + 12} ${y + 3 + a}C${x + 15} ${y + 3 + a} ${x + 15} ${y - 3 + a} ${x + 12} ${y - 3 + a}Z`;
  const ss = s(-4, -4, -1) + s(4, -9, 1) + s(-2, -13, 0);
  return merge(plate(26), {
    fine: [ss],
    washes: [
      { c: PAL.terracotta, o: 0.9, d: ss },
      { c: PAL.red, o: 0.35, d: ss },
    ],
  });
}
/** A loaf of bread on its plate. */
export function breadPlate() {
  const loaf = "M-18 -2C-20 -18 -8 -22 0 -22C8 -22 20 -18 18 -2Z";
  return merge(plate(26), {
    lines: [loaf],
    fine: ["M-8 -18l4 6M0 -20l4 7M8 -18l4 6"],
    washes: [
      { c: PAL.ochre, o: 0.9, d: loaf },
      { c: PAL.terracotta, o: 0.5, d: loaf },
    ],
  });
}

// ---------------------------------------------------------------------------------------------
// The Mole's own little bed (bottom centre at 0, 0), seen from the side and a little above, its head
// on the left: a wooden bedstead with a round headboard, a white pillow, and a patchwork quilt pulled
// up to the chin. MOLE_PILLOW: where the Mole's head goes.
export const MOLE_PILLOW = [-52, -66];
export const PILLOW =
  "M-66 -50C-70 -70 -60 -76 -40 -74C-26 -72 -24 -60 -28 -50Z";
export function bed() {
  const head = "M-90 0L-90 -96C-90 -116 -62 -116 -62 -96L-62 -40";
  const foot = "M90 0L90 -64C90 -78 70 -78 70 -64L70 -40";
  const frame = "M-62 -40L70 -40L70 -26L-62 -26Z";
  const legs = "M-84 0L-84 -8M84 0L84 -8";
  const pillow = PILLOW;
  const quilt =
    "M-46 -54C-20 -64 30 -64 74 -56L78 -28C40 -22 -20 -22 -58 -28C-60 -38 -56 -48 -46 -54Z";
  const patch =
    "M-14 -60L-16 -24M20 -62L20 -23M52 -60L54 -25M-50 -40C-10 -44 40 -46 76 -42";
  const turn = "M-46 -54C-40 -48 -34 -46 -24 -48C-4 -52 30 -58 74 -56";
  return {
    lines: [head, foot, frame, quilt],
    fine: [legs, pillow, patch, turn, "M-80 -100l4 4M-76 -92l0 0.1"],
    washes: [
      { c: PAL.sky, o: 0.35, d: pillow },
      { c: PAL.terracotta, o: 0.75, d: Z(head) + Z(foot) + frame },
      { c: PAL.ochre, o: 0.35, d: Z(head) + Z(foot) },
      { c: PAL.red, o: 0.7, d: quilt },
      {
        c: PAL.ochre,
        o: 0.6,
        d: "M-14 -60L20 -62L20 -42L-14 -40ZM52 -60L74 -56L76 -42L52 -42Z",
      },
      {
        c: PAL.green,
        o: 0.55,
        d: "M20 -42L52 -42L54 -25L20 -23ZM-50 -40L-14 -40L-16 -24C-30 -24 -44 -26 -56 -28Z",
      },
    ],
  };
}

/** Glowing embers in a little fireplace (bottom left of the opening at 0, 0, as Mr Badger's): low red coals. */
export function embers() {
  const surround = "M-16 0L-16 -134L84 -134L84 0Z";
  const mantel = "M-24 -146L92 -146L92 -134L-24 -134Z";
  const opening = "M0 0L0 -88C0 -106 60 -106 60 -88L60 0Z";
  const coals =
    "M6 0C6 -10 14 -16 22 -14C26 -20 36 -20 40 -14C48 -16 56 -10 54 0Z";
  const flicker = flame(30, -14, 12);
  return {
    lines: [surround.replace(/Z$/, ""), mantel, opening],
    fine: [coals, flicker, "M16 -6l3 -2M30 -8l3 -2M44 -6l3 -2"],
    washes: [
      { c: PAL.grey, o: 0.6, d: surround + mantel },
      { c: PAL.ink, o: 0.75, d: opening + coals, rule: "evenodd" },
      { c: PAL.red, o: 0.85, d: coals },
      { c: PAL.ochre, o: 0.6, d: coals },
      { c: PAL.ochre, o: 0.9, d: flicker },
      ...glow(30, -20, 150, 0.45),
    ],
  };
}
