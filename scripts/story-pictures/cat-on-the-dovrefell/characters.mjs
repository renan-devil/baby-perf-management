import { PAL, hatch, transformPath } from '../lib.mjs';
import { bear, bundle, short, tall } from '../bear-and-two-travellers/characters.mjs';
import { gretel, KID_ARMS } from '../hansel-and-gretel/characters.mjs';
import { limb } from '../peter-rabbit/characters.mjs';
import { troll } from '../three-billy-goats-gruff/characters.mjs';
import { dot, merge, oval, place } from '../bear-and-two-travellers/characters.mjs';

// The Cat on the Dovrefell: the man with the bear, Halvor, his little girl, the big white bear and
// the little trolls, shared by the five pictures. They reuse characters drawn once in other stories:
// the man is the tall friend and Halvor the short round friend of The Bear and the Two Travellers,
// the little girl is Gretel (Hansel and Gretel), the white bear is that story's bear washed in pale
// snowy tints, and the trolls are the troll of The Three Billy Goats Gruff, small and in different
// colours. This file adds what the story needs: a fur hat, new arm poses, the bear curled up asleep,
// the stove, the Christmas table, Halvor's little wooden house, the axe, snowy rocks and fir trees.
// Standing characters have their feet at y = 0. The build only draws files named <n>.mjs, so this file
// is not a picture.

export { compose, dot, merge, oval, place } from '../bear-and-two-travellers/characters.mjs';
export { at } from '../peter-rabbit/characters.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const Z = (d) => `${d}Z`;

/** Removes the given shapes (path data, or washes with that path data) from a character. */
function strip(ch, list) {
  const gone = new Set(list);
  const out = {};
  for (const [k, v] of Object.entries(ch)) out[k] = v.filter((x) => !gone.has(typeof x === 'string' ? x : x.d));
  return out;
}

/** An arm or leg as in The Bear and the Two Travellers: a washed limb with a round hand. */
function part(pts, c, o = 0.6, end = null) {
  const d = limb(pts);
  const out = { lines: [d], fine: [], washes: [{ c, o, d: Z(d) }] };
  if (end) {
    const [x, y] = pts[pts.length - 1];
    const h = dot(x, y, end.r);
    out.fine.push(h);
    out.washes.push({ c: end.c, o: end.o ?? 0.6, d: h });
  }
  return out;
}
/** The shapes part() draws for an arm, so they can be taken off a character. */
const partShapes = (pts, r) => {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  return [d, Z(d), dot(x, y, r)];
};

// ---------------------------------------------------------------------------------------------
// THE MAN WITH THE BEAR: the tall thin friend (feet at 0,0, facing right, about 214 tall) in a round
// brown fur hat instead of his felt hat. arms: 'lead' (back hand reaching back with the rope, at
// HAND_LEAD; front arm swinging).
const T_WALK = [
  [[-9, -156, 8], [-15, -128, 7], [-19, -104, 6.5]],
  [[9, -156, 8], [24, -138, 7], [20, -150, 6.5]],
];
const T_HAT = [
  'M-18 -188C-6 -193 12 -193 21 -188C10 -184 -6 -184 -18 -188ZM-11 -190C-12 -203 -7 -212 1 -212C9 -212 13 -203 12 -190',
  'M-11 -190C-12 -203 -7 -212 1 -212C9 -212 13 -203 12 -190ZM-18 -188C-6 -193 12 -193 21 -188C10 -184 -6 -184 -18 -188Z',
  'M-11.5 -195C-4 -197 6 -197 12.5 -195L12.3 -190.5C6 -192 -4 -192 -11.2 -190.5Z',
];
export const HAND_LEAD = [-36, -110];
const MAN_ARMS = {
  lead: [
    [[-9, -156, 8], [-24, -132, 7], HAND_LEAD.concat(6.5)],
    [[9, -156, 8], [18, -130, 7], [24, -106, 6.5]],
  ],
};
const furDome = 'M-14 -193C-17 -209 -9 -220 1 -220C11 -220 18 -209 15 -193Z';
const furBrim = 'M-16 -192C-18 -199 -10 -201 0 -201C10 -201 19 -199 17 -192C17 -187 10 -187 0 -188C-10 -187 -16 -187 -16 -192Z';

export function man({ arms = 'lead' } = {}) {
  const t = strip(tall(), [...T_HAT, ...T_WALK.flatMap((a) => partShapes(a, 3.6))]);
  const [aB, aF] = MAN_ARMS[arms];
  return merge(
    part(aB, PAL.green, 0.7, { r: 3.6, c: PAL.rose }),
    t,
    {
      lines: [furDome, furBrim],
      fine: ['M-6 -210l2 -4M4 -212l1 -4M10 -206l3 -3M-10 -203l-2 -3', hatch(-14, -193, 15, -193, 9, 4, 80, 4)],
      washes: [
        { c: PAL.terracotta, o: 0.7, d: furDome },
        { c: PAL.slate, o: 0.35, d: furDome },
        { c: PAL.grey, o: 0.75, d: furBrim },
      ],
    },
    part(aF, PAL.green, 0.7, { r: 3.6, c: PAL.rose }),
  );
}

// ---------------------------------------------------------------------------------------------
// HALVOR: the short round friend (feet at 0,0, facing right, about 130 tall) with a red bobble cap.
// arms: 'carry' (a bundle on a stick over his shoulder and a sack in his other hand), 'chop' (both
// hands up over his head at CHOP_HANDS, holding the axe). mood: 'happy', 'worried' (brows up, mouth down) or
// 'grin' (a big open-mouthed grin, calling out).
const S_STILL = [
  [[-24, -74, 10], [-29, -58, 9], [-30, -42, 8]],
  [[24, -74, 10], [29, -58, 9], [30, -42, 8]],
];
const S_MOUTH = 'M-0.5 -93q3.5 5 7 0';
export const CHOP_HANDS = [-4, -148];
const HALVOR_ARMS = {
  carry: [
    [[-24, -74, 10], [-36, -60, 9], [-44, -48, 8]],
    [[24, -74, 10], [37, -66, 9], [27, -80, 8]],
  ],
  chop: [
    [[-24, -74, 10], [-31, -106, 9], [-10, -144, 8]],
    [[24, -74, 10], [29, -110, 9], [2, -150, 8]],
  ],
};

/** What Halvor carries (his frame): a red bundle on a stick over his shoulder, and a sack. */
function bundles() {
  const sack = 'M-47 -44C-62 -38 -62 -12 -46 -10C-30 -10 -30 -38 -41 -44Z';
  return merge(bundle(30, -80, -50, -92, PAL.red, 0.85), {
    lines: [sack],
    fine: ['M-47 -44l-4 -5M-41 -44l4 -5'],
    washes: [
      { c: PAL.ochre, o: 0.8, d: sack },
      { c: PAL.terracotta, o: 0.3, d: sack },
    ],
  });
}

/** The axe, held at the hands (hand end at 0,0) with the handle going up and back to its head. */
export function axe(len = 62) {
  const handle = limb([[2, 6, 4.4], [-len * 0.45, -len * 0.75, 4], [-len * 0.55, -len * 0.92, 4]]);
  const hx = -len * 0.55;
  const hy = -len * 0.92;
  const head = `M${r1(hx - 3)} ${r1(hy - 6)}L${r1(hx - 20)} ${r1(hy - 12)}C${r1(hx - 24)} ${r1(hy - 4)} ${r1(hx - 22)} ${r1(hy + 8)} ${r1(hx - 16)} ${r1(hy + 12)}L${r1(hx + 3)} ${r1(hy + 4)}Z`;
  return {
    lines: [handle, head],
    washes: [
      { c: PAL.ochre, o: 0.8, d: Z(handle) },
      { c: PAL.slate, o: 0.75, d: head },
    ],
    glints: [`M${r1(hx - 18)} ${r1(hy - 6)}l-1 10l2 0l1 -9Z`],
  };
}

export function halvor({ arms = 'carry', mood = 'happy' } = {}) {
  let h = strip(short({ arms: 'still' }), [...S_STILL.flatMap((a) => partShapes(a, 4))]);
  if (mood !== 'happy') h = strip(h, [S_MOUTH]);
  const face =
    mood === 'grin'
      ? {
          fine: ['M-2 -95C2 -84 11 -84 14 -95Z', 'M-6 -110l5 -2M6 -112l5 1'],
          fills: ['M-2 -95C2 -84 11 -84 14 -95Z'],
          washes: [],
          glints: ['M1 -94L11 -94L10 -91.5L2 -91.5Z'],
        }
      : mood === 'worried'
        ? { fine: ['M0 -91q3.5 -3 7 0', 'M-5 -109l5 -3M6 -112l5 3'], washes: [], fills: [], glints: [] }
        : { fine: [], washes: [], fills: [], glints: [] };
  const [aB, aF] = HALVOR_ARMS[arms];
  return merge(
    part(aB, PAL.sky, 0.65, { r: 4, c: PAL.rose }),
    h,
    face,
    arms === 'carry' ? bundles() : {},
    part(aF, PAL.sky, 0.65, { r: 4, c: PAL.rose }),
  );
}

// ---------------------------------------------------------------------------------------------
// HALVOR'S LITTLE GIRL: Gretel (feet at 0,0, facing us, about 100 tall) carrying a basket in front of
// her with both hands.
const GIRL_ARMS = [KID_ARMS.down[0], [[13, -60, 7], [20, -50, 6.5], [25, -40, 6]]];
export function girl({ legs } = {}) {
  const basket = 'M14 -32L44 -32L40 -14C34 -11 24 -11 18 -14Z';
  const handle = 'M17 -32C18 -46 40 -46 41 -32';
  const weave = 'M15 -26L43 -26M16 -20L42 -20M24 -32L25 -12M34 -32L33 -12';
  return merge(
    gretel({ arms: GIRL_ARMS, legs: legs ?? undefined }),
    {
      lines: [basket],
      fine: [handle, weave],
      washes: [
        { c: PAL.ochre, o: 0.85, d: basket },
        { c: PAL.terracotta, o: 0.3, d: basket },
        { c: PAL.red, o: 0.75, d: oval(23, -35, 6, 4) },
        { c: PAL.green, o: 0.7, d: oval(35, -35, 6, 4) },
      ],
    },
  );
}

// ---------------------------------------------------------------------------------------------
// THE BIG WHITE BEAR: the bear of The Bear and the Two Travellers (paws at y = 0, facing left, about
// 235 long and 125 tall, nose at about (-132, -60)), washed in pale snowy tints instead of brown.
// collar: a red collar round his neck, for the rope (COLLAR is where the rope ties on).
export const COLLAR = [-56, -86];
const whiten = (w) => {
  if (w.c === PAL.terracotta) return { ...w, c: PAL.sky, o: w.o * 0.28 };
  if (w.c === PAL.slate) return { ...w, c: PAL.slate, o: 0.1 };
  if (w.c === PAL.ochre) return { ...w, c: PAL.grey, o: 0.35 };
  return w;
};
const collarD = limb([[-46, -114, 9], [-52, -98, 9], [-58, -82, 9], [-62, -68, 9]]);
export function whiteBear({ collar = false } = {}) {
  const b = bear();
  const out = { ...b, washes: b.washes.map(whiten) };
  out.washes.push({ c: PAL.slate, o: 0.16, d: 'M-50 -38C-20 -30 40 -30 82 -38C90 -40 96 -44 98 -48L94 -36C80 -26 -20 -26 -50 -32Z' });
  if (!collar) return out;
  return merge(out, { lines: [collarD], washes: [{ c: PAL.red, o: 0.8, d: Z(collarD) }], fills: [dot(...COLLAR, 2.4)] });
}

// ---------------------------------------------------------------------------------------------
// THE WHITE BEAR ASLEEP (lying on the floor at y = 0, facing left, about 230 long and 85 tall), curled
// up with his head on his front paws. The head is the same as the standing bear's (same shapes),
// laid down. eye: 'shut' (fast asleep) or 'open' (one eye open, brow up). Nose tip at NOSE_ASLEEP.
const bHead = oval(-84, -42, 28, 27);
const bSnout = 'M-106 -54C-118 -54 -129 -47 -133 -39C-136 -31 -130 -24 -120 -23C-112 -22 -106 -25 -102 -29';
const bSnoutFill = `${bSnout}C-98 -36 -100 -48 -106 -54Z`;
const bNose = 'M-137 -40C-137 -46 -129 -47 -128 -41C-127 -35 -137 -34 -137 -40Z';
const bMouth = 'M-128 -28C-124 -25 -119 -25 -116 -28';
const bEars = [oval(-100, -70, 9.5, 9.5), oval(-72, -73, 9.5, 9.5)];
const bEarsIn = [oval(-100, -70, 5, 5), oval(-72, -73, 5, 5)];
const HEAD_DOWN = 'translate(0 16) rotate(-6 -84 -42)';
export const NOSE_ASLEEP = [-134, -26];
export const EYE_ASLEEP = [-99, -45];
// the back, from behind the head round to the rump (the head and paws hide the rest)
const sBack = 'M-62 -50C-50 -74 -26 -84 6 -84C56 -88 96 -64 100 -32C102 -14 96 -2 84 0';
const sBody = `${sBack}L-56 0C-64 -10 -68 -30 -62 -50Z`;
const sHaunch = 'M44 -6C30 -26 44 -56 74 -52C92 -50 98 -34 92 -18';
const sHind = oval(60, -6, 22, 7);
const sPaws = [oval(-118, -6, 20, 7), oval(-94, -5, 18, 6.5)];
const sTail = 'M99 -38C108 -42 112 -32 102 -28';
const sFur = 'M-30 -76l2 -6M4 -84l2 -6M36 -82l3 -5M66 -72l4 -4M88 -52l5 -2';

export function bearAsleep({ eye = 'shut' } = {}) {
  const lids =
    eye === 'shut'
      ? { fine: ['M-106 -51q6 5 12 0'], fills: [], glints: [] }
      : {
          fine: [oval(-100, -50, 5, 5.5), 'M-108 -60q7 -6 15 -2'],
          whites: [oval(-100, -50, 5, 5.5)],
          fills: [dot(-102, -50, 2.6)],
          glints: [dot(-102.8, -50.9, 0.9)],
        };
  const head = merge(
    {
      lines: [bHead, bSnout, ...bEars],
      fine: [...bEarsIn, bMouth],
      washes: [
        { c: PAL.sky, o: 0.22, d: bHead + bEars.join('') },
        { c: PAL.slate, o: 0.1, d: bHead + bEars.join('') },
        { c: PAL.grey, o: 0.35, d: bSnoutFill },
        { c: PAL.rose, o: 0.7, d: bEarsIn.join('') },
      ],
      fills: [bNose],
      glints: [dot(-133.5, -42, 1)],
    },
    lids,
  );
  return merge(
    {
      lines: [sBack, sTail, sHaunch, sHind, ...sPaws],
      fine: [sFur, 'M50 -2l0 -5M58 -1l0 -5M66 -1l0 -5', 'M-128 -2l0 -5M-122 -1l0 -5M-116 -1l0 -5'],
      washes: [
        { c: PAL.sky, o: 0.22, d: sBody + Z(sTail) },
        { c: PAL.slate, o: 0.1, d: sBody },
        { c: PAL.slate, o: 0.16, d: 'M-62 -6C-30 -14 40 -14 100 -24L96 -4C80 0 -40 2 -62 -6Z' },
        { c: PAL.sky, o: 0.2, d: sHind + sPaws.join('') },
      ],
    },
    place(head, HEAD_DOWN),
  );
}

// ---------------------------------------------------------------------------------------------
// THE LITTLE TROLLS: the troll of The Three Billy Goats Gruff (waist at 0,0, head centre at (0, -64))
// with stumpy legs and big bare feet (soles at y = 44), drawn small, in different colours, and
// comic. skin / coat: wash colours for the skin and the tunic. mood: 'grin', 'oops' (round mouth)
// or 'grumpy'. one: a single big eye. arms: lists of arm centrelines (TROLL_POSES or your own).
// cut: draw the body only above this y, and no legs (he is behind the table).
export const TROLL_POSES = {
  // one hand up by his mouth (at about (14, -60)), the other down
  munch: [
    [[-30, -36, 13], [-38, -18, 11], [-34, -4, 10]],
    [[30, -36, 13], [40, -50, 11], [18, -58, 10]],
  ],
  // flinging something up and back with the far hand (at about (-48, -78))
  fling: [
    [[-30, -36, 13], [-46, -52, 11], [-50, -80, 10]],
    [[30, -36, 13], [40, -20, 11], [36, -6, 10]],
  ],
  // both hands forward together on a fork, at about (52, -30)
  poke: [
    [[-30, -36, 13], [-6, -24, 11], [44, -30, 10]],
    [[30, -36, 13], [46, -24, 11], [56, -32, 10]],
  ],
  // the far hand flinging up and back (at about (-48, -80)), the near hand down on the table
  flingRest: [
    [[-30, -36, 13], [-46, -52, 11], [-50, -80, 10]],
    [[30, -36, 13], [44, -24, 11], [50, -6, 10]],
  ],
  // peeping over a rock: both hands gripping its top, out to the sides (at about (±46, -26))
  peep: [
    [[-30, -36, 13], [-40, -36, 11], [-46, -26, 10]],
    [[30, -36, 13], [40, -36, 11], [46, -26, 10]],
  ],
  // both arms up in delight, hands at about (±52, -66)
  hooray: [
    [[-30, -36, 13], [-44, -46, 11], [-52, -66, 10]],
    [[30, -36, 13], [44, -46, 11], [52, -66, 10]],
  ],
};
const T_LEGS = [
  [[-14, 8, 15], [-16, 24, 13], [-18, 34, 12]],
  [[14, 8, 15], [16, 24, 13], [18, 34, 12]],
];
// Same shapes as the troll's in three-billy-goats-gruff/characters.mjs, to swap the face.
const oopsMouth = oval(0, 18, 4.6, 5);
const eyeWhite = (x) => dot(x, -10, 7.4);
const grin = 'M-15 13C-9 25 9 25 15 13C8 16 -8 16 -15 13Z';
const grinTusks = 'M-10 14.5L-8 19.5L-6 15.5ZM10 14.5L8 19.5L6 15.5Z';

export function littleTroll({ skin = PAL.green, coat = PAL.slate, hair = PAL.slate, mood = 'grin', one = false, arms = TROLL_POSES.munch, look = [0, 0], legs = true, cut = null } = {}) {
  let t = troll({ mood: mood === 'grumpy' ? 'grumpy' : 'oops', look, arms, cut });
  if (mood === 'grin') t = strip(t, [transformPathSafe(oopsMouth)]);
  if (cut !== null && cut <= -36) {
    // only his head and hands show: take off the tunic, its patch and its colour
    const sides = `M-36 ${cut}C-38 -16 -38 -32 -30 -40C-20 -48 20 -48 30 -40C38 -32 38 -16 36 ${cut}`;
    const patch = 'M8 -34L20 -35L21 -24L9 -23Z';
    t = strip(t, [sides, `${sides}Z`, patch]);
  }
  if (one) {
    const [lx, ly] = look;
    const gone = [-9.5, 9.5].flatMap((x) => [eyeWhite(x), dot(x + lx, -10 + ly, 2.7), dot(x + lx - 0.8, -10 + ly - 0.9, 0.8)]);
    t = strip(t, gone.map(transformPathSafe));
    const e = dot(0, -10, 10);
    t = merge(t, place({ fine: [e], whites: [e], fills: [dot(lx * 1.3, -10 + ly * 1.3, 3.6)], glints: [dot(lx * 1.3 - 1, -11 + ly * 1.3, 1.1)] }, 'translate(0 -64)'));
  }
  const parts = [];
  if (legs && cut === null) {
    for (const pts of T_LEGS) {
      const d = limb(pts);
      const [x, y] = pts[pts.length - 1];
      const s = x > 0 ? 1 : -1;
      const foot = oval(x + s * 7, y + 4, 12, 6);
      parts.push({ lines: [d, foot], fine: [`M${x + s * 13} ${y + 1}l${s * 2} -2M${x + s * 16} ${y + 4}l${s * 2} -1`], washes: [{ c: skin, o: 0.8, d: `${Z(d)}${foot}` }] });
    }
  }
  const face = mood === 'grin' ? place({ fine: [grin, grinTusks], washes: [{ c: PAL.red, o: 0.6, d: grin }], whites: [grinTusks] }, 'translate(0 -64)') : {};
  const recolour = (w) => {
    if (w.c === PAL.green) return { ...w, c: skin };
    if (w.c === PAL.slate && w.o === 0.45) return { ...w, c: coat, o: 0.55 };
    if (w.c === PAL.slate && w.o === 0.85) return { ...w, c: hair };
    return w;
  };
  t = { ...t, washes: t.washes.map(recolour) };
  return merge(...parts, t, face);
}
// troll() places its head with transformPath, so its shapes come out as absolute path data.
function transformPathSafe(d) {
  return transformPath(d, 'translate(0 -64)');
}

/** A sausage on a fork, the fork's end in the hands at (0,0), pointing right, len long. */
export function sausageFork(len = 70) {
  const shaft = `M0 0L${len} -2`;
  const tines = `M${len} -2l8 -4M${len} -2l9 0M${len} -2l8 4`;
  const sausage = `M${len + 4} -10C${len + 4} -15 ${len + 30} -15 ${len + 30} -10L${len + 30} 6C${len + 30} 11 ${len + 4} 11 ${len + 4} 6Z`;
  return {
    lines: [shaft, sausage],
    fine: [tines, `M${len + 9} -3c3 -2 6 -2 9 0`],
    washes: [
      { c: PAL.terracotta, o: 0.85, d: sausage },
      { c: PAL.red, o: 0.3, d: sausage },
    ],
  };
}

/** A sausage (rounded ends), centred at (x, y), turned by a degrees. */
export function sausage(x, y, a = 0, l = 26, w = 9) {
  const d = `M${-l / 2} ${-w / 2}C${-l / 2 - w * 0.7} ${-w / 2} ${-l / 2 - w * 0.7} ${w / 2} ${-l / 2} ${w / 2}L${l / 2} ${w / 2}C${l / 2 + w * 0.7} ${w / 2} ${l / 2 + w * 0.7} ${-w / 2} ${l / 2} ${-w / 2}Z`;
  return place({ lines: [d], washes: [{ c: PAL.terracotta, o: 0.85, d }, { c: PAL.red, o: 0.25, d }] }, `translate(${x} ${y}) rotate(${a})`);
}

/** A fish bone (head, spine, ribs, tail), centred at (x, y), about 30 long, turned by a degrees. */
export function fishBone(x, y, a = 0, s = 1) {
  const d = 'M-15 0L12 0M-8 -5L-6 5M-2 -6L0 6M4 -5L6 5M12 0L18 -6L18 6Z';
  const head = 'M-15 0C-15 -6 -24 -6 -26 0C-24 6 -15 6 -15 0Z';
  return place({ fine: [d, head], whites: [head] }, `translate(${x} ${y}) rotate(${a}) scale(${s})`);
}

/** A bowl of porridge on the table (bowl centre at x, y), knocked so it slops over the table's front
 * edge in a big yellow dribble. */
export function porridge(x, y) {
  const bowl = 'M-18 -6C-18 8 18 8 18 -6Z';
  const rim = oval(0, -6, 18, 4);
  const blob = 'M8 2C18 0 30 2 34 6L34 22C34 27 28 27 28 22L28 14C27 19 21 19 21 14L20 8C16 6 12 6 8 2Z';
  const lumps = 'M-8 -8c3 -3 6 -3 9 0M4 -9c2 -2 5 -2 7 0';
  return place(
    {
      lines: [bowl, rim, blob],
      fine: [lumps],
      washes: [
        { c: PAL.sky, o: 0.75, d: bowl },
        { c: PAL.ochre, o: 0.8, d: rim + blob },
      ],
    },
    `translate(${x} ${y})`,
  );
}

// ---------------------------------------------------------------------------------------------
// THE STOVE: a black iron stove standing on two tall curly legs (feet at y = 0, centre x = 0), its
// box 220 wide and about 104 tall on top of legs legH tall, a glowing fire door, and a pipe going up
// to pipeTop. There is room under it for the sleeping bear (at about scale 0.75, between x -100 and 100).
// leftTo: the left leg stops at this y (something lies in front of its foot).
export function stove({ pipeTop = -300, legH = 96, leftTo = null } = {}) {
  const up = `translate(0 ${96 - legH})`;
  const box = 'M-110 -96L-110 -196C-110 -202 110 -202 110 -196L110 -96Z';
  const top = 'M-118 -200L118 -200L118 -212L-118 -212Z';
  const pipeBottom = -212 + 96 - legH;
  const pipe = `M-12 ${pipeBottom}L-12 ${pipeTop}M12 ${pipeBottom}L12 ${pipeTop}`;
  const pipeFill = `M-12 ${pipeBottom}L-12 ${pipeTop}L12 ${pipeTop}L12 ${pipeBottom}Z`;
  const doorD = 'M-56 -176L4 -176L4 -116L-56 -116Z';
  const grill = 'M-48 -134L-4 -134M-48 -126L-4 -126';
  const long = `scale(1 ${legH / 96})`;
  const right = transformPath('M104 -96C108 -60 96 -30 112 -2', long);
  const rightFill = transformPath('M104 -96C108 -60 96 -30 112 -2L104 -2C90 -30 98 -60 94 -96Z', long);
  const left = leftTo === null ? transformPath('M-104 -96C-108 -60 -96 -30 -112 -2', long) : `M-104 ${-legH}L-105 ${leftTo}`;
  const leftFill =
    leftTo === null
      ? transformPath('M-104 -96C-108 -60 -96 -30 -112 -2L-104 -2C-90 -30 -98 -60 -94 -96Z', long)
      : `M-104 ${-legH}L-105 ${leftTo}L-95 ${leftTo}L-94 ${-legH}Z`;
  const legs = left + right;
  const legFill = leftFill + rightFill;
  const knob = dot(60, -150, 7);
  const fire = 'M-48 -124C-50 -138 -40 -142 -38 -152C-32 -144 -28 -150 -26 -160C-18 -150 -12 -146 -14 -134C-12 -140 -6 -142 -6 -132C-6 -126 -8 -124 -10 -124Z';
  const body = place(
    {
      lines: [box, top, doorD],
      fine: [grill, knob],
      washes: [
        { c: PAL.slate, o: 0.85, d: box + top },
        { c: PAL.ink, o: 0.25, d: box },
        { c: PAL.ochre, o: 0.95, d: doorD },
        { c: PAL.red, o: 0.6, d: fire },
        { c: PAL.ochre, o: 0.6, d: knob },
      ],
    },
    up,
  );
  return merge(body, {
    lines: [pipe, legs],
    washes: [
      { c: PAL.slate, o: 0.85, d: pipeFill + legFill },
      { c: PAL.ink, o: 0.25, d: legFill },
    ],
  });
}

// ---------------------------------------------------------------------------------------------
// THE CHRISTMAS TABLE (side view, legs on y = 0, centre x = 0): a long wooden table, w wide, its top
// at TABLE_TOP, with a red cloth runner. gaps: x ranges where the near legs and the front edge are
// hidden (by a troll in front).
export const TABLE_TOP = -70;
export function table(w = 220) {
  const h = w / 2;
  const topD = `M${-h} -70L${h} -70L${h} -60L${-h} -60Z`;
  const legs = `M${-h + 12} -60L${-h + 12} 0M${-h + 24} -60L${-h + 24} 0M${h - 24} -60L${h - 24} 0M${h - 12} -60L${h - 12} 0`;
  const legFill = `M${-h + 12} -60L${-h + 24} -60L${-h + 24} 0L${-h + 12} 0ZM${h - 24} -60L${h - 12} -60L${h - 12} 0L${h - 24} 0Z`;
  const cloth = `M${-h + 30} -70L${h - 30} -70L${h - 30} -54L${-h + 30} -54Z`;
  return {
    lines: [topD, legs],
    fine: [`M${-h + 30} -60L${-h + 30} -54L${h - 30} -54L${h - 30} -60`],
    washes: [
      { c: PAL.ochre, o: 0.8, d: topD + legFill },
      { c: PAL.terracotta, o: 0.35, d: topD + legFill },
      { c: PAL.red, o: 0.7, d: cloth },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// HALVOR'S LITTLE WOODEN HOUSE (bottom centre at 0,0, about 180 wide and 236 tall): plank walls, a
// roof under thick snow, a chimney with smoke, a lit window and a door (x -70 to -6, 100 tall).
// open: the door swung back and the doorway glowing (put Halvor in it, at DOORSTEP); with frameTo,
// the door swings inwards and the sides of the doorway stop at that height, so they do not cross
// whoever stands in it.
export const DOORSTEP = [-38, 0];
export function house({ open = false, smoke = true, frameTo = null } = {}) {
  const walls = 'M-90 0L-90 -104M90 -104L90 0';
  const wallFill = 'M-90 0L-90 -128L90 -128L90 0Z';
  const fascia = 'M-100 -110L100 -110L100 -102L-100 -102Z';
  const snow =
    'M-112 -118L0 -222L112 -118C104 -110 98 -116 92 -110C88 -104 84 -112 78 -112C70 -112 66 -104 58 -110C48 -116 40 -108 30 -112C20 -116 10 -110 0 -112C-10 -114 -20 -108 -30 -112C-40 -116 -50 -106 -60 -112C-70 -116 -76 -108 -84 -112C-92 -116 -98 -108 -104 -114Z';
  const chimney = 'M44 -178L44 -206L66 -206L66 -158';
  const chimneySnow = 'M41 -206C42 -214 68 -214 69 -206Z';
  const doorway = frameTo === null ? 'M-70 0L-70 -100L-6 -100L-6 0' : `M-70 ${frameTo}L-70 -100L-6 -100L-6 ${frameTo}`;
  const doorFill = 'M-70 0L-70 -100L-6 -100L-6 0Z';
  const win = 'M24 -96L66 -96L66 -56L24 -56Z';
  // planks, broken round the door and the window
  let planks = '';
  for (let y = -88; y < 0; y += 18) {
    if (frameTo === null) planks += `M-88 ${y}L-72 ${y}`;
    if (y < -98 || y > -54) planks += `M-4 ${y}L88 ${y}`;
    else planks += `M-4 ${y}L22 ${y}M68 ${y}L88 ${y}`;
  }
  const smokeD = smoke ? 'M56 -220C48 -234 64 -244 56 -258C50 -268 60 -276 58 -284' : '';
  const leaf = frameTo === null ? 'M-70 0L-70 -100L-86 -94L-86 6Z' : 'M-70 -100L-62 -96L-62 -90L-70 -92Z';
  return {
    lines: [walls, snow, chimneySnow, fascia, chimney, doorway, win, ...(open && frameTo === null ? [leaf] : [])],
    fine: [planks, 'M24 -76L66 -76M45 -96L45 -56', smokeD, open ? (frameTo === null ? 'M-78 -60l0 8' : '') : 'M-38 -100L-38 0M-54 -100L-54 0M-22 -100L-22 0'].filter(Boolean),
    washes: [
      { c: PAL.ochre, o: 0.75, d: wallFill + (open ? doorFill : ''), rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.45, d: wallFill + (open ? doorFill : ''), rule: 'evenodd' },
      { c: PAL.terracotta, o: 0.8, d: fascia },
      { c: PAL.grey, o: 0.8, d: Z(chimney) },
      { c: PAL.ochre, o: 0.95, d: win },
      ...(open
        ? [
            { c: PAL.ochre, o: 0.35, d: doorFill },
            ...(frameTo === null ? [{ c: PAL.red, o: 0.7, d: leaf }, { c: PAL.slate, o: 0.25, d: leaf }] : []),
          ]
        : [
            { c: PAL.red, o: 0.7, d: doorFill },
            { c: PAL.slate, o: 0.2, d: doorFill },
          ]),
      { c: PAL.sky, o: 0.3, d: snow + chimneySnow },
    ],
    whites: [snow, chimneySnow],
    fills: open ? [] : [dot(-14, -56, 3)],
  };
}

// ---------------------------------------------------------------------------------------------
// THE SNOWY MOUNTAINS. A fir tree standing at (0,0), h tall, with snow on its branches.
export function fir(h = 100) {
  const k = h / 100;
  const p = (x, y) => `${r1(x * k)} ${r1(y * k)}`;
  const tree = `M${p(0, -100)}L${p(-16, -70)}L${p(-8, -72)}L${p(-26, -42)}L${p(-12, -44)}L${p(-34, -12)}L${p(34, -12)}L${p(12, -44)}L${p(26, -42)}L${p(8, -72)}L${p(16, -70)}Z`;
  const trunk = `M${p(-4, -12)}L${p(-4, 0)}M${p(4, -12)}L${p(4, 0)}`;
  const snowD = `M${p(-16, -70)}C${p(-8, -76)} ${p(6, -76)} ${p(16, -70)}C${p(8, -68)} ${p(-8, -68)} ${p(-16, -70)}ZM${p(-26, -42)}C${p(-12, -50)} ${p(12, -50)} ${p(26, -42)}C${p(12, -40)} ${p(-12, -40)} ${p(-26, -42)}ZM${p(-34, -12)}C${p(-16, -22)} ${p(16, -22)} ${p(34, -12)}C${p(16, -10)} ${p(-16, -10)} ${p(-34, -12)}Z`;
  return {
    lines: [tree, trunk],
    washes: [
      { c: PAL.green, o: 0.75, d: tree },
      { c: PAL.slate, o: 0.3, d: tree },
      { c: PAL.terracotta, o: 0.6, d: `M${p(-4, -12)}L${p(-4, 0)}L${p(4, 0)}L${p(4, -12)}Z` },
    ],
    whites: [snowD],
  };
}

/** A snowy rock (bottom centre at 0,0), about 140 wide and 94 tall, with a cap of snow on top. */
export function rock() {
  const d = 'M-70 0C-76 -30 -64 -70 -30 -84C-4 -94 36 -88 56 -64C68 -48 74 -24 70 0Z';
  const sides = 'M-67 -42C-74 -24 -72 -10 -70 0L70 0C74 -24 68 -48 60 -62';
  const cap = 'M-68 -40C-64 -66 -46 -86 -24 -92C4 -100 42 -92 62 -62C52 -56 44 -66 34 -60C24 -54 16 -64 4 -58C-8 -52 -16 -62 -28 -54C-40 -46 -52 -56 -68 -40Z';
  return {
    lines: [sides, cap],
    fine: ['M-40 -26l12 -6M24 -22l10 -4M-6 -12l8 -2'],
    washes: [
      { c: PAL.grey, o: 0.85, d },
      { c: PAL.slate, o: 0.35, d },
      { c: PAL.sky, o: 0.3, d: cap },
    ],
    whites: [cap],
  };
}

/** A chopping block (bottom centre at 0,0) with a split log standing on it. */
export function choppingBlock() {
  const block = 'M-26 0L-26 -30M26 0L26 -30';
  const topD = oval(0, -30, 26, 7);
  const log = 'M-8 -32L-10 -62L10 -62L8 -32Z';
  const logTop = oval(0, -62, 10, 3.5);
  return {
    lines: [block, topD, log, logTop, 'M-26 0C-10 5 10 5 26 0'],
    fine: ['M-6 -30c2 -3 8 -3 10 0M0 -62l0 -3', 'M-18 -16l0 8M14 -20l0 10'],
    washes: [
      { c: PAL.ochre, o: 0.75, d: 'M-26 0L-26 -30L26 -30L26 0C10 5 -10 5 -26 0Z' },
      { c: PAL.terracotta, o: 0.5, d: 'M-26 0L-26 -30L26 -30L26 0C10 5 -10 5 -26 0Z' },
      { c: PAL.ochre, o: 0.6, d: topD + logTop },
      { c: PAL.ochre, o: 0.8, d: log },
      { c: PAL.terracotta, o: 0.35, d: log },
    ],
  };
}

/** A pile of split logs (bottom centre at 0,0), log ends showing. */
export function woodpile() {
  const ends = [
    [-30, -9], [-10, -9], [10, -9], [30, -9],
    [-20, -27], [0, -27], [20, -27],
    [-10, -45], [10, -45],
  ].map(([x, y]) => oval(x, y, 10, 9));
  return {
    lines: ends,
    fine: ends.map((_, i) => {
      const [x, y] = [[-30, -9], [-10, -9], [10, -9], [30, -9], [-20, -27], [0, -27], [20, -27], [-10, -45], [10, -45]][i];
      return oval(x, y, 4, 3.5);
    }),
    washes: [
      { c: PAL.ochre, o: 0.8, d: ends.join('') },
      { c: PAL.terracotta, o: 0.35, d: ends.join('') },
    ],
    whites: ['M-22 -54C-14 -60 14 -60 22 -54C14 -51 -14 -51 -22 -54Z'],
  };
}
